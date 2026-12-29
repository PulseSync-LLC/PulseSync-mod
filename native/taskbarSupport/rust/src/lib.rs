#![cfg(target_os = "windows")]

mod frame_wait;

use napi::bindgen_prelude::*;
use napi_derive::napi;
use std::{mem::size_of, ptr};
use windows_sys::Win32::{
    Foundation::HWND,
    Graphics::{Dwm::DwmSetIconicLivePreviewBitmap, Gdi::*},
};

#[napi(js_name = "waitForFrame")]
pub fn wait_for_frame(delay_ms: f64) -> Result<AsyncTask<frame_wait::FrameWait>> {
    if !delay_ms.is_finite() || !(0.0..=1000.0).contains(&delay_ms) {
        return Err(Error::new(
            Status::InvalidArg,
            "Frame delay must be between 0 and 1000 milliseconds",
        ));
    }
    Ok(AsyncTask::new(frame_wait::FrameWait::new(
        std::time::Duration::from_secs_f64(delay_ms / 1000.0),
    )))
}

// Windows Peek uses a full window snapshot, separate from the taskbar thumbnail.
#[napi(js_name = "setLivePreview")]
pub fn set_live_preview(handle: Buffer, bgra: Buffer, width: u32, height: u32) -> Result<()> {
    let hwnd = usize::from_le_bytes(
        handle
            .as_ref()
            .try_into()
            .map_err(|_| Error::new(Status::InvalidArg, "Expected a native window handle"))?,
    ) as HWND;
    let size = (width as usize)
        .checked_mul(height as usize)
        .and_then(|n| n.checked_mul(4));
    if hwnd.is_null()
        || width == 0
        || height == 0
        || width > i32::MAX as u32 / 4
        || height > i32::MAX as u32
        || size != Some(bgra.len())
    {
        return Err(Error::new(
            Status::InvalidArg,
            "Invalid live preview bitmap",
        ));
    }

    let info = BITMAPINFO {
        bmiHeader: BITMAPINFOHEADER {
            biSize: size_of::<BITMAPINFOHEADER>() as u32,
            biWidth: width as i32,
            biHeight: -(height as i32),
            biPlanes: 1,
            biBitCount: 32,
            biCompression: BI_RGB,
            ..Default::default()
        },
        ..Default::default()
    };
    let mut pixels = ptr::null_mut();
    // SAFETY: the validated dimensions describe a tightly packed, top-down 32-bit DIB.
    let bitmap = unsafe {
        CreateDIBSection(
            ptr::null_mut(),
            &info,
            DIB_RGB_COLORS,
            &mut pixels,
            ptr::null_mut(),
            0,
        )
    };
    if bitmap.is_null() {
        return Err(Error::from_reason(format!(
            "CreateDIBSection failed: {}",
            std::io::Error::last_os_error()
        )));
    }
    // SAFETY: the GDI allocation is independent from the checked input buffer and remains
    // owned here until DWM returns. Release it even if GDI supplied no writable pixels.
    let result = unsafe {
        let status = if pixels.is_null() {
            None
        } else {
            ptr::copy_nonoverlapping(bgra.as_ptr(), pixels.cast(), bgra.len());
            Some(DwmSetIconicLivePreviewBitmap(hwnd, bitmap, ptr::null(), 0))
        };
        DeleteObject(bitmap);
        status
    };
    match result {
        Some(hr) if hr >= 0 => Ok(()),
        Some(hr) => Err(Error::from_reason(format!(
            "DwmSetIconicLivePreviewBitmap failed: {hr:#x}"
        ))),
        None => Err(Error::from_reason(
            "CreateDIBSection returned no pixel data",
        )),
    }
}
