use std::{io, path::Path};
use windows::{
    core::{Interface, BSTR, HSTRING},
    Win32::{
        Foundation::{
            ERROR_FILE_NOT_FOUND, ERROR_PATH_NOT_FOUND, SCHED_E_ALREADY_RUNNING,
            SCHED_E_TASK_NOT_RUNNING, VARIANT_FALSE, VARIANT_TRUE,
        },
        System::{
            Com::{CoCreateInstance, CLSCTX_INPROC_SERVER},
            TaskScheduler::{
                IExecAction, IRegisteredTask, ITaskFolder, ITaskService, TaskScheduler,
                TASK_ACTION_EXEC, TASK_CREATE, TASK_DONT_ADD_PRINCIPAL_ACE,
                TASK_LOGON_INTERACTIVE_TOKEN, TASK_RUNLEVEL_HIGHEST, TASK_STATE_QUEUED,
                TASK_STATE_RUNNING,
            },
            Variant::VARIANT,
        },
    },
};

pub struct HotkeyTask {
    service: ITaskService,
    folder: ITaskFolder,
    name: BSTR,
    existing: Option<IRegisteredTask>,
}

impl HotkeyTask {
    pub fn open(name: &str, helper: &Path) -> io::Result<Self> {
        let name = BSTR::from(name);
        let empty = VARIANT::default();
        unsafe {
            let service: ITaskService =
                CoCreateInstance(&TaskScheduler, None, CLSCTX_INPROC_SERVER)?;
            service.Connect(&empty, &empty, &empty, &empty)?;
            let folder = service.GetFolder(&BSTR::from("\\"))?;
            let existing = match folder.GetTask(&name) {
                Ok(task) => {
                    // Only manage the single, fixed v1 action, including legacy installations.
                    let actions = task.Definition()?.Actions()?;
                    let mut count = 0;
                    actions.Count(&mut count)?;
                    if count != 1 {
                        return Err(io::ErrorKind::InvalidData.into());
                    }
                    let action: IExecAction = actions.get_Item(1)?.cast()?;
                    let mut path = BSTR::new();
                    let mut args = BSTR::new();
                    action.Path(&mut path)?;
                    action.Arguments(&mut args)?;
                    if !path
                        .to_string()
                        .eq_ignore_ascii_case(&helper.to_string_lossy())
                        || args != "listen"
                    {
                        return Err(io::ErrorKind::InvalidData.into());
                    }
                    Some(task)
                }
                Err(e)
                    if e.code() == ERROR_FILE_NOT_FOUND.to_hresult()
                        || e.code() == ERROR_PATH_NOT_FOUND.to_hresult() =>
                {
                    None
                }
                Err(e) => return Err(e.into()),
            };
            Ok(Self {
                service,
                folder,
                name,
                existing,
            })
        }
    }

    pub fn exists(&self) -> bool {
        self.existing.is_some()
    }

    pub fn start(&self) -> io::Result<()> {
        let task = self.existing.as_ref().ok_or(io::ErrorKind::NotFound)?;
        if matches!(
            unsafe { task.State()? },
            TASK_STATE_RUNNING | TASK_STATE_QUEUED
        ) {
            return Ok(());
        }
        match unsafe { task.Run(&VARIANT::default()) } {
            Ok(_) => Ok(()),
            Err(e) if e.code() == SCHED_E_ALREADY_RUNNING => Ok(()),
            Err(e) => Err(e.into()),
        }
    }

    pub fn stop(&self) -> io::Result<()> {
        let Some(task) = &self.existing else {
            return Ok(());
        };
        if unsafe { task.GetInstances(0)?.Count()? } == 0 {
            return Ok(());
        }
        // The listener may exit by itself when Electron closes the pipe.
        match unsafe { task.Stop(0) } {
            Err(e) if e.code() == SCHED_E_TASK_NOT_RUNNING => Ok(()),
            result => result.map_err(Into::into),
        }
    }

    pub fn delete(&self) -> io::Result<()> {
        if self.exists() {
            unsafe { self.folder.DeleteTask(&self.name, 0)? };
        }
        Ok(())
    }

    pub fn register(&self, sid: &str, helper: &Path) -> io::Result<()> {
        let directory = helper.parent().ok_or(io::ErrorKind::InvalidInput)?;
        unsafe {
            let definition = self.service.NewTask(0)?;
            definition
                .RegistrationInfo()?
                .SetDescription(&BSTR::from("PulseSync global keyboard shortcuts"))?;
            let principal = definition.Principal()?;
            principal.SetUserId(&BSTR::from(sid))?;
            principal.SetLogonType(TASK_LOGON_INTERACTIVE_TOKEN)?;
            principal.SetRunLevel(TASK_RUNLEVEL_HIGHEST)?;

            let settings = definition.Settings()?;
            settings.SetAllowDemandStart(VARIANT_TRUE)?;
            settings.SetDisallowStartIfOnBatteries(VARIANT_FALSE)?;
            settings.SetStopIfGoingOnBatteries(VARIANT_FALSE)?;
            settings.SetExecutionTimeLimit(&BSTR::from("PT0S"))?;
            settings.SetHidden(VARIANT_FALSE)?;

            let action: IExecAction = definition.Actions()?.Create(TASK_ACTION_EXEC)?.cast()?;
            action.SetPath(&BSTR::from_wide(&HSTRING::from(helper)))?;
            action.SetArguments(&BSTR::from("listen"))?;
            action.SetWorkingDirectory(&BSTR::from_wide(&HSTRING::from(directory)))?;

            // The filtered user token may read and run the task, never change it.
            let descriptor = format!("O:BAG:BAD:P(A;;GA;;;SY)(A;;GA;;;BA)(A;;GRGX;;;{sid})");
            self.folder.RegisterTaskDefinition(
                &self.name,
                &definition,
                TASK_CREATE.0 | TASK_DONT_ADD_PRINCIPAL_ACE.0,
                &VARIANT::from(sid),
                &VARIANT::default(),
                TASK_LOGON_INTERACTIVE_TOKEN,
                &VARIANT::from(descriptor.as_str()),
            )?;
        }
        Ok(())
    }
}
