---
title: Blender
intro: A visual cheat-sheet for the keyboard shortcuts found in Blender
tags:
  -
  -
---

## Blender Keyboard Shortcuts

### View

| Shortcut | Action | Description |
| --- | --- | --- |
| `Middle-click` | Orbit view | Hold the button and move the mouse; the view turns about its point of interest. |
| `Shift + Middle-click` | Pan view | Drag to slide the view sideways or up and down without turning it. |
| `Ctrl + Middle-click / Scroll` | Zoom view | Roll the wheel, or drag with Ctrl held, to move toward or away from the point of interest. |
| `Numpad + / Numpad -` | Zoom in steps | One press is one fixed zoom step, in or out. |
| `Ctrl + Shift + Middle-click` | Dolly view | Drag up or down to push the point of interest forward when zooming cannot get any closer. |
| `Alt + Middle-click` | Snap view to an axis | Drag in a direction to jump to that axis view; a click without dragging makes that spot the orbit center. |
| `Shift + Scroll` | Pan view with the wheel | Rolling up or down pans vertically; a wheel that tilts sideways pans horizontally. |
| `Numpad 8 / Numpad 2` | Orbit up or down in steps | Changes the viewing angle by a fixed amount per press. |
| `Numpad 4 / Numpad 6` | Orbit left or right in steps | |
| `Numpad 9` | Switch to opposite side | Turns the view 180° around the Z axis. |
| `Shift + Numpad 4 / Shift + Numpad 6` | Roll view | Tilts the view about the line of sight, 15° per press unless the preference is changed. |
| `Ctrl + Numpad 8 / Ctrl + Numpad 2` | Pan up or down in steps | |
| `Ctrl + Numpad 4 / Ctrl + Numpad 6` | Pan left or right in steps | |
| `Shift + B` | Zoom Region | Drag a rectangle with the left button to zoom in on it; dragging with the middle button zooms out. |
| `Home` | Frame All | Fits every object of the scene into the view. |
| `Numpad .` | Frame Selected | Moves and zooms the view until the selected items fill it. |
| `Shift + C` | Center cursor, frame all | Sends the 3D Cursor to the world origin, then fits the whole scene in view. |
| `Numpad 7` | Top view | Ctrl with the same key gives the bottom view. |
| `Numpad 1` | Front view | Ctrl with the same key gives the back view. |
| `Numpad 3` | Right view | Ctrl with the same key gives the left view. |
| `Ctrl + Numpad 7` | Bottom view | |
| `Ctrl + Numpad 1` | Back view | |
| `Ctrl + Numpad 3` | Left view | |
| `Shift + Numpad 1 / Shift + Numpad 3 / Shift + Numpad 7` | Align view to a local axis | Uses an axis of the selected item instead of a world axis, for example to face a mesh face head-on. |
| `Numpad 5` | Perspective/Orthographic | Switches the viewport between the two projections; renders are not affected. |
| `Numpad 0` | Camera view | The viewport then shows the scene as the active camera sees it. |
| `Ctrl + Numpad 0` | Set active camera | The active object becomes the scene camera and the view switches to it; Object Mode only. |
| `Ctrl + Alt + Numpad 0` | Align camera to view | Moves and turns the active camera so it matches what the viewport shows. |
| `Home` | Frame Camera Bounds | In camera view, centers the camera frame and fits it inside the area. |
| `Numpad / / /` | Toggle Local View | Shows only the selected objects in this viewport; press again for the global view. |
| `Alt + Numpad / / Alt + /` | Remove from Local View | Takes the selected objects out of the local view; removing the last one returns to the global view. |
| `Alt + B` | Clipping Region | Drag a rectangle; only geometry inside that volume stays visible. Press again to clear it. |
| `Ctrl + B` | Render Region | Drag a rectangle to limit rendering to that part of the view. |
| `Ctrl + Alt + B` | Clear Render Region | Removes the rectangle set with the mark shortcut. |
| `Ctrl + Alt + Q` | Toggle Quad View | Splits the viewport into top, front and right orthographic views plus one perspective view. |
| ``` | Navigation pie menu | Offers the viewpoints in a pie, handy on keyboards without a numeric keypad. |
| `Shift + `` | Fly/Walk Navigation | Starts whichever first-person method is set as preferred in the Preferences. |

### Walk and fly navigation

| Shortcut | Action | Description |
| --- | --- | --- |
| `W / Up` | Walk forward | Mouse movement steers where you look while the keys move you. |
| `S / Down` | Walk backward | |
| `A / Left` | Strafe left | |
| `D / Right` | Strafe right | |
| `E` | Move up (global) | Available only while Gravity is off. |
| `Q` | Move down (global) | Like the upward key, it works only with Gravity off. |
| `R` | Move up (local) | Follows the view's own up axis; Gravity must be off. |
| `F` | Move down (local) | Follows the view's own down axis; Gravity must be off. |
| `Space` | Teleport to the crosshair | Jumps to the spot you are aiming at; the Camera Height preference sets how high you land. |
| `Scroll` | Increase walk speed | Roll the wheel up; the plus key of the numeric keypad does the same. |
| `Scroll / Numpad -` | Decrease walk speed | Roll the wheel down or press the numpad key. |
| `Shift` | Walk faster while held | |
| `Alt` | Walk slower while held | |
| `V` | Jump | Works only while Gravity is on. |
| `Tab` | Toggle Gravity | With Gravity on you can jump; with it off the four up and down keys work. |
| `Z` | Level the view | Smoothly rolls a tilted view back upright. |
| `.` | Raise jump height | |
| `,` | Lower jump height | |
| `Esc` | Cancel walk or fly | Returns the view to where it started; a right-click does the same. |
| `W / Up` | Fly: accelerate forward | The pointer outside the safe-zone rectangle steers the view. |
| `S / Down` | Fly: accelerate backward | |
| `A / Left` | Fly: accelerate left | |
| `D / Right` | Fly: accelerate right | |
| `E` | Fly: accelerate upward | |
| `Q` | Fly: accelerate downward | |
| `Scroll` | Fly: increase acceleration | Roll the wheel up, or use the numpad plus key; from a standstill it starts you forward. |
| `Scroll / Numpad -` | Fly: decrease acceleration | Rolling down from a standstill starts you moving backward. |
| `Alt` | Fly: slow to a stop | The view keeps losing speed while the key is down and finally stops. |
| `Ctrl` | Fly: lock flight direction | While held, looking around no longer changes where you fly, so you can pass an object and keep watching it. |
| `X` | Fly: toggle X axis correction | When on, the view pitches smoothly toward the horizon while the pointer is in the safe zone. |
| `Z` | Fly: toggle Z axis correction | When on, the view rolls smoothly back to upright. |
| `Click / Space` | Fly: keep view and exit | Ends fly navigation at the current position. |

### Selection

| Shortcut | Action | Description |
| --- | --- | --- |
| `Click` | Select | Picks the item under the pointer and drops the previous selection; left-click select is the default. |
| `Shift + Click` | Add to or remove from selection | Toggles one item and leaves the others as they are. |
| `Ctrl` | Select by Origin | Hold while selecting in the 3D Viewport; objects are then picked by their origin point, not their geometry. |
| `Alt` | Selection Menu | Hold while selecting where several objects overlap; a list lets you choose which one you meant. |
| `A` | Select All | Works alike in the 3D Viewport, the UV Editor, the Graph Editor and other editors. |
| `Alt + A / A, A` | Deselect all | A quick double-tap of A does the same. |
| `Ctrl + I` | Invert Selection | Selected items become unselected and unselected ones selected. |
| `B` | Box Select | Drag a box; what it touches is added to the selection, or removed if you hold Shift or drag with the middle button. |
| `C` | Circle Select | Paint over items with a circle, scrolling to resize it; it stays active until Esc, Enter or a right-click. |
| `Ctrl + Right-click` | Lasso Select | Drag a freehand outline to add what is inside; hold Shift as well to take it out of the selection. |
| `W` | Cycle selection tools | Each press moves on to the next Toolbar tool, such as Select Box and Select Circle. |
| `Shift + Drag` | Extend with a selection tool | With Select Box, Select Circle or Select Lasso active, adds what the drag covers. |
| `Ctrl + Drag` | Subtract with a selection tool | With a Toolbar selection tool active, removes what the drag covers. |
| `Space` | Move the selection shape | Hold while dragging a box or lasso to shift it around before releasing. |
| `Ctrl + Numpad +` | Select More (object hierarchy) | In Object Mode, grows the selection one step up and down the parent and child hierarchy. |
| `Ctrl + Numpad -` | Select Less (object hierarchy) | In Object Mode, deselects the objects at the ends of the parent and child chain. |
| `Shift + G` | Select Grouped | Picks objects related to the active one: its children, siblings, same type, same collection and more. |
| `Shift + L` | Select Linked | Picks the objects that share a data-block with the active one, such as object data or a material. |

### Object editing

| Shortcut | Action | Description |
| --- | --- | --- |
| `Shift + A` | Add | Opens the menu of object types to create: mesh, curve, surface, metaball and others. |
| `G` | Move | The selection follows the pointer until you click to confirm. |
| `R` | Rotate | Turns the selection around the pivot point; the angle is printed in the viewport header. |
| `R, R` | Trackball rotation | A second press of R switches to free rotation, which cannot be locked to an axis. |
| `S` | Scale | Moving the pointer away from the pivot point enlarges the selection; moving toward it shrinks it. |
| `Alt + G` | Clear Location | Sends the selected objects back to coordinates 0, 0, 0. |
| `Alt + R` | Clear Rotation | Resets the angle to zero on every axis. |
| `Alt + S` | Clear Scale | Returns the size factor to 1 on all three axes. |
| `Ctrl + A` | Apply | Opens the Apply menu, which moves location, rotation or scale into the object data. |
| `Shift + D` | Duplicate Objects | Makes a copy in place and starts a move at once; the mesh is copied while materials stay shared. |
| `Alt + D` | Duplicate Linked | The new object shares all its data with the original, so editing one mesh changes both. |
| `Ctrl + J` | Join | Merges the selected objects into the active one; all must be of the same type. |
| `X` | Delete | Asks for confirmation before the selected item is removed. |
| `Delete` | Delete without confirmation | Removes the selected item at once, with no dialog. |
| `Shift + X / Shift + Delete` | Delete Globally | Removes the objects from every scene and from anything else that uses them. |
| `Ctrl + P` | Set parent | Select the children first and the parent last; a menu then offers the parenting types. |
| `Alt + P` | Clear Parent | Menu to free the selected children, with or without keeping their transformation. |
| `Ctrl + L` | Link/Transfer Data | Menu for sharing data from the active object with the other selected objects. |
| `Ctrl + M` | Interactive Mirror | Press X, Y or Z afterwards to flip the selection across that axis. |
| `Shift + S` | Snap menu | Moves the selection or the 3D Cursor to exact spots, for example selection to grid or selection to cursor. |
| `M` | Move to Collection | Choose the target from a menu; the objects leave the collection they were in. |
| `Shift + M` | Link to Collection | Adds the objects to a further collection while they stay in their current ones. |
| `Ctrl + G` | Create New Collection | Makes a collection and puts the selected objects into it. |
| `Ctrl + Alt + G` | Remove from Collection | If an object sits in several collections, a pop-up asks which one to take it out of. |
| `Ctrl + Alt + Shift + G` | Remove from All Collections | |
| `Ctrl + Shift + G` | Add to active object's collection | Puts the selection into a collection that the active object is a member of. |
| `Alt + Shift + G` | Remove from active collection | Takes the selection out of the collections that contain the active object. |
| `Ctrl + H` | Hide Other Collections | Only the selected collections stay visible. |

### Transform controls

| Shortcut | Action | Description |
| --- | --- | --- |
| `X / Y / Z` | Lock to an axis | During a move, rotate or scale: first press follows the current orientation, a second the global axis, a third unlocks. |
| `Shift + X / Shift + Y / Shift + Z` | Lock to a plane | Shuts out the named axis so the selection moves or scales freely along the other two. |
| `Ctrl` | Snap while transforming | Press after the move, rotation, scale or slider drag has begun; the value then changes in coarse steps. |
| `Shift` | Transform with precision | The selection or slider follows the mouse at a fraction of the usual speed while the key is held. |
| `Ctrl + Shift` | Snap in fine increments | Both keys together: a move goes in 0.1-unit steps and a scale in 0.01 steps. |
| `.` | Enter a decimal | While typing a number for a running transform. |
| `-` | Negate the typed value | Flips the sign of the whole number being typed for a transform. |
| `/` | Use the reciprocal | Turns the typed number into one divided by it, so 2 becomes 0.5. |
| `Backspace` | Reset numeric input | With every digit deleted, one press restores the starting value and another returns to mouse control. |
| `Tab` | Next axis value | Moves on to the following component so each axis can get its own number. |
| `Ctrl + Tab` | Previous axis value | Steps back one component during numeric input. |
| `=` | Advanced numeric mode | Lets the typed value contain units and expressions; the numeric keypad's asterisk does the same. |
| `Ctrl + =` | Simple numeric mode | Leaves advanced mode again; Ctrl with the keypad asterisk also works. |
| `.` | Transform Pivot Point | Chooses the point that rotation and scaling happen around and where the gizmo sits. |
| `,` | Transform Orientation | Chooses the directions of the axes that the gizmo and axis locking use. |
| `Ctrl + .` | Transform origins only | Moves the origin instead of the object; it works only where the object's data can be transformed. |
| `Shift + Tab` | Snapping | Turns snapping to nearby items on or off; holding Ctrl during a transform does it only for that moment. |
| `Ctrl + Shift + Tab` | Snap Base options | Chooses which point of the selection snaps to the target: Closest, Center, Median or Active. |
| `O` | Proportional Editing | When on, unselected elements near the selection are transformed too, less so the farther away they are. |
| `Alt + O` | Connected Only | The falloff then spreads along connected geometry instead of straight through space. |
| `Shift + O` | Proportional falloff pie menu | While editing, picks the curve profile of the falloff. |
| `Scroll / Page Up` | Increase proportional radius | Roll the wheel up or press the key during the transform. |
| `Scroll / Page Down` | Decrease proportional radius | Roll the wheel down or press the key; nearby points adjust as the area shrinks. |
| `Shift + Right-click` | Place the 3D Cursor | Puts the cursor where you click, aligned to the view, whichever tool is active. |

### Modes and display

| Shortcut | Action | Description |
| --- | --- | --- |
| `Tab` | Toggle Edit Mode | Switches the active object between Object Mode and Edit Mode. |
| `Ctrl + Tab` | Mode pie menu | Shows the modes the object supports; on an armature it toggles Pose Mode instead. |
| `Alt + Q` | Switch object in the same mode | Hover over another object to move to it without leaving a mode such as Weight Paint. |
| `Z` | Shading pie menu | Picks the viewport shading mode, for example Solid or Rendered. |
| `Shift + Z` | Toggle wireframe shading | Flips between the shading mode in use and Wireframe. |
| `Alt + Z` | Toggle X-Ray | Makes the scene see-through so items behind others can be seen and selected. |
| `Ctrl + `` | Toggle gizmos | |
| `H` | Hide Selected | Takes the selected objects or elements out of view until they are revealed again. |
| `Shift + H` | Hide Unselected | Everything outside the selection disappears until it is revealed again. |
| `Alt + H` | Reveal hidden | Shows everything that was hidden before. |

### Mesh selection

| Shortcut | Action | Description |
| --- | --- | --- |
| `1` | Vertex select mode | Vertices appear as points: black when unselected, orange when selected, white for the active one. |
| `2` | Edge select mode | Hides the vertex points and colors edges instead: yellow when selected, white for the active edge. |
| `3` | Face select mode | Selected faces are tinted orange and the active one also gets a white outline. |
| `Shift + 1 / Shift + 2 / Shift + 3` | Combine select modes | Toggles one mode without switching the others off, so several can be active together. |
| `Ctrl + 1 / Ctrl + 2 / Ctrl + 3` | Switch mode and resize selection | Going up a mode grows the selection to whole elements; going down a mode shrinks it. |
| `Alt + Click` | Select edge loop | Click an edge in Vertex or Edge select mode to take the whole chain of edges in line with it. |
| `Alt + Click` | Select face loop | In Face select mode, click an edge to take the band of faces that runs across it. |
| `Alt + Shift + Click` | Add a loop to the selection | Keeps what is already selected and adds the clicked edge or face loop. |
| `Ctrl + Alt + Click` | Select edge ring | Takes the parallel edges across a band of faces; in Vertex select mode the result is a face loop. |
| `Ctrl + Click` | Select shortest path | Select the start element normally, then use this on the end element; with Shift added, the whole region between is filled. |
| `Ctrl + L` | Select Linked | Extends the selection to all geometry connected to it, directly or through other elements. |
| `L` | Select linked under pointer | Needs no selection first: hover over a part of the mesh and press the key. |
| `Shift + L` | Deselect linked under pointer | Hover over a connected part to take all of it out of the selection. |
| `Ctrl + Numpad +` | Select More | Grows the selection by the neighbouring elements around its edge. |
| `Ctrl + Numpad -` | Select Less | Drops the outermost ring of selected elements. |
| `Ctrl + Shift + Numpad +` | Select Next Active | Continues the pattern set by your last two picks and selects the element that follows. |
| `Ctrl + Shift + Numpad -` | Select Previous Active | Deselects the last pick and makes the one before it active again. |
| `Shift + G` | Select Similar | Picks every element that matches a selected one in a property you choose; the choices depend on the select mode. |
| `Ctrl + Shift + M` | Select Mirror | Replaces the selection with its mirror image on the other half of the mesh. |

### Mesh editing

| Shortcut | Action | Description |
| --- | --- | --- |
| `Ctrl + V` | Vertex menu | Popover with the Vertex operators, such as Rip Vertices and Slide Vertices. |
| `Ctrl + E` | Edge menu | Popover with the Edge operators, such as Bevel Edges and Edge Slide. |
| `Ctrl + F` | Face menu | Popover with the Face operators, such as Inset Faces and Triangulate Faces. |
| `E` | Extrude | Pulls the selected faces, edges or vertices outward and builds the geometry that connects them to the mesh. |
| `Alt + E` | Extrude menu | Lists the extrude variants that fit what is selected, such as along normals or individual faces. |
| `Ctrl + Right-click` | Extrude to Cursor | Adds a vertex at the pointer, or pulls the selected vertices or edges out to it. |
| `I` | Inset Faces | Adds a border of faces inside the selected ones; move the mouse to set how thick it is. |
| `Ctrl + B` | Bevel Edges | Rounds off the selected edges; move the mouse for the width and scroll for more segments. |
| `Ctrl + Shift + B` | Bevel Vertices | Cuts the corner at each selected vertex; the edges themselves stay as they are. |
| `Ctrl + R` | Loop Cut and Slide | Hover over an edge to preview the cut, click, then slide the new loop and click again; a right-click centers it. |
| `Ctrl + Shift + R` | Offset Edge Slide | Makes a new edge on each side of every selected edge. |
| `K` | Knife | Click point by point to cut new edges across faces; Space or Enter applies the cuts. |
| `Shift + K` | Knife on selected geometry only | Starts the knife with Only Selected switched on. |
| `F` | New edge or face from vertices | Makes a face between the selected vertices, or an edge when just two are selected. |
| `Alt + F` | Fill | Closes a loop of selected edges with triangles. |
| `J` | Connect Vertex Path | Joins the selected vertices with edges in the order they were picked, cutting through faces on the way. |
| `M` | Merge | Menu to collapse the selected vertices into one: at center, at cursor, at first or last, or by distance. |
| `Alt + M` | Split menu | Popover with the operators that disconnect faces from each other. |
| `Y` | Split selection | Cuts the selected faces free along their border so they can be moved away. |
| `P` | Separate | Turns part of the mesh into a new object: the selection, each material, or each loose part. |
| `V` | Rip Vertices | Opens the mesh along two edges at each selected vertex so a hole can be pulled open. |
| `Alt + V` | Rip Vertices and Fill | Rips like V but closes the gap with new faces. |
| `Alt + D` | Rip Vertices and Extend | Duplicates the outer vertices of the selected edges and joins copies and originals with new edges. |
| `G, G` | Edge Slide | With edges selected, moves them across the neighbouring faces. |
| `G, G / Shift + V` | Slide Vertices | Moves each selected vertex along one of the edges attached to it. |
| `Shift + D` | Duplicate mesh elements | Copies the selected geometry and starts moving the copy; click or press Enter to place it. |
| `Alt + S` | Shrink/Fatten | Moves the selected vertices in or out along their normals, all by the same distance. |
| `Alt + Shift + S` | To Sphere | Pushes the selected geometry toward a spherical shape. |
| `Ctrl + Alt + Shift + S` | Shear | Slides vertices above the pivot point one way and those below it the other way. |
| `Shift + W` | Bend | Bends part of the selection into an arc with the 3D Cursor lying on the circle. |
| `Ctrl + A` | Skin Resize | Changes the skinning radii of the selected vertices; it does nothing without a Skin modifier. |
| `Shift + E` | Edge Crease | Move the mouse or type a number to change the crease of the selected edges. |
| `Ctrl + T` | Triangulate Faces | Converts every selected quad or n-gon into triangles. |
| `Alt + J` | Triangles to Quads | Pairs up adjacent selected triangles into quads. |
| `Alt + N` | Normals menu | Holds Recalculate, Rotate, Point to Target and the other tools for normals. |
| `Shift + N` | Recalculate normals outside | Flips selected faces where needed so that all of them point outward. |
| `Ctrl + Shift + N` | Recalculate normals inside | Same check, but the faces end up pointing inward. |
| `R, N` | Rotate normals | Turns the custom split normals of the selected face corners with the mouse. |
| `Alt + L` | Point normals to target | Aims the custom split normals at a target that you then choose with a second key. |
| `X / Delete` | Delete menu for mesh elements | Asks what to remove: vertices, edges, faces, or only edges and faces. |
| `Ctrl + X` | Dissolve selection | Removes the selected vertices, edges or faces and merges what surrounds them into one face. |
| `Ctrl + G` | Vertex Groups menu | Assigns the selected vertices to a new or the active group, or removes them. |
| `Ctrl + H` | Hooks menu | Hooks the selected vertices to a new or selected object through a Hook modifier. |
| `Ctrl + P` | Make Vertex Parent | Parents the other selected objects to the selected vertex or three vertices. |
| `U` | UV unwrap menu | Offers the unwrapping and projection methods for the selected faces. |

### Knife tool

| Shortcut | Action | Description |
| --- | --- | --- |
| `Click` | Add a cut point | Each click starts a new cutting line; dragging instead cuts across the edges the pointer passes. |
| `Double-click` | Close the cut loop | Adds a point and joins it to the first point of the current path. |
| `Right-click` | Stop the current cut path | Finishes this path and lets you begin another one. |
| `Space / Enter` | Confirm the cuts | Turns the drawn paths into real edges. |
| `Esc` | Cancel the knife | Ends the knife tool without making any of the cuts. |
| `Ctrl + Z` | Undo last cut segment | After a drag, removes every line made during that drag. |
| `Shift` | Snap to edge midpoints | While held, the cursor jumps to the middle of the nearest edge. |
| `Ctrl` | Ignore snapping | While held, the cursor no longer jumps to nearby vertices, edges or earlier cuts. |
| `C` | Cut Through | Also cuts faces hidden behind others, not just the ones you can see. |
| `X / Y / Z` | Constrain cut to an axis | Global axis first; a second press uses the object's local axis, a third frees the line. |
| `S` | Cycle measurements | Steps through what is displayed while cutting: lengths, angles, or the two together. |
| `V` | Toggle knife X-Ray | Shows or hides cut lines that lie behind geometry. |
| `A` | Angle Constraint | Limits each new line to steps of the angle set as Snap Increment. |

### Bevel options

| Shortcut | Action | Description |
| --- | --- | --- |
| `V` | Affect vertices or edges | Switches the running bevel between vertices only and edges together with the corners where they meet. |
| `M` | Bevel width type | Changes how the Width setting is interpreted. |
| `A` | Bevel width | Select it, then move the mouse or type a number for the size of the bevel. |
| `S` | Bevel segments | More segments give a smoother bevel; the wheel changes the count at any moment during the tool. |
| `P` | Bevel profile shape | A number from 0 to 1 that shapes the side view of the bevel. |
| `H` | Harden Normals | Gives the new faces custom split normals so they shade smoothly. |
| `C` | Clamp Overlap | Stops the bevel from growing beyond the faces next to it. |
| `U` | Mark Seams | If two of the beveled edges were seams, the edges created between them get the seam mark too. |
| `K` | Mark Sharp | Carries the Sharp mark over to the new edges in the same way as seams. |
| `O` | Miter Outer | Controls the extra geometry at corners that open wider than a straight angle. |
| `I` | Miter Inner | Controls the extra geometry at corners sharper than a straight angle. |
| `N` | Intersection Type | Picks Grid Fill or Cutoff for the junctions of several beveled edges. |
| `Z` | Profile Type | Switches between the generated Superellipse profile and a Custom one. |

### Mesh tool options

| Shortcut | Action | Description |
| --- | --- | --- |
| `Scroll` | Number of Cuts | During the first step of a loop cut, the wheel sets how many loops are added. |
| `Alt + Scroll` | Loop cut smoothness | First step only and not previewed there, so the panel afterwards is usually the better place to set it. |
| `E` | Even spacing | Loop cut and the slide tools: uses the same absolute distance to a neighbour instead of a percentage of each edge. |
| `F` | Flip the reference side | With Even on, measures from the neighbour on the other side instead. |
| `C / Alt` | Toggle Clamp | Lets sliding edges or vertices pass beyond their neighbouring faces, or stops them again. |
| `B` | Inset Boundary | Also builds border faces along open edges, those that belong to one face only. |
| `Ctrl` | Inset Depth | Hold while insetting, then move the mouse to push the new faces in or pull them out. |
| `O` | Outset | The border grows outward from the selection instead of inward. |
| `I` | Inset Individual | Insets every face on its own rather than each connected patch as a whole. |
| `Space` | Bisect: move the line | Hold while dragging the cutting line to reposition it. |
| `Ctrl` | Bisect: snap the angle | Limits the line's rotation to steps of 15 degrees. |
| `F` | Bisect: flip sides | Swaps which side of the plane counts as outer, used later by Fill and Clear Inner/Outer. |

### Animation

| Shortcut | Action | Description |
| --- | --- | --- |
| `I` | Insert Keyframe | Keys the selection in the 3D Viewport, or the property under the pointer, on the current frame. |
| `Alt + I` | Delete Keyframes | Removes the keys on the current frame from the selection, or from the value under the pointer. |
| `Alt + Shift + I` | Clear Keyframes | Removes every keyframe of the selected object, bone or strip, not just the current frame's. |
| `K` | Keyframe with a Keying Set | Pops up the available Keying Sets and keys the one you choose. |
| `K` | Add property to keying set | Over a property in the interface, adds it to the active Keying Set, creating one if none exists. |
| `Alt + K` | Remove property from keying set | |
| `Shift + K` | Set Active Keying Set | Press it in the 3D Viewport to choose which Keying Set the I key uses. |
| `Ctrl + D` | Assign a driver | |
| `Ctrl + Alt + D` | Clear the driver | |
| `Space` | Play or pause | Starts the animation and stops it again; the Spacebar Action preference can assign the key to tools or search instead. |
| `Ctrl + Shift + Space` | Play in reverse | The transport controls call this Rewind; playback runs in the backward direction. |
| `Left` | Previous frame | Steps the playhead back by one frame; holding the key repeats. |
| `Right` | Next frame | Steps the playhead forward by one frame; holding the key repeats. |
| `Shift + Left` | Jump to Start | Puts the playhead on the first frame of the frame range. |
| `Shift + Right` | Jump to End | Puts the playhead on the last frame of the frame range. |
| `Up` | Jump to Previous Keyframe | |
| `Down` | Jump to Next Keyframe | |
| `Ctrl + Left` | Jump Backward by Delta | Moves the playhead back by an amount you set in the menu beside the transport buttons. |
| `Ctrl + Right` | Jump Forward by Delta | Moves the playhead ahead by that same user-set amount. |
| `Alt + Scroll` | Change the current frame | Rolling the wheel with Alt held moves the playhead one frame at a time. |

### Markers and timeline

| Shortcut | Action | Description |
| --- | --- | --- |
| `M` | Add Marker | Places a marker on the current frame; it also works during playback. |
| `Shift + D` | Duplicate Marker | The copies are picked up for moving at once and keep their names unchanged. |
| `X` | Delete Marker | Removes the selected markers after you confirm the pop-up. |
| `F2` | Rename Marker | Select a marker, press the key, type the name and confirm with Enter. |
| `G` | Move Marker | With the pointer over the marker bar; holding Ctrl moves in one-second steps instead of single frames. |
| `[` | Select markers before current frame | Includes a marker that sits on the current frame. |
| `]` | Select markers after current frame | Counts a marker that sits exactly on the playhead too. |
| `Ctrl + B` | Bind Camera to Markers | Ties the selected object to a marker so it becomes the active camera at that frame. |
| `Home` | Frame All in the Timeline | Pans and zooms the Timeline until every keyframe is in view. |
| `Numpad 0` | Go to Current Frame | Centers the Timeline on the playhead. |
| `Ctrl + T` | Use Timecode | Shows timestamps instead of frame numbers along the Timeline. |
| `Ctrl + Middle-click / Scroll` | Zoom the Timeline | Drag with Ctrl held or roll the wheel. |

### Files and application

| Shortcut | Action | Description |
| --- | --- | --- |
| `Ctrl + N` | New file | Empties the scene and loads the application template you choose. |
| `Ctrl + O` | Open file | Shows the File Browser so you can pick a blend-file to load. |
| `Ctrl + Shift + O` | Open Recent | Lists the blend-files used most recently; pointing at an entry shows a preview. |
| `Ctrl + S` | Save file | Writes the blend-file under its present name; a file never saved before gets the Save As browser. |
| `Ctrl + Shift + S` | Save As | Lets you choose a new name and folder for the blend-file. |
| `Ctrl + Alt + S` | Save Incremental | Saves under a name with a raised number, so files already on disk stay as they are. |
| `Ctrl + Q` | Quit Blender | The open scene is first written to quit.blend in the temporary directory. |
| `Ctrl + ,` | Open Preferences | Brings up the settings in their own window. |
| `Ctrl + Z` | Undo | Takes back your most recent action; undo settings are in the Memory & Limits Preferences. |
| `Ctrl + Shift + Z` | Redo | Brings back the action that Undo just rolled away. |
| `F9` | Adjust Last Operation | Pops up the settings of the operator you just ran so you can change them. |
| `Shift + R` | Repeat Last | Runs your previous action again, such as another duplicate-and-move. |
| `F3` | Menu Search | Type part of an operator name, then run it from the result list. |
| `Q` | Quick Favorites | Pops up your own menu; entries are added from the context menu of a tool or menu item. |
| `F1` | Online Manual | Hover over a button or tool first; its page of the Blender Manual opens in the browser. |
| `F2` | Rename Active Item | A name field pops up for the active object, bone, node or strip; Enter confirms it. |
| `Ctrl + F2` | Batch Rename | Changes many data-block names in one dialog, with find-and-replace as the default operation. |
| `F4` | File context menu | |

### Rendering

| Shortcut | Action | Description |
| --- | --- | --- |
| `F12` | Render Image | Produces a still of the active scene at the frame you are on. |
| `Ctrl + F12` | Render Animation | Renders the whole animation of the active scene instead of one frame. |
| `Alt + F12` | Render Sequencer Image | Renders the Sequencer Scene when it is a different scene from the active one. |
| `Ctrl + Alt + F12` | Render Sequencer Animation | Animation render for the Sequencer Scene instead of the active scene. |
| `F11` | View Render | Shows the Render window; a second press returns to the main window. |
| `Ctrl + F11` | View Animation | Plays the rendered frames back in a separate player. |

### Window and workspace

| Shortcut | Action | Description |
| --- | --- | --- |
| `Ctrl + Space` | Toggle Maximize Area | The editor under the pointer fills the window but keeps its menu bar; press again to restore. |
| `Ctrl + Alt + Space` | Focus Mode | Fills the window with one editor and also hides the Topbar, Status Bar and side regions. |
| `Ctrl + Page Up` | Previous Workspace | Switches to the tab on the left in the row of workspaces. |
| `Ctrl + Page Down` | Next Workspace | Switches to the tab on the right in the row of workspaces. |
| `T` | Toggle Toolbar | Shows or hides the region with the tool buttons in the editor under the pointer. |
| `N` | Toggle Sidebar | Shows or hides the Sidebar region of the editor under the pointer. |
| `Shift + Space` | Pop-up toolbar | A small toolbar appears at the pointer, with each tool's key printed beside it. |
| `Alt + W` | Fallback tool pie menu | Chooses the tool that is active by default, the first button of the Toolbar. |
| `Ctrl + Drag` | Swap contents of two areas | Start on a corner of the first area and release over the target; both must share a window. |
| `Shift + Drag` | Duplicate area into new window | Start on an area corner and pull outward a little. |
| `Tab` | Switch split direction | While the split indicator from the Area Options menu is shown, flips it between vertical and horizontal. |
| `Esc` | Cancel an area drag | Works until the mouse button is let go during a join or split; a right-click does the same. |
| `Middle-click / Scroll` | Scroll a region | Drag with the middle button; the wheel also scrolls regions that cannot be zoomed. |
| `Home` | Reset region scale | Returns a scaled region such as the Toolbar to its default size while the pointer is over it. |
| `Ctrl + Scroll` | Switch vertical tabs | The pointer can be anywhere over the tabs, as in the Properties editor. |
| `Ctrl + Tab / Ctrl + Shift + Tab` | Cycle through tabs | Steps through the tabs of the region under the pointer; workspace tabs do not respond to it. |
| `Numpad .` | Scroll to the active tab | Brings the selected tab back when it has moved out of sight. |
| `A` | Expand or collapse a panel | Acts on the panel the pointer is over. |
| `Ctrl + Click` | Expand one panel, collapse the rest | Use it on a collapsed panel's header; on an open panel it toggles every subpanel instead. |
| `Shift + Click` | Pin a panel | For panels without a pin icon; a pinned panel stays visible whichever tab is selected. |

### Fields and buttons

| Shortcut | Action | Description |
| --- | --- | --- |
| `Right-click / Menu` | Open context menu | The Menu key works in most editors; what is listed depends on where the pointer is. |
| `Ctrl + C` | Copy field value | Takes the single value under the pointer; press it while hovering, no click needed. |
| `Ctrl + V` | Paste field value | Drops the copied value into the field the pointer is over. |
| `Ctrl + Alt + C` | Copy whole vector or color | Takes every component of the hovered vector or color, not just one number. |
| `Ctrl + Alt + V` | Paste whole vector or color | Fills all components of the hovered vector or color field at once. |
| `Backspace` | Reset to default value | Returns the hovered field to the value it started with. |
| `-` | Invert sign of a number | Multiplies the hovered number field by -1. |
| `Ctrl + Scroll` | Step a value up or down | Changes the hovered number in steps; on a field with a list of values it cycles through them. |
| `Enter` | Activate hovered control | Opens the menu under the pointer or flips the checkbox under it. |
| `Alt` | Edit all selected items at once | Hold while changing a number field or toggle so every selected object, bone or strip gets the change. |
| `Drag` | Change a number by dragging | Hold the left button on a number field and move sideways. |
| `Drag` | Edit several number fields together | Press on the first field and drag vertically across the others, then drag sideways or type a value. |
| `Drag` | Toggle several buttons at once | Press on one checkbox or toggle and sweep across its neighbours. |
| `Ctrl + C` | Copy Python command of a button | Hover over an operator button; its command lands on the clipboard for the Python Console or Text Editor. |
| `Ctrl + Shift + C` | Copy Data Path | Copies the hovered field's Python data path relative to its data-block, for drivers and scripts. |
| `Ctrl + Alt + Shift + C` | Copy Full Data Path | Copies the complete Python path of the hovered field. |

### Text fields

| Shortcut | Action | Description |
| --- | --- | --- |
| `Enter` | Edit a number by typing | Press it over a number field, type the value, then press it again to apply. |
| `Esc` | Cancel field editing | Discards what was typed; a right-click does the same. |
| `Tab` | Move to next field | Moves the text cursor on while you are typing values. |
| `Shift + Tab` | Move to previous field | Moves the text cursor one field back while typing values. |
| `Home` | Go to start of line | |
| `End` | Go to end of line | |
| `Left / Right` | Move cursor by one character | |
| `Ctrl + Left / Ctrl + Right` | Move cursor by one word | |
| `Backspace / Delete` | Delete characters | |
| `Ctrl + Backspace / Ctrl + Delete` | Delete words | |
| `Shift` | Select text | Hold it and move the cursor; the text passed over becomes the selection. |
| `Ctrl + A` | Select all text | |
| `Ctrl + C` | Copy selected text | |
| `Ctrl + X` | Cut selected text | |
| `Ctrl + V` | Paste text | Inserts the clipboard contents where the cursor is. |
| `Shift + Enter` | Insert a new line | Text boxes only; they hold several lines, unlike ordinary text fields. |
| `Up / Down` | Move cursor between lines | Works in text boxes, the fields that hold several lines. |

### Menus and lists

| Shortcut | Action | Description |
| --- | --- | --- |
| `Arrow keys` | Navigate a menu | Moves the highlight through the items of an open menu. |
| `Scroll` | Scroll through a menu | With the pointer over the open menu. |
| `Number keys` | Activate a menu item by number | 1 runs the first entry, 2 the second and so on; the numeric keypad works too. |
| `Alt + Number keys` | Activate menu items 11 to 20 | In long menus Alt with 1 picks the 11th entry, counting up to Alt with 0 for the 20th. |
| `Enter` | Activate highlighted menu item | |
| `Esc` | Close menu without choosing | Moving the pointer far from the menu or clicking outside it also closes it. |
| `Space` | Search a pop-up menu | Press it in an open menu, then type an operator name. |
| `Shift + Click` | Select several options | Only in some expanded selectors, where every option is shown side by side. |
| `Ctrl + F` | Search a list | Filters a list view down to the items that contain the term. |
| `Double-click / Ctrl + Click` | Rename a list item | The name turns into a text field. |
| `E` | Start the eyedropper | Press while hovering over a color or object button, then pick from anywhere in the window. |
| `Drag` | Mix sampled colors | With the eyedropper active, averages the colors dragged over, which helps on noisy images. |
| `Space` | Restart eyedropper mixing | Clears the average so far and begins a new one. |
| `Ctrl + Drag` | Snap hue to 30° steps | While dragging in the color picker, the hue jumps in 30-degree increments. |
| `Shift + Drag` | Fine-tune a color | Slows the handle of the color picker for precise changes. |
| `Scroll` | Adjust value or lightness | Over the color picker; changes the brightness slider. |
| `Ctrl + Click` | Add a color stop | Click with Ctrl held on a color ramp to create another stop. |

## macOS only

| Shortcut | Action | Description |
| --- | --- | --- |
| `Cmd + ,` | Open Preferences | The manual lists this as an additional key that exists on macOS. |

## Also see

- [Keyboard shortcuts for Blender](https://download.blender.org/documentation/BlenderHotkeyReference.pdf)
  _(download.blender.org)_
