---
title: VSCode
intro: Keyboard shortcuts and commands using in VS Code.
tags:
  - text
  - editor
  - shortcut
---

## VS Code Keyboard Shortcuts

### Basic operations

| Shortcut | Action | Description |
| --- | --- | --- |
| `Ctrl + Shift + P / F1` | Show Command Palette | Opens the searchable list of every command; either key works. |
| `Ctrl + P` | Quick Open a file | Type part of a file name to jump straight to that file. |
| `Ctrl + R` | Open recent folder or workspace | Lists recently opened folders and workspaces to switch between projects. |
| `Ctrl + Shift + N` | New window | Opens another VS Code window alongside the current one. |
| `Alt + F4` | Close window | Closes the whole window, not only the active editor tab. |
| `Ctrl + ,` | Open Settings | Opens the Settings editor for user and workspace preferences. |
| `Ctrl + K, Ctrl + S` | Open Keyboard Shortcuts | A two-step chord: press the first combination, release, then press the second. |
| `Ctrl + K, Ctrl + T` | Select Color Theme | Shows the list of installed color themes to pick from. |

### File management

| Shortcut | Action | Description |
| --- | --- | --- |
| `Ctrl + N` | New file | Creates an untitled file in a new editor tab. |
| `Ctrl + O` | Open file | Shows the system dialog for choosing a file to open. |
| `Ctrl + S` | Save file | |
| `Ctrl + Shift + S` | Save as | Saves the active file under a new name or location. |
| `Ctrl + K, S` | Save all | Writes every modified file; on Windows it is a chord, on a Mac a single combination. |
| `Ctrl + K, F` | Close folder | |
| `Ctrl + K, P` | Copy active file path | Puts the full path of the file in the active editor on the clipboard. |
| `Ctrl + K, R` | Reveal active file in file manager | Shows the file in Windows Explorer or, on a Mac, in Finder. |
| `Ctrl + K, O` | Show file in a new window | Opens the active editor's file in a separate VS Code window. |
| `Ctrl + K, C` | Compare file with clipboard | Opens a diff between the active file and the clipboard contents. |

### Essential editing

| Shortcut | Action | Description |
| --- | --- | --- |
| `Ctrl + X` | Cut line | With nothing selected, cuts the whole line the cursor is on. |
| `Ctrl + C` | Copy line | With nothing selected, copies the whole current line to the clipboard. |
| `Ctrl + V` | Paste | |
| `Ctrl + Z` | Undo | |
| `Ctrl + Y` | Redo | Windows has its own key, while the Mac binding adds Shift to the undo combination. |
| `Ctrl + Shift + K` | Delete line | Removes the current line without needing a selection. |
| `Ctrl + Enter` | Insert line below | Starts a new line under the current one wherever the cursor sits in the line. |
| `Ctrl + Shift + Enter` | Insert line above | Opens an empty line over the current one and moves the cursor there. |
| `Alt + Down` | Move line down | Shifts the current line, or the selected lines, one row lower. |
| `Alt + Up` | Move line up | Shifts the current line, or the selected lines, one row higher. |
| `Shift + Alt + Down` | Copy line down | Duplicates the line and leaves the copy underneath the original. |
| `Shift + Alt + Up` | Copy line up | Duplicates the line and places the copy over the original. |
| `Ctrl + ]` | Indent line | Adds one indentation level to the current or selected lines. |
| `Ctrl + [` | Outdent line | Removes one indentation level from the current or selected lines. |
| `Ctrl + Shift + \` | Jump to matching bracket | Moves the cursor between an opening bracket and its closing partner. |
| `Ctrl + /` | Toggle line comment | Comments the current or selected lines, or uncomments them if already commented. |
| `Ctrl + K, Ctrl + C` | Add line comment | Always comments the lines, unlike the toggle, which can also uncomment them. |
| `Ctrl + K, Ctrl + U` | Remove line comment | Strips the comment marker from the current or selected lines. |
| `Shift + Alt + A` | Toggle block comment | Wraps the selection in block-comment markers, or removes them. |
| `Ctrl + K, Ctrl + X` | Trim trailing whitespace | Removes spaces and tabs left at the ends of lines in the file. |
| `Alt + Z` | Toggle word wrap | Switches between wrapping long lines to the editor width and scrolling sideways. |
| `Ctrl + M` | Toggle Tab moves focus | Makes Tab move keyboard focus between controls instead of inserting a tab character. |

### Moving and scrolling

| Shortcut | Action | Description |
| --- | --- | --- |
| `Home` | Go to line start | |
| `End` | Go to line end | |
| `Ctrl + Home` | Go to file start | Jumps the cursor to the first line of the document. |
| `Ctrl + End` | Go to file end | Jumps the cursor to the last line of the document. |
| `Ctrl + Up` | Scroll line up | Scrolls the editor one line higher; the Mac binding uses Ctrl with Page Up. |
| `Ctrl + Down` | Scroll line down | Scrolls the editor one line lower; the Mac binding uses Ctrl with Page Down. |
| `Alt + Page Up` | Scroll page up | Scrolls the editor a full screen higher. |
| `Alt + Page Down` | Scroll page down | Scrolls the editor a full screen lower. |

### Multi-cursor and selection

| Shortcut | Action | Description |
| --- | --- | --- |
| `Alt + Click` | Insert cursor | Each click adds another cursor at the clicked position. |
| `Ctrl + Alt + Up` | Insert cursor above | Adds a cursor on the previous line; repeat to stack more. |
| `Ctrl + Alt + Down` | Insert cursor below | Adds a second cursor on the next line in the same column, for column edits. |
| `Ctrl + U` | Undo last cursor operation | Steps back the most recent cursor move or added cursor without touching the text. |
| `Shift + Alt + I` | Cursors at line ends | Puts one cursor at the end of every line in the selection. |
| `Ctrl + L` | Select current line | Selects the whole line; press again to extend the selection by another line. |
| `Ctrl + D` | Add next occurrence to selection | Selects the word at the cursor, then adds the following match on each further press. |
| `Ctrl + K, Ctrl + D` | Skip to next occurrence | Drops the most recently added match and selects the following one instead. |
| `Ctrl + Shift + L` | Select all occurrences | Places a cursor on every occurrence of the selected text in the file. |
| `Ctrl + F2` | Select all occurrences of word | Selects each occurrence of the word under the cursor so they can be edited together. |
| `Shift + Alt + Right` | Expand selection | Grows the selection to the next larger syntax element, such as word, expression, then block. |
| `Shift + Alt + Left` | Shrink selection | Steps an expanded selection back to the smaller syntax element. |
| `Shift + Alt + Drag` | Column selection with mouse | Dragging with these modifiers held selects a rectangular block instead of whole lines. |
| `Ctrl + Shift + Alt + Arrow keys` | Column selection with arrows | Extends a rectangular selection one character or line in the arrow's direction. |
| `Ctrl + Shift + Alt + Page Up` | Column-select one page up | Extends the rectangular selection upward by a full page. |
| `Ctrl + Shift + Alt + Page Down` | Column-select one page down | Extends the rectangular selection downward by a full page. |

### Search and replace

| Shortcut | Action | Description |
| --- | --- | --- |
| `Ctrl + F` | Find in file | Opens the Find widget for the active editor. |
| `Ctrl + H` | Replace in file | Opens the Find widget with its replace field expanded. |
| `Enter` | Find next | Listed for the Find widget, where it steps to the following match. |
| `Shift + Enter` | Find previous | Listed for the Find widget, where it steps to the preceding match. |
| `F3` | Go to next match | Jumps to the following Find match; the Mac sheet lists a letter key instead of F3. |
| `Shift + F3` | Go to previous match | Jumps to the preceding Find match in the file. |
| `Alt + Enter` | Select all Find matches | With the Find widget open, turns every match into a selection with its own cursor. |
| `Alt + C` | Toggle case-sensitive find | Switches the Match Case option of the Find widget on or off. |
| `Alt + R` | Toggle regex find | Switches the Find widget between plain text and regular-expression matching. |
| `Alt + W` | Toggle whole-word find | Limits Find matches to whole words, or lifts that limit. |
| `Ctrl + Shift + F` | Show Search | Opens the Search view in the side bar for searching across files. |
| `Ctrl + Shift + H` | Replace in files | Opens the Search view with the replace field ready for a multi-file replace. |
| `Alt + C` | Match case in Search | Makes the multi-file search treat upper and lower case as different. |
| `Alt + W` | Match whole word in Search | Restricts multi-file search results to whole-word matches. |
| `Alt + R` | Use regex in Search | Treats the Search view query as a regular expression. |
| `Ctrl + Shift + J` | Toggle search details | Shows or hides the extra Search view fields for files to include and exclude. |
| `F4` | Next search result | Moves to the following hit in the Search view results. |
| `Shift + F4` | Previous search result | Moves to the preceding hit in the Search view results. |
| `Down` | Next search term | In the search box, steps forward through earlier queries. |
| `Up` | Previous search term | In the search box, recalls the query used before. |
| `Alt + Enter` | Open results in editor | Copies the Search view results into a search editor tab. |
| `Esc` | Focus search editor input | In a search editor, returns the cursor to the query box. |
| `Ctrl + Shift + R` | Search again | Reruns the query of the search editor to refresh its results. |
| `Ctrl + Shift + Backspace` | Delete file results | Removes one file's block of results from the search editor. |

### Code navigation

| Shortcut | Action | Description |
| --- | --- | --- |
| `F12` | Go to Definition | Jumps to where the symbol under the cursor is defined. |
| `Alt + F12` | Peek Definition | Shows the definition in an inline window without leaving the current file. |
| `Ctrl + K, F12` | Open definition beside | Opens the definition in a second editor group next to the current one. |
| `Shift + F12` | Go to References | Lists every reference to the symbol in an inline peek window. |
| `Shift + Alt + F12` | Find all references | Lists the references in the dedicated References view instead of a peek window. |
| `Ctrl + Shift + O` | Go to symbol in file | Lists the symbols of the current file in Quick Open. |
| `Ctrl + T` | Go to symbol in workspace | Searches symbols across the whole workspace by name. |
| `Ctrl + G` | Go to line | Type a line number to move the cursor there; the Mac key uses Ctrl, not Cmd. |
| `F8` | Next error or warning | Cycles forward through the reported errors and warnings. |
| `Shift + F8` | Previous error or warning | Cycles backward through the reported errors and warnings. |
| `Alt + Left` | Go back | Returns to the previous cursor location, also across files. |
| `Alt + Right` | Go forward | Moves forward again after going back through cursor locations. |
| `Alt + Left` | Back in Quick Input | Returns to the previous step of a multi-step quick pick. |
| `Ctrl + Shift + ;` | Focus breadcrumbs | Moves keyboard focus to the breadcrumb path above the editor. |
| `Ctrl + Shift + .` | Focus and select breadcrumbs | Focuses the breadcrumb bar and opens the dropdown of its last element. |

### Language features

| Shortcut | Action | Description |
| --- | --- | --- |
| `Ctrl + Space` | Trigger suggestions | Opens the completion list at the cursor; the Mac binding also uses Ctrl. |
| `Ctrl + Shift + Space` | Trigger parameter hints | Shows the signature of the function call the cursor is inside. |
| `Ctrl + K, Ctrl + I` | Show hover | Displays the hover tooltip for the symbol at the cursor without using the mouse. |
| `Ctrl + .` | Quick Fix | Opens the list of fixes and refactorings offered at the cursor. |
| `F2` | Rename symbol | Renames the symbol under the cursor and updates the places that reference it. |
| `Shift + Alt + F` | Format document | Runs the formatter for the file's language over the whole file. |
| `Ctrl + K, Ctrl + F` | Format selection | Applies the formatter only to the selected lines. |
| `Ctrl + Shift + .` | Replace with next value | |
| `Ctrl + Shift + ,` | Replace with previous value | |
| `Ctrl + K, M` | Change language mode | Picks which language the current file is treated as. |

### Folding

| Shortcut | Action | Description |
| --- | --- | --- |
| `Ctrl + Shift + [` | Fold region | Collapses the innermost unfolded region at the cursor. |
| `Ctrl + Shift + ]` | Unfold region | Expands the collapsed region at the cursor. |
| `Ctrl + K, Ctrl + L` | Toggle fold | Folds the region at the cursor, or unfolds it when already collapsed. |
| `Ctrl + K, Ctrl + [` | Fold all subregions | Collapses the region at the cursor together with every region nested inside it. |
| `Ctrl + K, Ctrl + ]` | Unfold all subregions | Expands the region at the cursor and everything nested inside it. |
| `Ctrl + K, Ctrl + 0` | Fold all regions | Collapses every foldable region in the editor; the second key is zero, not the letter O. |
| `Ctrl + K, Ctrl + J` | Unfold all regions | Expands every collapsed region in the editor at once. |
| `Ctrl + K, Ctrl + /` | Fold all block comments | Collapses only the block comments and leaves code regions open. |

### Editor tabs and groups

| Shortcut | Action | Description |
| --- | --- | --- |
| `Ctrl + F4 / Ctrl + W` | Close editor | Closes the active editor tab; the Windows sheet lists both keys. |
| `Ctrl + K, W` | Close group | Closes all editors of the active group; the second key is pressed without the modifier. |
| `Ctrl + K, Ctrl + W` | Close all editors | Closes the editors of every group; here the modifier is held for both keys. |
| `Ctrl + Shift + T` | Reopen closed editor | Brings back the editor tab that was closed last. |
| `Ctrl + K, Enter` | Keep editor open | Turns the preview-mode tab into a regular tab so the next file does not replace it. |
| `Ctrl + Tab` | Switch to recent editor | Hold Ctrl and tap Tab to walk the list of recently used editors in the group. |
| `Ctrl + Shift + Tab` | Open previous editor | Walks the recently used editors in the opposite direction. |
| `Ctrl + \` | Split editor | Opens the active file in a new editor group beside the current one. |
| `Ctrl + 1` | Focus first editor group | Jumps to the leftmost group of editors. |
| `Ctrl + 2` | Focus second editor group | |
| `Ctrl + 3` | Focus third editor group | |
| `Ctrl + K, Ctrl + Left` | Focus group on the left | Both keys are pressed with the modifier held, unlike the chord that moves a group. |
| `Ctrl + K, Ctrl + Right` | Focus group on the right | |
| `Ctrl + Shift + Page Up` | Move editor left | Reorders the active tab one position to the left within its group. |
| `Ctrl + Shift + Page Down` | Move editor right | Reorders the active tab one position to the right within its group. |
| `Ctrl + K, Left` | Move editor group left | Shifts the whole active group, with all its tabs, to the left. |
| `Ctrl + K, Right` | Move editor group right | Shifts the whole active group, with all its tabs, to the right. |
| `Ctrl + Alt + Right` | Move editor to next group | Sends the active tab to the following editor group. |
| `Ctrl + Alt + Left` | Move editor to previous group | Sends the active tab to the preceding editor group. |
| `Shift + Alt + 0` | Toggle editor layout | Flips split editor groups between side-by-side and stacked arrangements. |

### Views and panels

| Shortcut | Action | Description |
| --- | --- | --- |
| `Ctrl + B` | Toggle side bar | Shows or hides the primary side bar to free up editor width. |
| `Ctrl + J` | Toggle panel | Shows or hides the panel area that holds the terminal, Problems and Output. |
| `Ctrl + Shift + E` | Show Explorer | Opens the Explorer view, or moves focus to it when it is already open. |
| `Ctrl + Shift + G` | Show Source Control | Opens the Source Control view; the Mac key uses Ctrl rather than Cmd. |
| `Ctrl + Shift + D` | Show Run and Debug | Opens the Run and Debug view in the side bar. |
| `Ctrl + Shift + X` | Show Extensions | Opens the Extensions view for installing and managing extensions. |
| `Ctrl + Shift + M` | Show Problems panel | Opens the list of errors and warnings found in the workspace. |
| `Ctrl + Shift + U` | Show Output panel | Opens the Output panel, where tools and extensions write their logs. |
| `Ctrl + Q` | Quick Open View | Opens a picker for jumping to any view by name. |
| `Ctrl + Shift + V` | Toggle Markdown preview | Switches the active Markdown file between source and rendered preview. |
| `Ctrl + K, V` | Markdown preview to the side | Shows the rendered Markdown next to the source. |
| `F11` | Toggle full screen | Fills the display with the VS Code window, or returns to the normal window. |
| `Ctrl + K, Z` | Toggle Zen Mode | Hides all interface chrome except the editor for distraction-free work. |
| `Esc, Esc` | Leave Zen Mode | Press the key twice in a row to return to the normal layout. |
| `Ctrl + =` | Zoom in | Enlarges the whole interface, not only the editor font. |
| `Ctrl + -` | Zoom out | Shrinks the whole interface by one zoom step. |
| `Ctrl + Numpad 0` | Reset zoom | Uses the zero on the numeric keypad, not the one in the number row. |

### Integrated terminal

| Shortcut | Action | Description |
| --- | --- | --- |
| `Ctrl + `` | Toggle integrated terminal | Shows or hides the terminal panel; the key is the backtick, with Ctrl on both systems. |
| `Ctrl + Shift + `` | Create new terminal | Adds another terminal instance to the tab list of the panel. |
| `Ctrl + Shift + C` | Open external terminal | Starts the system's own terminal application outside the VS Code window. |
| `Ctrl + Shift + Alt + `` | New terminal window | Opens a terminal in a separate VS Code window. |
| `Ctrl + Shift + 5` | Split terminal | Creates a second terminal next to the active one in the same group. |
| `Alt + Left` | Focus previous terminal pane | Inside a split group, moves focus one terminal pane back. |
| `Alt + Right` | Focus next terminal pane | Inside a split group, moves focus one terminal pane onward. |
| `Ctrl + Page Down` | Focus next terminal group | Moves to the following terminal group in the tab list. |
| `Ctrl + Page Up` | Focus previous terminal group | Moves to the preceding terminal group in the tab list. |
| `Ctrl + Alt + Page Up` | Scroll terminal up a line | Moves one line back through the scrollback of the terminal buffer. |
| `Ctrl + Alt + Page Down` | Scroll terminal down a line | Moves one line forward through the terminal buffer. |
| `Shift + Page Up` | Scroll terminal up a page | On Windows hold Shift; the Mac binding is the bare Page Up key. |
| `Shift + Page Down` | Scroll terminal down a page | A Mac needs only the Page Down key, without a modifier. |
| `Ctrl + Home` | Scroll terminal to top | Jumps to the oldest line kept in the scrollback. |
| `Ctrl + End` | Scroll terminal to bottom | Jumps to the most recent line of the terminal buffer. |
| `Ctrl + Up` | Scroll to previous command | Jumps to the prompt of the command before; it needs shell integration. |
| `Ctrl + Down` | Scroll to next command | Jumps forward to the following command's prompt in the buffer. |
| `Ctrl + F` | Find in terminal | Searches the terminal buffer while the terminal has focus. |
| `Ctrl + C` | Copy terminal selection | Copies the text selected in the terminal, following the platform's standard key. |
| `Ctrl + V` | Paste into terminal | Pastes the clipboard at the terminal prompt. |
| `Alt + Z` | Fit terminal to content width | Widens the terminal columns to the longest wrapped line, or restores them. |

### Debugging and tasks

| Shortcut | Action | Description |
| --- | --- | --- |
| `F5` | Start or continue debugging | Launches a debug session, or resumes the program when it is paused. |
| `F9` | Toggle breakpoint | Sets or clears a breakpoint on the current line. |
| `Ctrl + F5` | Start without debugging | Runs the program without attaching the debugger; the Mac binding also uses Ctrl. |
| `F6` | Pause debugging | Halts the running program so its state can be inspected. |
| `F10` | Step over | Runs the current line without entering the functions it calls. |
| `F11` | Step into | Enters the function called on the current line. |
| `Shift + F11` | Step out | Finishes the current function and stops back at its caller. |
| `Shift + F5` | Stop debugging | Ends the debug session that is currently running. |
| `Ctrl + Shift + B` | Run build task | Runs the task marked as the default build task of the workspace. |

### Chat and inline suggestions

| Shortcut | Action | Description |
| --- | --- | --- |
| `Ctrl + Alt + I` | Open Chat view | Brings up the Chat view for a conversation with the AI agent. |
| `Ctrl + Shift + I` | Open agent mode chat | Opens the Chat view with the agent mode already selected. |
| `Ctrl + I` | Start editor inline chat | Opens a chat prompt inside the editor at the cursor or selection. |
| `Ctrl + I` | Start terminal inline chat | Same key as the editor version, used while the terminal has focus. |
| `Ctrl + Shift + Alt + L` | Toggle quick chat | Opens a small chat prompt without switching to the Chat view, or closes it. |
| `Ctrl + .` | Open agent picker | In the chat input, lists the available agents to switch between. |
| `Ctrl + Alt + .` | Open language model picker | In the chat input, lists the language models that can answer the request. |
| `Ctrl + N` | New chat session | Shares its key with New File; in chat it starts an empty conversation. |
| `Tab` | Accept inline suggestion | Inserts the greyed-out AI suggestion shown at the cursor. |

## Also see

- [VS Code Keyboard shortcuts for Windows](https://code.visualstudio.com/shortcuts/keyboard-shortcuts-windows.pdf)
  _(code.visualstudio.com)_
- [VS Code Keyboard shortcuts for macOS](https://code.visualstudio.com/shortcuts/keyboard-shortcuts-macos.pdf)
  _(code.visualstudio.com)_
