---
title: Tmux
intro: The tmux cheat sheet quick reference of most commonly used shortcuts and commands
tags:
  - utility
  - terminal
  - session
---

## tmux Keyboard Shortcuts

### Starting and attaching sessions

| Shortcut | Action | Description |
| --- | --- | --- |
| `tmux new` | Start a new session | Creates a session with one window and attaches to it; the first one also starts the tmux server. |
| `tmux new -s NAME` | Start a named session | Without -s, sessions are called 0, 1 and so on in the order they are made. |
| `tmux new -A -s NAME` | Attach or create session | Attaches when a session of that name is already running and creates it otherwise. |
| `tmux attach` | Attach to latest session | With no target, tmux picks the session used last among those that have no client. |
| `tmux attach -t NAME` | Attach to a named session | Clients already attached to that session stay connected. |
| `tmux attach -d -t NAME` | Attach and detach others | Disconnects every other client from the session while attaching this one. |
| `tmux ls` | List sessions | Short for list-sessions; each line shows a session name, its window count and when it was created. |
| `tmux kill-session -t NAME` | Kill a session | Closes the windows that belong only to that session and detaches its clients; no default key runs it. |
| `tmux kill-server` | Stop tmux entirely | Ends the server with all its sessions; typed after Ctrl + B, : it is kill-server without the word tmux. |

### Sessions and clients

| Shortcut | Action | Description |
| --- | --- | --- |
| `Ctrl + B, D` | Detach client | The session and everything running in it stay alive in the background until a client attaches again. |
| `Ctrl + B, Shift + D` | Choose client to detach | Opens client mode, a list of attached clients; Enter detaches the selected one. |
| `Ctrl + B, $` | Rename session | Opens a prompt for the new name of the attached session. |
| `Ctrl + B, S` | Choose session from tree | Opens tree mode showing only sessions, with the attached one selected. |
| `Ctrl + B, (` | Previous session | Runs switch-client -p for the attached client. |
| `Ctrl + B, )` | Next session | Runs switch-client -n for the attached client. |
| `Ctrl + B, Shift + L` | Last session | Returns the client to the session it was attached to before this one. |
| `Ctrl + B, Ctrl + Z` | Suspend client | Stops the client by sending it SIGTSTP, the terminal stop signal. |

### Windows

| Shortcut | Action | Description |
| --- | --- | --- |
| `Ctrl + B, C` | New window | The window gets the first free index and becomes the current window of the session. |
| `Ctrl + B, &` | Kill window | Asks for confirmation, then closes the window together with every pane in it. |
| `Ctrl + B, ,` | Rename window | Opens a prompt for the new name of the window you are in. |
| `Ctrl + B, N` | Next window | Follows the window numbers: from window 1 it goes to window 2 when that exists. |
| `Ctrl + B, P` | Previous window | Goes to the window one position lower in the numbered window list. |
| `Ctrl + B, L` | Last window | Returns to the window that was current before this one. |
| `Ctrl + B, 0-9` | Select window by number | Each digit jumps straight to the window that has this index. |
| `Ctrl + B, '` | Select window by index | Opens a prompt; type an index and tmux changes to that window. |
| `Ctrl + B, W` | Choose window from tree | Opens tree mode with sessions expanded to their windows and the current window selected. |
| `Ctrl + B, .` | Move window | Prompts for the new index; an index that is already taken produces an error. |
| `Ctrl + B, F` | Find window | Prompts for text, then shows only panes whose visible content, title or window name contains it. |
| `Ctrl + B, I` | Window info | Runs display-message, which writes its text to the status line. |
| `Ctrl + B, Alt + N` | Next window with alert | Skips windows that carry no bell or activity marker. |
| `Ctrl + B, Alt + P` | Previous window with alert | Searches backward for the nearest window showing a bell or activity marker. |
| `Ctrl + B, <` | Window menu | Opens a menu with entries such as Swap Left, Rename, Kill and New After. |
| `Ctrl + B, Shift + Up` | Pan window view up | Moves the shown area by 10 lines when the window is larger than the terminal of the client. |
| `Ctrl + B, Shift + Down` | Pan window view down | |
| `Ctrl + B, Shift + Left` | Pan window view left | Shifts the shown area by 10 columns per press. |
| `Ctrl + B, Shift + Right` | Pan window view right | |
| `Ctrl + B, Delete` | Reset window view | Goes back to tracking the cursor after the view was panned. |

### Panes and layouts

| Shortcut | Action | Description |
| --- | --- | --- |
| `Ctrl + B, %` | Split left and right | Puts the new pane to the right of the active one; the command behind it is split-window -h. |
| `Ctrl + B, "` | Split top and bottom | Puts the new pane below the active one, using split-window without flags. |
| `Ctrl + B, *` | New floating pane | Runs new-pane; the pane floats above the tiled panes of the window. |
| `Ctrl + B, X` | Kill pane | Asks for confirmation and closes only the active pane. |
| `Ctrl + B, Z` | Zoom pane | The pane fills the whole window and hides the others; pressing it again restores the layout. |
| `Ctrl + B, !` | Break pane to window | The pane leaves its window and becomes the only pane of a new one. |
| `Ctrl + B, {` | Swap with previous pane | Runs swap-pane -U, which exchanges the active pane with the one before it. |
| `Ctrl + B, }` | Swap with next pane | Runs swap-pane -D, which exchanges the active pane with the one after it. |
| `Ctrl + B, Ctrl + O` | Rotate panes forwards | Runs rotate-window, which moves every pane on to the next position. |
| `Ctrl + B, Alt + O` | Rotate panes backwards | Runs rotate-window -D, the reverse of Ctrl + B, Ctrl + O. |
| `Ctrl + B, M` | Mark pane | Toggles the mark; only one pane is marked across all sessions, shown by a green background on its border. |
| `Ctrl + B, Shift + M` | Clear marked pane | Afterwards no pane is marked in any session. |
| `Ctrl + B, Space` | Next layout | Steps through the preset layouts one after another. |
| `Ctrl + B, Alt + 1` | Even-horizontal layout | All panes sit side by side with equal widths. |
| `Ctrl + B, Alt + 2` | Even-vertical layout | All panes are stacked from top to bottom with equal heights. |
| `Ctrl + B, Alt + 3` | Main-horizontal layout | One large pane on top, the others in a row along the bottom. |
| `Ctrl + B, Alt + 4` | Main-vertical layout | One large pane on the left, the others stacked on the right. |
| `Ctrl + B, Alt + 5` | Tiled layout | Gives every pane a similar share of the window in a grid of rows and columns. |
| `Ctrl + B, Alt + 6` | Main-horizontal-mirrored layout | The main-horizontal arrangement flipped: the large pane is at the bottom. |
| `Ctrl + B, Alt + 7` | Main-vertical-mirrored layout | The main-vertical arrangement flipped: the large pane is on the right. |
| `Ctrl + B, Shift + E` | Spread panes evenly | Runs select-layout -E on the active pane and the panes next to it. |
| `Ctrl + B, >` | Pane menu | Opens a menu with entries for the active pane, among them Horizontal Split. |

### Moving between panes

| Shortcut | Action | Description |
| --- | --- | --- |
| `Ctrl + B, O` | Next pane | Goes to the following pane in pane-number order. |
| `Ctrl + B, ;` | Last pane | Returns to the pane that was active before this one. |
| `Ctrl + B, Up` | Select pane above | Wraps around: from a pane at the top it goes to one at the bottom. |
| `Ctrl + B, Down` | Select pane below | From a pane at the bottom edge it wraps to a pane at the top. |
| `Ctrl + B, Left` | Select pane to the left | Repeatable: more arrow presses within the repeat time need no prefix. |
| `Ctrl + B, Right` | Select pane to the right | |
| `Ctrl + B, Q` | Show pane numbers | While the numbers are visible, pressing one of them makes that pane active. |

### Resizing panes

| Shortcut | Action | Description |
| --- | --- | --- |
| `Ctrl + B, Ctrl + Up` | Resize pane up one cell | Runs resize-pane -U; the step is a single line. |
| `Ctrl + B, Ctrl + Down` | Resize pane down one cell | |
| `Ctrl + B, Ctrl + Left` | Resize pane left one cell | |
| `Ctrl + B, Ctrl + Right` | Resize pane right one cell | Repeats without the prefix while presses follow within the repeat time, 500 ms by default. |
| `Ctrl + B, Alt + Up` | Resize pane up five cells | Runs resize-pane -U 5 for larger steps. |
| `Ctrl + B, Alt + Down` | Resize pane down five cells | |
| `Ctrl + B, Alt + Left` | Resize pane left five cells | |
| `Ctrl + B, Alt + Right` | Resize pane right five cells | |

### Copy mode and paste buffers

| Shortcut | Action | Description |
| --- | --- | --- |
| `Ctrl + B, [` | Enter copy mode | Freezes the output of the pane so text can be selected and the scrollback read; keys inside need no prefix. |
| `Ctrl + B, Page Up` | Copy mode, one page up | Opens copy mode already moved one page into the scrollback. |
| `Ctrl + B, ]` | Paste latest buffer | Inserts the newest paste buffer into the active pane. |
| `Ctrl + B, =` | Choose buffer to paste | Opens buffer mode, a list of buffers with a preview; Enter pastes the selected one. |
| `Ctrl + B, #` | List paste buffers | Runs list-buffers, the plain-text counterpart of the chooser on Ctrl + B, =. |
| `Ctrl + B, -` | Delete latest buffer | Removes only the newest buffer; earlier ones remain available. |

### Copy mode keys shared by vi and emacs

| Shortcut | Action | Description |
| --- | --- | --- |
| `F` | Jump forward to character | Type the target character next; the cursor moves to its next occurrence on the line. |
| `Shift + F` | Jump backward to character | Looks for the typed character toward the start of the line. |
| `;` | Repeat last jump | |
| `,` | Repeat jump reversed | |
| `N` | Repeat search | |
| `Shift + N` | Repeat search reversed | |
| `Shift + X` | Set mark | Marks the line with the cursor so that Alt + X can return to it. |
| `Alt + X` | Jump to mark | |
| `Shift + P` | Toggle position indicator | Hides or shows the indicator in the top right corner that gives the position in the history. |
| `R` | Refresh from pane | Loads the present content of the pane into copy mode, whose view is otherwise frozen. |

### Copy mode movement with vi keys

| Shortcut | Action | Description |
| --- | --- | --- |
| `H` | Cursor left | Left, Backspace and Ctrl + H run the same command in this key table. |
| `J` | Cursor down | The Down arrow runs the same command. |
| `K` | Cursor up | The Up arrow runs the same command. |
| `L` | Cursor right | The Right arrow runs the same command. |
| `0` | Start of line | Home runs the same command in this key table. |
| `$` | End of line | End runs the same command in this key table. |
| `^` | Back to indentation | |
| `W` | Next word | Stops at the start of the following word; the word-separators option sets what divides words. |
| `E` | End of next word | |
| `B` | Previous word | Stops at the start of the word before the cursor. |
| `Shift + W` | Next space-separated word | Works like W without Shift, but only a space counts as a word separator. |
| `Shift + E` | End of space-separated word | |
| `Shift + B` | Previous space-separated word | |
| `{` | Previous paragraph | |
| `}` | Next paragraph | |
| `%` | Matching bracket | |
| `Shift + H` | Top line of pane | |
| `Shift + M` | Middle line of pane | |
| `Shift + L` | Bottom line of pane | |
| `G` | Top of history | |
| `Shift + G` | Bottom of history | |
| `:` | Go to line | Opens a prompt for the line to move to. |
| `Ctrl + U` | Half page up | |
| `Ctrl + D` | Half page down | |
| `Ctrl + B` | Page up | Page Up runs the same command; with the default prefix, Ctrl + B is read as the prefix first. |
| `Ctrl + F` | Page down | Page Down runs the same command in this key table. |
| `Ctrl + Y` | Scroll view up | Shift + K and Ctrl + Up run the same command. |
| `Ctrl + E` | Scroll view down | Shift + J and Ctrl + Down run the same command. |
| `Z` | Centre current line | The view scrolls until the line with the cursor sits in the middle. |
| `T` | Jump forward before character | Stops one character short, just in front of the target. |
| `Shift + T` | Jump backward after character | |

### Copy mode selection and search with vi keys

| Shortcut | Action | Description |
| --- | --- | --- |
| `Space` | Begin selection | Start selecting text from the cursor position. |
| `V` | Rectangle selection | Ctrl + V runs the same command in this key table. |
| `Shift + V` | Select line | |
| `O` | Go to other end of selection | |
| `Esc` | Clear selection | |
| `Enter` | Copy selection and exit | The text becomes the newest paste buffer, ready for Ctrl + B, ]. |
| `Shift + A` | Append selection and exit | Adds the selected text to the top paste buffer rather than making a new buffer. |
| `Q` | Exit copy mode | Leaves without copying; Ctrl + C runs the same command. |
| `/` | Search forward | Opens a prompt for the text to find after the cursor. |
| `?` | Search backward | Opens a prompt for the text to find before the cursor. |

### Copy mode movement with emacs keys

| Shortcut | Action | Description |
| --- | --- | --- |
| `Up` | Cursor up | Ctrl + P runs the same command. |
| `Down` | Cursor down | Ctrl + N runs the same command. |
| `Left` | Cursor left | Ctrl + B is bound to the same command, though the default prefix claims that key first. |
| `Right` | Cursor right | Ctrl + F runs the same command. |
| `Ctrl + A` | Start of line | Home is bound to the same command. |
| `Ctrl + E` | End of line | End is bound to the same command. |
| `Alt + M` | Back to indentation | |
| `Alt + F` | End of next word | |
| `Alt + B` | Previous word | |
| `Alt + {` | Previous paragraph | |
| `Alt + }` | Next paragraph | |
| `Ctrl + Alt + F` | Next matching bracket | |
| `Ctrl + Alt + B` | Previous matching bracket | |
| `Alt + Shift + R` | Top line of pane | |
| `Alt + R` | Middle line of pane | |
| `Alt + <` | Top of history | |
| `Alt + >` | Bottom of history | |
| `G` | Go to line | Opens a prompt for the line to move to. |
| `Alt + Up` | Half page up | |
| `Alt + Down` | Half page down | |
| `Page Up` | Page up | Alt + V runs the same command. |
| `Page Down` | Page down | Ctrl + V and Space run the same command. |
| `Ctrl + Up` | Scroll view up | |
| `Ctrl + Down` | Scroll view down | |
| `Ctrl + L` | Recentre current line | Each press moves the line with the cursor on: to the centre, then the top, then the bottom. |
| `Alt + L` | Cursor to horizontal centre | |

### Copy mode selection and search with emacs keys

| Shortcut | Action | Description |
| --- | --- | --- |
| `Ctrl + Space` | Begin selection | |
| `Shift + R` | Rectangle selection | |
| `Ctrl + G` | Clear selection | Drops the selection without copying; the same key also stops a search. |
| `Alt + W` | Copy selection and exit | Ctrl + W copies and leaves copy mode as well. |
| `Esc` | Exit copy mode | Q and Ctrl + C run the same command. |
| `Ctrl + S` | Incremental search forward | Matches are found while the search text is being typed. |
| `Ctrl + R` | Incremental search backward | |

### Command prompt and help

| Shortcut | Action | Description |
| --- | --- | --- |
| `Ctrl + B, :` | Command prompt | The prompt replaces the status line; several commands can be joined with a semicolon. |
| `Ctrl + B, ?` | List key bindings | Shows every key with its description in view mode; Q leaves the list. |
| `Ctrl + B, /` | Describe one key | Prompts for a key press and prints the description of that key. |
| `Ctrl + B, Ctrl + B` | Send prefix to program | Passes a single Ctrl + B to the program in the active pane. |
| `Ctrl + B, Shift + C` | Customize options | Opens customize mode: a list for looking through options and key bindings and editing them. |
| `Ctrl + B, T` | Show clock | Runs clock-mode in the active pane. |
| `Ctrl + B, R` | Redraw client | Runs refresh-client to repaint the attached terminal. |
| `Ctrl + B, ~` | Show messages | Runs show-messages, the log of earlier messages kept by the server. |

### Configuration commands

| Shortcut | Action | Description |
| --- | --- | --- |
| `tmux source-file ~/.tmux.conf` | Reload the configuration file | tmux runs the file only when the server starts; this runs it again, as :source ~/.tmux.conf does at the command prompt. |
| `set -g prefix C-a` | Change the prefix key | A line for ~/.tmux.conf; the prefix is an option, so every prefix shortcut then starts with Ctrl + A. |
| `unbind C-b` | Remove old prefix binding | Second line of the prefix change: it frees the key that used to send the prefix. |
| `bind C-a send-prefix` | Bind new prefix pass-through | Third line of the prefix change: pressing the new prefix twice passes it to the program. |
| `set -g mouse on` | Turn mouse support on | The mouse can then pick panes and windows, drag pane borders, copy text and open menus. |
| `set -g mode-keys vi` | Use vi keys in copy mode | Copy mode then reads the copy-mode-vi key table instead of copy-mode. |
| `set -g status-keys vi` | Use vi keys at the prompt | The option behind it sets the key bindings of the command prompt. |
| `tmux lsk -N` | List keys with descriptions | The shell form of Ctrl + B, ?; lsk is the alias of list-keys. |
| `tmux lsk -Tprefix` | List one key table | Prints the table as bind-key commands; copy-mode and copy-mode-vi are the names of the copy mode tables. |
| `tmux show -g` | Show global session options | With -s it prints the server options and with -wg the global window options. |
