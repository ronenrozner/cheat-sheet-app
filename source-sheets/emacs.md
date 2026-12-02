---
title: Emacs
intro: Keyboard shortcuts used in Emacs, the extensible, customizable, self-documenting real time display text editor.
tags:
  - editor
  - text
---

## Emacs Keyboard Shortcuts

### Files and buffers

| Shortcut | Action | Description |
| --- | --- | --- |
| `Ctrl + X, Ctrl + F` | Open a file | Prompts for a name in the minibuffer and shows the file in a buffer, which is called visiting it. |
| `Ctrl + X, Ctrl + S` | Save the buffer | Writes the current buffer to the file it is visiting. |
| `Ctrl + X, S` | Save all modified buffers | Asks, buffer by buffer, whether to write each one that has unsaved changes. |
| `Ctrl + X, I` | Insert a file | Copies another file's text into the current buffer at the cursor, without visiting that file. |
| `Ctrl + X, Ctrl + V` | Visit a different file | Kills the current buffer and opens the file you name in its place, for when the wrong one was opened. |
| `Ctrl + X, Ctrl + W` | Save as another file | Prompts for a file name, writes the buffer there and visits that file from then on. |
| `Ctrl + X, Ctrl + Q` | Toggle read-only | Switches the current buffer between read-only and writable. |
| `Ctrl + X, B` | Switch to another buffer | Prompts for a buffer name with completion; an unused name creates a new empty buffer. |
| `Ctrl + X, Ctrl + B` | List buffers | Opens a window listing every buffer with its size, mode and visited file. |
| `Ctrl + X, K` | Kill a buffer | Prompts for the buffer to close, defaulting to the current one, and asks first if it has unsaved changes. |
| `Ctrl + Z` | Minimize or suspend Emacs | Minimizes the frame on a graphical display; in a text terminal it suspends the program and returns to the shell. |
| `Ctrl + X, Ctrl + C` | Quit Emacs | Offers to save each modified file buffer first, then ends the session. |

### Getting help

| Shortcut | Action | Description |
| --- | --- | --- |
| `Ctrl + H / F1` | Open the help system | A prefix key: the character typed next chooses what kind of help to show. |
| `Ctrl + H, T` | Start the tutorial | Opens the interactive lesson the card recommends to first-time users. |
| `Ctrl + X, 1` | Close the help window | Makes the window you are editing fill the frame again; the same command as in Multiple windows. |
| `Ctrl + Alt + V` | Scroll the help window | Scrolls the other window, so help text can be read without leaving the buffer being edited. |
| `Ctrl + H, A` | Search commands by keyword | Lists every command whose name matches the word or regexp you type. |
| `Ctrl + H, K` | Describe a key | Press any key sequence afterwards to read the documentation of the command bound to it. |
| `Ctrl + H, F` | Describe a function | Prompts for a function or command name and shows its documentation in a help window. |
| `Ctrl + H, M` | Describe current modes | Documents the major mode and the active minor modes, including their special key bindings. |

### Error recovery

| Shortcut | Action | Description |
| --- | --- | --- |
| `Ctrl + G` | Cancel a command | Stops a running command, or discards a half-typed key sequence or numeric argument. |
| `Alt + X, recover-session` | Recover a crashed session | Lists interrupted sessions and restores their files from the auto-save data. |
| `Ctrl + X, U / Ctrl + _ / Ctrl + /` | Undo last change | Repeat it to step further back through earlier changes in the buffer. |
| `Alt + X, revert-buffer` | Revert buffer to file | Rereads the visited file from disk and discards unsaved edits, after asking for confirmation. |
| `Ctrl + L` | Redraw the display | The same key that recenters the line; it also repaints the display when stray output has corrupted it. |

### Incremental search

| Shortcut | Action | Description |
| --- | --- | --- |
| `Ctrl + S` | Search forward | Finds matches as you type; press it again to jump to the next match. |
| `Ctrl + R` | Search backward | Looks toward the start of the buffer as you type; press again for the previous match. |
| `Ctrl + Alt + S` | Regexp search forward | Reads the typed text as a regular expression instead of literal characters. |
| `Ctrl + Alt + R` | Regexp search backward | Incremental regular-expression search toward the beginning of the buffer. |
| `Alt + P` | Previous search string | During a search, recalls an earlier entry from the search ring. |
| `Alt + N` | Next search string | During a search, moves forward again through the search ring. |
| `Enter` | End the search | Leaves the cursor at the match that was found. |
| `Backspace` | Undo last search character | Removes the most recently typed character and returns to the earlier match. |
| `Ctrl + G` | Abort the search | Returns to where the search began; while a search is failing, it first removes only the unmatched characters. |

### Motion

| Shortcut | Action | Description |
| --- | --- | --- |
| `Ctrl + B` | Back one character | The Left arrow key behaves the same, except in right-to-left paragraphs. |
| `Ctrl + F` | Forward one character | The Right arrow key behaves the same, except in right-to-left paragraphs. |
| `Alt + B` | Back one word | Moves to the start of the word before the cursor. |
| `Alt + F` | Forward one word | Moves to the end of the current or next word. |
| `Ctrl + P` | Previous line | Moves up one screen line, keeping the column where possible, as the Up arrow does. |
| `Ctrl + N` | Next line | Moves down one screen line, keeping the column where possible, as the Down arrow does. |
| `Ctrl + A` | Go to line start | The Home key runs the same command. |
| `Ctrl + E` | Go to line end | The End key runs the same command. |
| `Alt + A` | Back one sentence | Moves to the start of the current sentence, or of the one before if already there. |
| `Alt + E` | Forward one sentence | Moves to the end of the current sentence. |
| `Alt + {` | Back one paragraph | Moves to the beginning of the current or preceding paragraph. |
| `Alt + }` | Forward one paragraph | Moves to the end of the current or following paragraph. |
| `Ctrl + X, [` | Back one page | Moves to the preceding page boundary, which is a formfeed character in the text. |
| `Ctrl + X, ]` | Forward one page | Moves to the next formfeed character, the page separator. |
| `Ctrl + Alt + B` | Back over an expression | Moves backward across one balanced expression, such as a parenthesized group, string or symbol. |
| `Ctrl + Alt + F` | Forward over an expression | Moves forward across one balanced expression; what counts depends on the major mode's syntax. |
| `Ctrl + Alt + A` | Go to function start | Moves to the beginning of the current or preceding function definition. |
| `Ctrl + Alt + E` | Go to function end | Moves to the end of the current or following function definition. |
| `Alt + <` | Go to buffer start | Sets the mark at the old position first, so you can jump back. |
| `Alt + >` | Go to buffer end | Leaves the mark at the old position before moving to the last character. |
| `Ctrl + V` | Scroll forward one screen | Shows the next windowful of text, keeping a couple of lines for continuity. |
| `Alt + V` | Scroll back one screen | Shows the windowful of text before the one displayed. |
| `Ctrl + X, <` | Scroll text left | Moves the text in the window leftward, revealing columns further to the right. |
| `Ctrl + X, >` | Scroll text right | Moves the text in the window rightward, back toward the first column. |
| `Ctrl + L` | Recenter the current line | Scrolls the window so the line is centered; pressing again moves it to the top, then the bottom. |
| `Alt + G, G` | Go to line number | Prompts for a line number and moves to the start of that line. |
| `Alt + G, C` | Go to character position | Prompts for a number and moves to that position, counted from the buffer's start. |
| `Alt + M` | Go to first non-blank character | Moves to the first character on the line that is not a space or tab. |

### Killing and deleting

| Shortcut | Action | Description |
| --- | --- | --- |
| `Backspace` | Delete previous character | Deleted text is not saved in the kill ring, so it cannot be yanked back. |
| `Ctrl + D` | Delete next character | Removes the character under the cursor without saving it to the kill ring. |
| `Alt + Backspace` | Kill word backward | Kills from the cursor back to the start of the word. |
| `Alt + D` | Kill word forward | Kills from the cursor to the end of the word. |
| `Alt + 0, Ctrl + K` | Kill to line start | The zero argument makes the line-kill command remove the text before the cursor instead. |
| `Ctrl + K` | Kill to line end | On an empty line or at a line's end it removes the line break instead. |
| `Ctrl + X, Backspace` | Kill sentence backward | Kills back to the beginning of the sentence. |
| `Alt + K` | Kill sentence forward | Kills from the cursor through the end of the sentence. |
| `Alt + -, Ctrl + Alt + K` | Kill expression backward | A negative argument reverses the expression-kill command, so it removes the balanced expression before the cursor. |
| `Ctrl + Alt + K` | Kill expression forward | Kills the balanced expression that follows the cursor. |
| `Ctrl + W` | Kill region | Cuts the text between the mark and the cursor and saves it in the kill ring. |
| `Alt + W` | Copy region | Saves the region in the kill ring without removing it from the buffer. |
| `Alt + Z` | Zap to character | Type a character next: everything up to and including where it appears again is killed. |
| `Ctrl + Y` | Yank last kill | Pastes the most recently killed or copied text at the cursor. |
| `Alt + Y` | Yank earlier kill | Right after a yank, swaps the pasted text for the entry before it in the kill ring. |

### Marking

| Shortcut | Action | Description |
| --- | --- | --- |
| `Ctrl + @ / Ctrl + Space` | Set the mark | Starts a region at the cursor; moving the cursor then extends the selection. |
| `Ctrl + X, Ctrl + X` | Swap point and mark | Jumps to the other end of the region and reactivates it. |
| `Alt + @` | Mark next word | Puts the mark at the end of the next word without moving the cursor; an argument sets the word count. |
| `Alt + H` | Mark paragraph | Selects the paragraph around or after the cursor, with the cursor at its beginning. |
| `Ctrl + X, Ctrl + P` | Mark page | Selects the current page, the text between two formfeed characters. |
| `Ctrl + Alt + @` | Mark expression | Sets the mark after the next balanced expression and leaves the cursor in place. |
| `Ctrl + Alt + H` | Mark function | Selects the whole function definition around the cursor. |
| `Ctrl + X, H` | Select entire buffer | Puts the cursor at the beginning and the mark at the end of the buffer. |

### Query replace

| Shortcut | Action | Description |
| --- | --- | --- |
| `Alt + %` | Query replace | Prompts for the text to find and its replacement, then asks at each match. |
| `Alt + X, query-replace-regexp` | Query replace with regexp | Asks the same questions, but the search text is a regular expression. |
| `Space / Y` | Replace and continue | Answer at a match: accepts the replacement and moves to the next match. |
| `,` | Replace and stay | Makes the replacement but stays on it so the result can be checked. |
| `Backspace / N` | Skip this match | Leaves the match unchanged and moves to the next one. |
| `!` | Replace all remaining | Changes every later match without asking again. |
| `^` | Go back one match | Returns to the match before this one, in case it was answered wrongly. |
| `Enter` | Stop replacing | Ends the command and leaves the remaining matches as they are. |
| `Ctrl + R` | Enter a recursive edit | Pauses the questions so you can edit the text around the match by hand. |
| `Ctrl + Alt + C` | Exit the recursive edit | Returns to the interrupted command, such as the next replacement question. |

### Multiple windows

| Shortcut | Action | Description |
| --- | --- | --- |
| `Ctrl + X, 1` | Delete other windows | Makes the selected window fill the whole frame. |
| `Ctrl + X, 5, 1` | Delete other frames | Closes every frame on the terminal except the selected one. |
| `Ctrl + X, 2` | Split window below | Divides the selected window into two, one above the other, both showing the same buffer. |
| `Ctrl + X, 5, 2` | Create a new frame | Opens another frame, the frame-level counterpart of splitting a window. |
| `Ctrl + X, 0` | Delete this window | Closes the selected window; its buffer stays open and its space goes to neighbouring windows. |
| `Ctrl + X, 5, 0` | Delete this frame | Closes the selected frame, which fails with an error when it is the only one. |
| `Ctrl + X, 3` | Split window right | Divides the selected window into two placed left and right. |
| `Ctrl + Alt + V` | Scroll the other window | Scrolls the next window forward without selecting it. |
| `Ctrl + X, O` | Switch to another window | Moves the cursor to the next window in cyclic order. |
| `Ctrl + X, 5, O` | Switch to another frame | Selects the next frame and raises it. |
| `Ctrl + X, 4, B` | Switch buffer in other window | Prompts for a buffer and shows it in another window, which becomes selected. |
| `Ctrl + X, 5, B` | Switch buffer in other frame | Prompts for a buffer and selects it in a different frame. |
| `Ctrl + X, 4, Ctrl + O` | Show buffer in other window | Displays the chosen buffer in another window but keeps the current window selected. |
| `Ctrl + X, 5, Ctrl + O` | Show buffer in other frame | Displays the chosen buffer in another frame without switching to it. |
| `Ctrl + X, 4, F` | Open file in other window | Prompts for a file name and visits it in another window. |
| `Ctrl + X, 5, F` | Open file in other frame | Prompts for a file name and visits it in a different frame. |
| `Ctrl + X, 4, R` | Open file read-only, other window | Visits the named file in another window with editing switched off. |
| `Ctrl + X, 5, R` | Open file read-only, other frame | Visits the named file in a different frame with editing switched off. |
| `Ctrl + X, 4, D` | Open Dired in other window | Prompts for a directory and lists it with the Dired file manager in another window. |
| `Ctrl + X, 5, D` | Open Dired in other frame | Prompts for a directory and lists it with Dired in a different frame. |
| `Ctrl + X, 4, .` | Find definition in other window | Looks up the identifier at the cursor and shows where it is defined in another window. |
| `Ctrl + X, 5, .` | Find definition in other frame | Looks up the identifier at the cursor and shows its definition in a different frame. |
| `Ctrl + X, ^` | Make window taller | Adds one line to the selected window's height; a numeric argument gives the line count. |
| `Ctrl + X, {` | Make window narrower | Takes one column from the selected window's width. |
| `Ctrl + X, }` | Make window wider | Adds one column to the selected window's width. |

### Formatting

| Shortcut | Action | Description |
| --- | --- | --- |
| `Tab` | Indent current line | Indents according to the major mode, for example to the right depth in program code. |
| `Ctrl + Alt + \` | Indent region | Re-indents every line of the region as Tab would. |
| `Ctrl + Alt + Q` | Indent expression | Re-indents all lines inside the balanced expression that starts at the cursor. |
| `Ctrl + X, Tab` | Indent region rigidly | Shifts the region's lines sideways as a block; without an argument, Left and Right then adjust it. |
| `Alt + ;` | Insert or align comment | Adds a comment at the comment column or realigns an existing one; with an active region it comments or uncomments the region. |
| `Ctrl + O` | Open a new line | Inserts a line break after the cursor, which stays where it is. |
| `Ctrl + Alt + O` | Split line vertically | Moves the text after the cursor to a new line, indented to the same column. |
| `Ctrl + X, Ctrl + O` | Delete blank lines | Reduces a run of blank lines to one; on a single blank line it removes that line. |
| `Alt + ^` | Join with previous line | Merges the line into the one above, leaving one space; with an argument it joins the following line. |
| `Alt + \` | Delete horizontal space | Removes all spaces and tabs on both sides of the cursor. |
| `Alt + Space` | Collapse spaces to one | Leaves a single space at the cursor; repeated presses delete all spacing, then restore the original. |
| `Alt + Q` | Fill paragraph | Rewraps the paragraph's lines to fit within the fill column. |
| `Ctrl + X, F` | Set fill column | Uses the numeric argument as the new line width for filling. |
| `Ctrl + X, .` | Set fill prefix | Takes the text from the line's start up to the cursor as the prefix for filled lines. |

### Changing case and transposing

| Shortcut | Action | Description |
| --- | --- | --- |
| `Alt + U` | Uppercase word | Converts from the cursor to the end of the word and moves past it. |
| `Alt + L` | Lowercase word | Converts the rest of the word to lower case and moves past it. |
| `Alt + C` | Capitalize word | Makes the first letter of the following word upper case and the rest lower case. |
| `Ctrl + X, Ctrl + U` | Uppercase region | Disabled by default: the first use asks for confirmation and offers to enable it. |
| `Ctrl + X, Ctrl + L` | Lowercase region | Converts the text between cursor and mark; like its uppercase twin it asks before first use. |
| `Ctrl + T` | Transpose characters | Swaps the character before the cursor with the one under it; at a line's end, the last two. |
| `Alt + T` | Transpose words | Swaps the word before the cursor with the word after it, leaving punctuation between them in place. |
| `Ctrl + X, Ctrl + T` | Transpose lines | Swaps the current line with the one above it. |
| `Ctrl + Alt + T` | Transpose expressions | Swaps the balanced expressions before and after the cursor. |

### The minibuffer

| Shortcut | Action | Description |
| --- | --- | --- |
| `Tab` | Complete input | Fills in as much of the name as the matching candidates share. |
| `Space` | Complete one word | Completes only up to the next hyphen or space; not available when reading file names. |
| `Enter` | Submit the input | Sends the minibuffer text to the command, completing it first where a full match is required. |
| `?` | List completions | Opens a window showing every candidate that matches the text typed so far. |
| `Alt + P` | Previous history entry | Brings back an earlier input of the same kind into the minibuffer. |
| `Alt + N` | Next history entry | Moves to a later input; past the newest entry it offers the command's default values. |
| `Alt + R` | Search history backward | Prompts for a regexp and recalls the nearest earlier entry that matches it. |
| `Alt + S` | Search history forward | Prompts for a regexp and recalls the next later entry that matches it. |
| `Ctrl + G` | Cancel the minibuffer | Leaves the prompt and abandons the command that was asking for input. |
| `Ctrl + X, Esc, Esc` | Repeat last minibuffer command | Shows the earlier command as Lisp text to edit, then runs it again on Enter. |
| `F10` | Open the menu bar | Gives keyboard access to the menus; the card points it out for text terminals. |

### Spell check

| Shortcut | Action | Description |
| --- | --- | --- |
| `Alt + $` | Check word spelling | Offers corrections when the word at the cursor is misspelled; with an active region it checks every word there. |
| `Alt + X, ispell-region` | Check region spelling | Steps through each misspelled word between cursor and mark. |
| `Alt + X, ispell-buffer` | Check buffer spelling | Runs the checker from the start of the buffer to its end. |
| `Alt + X, flyspell-mode` | Toggle Flyspell mode | Highlights misspelled words while you type, without interrupting the typing. |

### Tags

| Shortcut | Action | Description |
| --- | --- | --- |
| `Alt + .` | Find a definition | Jumps to the place where the identifier at the cursor is defined. |
| `Alt + X, visit-tags-table` | Select a tags table | Prompts for the TAGS file that later tag commands should use. |
| `Alt + X, tags-search` | Search tagged files | Looks for a regexp through every file named in the tags table, stopping at the first match. |
| `Alt + X, tags-query-replace` | Query replace in tagged files | Runs a regexp query-replace across every file in the tags table. |

### Shells

| Shortcut | Action | Description |
| --- | --- | --- |
| `Alt + !` | Run a shell command | Reads one command line in the minibuffer and shows its output in the echo area or a buffer. |
| `Alt + &` | Run shell command in background | Starts the command without waiting for it; output collects in a separate buffer. |
| `Alt + \|` | Pipe region to shell command | Sends the region's text to the command as its input and displays the output. |
| `Ctrl + U, Alt + \|` | Filter region through command | With the prefix argument, the command's output replaces the region in the buffer. |
| `Alt + X, shell` | Open an interactive shell | Starts a subshell whose input and output go through a buffer named *shell*. |

### Rectangles and registers

| Shortcut | Action | Description |
| --- | --- | --- |
| `Ctrl + X, R, R` | Copy rectangle to register | Prompts for a register name and stores the rectangle between mark and cursor in it. |
| `Ctrl + X, R, K` | Kill rectangle | Removes the rectangle whose corners are the mark and the cursor, saving it for a later rectangle yank. |
| `Ctrl + X, R, Y` | Yank rectangle | Inserts the last killed rectangle with its upper left corner at the cursor. |
| `Ctrl + X, R, O` | Open rectangle | Fills the marked rectangle with blanks and pushes its former contents to the right. |
| `Ctrl + X, R, C` | Clear rectangle | Overwrites everything inside the rectangle with spaces. |
| `Ctrl + X, R, T` | Replace rectangle with string | Replaces the rectangle's contents on every line with the text typed at the prompt. |
| `Ctrl + X, R, S` | Copy region to register | Prompts for a register name, a single character, and stores the region's text there. |
| `Ctrl + X, R, I` | Insert register | Prompts for a register and inserts the text it holds at the cursor. |
| `Ctrl + X, R, Space` | Save position to register | Records the cursor's place, and its buffer, under a register name. |
| `Ctrl + X, R, J` | Jump to register | Returns to a position stored earlier, switching buffers if necessary. |

### Abbrevs

| Shortcut | Action | Description |
| --- | --- | --- |
| `Ctrl + X, A, G` | Add global abbrev | Uses the word before the cursor as the expansion and prompts for the abbreviation, valid in all modes. |
| `Ctrl + X, A, L` | Add mode abbrev | Defines an abbreviation for the word before the cursor that applies only in the current major mode. |
| `Ctrl + X, A, I, G` | Define word as global abbrev | Treats the word before the cursor as the abbreviation and prompts for its expansion. |
| `Ctrl + X, A, I, L` | Define word as mode abbrev | Prompts for the expansion of the word before the cursor, for the current major mode only. |
| `Ctrl + X, A, E` | Expand abbrev | Expands the abbreviation before the cursor, even when Abbrev mode is off. |
| `Alt + /` | Dynamic abbrev expansion | Completes the word before the cursor from words elsewhere in the buffer; repeat for other candidates. |

### Commands and arguments

| Shortcut | Action | Description |
| --- | --- | --- |
| `Alt + X` | Execute a named command | Type the command's name in the minibuffer, with completion available, and finish with Enter. |
| `Ctrl + U` | Numeric argument | Type digits after it to give the next command a count; alone it means four. |
| `Alt + -` | Negative argument | Gives the next command an argument of minus one, usually reversing its direction. |
| `Ctrl + Q` | Quoted insert | Inserts the next character typed literally, so control characters can be put in the text. |

### Keyboard macros

| Shortcut | Action | Description |
| --- | --- | --- |
| `Ctrl + X, (` | Start recording a macro | From here on, the keys you type are both executed and stored as the macro. |
| `Ctrl + X, )` | Stop recording the macro | Ends the definition without running the macro. |
| `Ctrl + X, E` | Run the last macro | Replays the most recent macro; if one is still being recorded, it ends the recording first. |
| `Ctrl + U, Ctrl + X, (` | Append to the last macro | With the prefix argument, recording adds further keys onto the end of the previous macro. |
| `Alt + X, name-last-kbd-macro` | Name the last macro | Turns the macro into a command with the name you type, valid for the current session. |
| `Alt + X, insert-kbd-macro` | Insert macro as Lisp | Writes Lisp code defining a named macro into the buffer, for saving in an init file. |

### Emacs Lisp and customization

| Shortcut | Action | Description |
| --- | --- | --- |
| `Ctrl + X, Ctrl + E` | Evaluate previous expression | Evaluates the Lisp expression that ends just before the cursor and shows its value in the echo area. |
| `Ctrl + Alt + X` | Evaluate current defun | Evaluates the top-level form that contains the cursor or follows it, such as a function definition. |
| `Alt + X, eval-region` | Evaluate region | Evaluates every Lisp expression between the cursor and the mark. |
| `Alt + :` | Evaluate an expression | Reads a single Lisp expression in the minibuffer and prints its value in the echo area. |
| `Alt + X, load-library` | Load a Lisp library | Prompts for a library name and looks for it in the directories of load-path. |
| `Alt + X, customize` | Open the customization buffer | Shows groups of user options and faces whose values can be edited and saved. |

### International character sets

| Shortcut | Action | Description |
| --- | --- | --- |
| `Ctrl + X, Enter, L` | Set language environment | Prompts for a language name and adjusts default coding systems and input method for it. |
| `Alt + X, list-input-methods` | List input methods | Displays every supported input method with a short description. |
| `Ctrl + \` | Toggle input method | Turns the selected input method on or off; the first use prompts for one. |
| `Ctrl + X, Enter, C` | One-off coding system | Prompts for a coding system that applies only to the command typed immediately after. |
| `Alt + X, list-coding-systems` | List coding systems | Displays every supported coding system with a short description. |
| `Alt + X, prefer-coding-system` | Prefer a coding system | Moves the named coding system to the front of the priority list used when reading files. |

### Info reader

| Shortcut | Action | Description |
| --- | --- | --- |
| `Ctrl + H, I` | Open the Info reader | Shows the directory of installed manuals in Info mode. |
| `Ctrl + H, Shift + S` | Look up symbol in Info | Finds the manual entry for a symbol, choosing the manual by the current major mode. |
| `Space` | Scroll forward | Pages down inside the node and continues into the next node at its end. |
| `Backspace` | Scroll backward | Pages up inside the node and steps to the preceding node at its top. |
| `B` | Go to node start | Jumps back to the top of the node being read. |
| `N` | Next node | Goes to the following node on the same level of the manual. |
| `P` | Previous node | Goes to the preceding node on the same level. |
| `U` | Up one level | Goes to the parent node, usually the menu that lists this one. |
| `M` | Pick a menu item by name | Prompts with completion for a subtopic listed in the node's menu. |
| `1` | Pick menu item 1 to 9 | A digit key opens the menu entry with that position in the node's menu. |
| `F` | Follow a cross reference | Prompts for the name of a reference in the node and jumps to it. |
| `L` | Go back in history | Returns to the node visited just before this one. |
| `D` | Go to the directory node | Shows the top-level list of all installed manuals. |
| `T` | Go to the manual's top node | Jumps to the first node of the manual being read. |
| `G` | Go to a node by name | Prompts for a node name, which may include a manual's file name in parentheses. |
| `H` | Start the Info tutorial | Opens the introductory lesson on using the Info reader. |
| `I` | Search the index | Prompts for a topic and jumps to the node its index entry points to. |
| `S` | Search the manual | Looks for the typed text through the whole manual, starting from the current node. |
| `Q` | Quit Info | Hides the Info buffer and brings back the buffer you were working in. |

### Regular expression syntax

| Shortcut | Action | Description |
| --- | --- | --- |
| `.` | Any single character | Typed in a regexp prompt, matches one character of any kind other than a line break. |
| `*` | Repeat zero or more times | Postfix operator: matches the preceding expression as many times as possible, including none. |
| `+` | Repeat one or more times | Like the star operator, but the preceding expression must match at least once. |
| `?` | Optional match | The preceding expression may match once or be absent. |
| `\` | Quote a special character | Placed before a special character such as the dot or star, makes it match itself. |
| `\\` | Either alternative | Matches either the expression on its left or the one on its right. |
| `\( ... \)` | Capturing group | Groups a sub-expression for repetition or alternation and records what it matched. |
| `\(?: ... \)` | Shy group | Groups without recording the match, so it does not count toward numbered groups. |
| `\(?NUM: ... \)` | Explicitly numbered group | Records the match under the group number written in place of NUM. |
| `\N` | Back reference to a group | With a digit in place of N, matches the same text that group matched. |
| `\b` | Word boundary | Matches the empty string at the beginning or end of a word. |
| `\B` | Not a word boundary | Matches the empty string anywhere except at the edge of a word. |
| `^` | Start of line | Matches the empty string at the beginning of a line. |
| `$` | End of line | Matches the empty string at the end of a line. |
| `\<` | Start of word | Matches the empty string where a word begins. |
| `\>` | End of word | Matches the empty string where a word ends. |
| `\_<` | Start of symbol | Matches the empty string where a symbol begins, as the major mode defines symbols. |
| `\_>` | End of symbol | Matches the empty string where a symbol ends. |
| `\` | Start of buffer | Matches the empty string at the very beginning of the buffer or string. |
| `\'` | End of buffer | Matches the empty string at the very end of the buffer or string. |
| `[ ... ]` | Character set | Matches any one of the characters listed between the brackets. |
| `[^ ... ]` | Complemented character set | Matches any one character that is not listed between the brackets. |
| `\w` | Word character | Matches any character that the syntax table classes as part of a word. |
| `\W` | Non-word character | Matches any character that is not a word constituent. |
| `\sC` | Character of a syntax class | C is a one-character code for the class, such as w for word constituents or - for whitespace. |
| `\SC` | Character outside a syntax class | Matches any character whose syntax class is not the one C names. |
| `\cC` | Character of a category | C is a one-character category code; g, for example, stands for Greek characters. |
| `\CC` | Character outside a category | Matches any character that does not belong to the category C names. |

## Also See

- [Emacs](https://www.gnu.org/software/emacs)
