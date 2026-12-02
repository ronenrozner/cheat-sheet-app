---
title: Audacity
intro: A visual cheat-sheet for the 135 default keyboard shortcuts found in Audacity
tags:
  - audacity
  - audio
  - editing
  - sound
  - recording
---

## Audacity Keyboard Shortcuts

### File

| Shortcut | Action | Description |
| --- | --- | --- |
| `Ctrl + N` | New project | If a project is already open, the new one gets a window of its own. |
| `Ctrl + O` | Open project or audio file | Choosing an audio file rather than a project starts a new project with that file imported. |
| `Ctrl + Shift + I` | Import | Adds audio files to the project that is open instead of starting a separate one. |
| `Ctrl + S` | Save project | The first save of a new project asks whether it should live on the computer or in the cloud. |
| `Ctrl + Shift + E` | Export audio | Opens the Export dialog, which can render the full project, the selection or the loop region. |
| `Ctrl + W` | Close project | Asks about unsaved changes; with a single window open it returns to the home screen. |
| `Ctrl + Q` | Exit | Every open project with unsaved changes asks about saving; Cancel keeps Audacity running. |

### Edit

| Shortcut | Action | Description |
| --- | --- | --- |
| `Ctrl + Z` | Undo | Steps back one edit per press through the history of the whole session. |
| `Ctrl + Shift + Z` | Redo | Available only straight after an undo; making a new edit discards the undone steps. |
| `Ctrl + X` | Cut | Moves the selected audio to the clipboard; the first cut asks whether to leave or close the gap. |
| `Ctrl + C` | Copy | Puts the selected audio on the clipboard and leaves the track as it is. |
| `Ctrl + V` | Paste | Inserts the clipboard contents at the edit cursor. |
| `Ctrl + Alt + V` | Paste over existing clips | |
| `Shift + V` | Paste and push clips | The pushing applies to clips of the selected track only. |
| `Ctrl + Alt + Shift + V` | Paste and keep tracks in sync | |
| `Delete / Backspace` | Delete | Leaves a gap unless you chose to close gaps when Audacity asked on the first delete. |
| `Shift + Delete / Shift + Backspace` | Ripple delete (per track) | Later audio on the same track slides left to fill the hole, each track independently. |
| `Ctrl + Delete / Ctrl + Backspace` | Ripple delete (all tracks) | Later audio on every track moves left together, which keeps the tracks aligned with each other. |
| `Ctrl + Shift + X` | Ripple cut (per track) | Cuts to the clipboard and closes the gap on each track, whatever the default cut behaviour is. |
| `Ctrl + D` | Duplicate | Puts a copy of the selected audio on a new track at the same timeline position. |
| `Ctrl + L` | Silence audio | Empties the selected stretch without changing the clip length, so nothing after it moves. |
| `Ctrl + T` | Trim clip | The opposite of Silence: the selection stays and the remainder of the clip goes. |
| `Ctrl + ,` | Preferences | Opens the settings dialog; on macOS the menu item sits under the application menu. |

### Clips and labels

| Shortcut | Action | Description |
| --- | --- | --- |
| `Ctrl + I` | Split | Cuts at the playhead, or at both edges of a time selection; no audio is removed. |
| `Ctrl + Alt + I` | Split new | |
| `Ctrl + Alt + J` | Split at silences | Silent stretches become the boundaries between the new clips, and no audio is removed. |
| `Ctrl + J` | Join clips | Merges clips into one; selected clips must sit next to each other on a single track. |
| `Ctrl + G` | Group clips | Grouped clips are selected and moved as one unit but keep their own names and positions. |
| `Ctrl + Shift + G` | Ungroup clips | Dissolves the group so each clip can be selected, moved and edited separately again. |
| `F2` | Rename clip or label | Needs exactly one clip or label selected; its name then becomes editable in place. |
| `Ctrl + Shift + P` | Pitch and speed dialog | The dialog shifts a clip in semitones and cents; it is also in the clip's right-click menu. |
| `Alt + Up` | Pitch up | |
| `Alt + Down` | Pitch down | |
| `Ctrl + B` | Add label | Labels the selection, or the cursor position when nothing is selected, and opens the label for naming. |
| `Ctrl + .` | Add label at playback position | |
| `Alt + Right` | Move to next label | |
| `Alt + Left` | Move to previous label | |

### Selection

| Shortcut | Action | Description |
| --- | --- | --- |
| `Ctrl + A` | Select all | Covers the audio on every track for the whole length of the project. |
| `Ctrl + Shift + A` | Select none | |
| `Ctrl + Shift + K` | Select all tracks | Selects the tracks themselves rather than a time range, for track-level operations. |
| `Ctrl + Shift + Y` | Select sync-locked tracks | The transition guide says sync lock gave way to ripple editing in Audacity 4. |
| `[` | Select left of playback position | A dialog asks for a time, and the selection runs from that time up to the playhead. |
| `]` | Select right of playback position | A dialog asks for a time, and the selection starts at the playhead and ends at that time. |
| `Shift + J` | Select track start to cursor | With no track content selected, the selection begins at time zero instead. |
| `Shift + K` | Select cursor to track end | The selection runs from the playback position to where the audio on the selected tracks stops. |
| `Shift + Home` | Selection to start | |
| `Shift + End` | Selection to end | |
| `Shift + Left` | Extend selection left | |
| `Shift + Right` | Extend selection right | |
| `Ctrl + Shift + Right` | Contract selection from left | |
| `Ctrl + Shift + Left` | Contract selection from right | |
| `Alt + ,` | Select previous clip | Belongs to the Audio clips submenu, which the Select menu page lists as not yet enabled. |
| `Alt + .` | Select next clip | The manual describes the Audio clips submenu, home of this command, as greyed out in the Audacity 4 alpha. |
| `Q` | Toggle spectral selection | The Select menu page of the manual marks the Spectral submenu as not yet enabled in the Audacity 4 alpha. |
| `Z` | Cursor to nearest zero crossing | An edit made where the waveform passes through zero avoids the click of a mid-wave cut. |

### View

| Shortcut | Action | Description |
| --- | --- | --- |
| `Ctrl + =` | Zoom in | Each press doubles the zoom level, anchored on the selection centre or the playback position. |
| `Ctrl + -` | Zoom out | Each press halves the zoom level, so more of the timeline is visible. |
| `Ctrl + 2` | Zoom normal | |
| `Ctrl + E` | Zoom to selection | |
| `Ctrl + F` | Zoom to fit project | Shows everything from the start of the timeline to the end of the last clip. |
| `Shift + Z` | Zoom toggle | Flips between two preset levels, picking the one further from the current zoom. |
| `Ctrl + Shift + F` | Fit to height | |
| `Ctrl + Shift + C` | Collapse all tracks | Shrinks every track to its collapsed height so more of them fit on screen. |

### Transport

| Shortcut | Action | Description |
| --- | --- | --- |
| `Space` | Play/Stop | After a stop the playhead goes back to where playback started. |
| `X` | Play/Stop and set cursor | |
| `P` | Play/Pause | Pausing holds the playhead where it is, and a second press carries on from there. |
| `Shift + Space` | Play/Pause from cursor | |
| `Shift + Space` | Play once/Stop | |
| `R` | Record | Records from the playhead into the selected tracks; pressing it again stops the take. |
| `Space` | Stop recording | Ends the take and keeps the captured audio in its track. |
| `Shift + D` | Lead-in recording | Plays the audio just before the playhead, two seconds by default, then records on the selected track. |
| `Shift + T` | Timer record | |
| `L` | Toggle loop region | Switches looping on or off while the region itself stays on the timeline ruler. |
| `Shift + L` | Set loop to selection | Without a time selection it spans the selected clips; with nothing selected the loop is cleared. |
| `I` | Loop region in/out dialog | Opens a dialog for typing the start and end times of the loop. |
| `Alt + Shift + L` | Clear loop region | Removes the loop region from the timeline altogether, where the toggle only switches looping off. |

### Preview playback

| Shortcut | Action | Description |
| --- | --- | --- |
| `B` | Play to selection | |
| `C` | Play cut preview | |
| `1` | Play one second | |
| `Shift + F5` | Play before selection start | |
| `Shift + F6` | Play after selection start | |
| `Shift + F7` | Play before selection end | |
| `Shift + F8` | Play after selection end | |
| `Ctrl + Shift + F5` | Play around selection start | |
| `Ctrl + Shift + F7` | Play around selection end | |
| `U` | Scrub backwards | |
| `I` | Scrub forwards | |

### Cursor and playhead

| Shortcut | Action | Description |
| --- | --- | --- |
| `Left` | Move playhead left | |
| `Right` | Move playhead right | |
| `Left` | Short seek left | |
| `Right` | Short seek right | |
| `Shift + Left` | Long seek left | |
| `Shift + Right` | Long seek right | |
| `,` | Cursor short jump left | |
| `.` | Cursor short jump right | |
| `Shift + ,` | Cursor long jump left | |
| `Shift + .` | Cursor long jump right | |
| `J` | Cursor to track start | |
| `K` | Cursor to track end | |
| `Home` | Cursor to project start | |
| `End` | Cursor to project end | |
| `Ctrl + [` | Skip to selection start | Part of the Skip to submenu, which the manual shows as greyed out in the Audacity 4 alpha. |
| `Ctrl + ]` | Skip to selection end | Moves the playback position without playing; the View page lists Skip to as not yet enabled. |

### Tracks

| Shortcut | Action | Description |
| --- | --- | --- |
| `Ctrl + Shift + N` | New mono track | Adds an empty single-channel track below the existing ones, ready to record or paste into. |
| `Ctrl + Shift + M` | Mix to new track | |
| `Shift + C` | Close focused track | |
| `Shift + M` | Open track menu | |
| `Shift + U` | Mute/unmute focused track | A muted track is not heard during playback; its audio is left unchanged. |
| `Shift + S` | Solo/unsolo focused track | While any track is soloed, only the soloed tracks are heard on playback. |
| `Ctrl + Alt + U` | Mute tracks | |
| `Ctrl + Alt + Shift + U` | Unmute tracks | |
| `Ctrl + U` | Mute all tracks | |
| `Ctrl + Shift + U` | Unmute all tracks | |
| `Shift + G` | Change gain on focused track | |
| `Alt + Shift + Up` | Increase track gain | |
| `Alt + Shift + Down` | Decrease track gain | |
| `Shift + P` | Change pan on focused track | |
| `Alt + Shift + Left` | Pan track left | |
| `Alt + Shift + Right` | Pan track right | |

### Effects and devices

| Shortcut | Action | Description |
| --- | --- | --- |
| `E` | Add track effects | Shows the realtime effects panel for the focused track; a second press hides it. |
| `Alt + Up` | Move realtime effect up | Reorders the stack of a track so that the effect is applied earlier. |
| `Alt + Down` | Move realtime effect down | Effects run from top to bottom of the stack, so this makes the effect process later. |
| `Ctrl + R` | Repeat last effect | Applies the most recently used effect again with the same settings, without opening its window. |
| `Ctrl + Shift + T` | Contrast analyzer | Measures the level difference in decibels between two passages of one track, typically speech and its background. |
| `Shift + H` | Change audio host | |
| `Shift + I` | Change input device | |
| `Shift + O` | Change output device | |
| `Shift + N` | Change input channels | |

### Tools

| Shortcut | Action | Description |
| --- | --- | --- |
| `S` | Split tool | While it is on, clicking a clip splits it at that point; press again to switch it off. |
| `F1` | Select tool | Listed among the defaults, though the transition guide counts it with the tool modes Audacity 4 replaced. |
| `F3` | Draw tool | Per the transition guide, drawing now engages by itself once you zoom in to individual samples. |
| `F6` | Multi tool | The 3-to-4 transition guide names this tool mode among those replaced in Audacity 4. |
| `D` | Next tool | |
| `A` | Previous tool | |

### Track area navigation

| Shortcut | Action | Description |
| --- | --- | --- |
| `Up` | Move to item above | |
| `Down` | Move to item below | |
| `Ctrl + Home` | Go to first track | |
| `Ctrl + End` | Go to last track | |
| `Tab` | Next panel in track area | Tab goes from a track into its header controls and then on to the clips in that track. |
| `Shift + Tab` | Previous panel in track area | |
| `Ctrl + Enter` | Add item to selection | Works on a whole track as well as on an item inside a track. |
| `Shift + Enter` | Select range of tracks | |
| `Shift + Up` | Extend track selection to previous | |
| `Shift + Down` | Extend track selection to next | |
| `Enter` | Toggle focused track | |
| `Numpad Enter` | Toggle focused track (numpad) | |
| `Ctrl + Left` | Move item left | |
| `Ctrl + Right` | Move item right | |
| `Ctrl + Up` | Move item up | |
| `Ctrl + Down` | Move item down | |
| `Shift + Left` | Extend item left | |
| `Shift + Right` | Extend item right | |
| `Ctrl + Shift + Left` | Reduce item left | |
| `Ctrl + Shift + Right` | Reduce item right | |
| `Shift + F10 / Ctrl + Shift + F10` | Open context menu | With a track focused it opens the same menu as the button beside the track name. |

### Interface navigation

| Shortcut | Action | Description |
| --- | --- | --- |
| `F6 / `` | Next section | |
| `Shift + F6 / Shift + `` | Previous section | |
| `Tab` | Next panel | |
| `Shift + Tab` | Previous panel | |
| `Ctrl + Tab` | Next tab | |
| `Ctrl + Shift + Tab` | Previous tab | |
| `Left` | Move left | Once a toolbar has focus, the arrow keys step through its buttons and controls. |
| `Right` | Move right | In a focused toolbar the arrow keys move between its buttons and controls. |
| `Up` | Move up | |
| `Down` | Move down | |
| `Home` | First control | |
| `End` | Last control | |
| `Page Down` | Next row of controls | |
| `Page Up` | Previous row of controls | |
| `Enter` | Activate focused control | On a focused track item it selects that item instead. |
| `Space` | Trigger focused control | |
| `Esc` | Cancel | |
| `Alt + F6` | Next window | |
| `Alt + Shift + F6` | Previous window | |
| `Ctrl + Shift + F6` | Previous frame | |

## Also see

- [Keyboard shortcuts for Audacity](https://manual.audacityteam.org/man/keyboard_shortcut_reference.html)
  _(manual.audacityteam.org)_
