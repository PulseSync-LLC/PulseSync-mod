use crate::{
    task::HotkeyTask,
    windows::{check_path, protect_directory, Handle},
};
use std::{
    env,
    ffi::OsString,
    fs,
    io::{self, Write},
    mem::size_of,
    os::windows::ffi::OsStringExt,
    path::{Path, PathBuf},
    process::ExitCode,
    thread,
    time::Duration,
};
use windows::{
    core::{w, HSTRING, PCWSTR},
    Win32::{
        Foundation::{ERROR_CANCELLED, WAIT_OBJECT_0},
        System::{
            Com::{CoCreateGuid, CoTaskMemFree},
            Threading::{GetExitCodeProcess, WaitForSingleObject, INFINITE},
        },
        UI::{
            Shell::{
                FOLDERID_ProgramFiles, SHGetKnownFolderPath, ShellExecuteExW, KF_FLAG_DEFAULT,
                SEE_MASK_NOASYNC, SEE_MASK_NOCLOSEPROCESS, SHELLEXECUTEINFOW,
            },
            WindowsAndMessaging::SW_SHOWNORMAL,
        },
    },
};
use windows_sys::Win32::Foundation::{
    ERROR_ACCESS_DENIED, ERROR_LOCK_VIOLATION, ERROR_SHARING_VIOLATION,
};

pub fn request_elevation(action: &str, sid: &str) -> io::Result<ExitCode> {
    let executable = HSTRING::from(env::current_exe()?.as_path());
    let parameters = HSTRING::from(format!("{action} {sid}"));
    let mut launch = SHELLEXECUTEINFOW {
        cbSize: size_of::<SHELLEXECUTEINFOW>() as u32,
        fMask: SEE_MASK_NOCLOSEPROCESS | SEE_MASK_NOASYNC,
        lpVerb: w!("runas"),
        lpFile: PCWSTR(executable.as_ptr()),
        lpParameters: PCWSTR(parameters.as_ptr()),
        nShow: SW_SHOWNORMAL.0,
        ..Default::default()
    };
    unsafe {
        if let Err(e) = ShellExecuteExW(&mut launch) {
            if e.code() == ERROR_CANCELLED.to_hresult() {
                return Ok(ExitCode::from(100));
            }
            return Err(e.into());
        }
        if launch.hProcess.is_invalid() {
            return Err(io::Error::other("Missing installer process handle"));
        }
        let _process = Handle(launch.hProcess.0);
        if WaitForSingleObject(launch.hProcess, INFINITE) != WAIT_OBJECT_0 {
            return Err(io::Error::last_os_error());
        }
        let mut code = 0;
        GetExitCodeProcess(launch.hProcess, &mut code)?;
        if code != 0 {
            return Err(io::Error::from_raw_os_error(code as i32));
        }
    }
    Ok(ExitCode::SUCCESS)
}

fn program_files() -> io::Result<PathBuf> {
    unsafe {
        let path = SHGetKnownFolderPath(&FOLDERID_ProgramFiles, KF_FLAG_DEFAULT, None)?;
        let directory = OsString::from_wide(path.as_wide());
        CoTaskMemFree(Some(path.0.cast()));
        Ok(directory.into())
    }
}

pub fn execute(action: &str, sid: &str) -> io::Result<()> {
    let name = format!("PulseSync.Hotkeys.v1.{sid}");
    let directory = program_files()?.join(&name);
    let helper = directory.join("pulsesync_hotkeys.exe");
    let task = HotkeyTask::open(&name, &helper)?;
    let has_directory = check_path(&directory, true)?;
    let has_helper = has_directory && check_path(&helper, false)?;
    match action {
        "status" => {
            let state = match (has_helper, task.exists()) {
                (true, true) => "ready",
                (false, false) => "absent",
                _ => "partial",
            };
            writeln!(io::stdout().lock(), "{sid} {state}")
        }
        "start" if has_helper => task.start(),
        "install" => {
            protect_directory(&directory, sid, has_directory)?;
            let result = install(&task, sid, &helper, has_helper);
            if !has_directory && result.is_err() {
                let _ = fs::remove_dir(&directory);
            }
            result
        }
        "uninstall" => {
            task.stop()?;
            if has_helper {
                retry_busy_file(|| fs::remove_file(&helper))?;
            }
            task.delete()?;
            if has_directory {
                fs::remove_dir(&directory)?;
            }
            Ok(())
        }
        _ => Err(io::ErrorKind::InvalidInput.into()),
    }
}

fn install(task: &HotkeyTask, sid: &str, helper: &Path, has_helper: bool) -> io::Result<()> {
    let stage = helper.with_file_name(format!("{:?}.tmp", unsafe { CoCreateGuid()? }));
    let mut source = fs::File::open(env::current_exe()?)?;
    // Create a new file under the protected directory so it inherits the destination ACL.
    let mut file = fs::File::create_new(&stage)?;
    let result = (|| {
        io::copy(&mut source, &mut file)?;
        file.sync_all()?;
        drop(file);
        task.stop()?;
        retry_busy_file(|| fs::rename(&stage, helper))?;
        // A validated v1 task already points to this exact path and action.
        if task.exists() {
            return Ok(());
        }
        if let Err(error) = task.register(sid, helper) {
            if !has_helper {
                let _ = fs::remove_file(helper);
            }
            return Err(error);
        }
        Ok(())
    })();
    if result.is_err() {
        let _ = fs::remove_file(stage);
    }
    result
}

fn retry_busy_file(mut operation: impl FnMut() -> io::Result<()>) -> io::Result<()> {
    for _ in 0..10 {
        match operation() {
            Err(e)
                if matches!(
                    e.raw_os_error().map(|code| code as u32),
                    Some(ERROR_ACCESS_DENIED | ERROR_SHARING_VIOLATION | ERROR_LOCK_VIOLATION)
                ) =>
            {
                thread::sleep(Duration::from_millis(100));
            }
            result => return result,
        }
    }
    operation()
}
