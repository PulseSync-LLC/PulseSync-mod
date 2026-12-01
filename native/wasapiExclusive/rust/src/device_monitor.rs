use crate::{devices, options};
use napi::{
    bindgen_prelude::*,
    threadsafe_function::{ThreadsafeFunction, ThreadsafeFunctionCallMode},
    Env,
};
use napi_derive::napi;
use std::{
    sync::{
        atomic::{AtomicBool, Ordering},
        mpsc::{self, Sender},
        Arc,
    },
    thread::{self, JoinHandle},
};
use windows::{
    core::{implement, PCWSTR},
    Win32::{Foundation::PROPERTYKEY, Media::Audio::*},
};

type Notify = ThreadsafeFunction<(), (), (), Status, false, true, 1>;

#[implement(IMMNotificationClient)]
struct Notifications {
    notify: Notify,
    pending: Arc<AtomicBool>,
}

impl Notifications {
    fn changed(&self) {
        if !self.pending.swap(true, Ordering::AcqRel)
            && self
                .notify
                .call((), ThreadsafeFunctionCallMode::NonBlocking)
                != Status::Ok
        {
            self.pending.store(false, Ordering::Release);
        }
    }
}

#[allow(non_snake_case)]
impl IMMNotificationClient_Impl for Notifications_Impl {
    fn OnDeviceStateChanged(&self, _: &PCWSTR, _: DEVICE_STATE) -> windows::core::Result<()> {
        self.changed();
        Ok(())
    }
    fn OnDeviceAdded(&self, _: &PCWSTR) -> windows::core::Result<()> {
        self.changed();
        Ok(())
    }
    fn OnDeviceRemoved(&self, _: &PCWSTR) -> windows::core::Result<()> {
        self.changed();
        Ok(())
    }
    fn OnDefaultDeviceChanged(
        &self,
        flow: EDataFlow,
        _: ERole,
        _: &PCWSTR,
    ) -> windows::core::Result<()> {
        if flow == eRender || flow == eAll {
            self.changed();
        }
        Ok(())
    }
    fn OnPropertyValueChanged(&self, _: &PCWSTR, _: &PROPERTYKEY) -> windows::core::Result<()> {
        self.changed();
        Ok(())
    }
}

#[napi]
pub struct WasapiDeviceMonitor {
    stop: Option<Sender<()>>,
    thread: Option<JoinHandle<()>>,
}

impl WasapiDeviceMonitor {
    fn close_internal(&mut self) {
        if let Some(stop) = self.stop.take() {
            let _ = stop.send(());
        }
        if let Some(thread) = self.thread.take() {
            let _ = thread.join();
        }
    }
}

#[napi]
impl WasapiDeviceMonitor {
    #[napi]
    pub fn close(&mut self) {
        self.close_internal();
    }
}

impl Drop for WasapiDeviceMonitor {
    fn drop(&mut self) {
        self.close_internal();
    }
}

#[napi(js_name = "createDeviceMonitor")]
pub fn create_device_monitor(env: Env, callback: Function<(), ()>) -> Result<WasapiDeviceMonitor> {
    let pending = Arc::new(AtomicBool::new(false));
    let delivered = pending.clone();
    let notify = callback
        .build_threadsafe_function::<()>()
        .callee_handled::<false>()
        .weak::<true>()
        .max_queue_size::<1>()
        .build_callback(move |_| {
            delivered.store(false, Ordering::Release);
            Ok(())
        })?;
    let (stop, stopped) = mpsc::channel();
    let (ready, opened) = mpsc::sync_channel(1);
    let thread = thread::Builder::new()
        .name("pulsesync-audio-devices".into())
        .spawn(move || {
            let result = (|| -> windows::core::Result<()> {
                let _apartment = devices::Apartment::new()?;
                let enumerator = devices::enumerator()?;
                let notifications: IMMNotificationClient = Notifications { notify, pending }.into();
                // SAFETY: interfaces remain owned by this initialized COM thread until unregister.
                unsafe { enumerator.RegisterEndpointNotificationCallback(&notifications)? };
                let _ = ready.send(Ok(()));
                let _ = stopped.recv();
                // SAFETY: unregister is outside any notification callback and precedes release.
                unsafe { enumerator.UnregisterEndpointNotificationCallback(&notifications)? };
                Ok(())
            })();
            if let Err(error) = result {
                let _ = ready.send(Err(error.code()));
            }
        })
        .map_err(|error| {
            options::runtime_error(
                env,
                &format!("Failed to create WASAPI device monitor thread: {error}"),
            )
        })?;
    match opened.recv() {
        Ok(Ok(())) => Ok(WasapiDeviceMonitor {
            stop: Some(stop),
            thread: Some(thread),
        }),
        result => {
            let _ = thread.join();
            let detail = result
                .ok()
                .and_then(|value| value.err())
                .map(devices::hr_text)
                .unwrap_or_else(|| "device monitor thread exited".into());
            Err(options::runtime_error(
                env,
                &format!("Failed to initialize WASAPI device monitor: {detail}"),
            ))
        }
    }
}
