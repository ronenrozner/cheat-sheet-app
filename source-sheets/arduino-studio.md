---
title: Arduino Studio
intro: Keyboard shortcuts used in the Arduino Studio IDE.
tags:
  -
  -
---

## Android Studio Keyboard Shortcuts

### General

| Shortcut | Action | Description |
| --- | --- | --- |
| `Ctrl + S` | Save all | |
| `Ctrl + Alt + Y` | Synchronize | |
| `Alt + Shift + F` | Add to favorites | |
| `Alt + Shift + I` | Inspect current file | Runs the inspection profile that is currently selected on the open file. |
| `Ctrl + `` | Quick switch scheme | One of the bindings that keeps the Control key on macOS. |
| `Ctrl + Alt + S` | Open settings dialog | The Keymap pane for changing shortcuts sits inside this dialog. |
| `Ctrl + Alt + Shift + S` | Open project structure dialog | |

### Search and navigation

| Shortcut | Action | Description |
| --- | --- | --- |
| `Shift, Shift` | Search everything | A double press of Shift rather than a chord; the search covers code as well as menu commands. |
| `Ctrl + Shift + A` | Find action | |
| `Ctrl + N` | Find class | Accepts camel-hump initials, paths and a line number; pressed twice, it also lists classes from outside the project. |
| `Ctrl + Shift + N` | Find file | End the query with a slash to match folders instead of files. |
| `Ctrl + Alt + Shift + N` | Find symbol | Looks up a method or a field by its name. |
| `Ctrl + F` | Find | |
| `F3` | Find next | On macOS the F3 key toggles a bookmark, and the search uses a Command chord. |
| `Shift + F3` | Find previous | |
| `Ctrl + R` | Replace | On macOS the Control version of this chord builds and runs the app, so the modifier matters. |
| `Ctrl + Shift + F` | Find in path | |
| `Ctrl + G` | Go to line | |
| `Ctrl + E` | Recent files | The last accessed file is preselected, and the left column of the popup lists the tool windows. |
| `Ctrl + Shift + E` | Recently edited files | |
| `Ctrl + Shift + Backspace` | Last edit location | |
| `Alt + Right / Alt + Left` | Switch editor tabs | |
| `F4 / Ctrl + Enter` | Jump to source | |
| `Shift + F4` | Open tab in new window | Detaches the editor tab that has focus into its own window. |
| `Ctrl + F4` | Close active editor tab | |

### Code navigation

| Shortcut | Action | Description |
| --- | --- | --- |
| `Ctrl + B / Ctrl + Click` | Go to declaration | In the Layout Editor and the Navigation Editor the keyboard chord opens the XML instead. |
| `Ctrl + Alt + B` | Go to implementations | |
| `Ctrl + U` | Go to supermethod or superclass | |
| `Ctrl + F12` | File structure | Lists the parts of the open file so you can jump straight to one. |
| `Ctrl + H` | Type hierarchy | |
| `Ctrl + Shift + H` | Method hierarchy | |
| `Ctrl + Alt + H` | Call hierarchy | |
| `Ctrl + Q` | Quick documentation | |
| `Ctrl + Shift + I` | Quick definition | |
| `Ctrl + P` | Parameter info | Shows the parameters that the method under the caret accepts. |
| `Alt + F7` | Find usages | Shows every place where the element under the caret is referenced. |
| `F11` | Toggle bookmark | The macOS key is the one that finds the next match on Windows and Linux. |
| `Ctrl + F11` | Toggle bookmark with mnemonic | |
| `Ctrl + [` | Go to code block start | |
| `Ctrl + ]` | Go to code block end | |
| `F2` | Next highlighted error | |
| `Shift + F2` | Previous highlighted error | |

### Code completion and generation

| Shortcut | Action | Description |
| --- | --- | --- |
| `Ctrl + Space` | Basic completion | A second press in a row widens the list to private and non-imported static members. |
| `Ctrl + Shift + Space` | Smart completion | Narrows suggestions by expected type and data flow; pressing it twice adds chained calls. |
| `Ctrl + Shift + Enter` | Complete statement | Fills in whatever the line still lacks, such as closing brackets or braces, and formats it. |
| `Alt + Enter` | Quick fix | Opens the list of intention actions and the fixes on offer. |
| `Alt + Insert` | Generate code | Offers constructors, getters and setters, equals/hashCode and toString, or a new file or class. |
| `Ctrl + O` | Override methods | |
| `Ctrl + I` | Implement methods | |
| `Ctrl + Alt + T` | Surround with | Wraps code in a construct such as if...else or try...catch. |

### Editing

| Shortcut | Action | Description |
| --- | --- | --- |
| `Ctrl + /` | Line comment | A toggle: the same chord removes the comment marker again. |
| `Ctrl + Shift + /` | Block comment | A toggle: pressing it again strips the block comment markers. |
| `Ctrl + D` | Duplicate line or selection | On macOS the Control version of this chord starts a debug session instead. |
| `Ctrl + Y` | Delete line | |
| `Ctrl + W` | Extend selection | Each press widens the selection to the next larger code block. |
| `Ctrl + Shift + W` | Shrink selection | Steps the selection back to the smaller range it had before. |
| `Ctrl + Shift + [` | Select to code block start | |
| `Ctrl + Shift + ]` | Select to code block end | |
| `Ctrl + Delete` | Delete to word end | |
| `Ctrl + Backspace` | Delete to word start | |
| `Ctrl + Alt + L` | Reformat code | |
| `Ctrl + Alt + I` | Auto-indent lines | |
| `Tab` | Indent lines | |
| `Shift + Tab` | Unindent lines | |
| `Ctrl + Alt + O` | Optimize imports | |
| `Ctrl + Shift + J` | Smart line join | |
| `Ctrl + Enter` | Smart line split | |
| `Shift + Enter` | Start new line | |
| `Ctrl + -` | Collapse code block | Folds the block at the caret; in the design editors this chord zooms out instead. |
| `Ctrl + +` | Expand code block | Unfolds the block at the caret; in the design editors this chord zooms in instead. |
| `Ctrl + Shift + -` | Collapse all code blocks | |
| `Ctrl + Shift + +` | Expand all code blocks | |

### Refactoring

| Shortcut | Action | Description |
| --- | --- | --- |
| `F5` | Copy | |
| `F6` | Move | |
| `Alt + Delete` | Safe delete | |
| `Shift + F6` | Rename | |
| `Ctrl + F6` | Change signature | |
| `Ctrl + Alt + N` | Inline | |
| `Ctrl + Alt + M` | Extract method | |
| `Ctrl + Alt + V` | Extract variable | |
| `Ctrl + Alt + F` | Extract field | |
| `Ctrl + Alt + C` | Extract constant | |
| `Ctrl + Alt + P` | Extract parameter | |

### Build, run and debug

| Shortcut | Action | Description |
| --- | --- | --- |
| `Ctrl + F9` | Build | |
| `Shift + F10` | Build and run | The source also gives this chord as the way to open the Run tool window. |
| `Ctrl + F10` | Apply changes, restart activity | |
| `Ctrl + Alt + F10` | Apply code changes | |
| `Shift + F9` | Debug | Listed a second time in the source as the key for the Debug tool window. |
| `F8` | Step over | |
| `F7` | Step into | |
| `Shift + F7` | Smart step into | |
| `Shift + F8` | Step out | |
| `Alt + F9` | Run to cursor | |
| `Alt + F8` | Evaluate expression | |
| `F9` | Resume program | |
| `Ctrl + F8` | Toggle breakpoint | |
| `Ctrl + Shift + F8` | View breakpoints | |

### Version control

| Shortcut | Action | Description |
| --- | --- | --- |
| `Ctrl + K` | Commit project to VCS | |
| `Ctrl + T` | Update project from VCS | |
| `Alt + Shift + C` | View recent changes | |
| `Alt + `` | Open VCS dialog | |

## Tool windows

| Shortcut | Action | Description |
| --- | --- | --- |
| `Alt + 1` | Project tool window | A toggle: the same chord hides the Project window again. |
| `Alt + 6` | Logcat tool window | |
| `Alt + 9` | Version Control tool window | |
| `Ctrl + Shift + F12` | Hide all tool windows | Leaves only the editor on screen; the default keymap table calls this maximizing or minimizing the editor. |
| `Esc` | Return to editor | Moves keyboard focus out of a tool window and back into the code. |
| `Shift + Esc` | Hide active tool window | Hides the tool window that has focus, or the one that had it last. |
| `Ctrl + Tab` | Switch tabs and tool windows | |

## Layout Editor

| Shortcut | Action | Description |
| --- | --- | --- |
| `B` | Toggle Design and Blueprint modes | |
| `O` | Toggle portrait and landscape | |
| `D` | Toggle devices | |
| `R` | Force refresh | |
| `E` | Toggle render errors panel | |
| `Delete / Ctrl + Click` | Delete constraints | |
| `Ctrl + +` | Zoom in | |
| `Ctrl + -` | Zoom out | |
| `Ctrl + 0` | Zoom to fit | |
| `Ctrl + Shift + 1` | Actual size | Printed in the source under View layouts, next to zoom and fit to screen. |
| `Space + Drag` | Pan | Hold the key down, then click and move the pointer across the design surface. |
| `Ctrl + B` | Go to XML | |
| `Ctrl + A` | Select all components | |
| `Shift + Click / Ctrl + Click` | Select multiple components | |

## Navigation Editor

| Shortcut | Action | Description |
| --- | --- | --- |
| `Ctrl + +` | Zoom in on the graph | |
| `Ctrl + -` | Zoom out of the graph | |
| `Ctrl + 0` | Zoom graph to fit | |
| `Space + Drag` | Pan the graph | |
| `Ctrl + B` | Go to graph XML | |
| `E` | Show or hide render errors | |
| `Ctrl + G` | Group into nested graph | Elsewhere this chord is Go to line on Windows and Linux, and Find next on macOS. |
| `Tab / Shift + Tab` | Cycle through destinations | |
| `Ctrl + A` | Select all destinations | |
| `Shift + Click / Ctrl + Click` | Select multiple destinations | |

## Emulator

| Shortcut | Action | Description |
| --- | --- | --- |
| `F1` | Open emulator shortcut help | Standalone emulator window only; when embedded in the IDE, the keys are under Running Devices in the Keymap settings. |
| `Ctrl + M` | Simulate Menu button | |
| `Ctrl + Shift + R` | Open screen recording controls | Shows the Record and Playback tab of the Extended Controls window. |
| `Ctrl + Drag` | Pinch and spread | Holding the modifier shows a two-finger overlay: the mouse is one finger and the second mirrors it across an anchor point. |
| `Ctrl + Arrow keys` | Pan in zoom mode | Works after the Enter zoom mode button has been clicked. |
| `Ctrl + Click` | Tap screen in zoom mode | A plain click zooms in while zoom mode is on, so a tap needs the modifier. |

## AI code assistance

| Shortcut | Action | Description |
| --- | --- | --- |
| `Ctrl + \` | Open Gemini code prompt | Shows a prompt field in the editor; describe the change, press Enter, then review the diff Gemini proposes. |
| `Tab` | Accept AI code suggestion | Gemini completions show as gray italic text, only at the end of a line or on a blank line. |
| `Esc` | Dismiss AI code suggestion | Removes the gray italic completion that Gemini proposed. |
