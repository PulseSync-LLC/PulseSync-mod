#![windows_subsystem = "windows"]

mod installer;
mod pipe;
mod raw_input;
mod task;
mod windows;

use ::windows::Win32::System::Com::{
    CoInitializeEx, CoUninitialize, COINIT_APARTMENTTHREADED, COINIT_DISABLE_OLE1DDE,
};
use std::{io, process::ExitCode};
use windows_sys::Win32::System::RemoteDesktop::ProcessIdToSessionId;

fn main() -> io::Result<ExitCode> {
    let user = windows::current_user()?;
    let args: Vec<_> = std::env::args().skip(1).collect();
    if args == ["listen"] {
        let mut session = 0;
        if !user.elevated
            || unsafe { ProcessIdToSessionId(std::process::id(), &mut session) } == 0
            || session == 0
        {
            return Err(io::ErrorKind::PermissionDenied.into());
        }
        raw_input::run(pipe::connect(&user.sid, session)?)?;
        return Ok(ExitCode::SUCCESS);
    }

    unsafe { CoInitializeEx(None, COINIT_APARTMENTTHREADED | COINIT_DISABLE_OLE1DDE).ok()? };
    let result = manage(&user, &args);
    unsafe { CoUninitialize() };
    // ShellExecuteEx does not forward the elevated process's stderr to Electron.
    if user.elevated {
        if let Err(error) = &result {
            if let Some(code) = error.raw_os_error() {
                std::process::exit(code);
            }
        }
    }
    result
}

fn manage(user: &windows::User, args: &[String]) -> io::Result<ExitCode> {
    let (action, params) = args.split_first().ok_or(io::ErrorKind::InvalidInput)?;
    match (action.as_str(), params) {
        ("status" | "start", []) => {}
        ("install" | "uninstall", []) => {
            if !user.elevated {
                return installer::request_elevation(action, &user.sid);
            }
        }
        // The elevated child and legacy callers supply the originating user's SID.
        ("install" | "uninstall", [sid]) => {
            if !user.elevated || *sid != user.sid {
                return Err(io::ErrorKind::PermissionDenied.into());
            }
        }
        _ => return Err(io::ErrorKind::InvalidInput.into()),
    }
    installer::execute(action, &user.sid)?;
    Ok(ExitCode::SUCCESS)
}
