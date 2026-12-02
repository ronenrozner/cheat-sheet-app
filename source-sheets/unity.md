---
title: Unity 3D
intro: Keyboard shortcuts found in Unity 3D
tags:
  -
  -
---

## Unity Keyboard Shortcuts

### Scene view navigation

| Shortcut | Action | Description |
| --- | --- | --- |
| `F` | Frame Selected | Press with the pointer over the Scene view; if the GameObject is already selected, F zooms in to its pivot point. |
| `Shift + F` | Lock View to Selected | Keeps the Scene view following the GameObject while it moves. |
| `Up / Down` | Walk forward or back | Moves the Scene Camera along the line of sight, as if walking through the scene. |
| `Left / Right` | Step sideways | With the arrow keys you move through the scene as if walking; these two pan the view. |
| `Shift + Arrow keys` | Walk faster | Speeds up arrow-key movement for as long as Shift stays down. |
| `Alt + Click + Drag` | Orbit | Turns the camera around the current pivot point; not available in 2D mode. |
| `Middle-click + Drag` | Pan | Works with any transform tool selected when the mouse has three buttons. |
| `Ctrl + Alt + Click + Drag` | Pan without a middle button | For a two-button mouse or trackpad; the Mac column is for a one-button mouse or trackpad. |
| `Scroll` | Zoom | On a Mac trackpad a two-finger swipe zooms the same way. |
| `Alt + Right-click + Drag` | Zoom by dragging | Unity lists the Mac chord for a one-button mouse or trackpad, where a left-click replaces the right-click. |
| `Right-click + Drag` | Look around in Flythrough mode | Holding the right mouse button enters Flythrough mode, which is designed for Perspective views; the mouse then moves the view. |
| `W / S` | Fly forward or backward | Only while the right mouse button is held; otherwise W selects the Move tool. |
| `A / D` | Fly left or right | Strafes the camera sideways during Flythrough. |
| `Q / E` | Fly down or up | Q lowers and E raises the camera while flying; outside Flythrough the same keys pick tools. |
| `Shift` | Fly faster | Hold it together with the movement keys in Flythrough mode. |
| `Scroll` | Change fly speed | Adjusts camera speed only while moving in Flythrough mode; a trackpad uses a two-finger drag. |
| `Right-click` | Scene view context menu | Its entries depend on the selection and on the active tool context. |

### Scene tools

| Shortcut | Action | Description |
| --- | --- | --- |
| `Q` | View tool | With it active a plain drag pans, Alt-drag orbits and Alt-right-drag zooms. |
| `W` | Move tool | Shows the Move gizmo on the selected GameObject. |
| `E` | Rotate tool | Shows the wireframe-sphere Rotate gizmo around the selection. |
| `R` | Scale tool | Rescales on all axes from the centre cube, or one axis at a time. |
| `T` | Rect tool | The manual lists this key as the RectTransform mode. |
| `Y` | Transform tool | Combines the Move, Rotate and Scale gizmos in one handle. |
| `Z` | Toggle Pivot Position | Switches the tool handle position between Pivot and Center. |
| `X` | Toggle Pivot Orientation | Switches the tool handle rotation between Local and Global. |
| `G` | Cycle Tool Modes | Steps to the next tool context; does nothing when the project has only one. |
| `S` | Show Tool Settings | Pops up the Tool Settings overlay at the pointer in the Scene view. |
| ``` | Show Overlay Menu | Opens the Overlays menu at the cursor so overlays can be shown or hidden. |
| `Shift + `` | Toggle All Overlays | Turns every overlay of the window off or back on. |
| `Shift + Space` | Maximize View | Acts on the window under the mouse pointer. |

### Snapping and grid

| Shortcut | Action | Description |
| --- | --- | --- |
| `V` | Vertex snapping | Hold with the Move tool active, then drag one mesh vertex onto a vertex of another mesh. |
| `Shift + V` | Toggle vertex snapping | Leaves vertex snapping switched on without keeping V held. |
| `Ctrl` | Snap by increments | Hold while dragging a transform gizmo when auto-snapping is off. |
| `Ctrl + Shift` | Surface snapping | With the Move tool, hold while dragging the handle onto another GameObject that has a Collider. |
| `Ctrl + Shift` | Look-at rotation | With the Rotate handle selected, point at a collider surface to turn the GameObject toward it. |
| `\` | Toggle grid snapping | A Scene view shortcut from the Grid and Snap category. |
| `Ctrl + ]` | Increase Grid Size | Paired with Ctrl + [, which makes the grid size smaller again. |
| `Ctrl + [` | Decrease Grid Size | One of the three default grid shortcuts the manual lists for the Scene view. |
| `Ctrl + \` | Push to Grid | Unity also names this command Align Selection to Grid. |

### Selection

| Shortcut | Action | Description |
| --- | --- | --- |
| `Ctrl + A` | Select All | An Edit command in the 2018.4 key table; in the Project window it takes every visible item. |
| `Shift` | Add to selection | Hold while selecting GameObjects in the Scene view; Shift on an already selected one makes it the active object. |
| `Ctrl` | Add or remove from selection | Hold while selecting a GameObject to toggle whether it belongs to the selection. |
| `Ctrl + Right-click` | Selection piercing menu | Lists every GameObject under the pointer so an overlapped one can be chosen. |
| `Ctrl + Shift + Right-click` | Add from piercing menu | The GameObject picked in the menu joins the existing selection. |
| `Shift + D` | Deselect All | |
| `Shift + C` | Select Children | |
| `Ctrl + Shift + R` | Select Prefab Root | |
| `Ctrl + I` | Invert Selection | |

### Scene view display

| Shortcut | Action | Description |
| --- | --- | --- |
| `H` | Toggle visibility | Hides or shows the selected GameObjects and their children in the Scene view. |
| `Alt + Click` | Toggle visibility of one GameObject | Click the visibility icon in the Hierarchy this way to leave the children unchanged. |
| `Shift + H` | Isolate selection | Enters the Isolation view, where everything except the selection is hidden; press again to leave. |
| `L` | Toggle pickability | Decides whether the selected GameObject and its children can be picked in the Scene view. |
| `2` | Toggle 2D Mode | |
| `Alt + 1` | Wireframe draw mode | One of four Scene view Render Mode keys, Alt + 1 to Alt + 4. |
| `Alt + 2` | Shaded Wireframe draw mode | |
| `Alt + 3` | Unlit draw mode | |
| `Alt + 4` | Shaded draw mode | |

### Saved selections

| Shortcut | Action | Description |
| --- | --- | --- |
| `Ctrl + Alt + 1` | Save Selection 1 | Stores the current selection in slot 1; Ctrl + Shift + 1 brings it back. |
| `Ctrl + Alt + 2` | Save Selection 2 | Stores the current selection in slot 2; Ctrl + Shift + 2 brings it back. |
| `Ctrl + Alt + 3` | Save Selection 3 | Stores the current selection in slot 3; Ctrl + Shift + 3 brings it back. |
| `Ctrl + Alt + 4` | Save Selection 4 | Stores the current selection in slot 4; Ctrl + Shift + 4 brings it back. |
| `Ctrl + Alt + 5` | Save Selection 5 | Stores the current selection in slot 5; Ctrl + Shift + 5 brings it back. |
| `Ctrl + Alt + 6` | Save Selection 6 | Stores the current selection in slot 6; Ctrl + Shift + 6 brings it back. |
| `Ctrl + Alt + 7` | Save Selection 7 | Stores the current selection in slot 7; Ctrl + Shift + 7 brings it back. |
| `Ctrl + Alt + 8` | Save Selection 8 | Stores the current selection in slot 8; Ctrl + Shift + 8 brings it back. |
| `Ctrl + Alt + 9` | Save Selection 9 | Stores the current selection in slot 9; Ctrl + Shift + 9 brings it back. |
| `Ctrl + Shift + 1` | Load Selection 1 | Selects again whatever was stored in slot 1 with Ctrl + Alt + 1. |
| `Ctrl + Shift + 2` | Load Selection 2 | Selects again whatever was stored in slot 2 with Ctrl + Alt + 2. |
| `Ctrl + Shift + 3` | Load Selection 3 | Selects again whatever was stored in slot 3 with Ctrl + Alt + 3. |
| `Ctrl + Shift + 4` | Load Selection 4 | Selects again whatever was stored in slot 4 with Ctrl + Alt + 4. |
| `Ctrl + Shift + 5` | Load Selection 5 | Selects again whatever was stored in slot 5 with Ctrl + Alt + 5. |
| `Ctrl + Shift + 6` | Load Selection 6 | Selects again whatever was stored in slot 6 with Ctrl + Alt + 6. |
| `Ctrl + Shift + 7` | Load Selection 7 | Selects again whatever was stored in slot 7 with Ctrl + Alt + 7. |
| `Ctrl + Shift + 8` | Load Selection 8 | Selects again whatever was stored in slot 8 with Ctrl + Alt + 8. |
| `Ctrl + Shift + 9` | Load Selection 9 | Selects again whatever was stored in slot 9 with Ctrl + Alt + 9. |

### GameObject

| Shortcut | Action | Description |
| --- | --- | --- |
| `Ctrl + Shift + N` | Create Empty | Adds an empty GameObject to the scene. |
| `Alt + Shift + N` | Create Empty Child | The new empty GameObject becomes a child of the selected one. |
| `Ctrl + Shift + G` | Create Empty Parent | Wraps the selected GameObjects in a new parent GameObject. |
| `Ctrl + D` | Duplicate | Copies the selected GameObject in place. |
| `Ctrl + Shift + V` | Paste as Child | After Cut or Copy, pastes under the GameObject selected as the intended parent. |
| `Ctrl + Alt + F` | Move To View | A GameObject menu command, listed next to Align With View. |
| `Ctrl + Shift + F` | Align With View | GameObject menu command that pairs with Move To View on Ctrl + Alt + F. |
| `Ctrl + =` | Set as first sibling | |
| `Ctrl + -` | Set as last sibling | |
| `Alt + Shift + A` | Toggle Active State | |
| `P` | Edit prefab in context | With a prefab instance selected in the Hierarchy, opens its prefab asset for editing. |
| `Ctrl + Drag` | Replace prefab by dragging | Drop a prefab asset from the Project window on an instance, then choose Replace in the menu that appears. |
| `Alt + Click` | Expand all descendants | Click the foldout arrow of a parent in the Hierarchy this way to open its whole tree. |

### Editing

| Shortcut | Action | Description |
| --- | --- | --- |
| `Ctrl + Z` | Undo | A global shortcut: it works whichever window is open or tool is active. |
| `Ctrl + Y` | Redo | The Mac binding is a different chord, not Ctrl swapped for Cmd. |
| `Ctrl + X` | Cut | |
| `Ctrl + C` | Copy | |
| `Ctrl + V` | Paste | |
| `Shift + Delete` | Delete | The Shortcuts window lists this command as Delete Current Selection. |
| `Ctrl + N` | New Scene | By default this opens the New Scene dialog, where a scene template is chosen. |
| `Ctrl + S` | Save Scene | Saves the scene that is currently being worked on. |
| `Ctrl + R` | Refresh | Listed with the Assets menu commands. |
| `Alt + Drag` | Add scene without loading | Drag a scene asset into the Hierarchy window this way; it can be loaded later. |

### Playback

| Shortcut | Action | Description |
| --- | --- | --- |
| `Ctrl + P` | Play | Listed under Edit in the 2018.4 key table, next to Pause and Step. |
| `Ctrl + Shift + P` | Pause | An Edit command of the 2018.4 key table; it adds Shift to the Play chord. |
| `Ctrl + Alt + P` | Step | An Edit command of the 2018.4 key table; it adds Alt to the Play chord. |
| `,` | Play particle preview | Works while a Particle System is being inspected. |
| `.` | Stop particle preview | |
| `/` | Restart particle preview | |
| `M` | Step particle preview forward | A clutch command: it acts while the key is held down. |
| `N` | Step particle preview in reverse | Hold the key; releasing it ends the reverse scrub. |
| `,` | Play trail preview | Applies while a Trail Renderer is being inspected. |
| `.` | Stop trail preview | |
| `/` | Restart trail preview | |
| `Alt + P` | Preview Audio Random Container | Starts or stops the playlist in the Audio Random Container window. |

### Windows

| Shortcut | Action | Description |
| --- | --- | --- |
| `Ctrl + 1` | Scene | Opens the Scene view (Window > General). |
| `Ctrl + 2` | Game | Opens the Game view (Window > General). |
| `Ctrl + 3` | Inspector | Opens the Inspector window from Window > General. |
| `Ctrl + 4` | Hierarchy | Opens the Hierarchy window from Window > General. |
| `Ctrl + 5` | Project | Opens the Project window if it is closed or cannot be found. |
| `Ctrl + 6` | Animation | Opens the Animation window (Window > Animation). |
| `Ctrl + 7` | Profiler | Opens the Profiler from Window > Analysis. |
| `Ctrl + 8` | Audio Mixer | Opens the Audio Mixer window; its menu entry is under Window > Audio. |
| `Ctrl + 9` | Lighting | Opens the Lighting window, found under Window > Rendering. |
| `Ctrl + 0` | Services | Opens the Services window from Window > Package Management. |
| `Ctrl + Shift + C` | Console | Opens the Console window from Window > General. |
| `Ctrl + U` | Undo History | Opens the Undo History window, a Window > General entry. |
| `Alt + P` | Properties | Opens a focused Inspector for the items selected in the Hierarchy or Project window. |
| `Ctrl + K` | Search All | Launches the Search window; Edit > Search > Search All is the menu route. |

### Project window

| Shortcut | Action | Description |
| --- | --- | --- |
| `F` | Frame selected asset | Shows the selected asset inside the folder that contains it. |
| `Tab` | Switch column focus | Moves focus from one column to the other in the two-column layout. |
| `Ctrl + F` | Focus search field | Puts the cursor in the search box of the Project window. |
| `Ctrl + A` | Select all listed items | Covers the items currently visible in the Project window list. |
| `Ctrl + D` | Duplicate assets | |
| `Delete` | Delete | Asks for confirmation first; Unity marks this row as Windows. |
| `Shift + Delete` | Delete without dialog | Removes the selected assets with no confirmation prompt. |
| `F2` | Rename | Starts renaming the selected item in place. |
| `Enter` | Open selected assets | On a Mac, Enter renames instead, so opening uses Cmd + Down. |
| `Backspace` | Go to parent folder | Works in the two-column layout of the Project window. |
| `Right` | Expand item | In tree views and search results; on an expanded item it moves to the first child. |
| `Left` | Collapse item | In tree views and search results; on a collapsed item it moves to the parent. |
| `Alt + Right` | Expand previewed item | For the layout that shows assets as previews. |
| `Alt + Left` | Collapse previewed item | Counterpart of Alt + Right for assets shown as previews. |
| `Alt + Click` | Expand folder recursively | Click the small triangle of a folder this way to open or close every nested folder. |

### Search window

| Shortcut | Action | Description |
| --- | --- | --- |
| `Tab` | Autocomplete query | In a textual query it offers filters, tokens and earlier searches. |
| `Enter` | Run default action | Each type of result has its own default action. |
| `Alt + Enter` | Run secondary action | Acts on the selected result without opening its context menu. |
| `F1` | Toggle Query Builder Mode | |
| `F3` | Toggle Saved Searches Panel | |
| `F4` | Toggle Inspector Panel | |
| `F5` | Refresh search | |

### Animation window

| Shortcut | Action | Description |
| --- | --- | --- |
| `Space` | Play Animation | |
| `.` | Next Frame | Moves the playback head one frame or second later. |
| `,` | Previous Frame | Moves the playback head one frame or second earlier. |
| `Alt + .` | Next Keyframe | Jumps the playback head to the keyframe that follows. |
| `Alt + ,` | Previous Keyframe | Jumps the playback head back to the keyframe before it. |
| `Shift + ,` | First Keyframe | |
| `Shift + .` | Last Keyframe | |
| `K` | Key Selected | The manual labels it Key all animated: all animated properties get a keyframe at the playback head. |
| `Shift + K` | Key Modified | Keyframes just the properties that were changed at the playback head. |
| `C` | Show Curves | |
| `F` | Frame selected keyframes | Zooms the view to the keyframes that are selected. |
| `A` | Frame All | Rescales the window to show every keyframe of the clip, whatever is selected. |
| `A` | Frame all curves | The same key in the separate Curve Editor window. |

### Terrain tools

| Shortcut | Action | Description |
| --- | --- | --- |
| `F1` | Raise or Lower Terrain | F1 to F8 switch between the eight Terrain painting tools. |
| `F2` | Set Height | |
| `F3` | Smooth Height | |
| `F4` | Paint Texture | |
| `F5` | Tree Brush | |
| `F6` | Detail Brush | |
| `F7` | Stamp Terrain | |
| `F8` | Paint Holes | |
| `,` | Previous Brush | Cycles backwards through the available Brushes. |
| `.` | Next Brush | |
| `Shift + ,` | Previous Detail | Steps back through the objects available for trees, textures and details. |
| `Shift + .` | Next Detail | |
| `]` | Grow Brush Size | A clutch command, so it acts for as long as the key stays down. |
| `[` | Shrink Brush Size | |
| `=` | Increase Brush Opacity | |
| `-` | Decrease Brush Opacity | |
| `F` | Frame Terrain under cursor | Because Terrains are large, F jumps to the spot under the cursor rather than framing the whole object. |

### Tile Palette

| Shortcut | Action | Description |
| --- | --- | --- |
| `S` | Select tool | Click and drag to select several tiles. |
| `M` | Move tool | Moves tiles that were first chosen with the Select tool. |
| `B` | Paint tool | Paints the tile chosen on the tile palette into the Scene view. |
| `U` | Box Fill tool | Drag in the Scene view to paint a rectangle of tiles. |
| `I` | Pick tool | Takes a tile from the palette or the Scene view and then switches to Paint. |
| `D` | Eraser tool | Removes tiles in the Scene view. |
| `G` | Flood Fill tool | Fills a blank region, or one made of identical tiles, with a single tile. |
| `[` | Rotate Counter-Clockwise | Turns the current Paint tool tile by 90 degrees. |
| `]` | Rotate Clockwise | Turns the current Paint tool tile by 90 degrees the other way. |
| `Shift + [` | Flip X | Mirrors the current Paint tool tile on the x-axis. |
| `Shift + ]` | Flip Y | Mirrors the current Paint tool tile on the y-axis. |
| `-` | Increase tile z value | Needs Lock Z Position switched off. |
| `=` | Decrease tile z value | Like the key for increasing, it needs Lock Z Position off. |
| `Shift + B` | Next brush | Steps forward through the Brush dropdown of the Tile Palette. |
| `Shift + Alt + B` | Previous brush | Steps backward through the same Brush dropdown. |
| `Ctrl` | Pick tile from Scene view | Hold while selecting a tile on the tilemap to use it as the active brush. |
| `Delete` | Delete selected tile | Erases a tile that was chosen with the Select tool. |

### Other editor windows

| Shortcut | Action | Description |
| --- | --- | --- |
| `F` | Focus Profiler sample | In the CPU Usage module; with nothing selected it returns to the default zoom level. |
| `A` | Reset Profiler zoom | Makes the whole frame time visible in the Timeline view. |
| `Arrow keys` | Step between Profiler frames | An alternative to the transport controls in the Profiler toolbar. |
| `F` | Zoom to selected Animator states | Select one or several states first, by clicking or dragging a box around them. |
| `A` | Fit all Animator states | Keeps the selection, so F returns to the selected states. |
| `Alt + Drag` | Pan Animator Controller view | Dragging with the middle mouse button does the same. |
| `F` | Frame Selected in UI Builder | |
| `Ctrl + A` | Select all packages | Selects every item of the Package Manager list. |
| `Ctrl + Drag` | Move toolbar control | Drag a control of the main toolbar to a new place without entering Edit Mode. |

## Also see

- [Keyboard shortcuts for Unity 3D](https://docs.unity3d.com/2018.1/Documentation/Manual/UnityHotkeys.html)
  _(docs.unity3d.com)_
