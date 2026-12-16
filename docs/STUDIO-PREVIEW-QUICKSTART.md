# DD84 Calibration Studio for Windows

**0.38.5 unsigned preview · Windows 11 x64**

Choose the **installer** for a Start menu shortcut or the **portable ZIP** to
run Studio from an extracted folder. Both contain the same program files.
You can use either without Node.js or developer tools.

If you have both files, open the supplied `DD84-release-file-checker.html`.
Select the Setup EXE and ZIP together. The check runs locally. If either
file fails, stop and check that both filenames include **0.38.5** and came
from the same build as the checker. Keep the accompanying SHA-256 files.
A match confirms the file contents only. The preview is unsigned.

## Install with a Start menu shortcut

1. Save your work and close all Studio windows.
2. Open `DD84-Calibration-Studio-0.38.5-Windows-x64-preview-Setup.exe` and follow the setup wizard.
   It installs for your Windows account without requesting administrator access.
3. Open **DD84 Calibration Studio** from Start and confirm **PREVIEW 0.38.5**.

To update this preview later, close Studio and run the newer installer. There is
no automatic updater. Setup refuses to replace a newer installed version or close
a running Studio. The [Windows release handoff](WINDOWS-RELEASE-HANDOFF.md)
lists the upgrade paths tested with sample files.

To remove Studio, use Windows **Settings → Apps → Installed apps**. Saved work
and application data are retained. Store ordinary project files in your own
Documents folder and keep backups.

## Use the portable ZIP

1. Right-click `DD84-Calibration-Studio-0.38.5-Windows-x64-preview.zip` and choose **Extract All** into a new folder.
2. Open **DD84-Calibration-Studio.exe** from that extracted folder.
3. Keep all companion files together. Do not run the app from inside the ZIP.

The portable edition does not add a Start menu shortcut. Avoid running it at the
same time as the installed edition.

## Try the editor without a vehicle

1. Open **Calibration projects → New sample project**. Use the sample only.
2. Change the first MAF value from 10 to 12 and press **Tab**. Check that
   the original value still reads 10. **Shift+Tab** moves back one field.
3. Choose **Save → Save project copy**. Save under a new name in Documents
   and look for **File contents verified**.
4. Use **Open DD84 project** to reopen the copy. Check for an original value
   of 10 and a working value of 12. **Export review draft** saves a separate
   report for review notes.

To change the size of text and controls, use **View size**. Press **Ctrl+0**
to reset the view to 100%.

## Keep a record of saved files before updating

Save each workspace and back up your original files. Open
`DD84-saved-file-checker.html`, leave the baseline field empty and select
your saved JSON or CSV files. Choose **Check selected files**, then **Save
check report**. Keep that baseline report with your backups.

After the update, select the baseline in the first field and reselect the same
JSON or CSV files in the second. Choose **Check selected files** again. If a
file changed unexpectedly, keep both copies and investigate before overwriting
anything.

Studio supports local evidence review and defined calibration drafts. Native
HPT/Holley writing, universal controller definitions, automatic tuning and vehicle
flashing are unavailable in this preview. For recorded logs, use readable
CSV exports. Studio cannot decode native HPL samples.

## If something stops you

Record the Windows version, Studio version, download filename, exact error and
the step that failed. Keep your original tune/log files. Do not attach customer
files automatically when requesting support.

This download is unsigned. If Windows blocks it or shows a security warning,
stop and record the message. Leave Windows protections enabled.
Public signing and clean Windows testing remain open for a final customer release.
