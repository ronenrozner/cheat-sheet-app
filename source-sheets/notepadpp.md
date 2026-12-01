---
title: Notepad++
intro: Notepad++ Keyboard Shortcuts
tags:
  - editor
  - code
---

## Getting Started

### File management

| Shortcut | Action | Description |
| --- | --- | --- |
| `Ctrl + N` | New | Creates an empty, unsaved document in a new tab. |
| `Ctrl + O` | Open | Shows the file-selection dialog for loading an existing file into a tab. |
| `Ctrl + R` | Reload from Disk | Re-reads the file from the filesystem and drops unsaved edits, bookmarks and change history. |
| `Ctrl + S` | Save | Writes the current document to the file name it already has. |
| `Ctrl + Alt + S` | Save As | Asks for a new file name and keeps working with that new file afterwards. |
| `Ctrl + Shift + S` | Save All | Saves every document that is open in either of the two views. |
| `Ctrl + W` | Close | Closes the active document and asks about saving when it has been modified. |
| `Ctrl + Shift + W` | Close All | Closes every open document, prompting for each one with unsaved changes. |
| `Ctrl + P` | Print | Opens the Print dialog for the active file. |
| `Ctrl + Shift + T` | Restore Recent Closed File | Reopens the file closed most recently, the top entry of the Recent Files list. |
| `Alt + F4` | Exit | Quits Notepad++; with Remember current session enabled, the open files come back at the next launch. |

### Document tabs

| Shortcut | Action | Description |
| --- | --- | --- |
| `Ctrl + Numpad 1` | 1st Tab | Activates the first tab on the tab bar of the active view. |
| `Ctrl + Numpad 2` | 2nd Tab | Activates the second tab on the tab bar of the active view. |
| `Ctrl + Numpad 3` | 3rd Tab | Activates the third tab on the tab bar of the active view. |
| `Ctrl + Numpad 4` | 4th Tab | Activates the fourth tab on the tab bar of the active view. |
| `Ctrl + Numpad 5` | 5th Tab | Activates the fifth tab on the tab bar of the active view. |
| `Ctrl + Numpad 6` | 6th Tab | Activates the sixth tab on the tab bar of the active view. |
| `Ctrl + Numpad 7` | 7th Tab | Activates the seventh tab on the tab bar of the active view. |
| `Ctrl + Numpad 8` | 8th Tab | Activates the eighth tab on the tab bar of the active view. |
| `Ctrl + Numpad 9` | 9th Tab | Activates the ninth tab on the tab bar of the active view. |
| `Ctrl + Page Down` | Next Tab | Activates the following tab on the tab bar and wraps around after the last one. |
| `Ctrl + Page Up` | Previous Tab | Activates the preceding tab on the tab bar and wraps around before the first one. |
| `Ctrl + Shift + Page Down` | Move Tab Forward | Shifts the current file one slot later in the tab order. |
| `Ctrl + Shift + Page Up` | Move Tab Backward | Shifts the current file one slot earlier in the tab order. |
| `Ctrl + Tab` | Switch to next document | By default a Document Switcher popup lists the files in most-recently-used order while Ctrl stays held. |
| `Ctrl + Shift + Tab` | Switch to previous document | Steps the opposite way through the Document Switcher list while Ctrl stays held. |

### View and window

| Shortcut | Action | Description |
| --- | --- | --- |
| `F11` | Toggle Full Screen Mode | Hides the title bar, menu bar and toolbar and fills the screen; the same key returns to the normal window. |
| `F12` | Post-It | Hides the title bar, menus, toolbar and tab bar but keeps the window at its current size. |
| `F8` | Focus on Another View | Moves the input focus to the other view when both views are visible. |
| `Ctrl + Num +` | Zoom In | Enlarges the text of the current view only; the key is plus on the numeric keypad. |
| `Ctrl + Num -` | Zoom Out | Shrinks the text of the current view only; the key is minus on the numeric keypad. |
| `Ctrl + Num /` | Restore Default Zoom | Returns the text size of the current view to the default setting. |
| `Ctrl + Alt + R` | Text Direction RTL | Lays the current file out right to left, as needed for Hebrew or Arabic text. |
| `Ctrl + Alt + L` | Text Direction LTR | Switches a file that was set to right-to-left back to left-to-right layout. |

### Clipboard, undo and redo

| Shortcut | Action | Description |
| --- | --- | --- |
| `Ctrl + X` | Cut | With nothing selected it cuts the whole current line instead. |
| `Shift + Delete` | Cut | With nothing selected it deletes the current line and leaves the clipboard alone. |
| `Ctrl + C` | Copy | With nothing selected it copies the whole current line instead. |
| `Ctrl + Insert` | Copy | A second default binding for the Copy command of the Edit menu. |
| `Ctrl + V` | Paste | Inserts the clipboard contents at the caret, replacing any selected text. |
| `Shift + Insert` | Paste | A second default binding for the Paste command of the Edit menu. |
| `Ctrl + Z` | Undo | Reverses the most recent edit in the active document. |
| `Alt + Backspace` | Undo | A second default binding, listed under SCI_UNDO in the Shortcut Mapper. |
| `Ctrl + Y` | Redo | Reapplies the edit that Undo reversed last. |
| `Ctrl + Shift + Z` | Redo | A second default binding, listed under SCI_REDO in the Shortcut Mapper. |

### Editing lines

| Shortcut | Action | Description |
| --- | --- | --- |
| `Enter` | Insert new line | Starts a new line at the caret and applies the indentation rules. |
| `Shift + Enter` | Insert new line | Does the same as plain Enter in the editor; both keys are bound to SCI_NEWLINE. |
| `Tab` | Indent or insert tab | With a selection it indents the selected text by one tab stop instead of inserting a tab. |
| `Shift + Tab` | Unindent (back tab) | At the start of a line's text it removes one indent level; elsewhere the caret jumps back one tab stop. |
| `Insert` | Toggle insert/overtype mode | Listed as SCI_EDITTOGGLEOVERTYPE on the Scintilla commands tab of the Shortcut Mapper. |
| `Ctrl + D` | Duplicate selection or current line | Selection-aware; the menu command Duplicate Current Line ignores the selection and has no default key. |
| `Ctrl + L` | Cut current line | Removes the whole line with its line ending and puts it on the clipboard. |
| `Ctrl + Shift + L` | Delete current line | Removes the whole line with its line ending and leaves the clipboard unchanged. |
| `Ctrl + Shift + X` | Copy current line | Puts the whole line, line ending included, on the clipboard without needing a selection. |
| `Ctrl + T` | Swap line with the one above | Has no effect on the first line of a file. |
| `Ctrl + Shift + Up` | Move Up Current Line | Swaps the caret line with the one above; a selection spanning several lines moves as a group. |
| `Ctrl + Shift + Down` | Move Down Current Line | Swaps the caret line with the one below; a selection spanning several lines moves as a group. |
| `Ctrl + Alt + Enter` | Insert Blank Line Above Current | |
| `Ctrl + Alt + Shift + Enter` | Insert Blank Line Below Current | |
| `Ctrl + I` | Split Lines | Breaks long lines at the right-most vertical edge, or at the editor window width when no edge is set. |
| `Ctrl + J` | Join Lines | Merges the selected lines into one, putting a single space where each line ending was. |

### Case conversion and comments

| Shortcut | Action | Description |
| --- | --- | --- |
| `Ctrl + Shift + U` | UPPERCASE | Converts the selected text to all capital letters. |
| `Ctrl + U` | lowercase | Converts the selected text to all small letters. |
| `Alt + U` | Proper Case | Capitalizes the first letter of every word and lowercases all the others. |
| `Alt + Shift + U` | Proper Case (blend) | Capitalizes the first letter of every word and leaves the other letters as typed. |
| `Ctrl + Alt + U` | Sentence case | Capitalizes the first letter of each sentence and lowercases all the others. |
| `Ctrl + Alt + Shift + U` | Sentence case (blend) | Capitalizes the first letter of each sentence and leaves the other letters as typed. |
| `Ctrl + Q` | Toggle Single Line Comment | Adds or removes the line-comment prefix defined for the language of the file. |
| `Ctrl + K` | Single Line Comment | Puts the line-comment prefix of the file's language in front of each selected line. |
| `Ctrl + Shift + K` | Single Line Uncomment | Takes the line-comment prefix of the file's language off the selected lines. |
| `Ctrl + Shift + Q` | Block Comment | Wraps the selected text in the block-comment start and end strings of the file's language. |

### Auto-completion

| Shortcut | Action | Description |
| --- | --- | --- |
| `Ctrl + Space` | Function Completion | Forces a completion from the function list of the language, even when automatic completion is switched off. |
| `Ctrl + Enter` | Word Completion | Completes from words in the file; a single match is inserted at once without showing a list. |
| `Ctrl + Alt + Space` | Path Completion | Lists matching file-system paths after you type a drive such as C: and is never triggered automatically. |
| `Ctrl + Shift + Space` | Function Parameters Hint | Shows the call tip for a function while the caret is between its parentheses. |
| `Alt + Up` | Function Parameters Previous Hint | Goes back one definition when the call tip offers several for the same function. |
| `Alt + Down` | Function Parameters Next Hint | Goes forward one definition when the call tip offers several for the same function. |

### Moving the caret

| Shortcut | Action | Description |
| --- | --- | --- |
| `Left` | Move caret left one character | A plain arrow key also ends column mode and returns to a normal stream selection. |
| `Right` | Move caret right one character | With several carets placed by Multi-Editing, the arrow keys move all of them together. |
| `Up` | Move caret up one line | |
| `Down` | Move caret down one line | |
| `Ctrl + Left` | Move to start of previous word | Inside a word it first goes to the start of that word; a run of punctuation counts as a word. |
| `Ctrl + Right` | Move to start of next word | Stops at each switch between alphanumeric characters and punctuation as well as after spaces. |
| `Ctrl + /` | Move to previous word part | Like the word jump, but it also stops inside CamelCase and underscore_separated names. |
| `Ctrl + \` | Move to next word part | Steps forward one segment at a time through names written in CamelCase or with underscores. |
| `Home` | Move to first non-blank character | Pressed again when already at the indent, it goes on to the very start of the line. |
| `End` | Move to end of wrapped line | With line wrap on it stops at the end of the wrapped row first, then at the real line end. |
| `Alt + Home` | Move to start of displayed line | With line wrap on it targets the wrapped row's start; otherwise the real line start. |
| `Alt + End` | Move to end of displayed line | With line wrap on it targets the wrapped row's end; otherwise the real line end. |
| `Ctrl + [` | Move to previous paragraph | Inside a paragraph it goes to the first line of that paragraph before moving further up. |
| `Ctrl + ]` | Move to next paragraph | A paragraph here is a group of lines with no blank line between them. |
| `Page Up` | Move up one page | Moves the caret with the view and stops at the top of the file when less than a page is left. |
| `Page Down` | Move down one page | Moves the caret with the view and stops at the bottom of the file when less than a page is left. |
| `Ctrl + Home` | Move to start of document | |
| `Ctrl + End` | Move to end of document | Handy between the two steps of Begin/End Select when a selection must reach the end of a long file. |
| `Ctrl + Up` | Scroll view up one line | Reveals one more line above the visible text and one fewer below it. |
| `Ctrl + Down` | Scroll view down one line | Reveals one more line below the visible text and one fewer above it. |
| `Ctrl + G` | Go to | Opens a dialog that jumps to a line number or to a byte offset in the document. |
| `Ctrl + B` | Go to Matching Brace | With the caret next to a parenthesis, bracket or brace, jumps to its partner. |

### Selecting text

| Shortcut | Action | Description |
| --- | --- | --- |
| `Ctrl + A` | Select All | Covers the whole text of the active document. |
| `Shift + Left` | Extend selection left one character | Grows or shrinks a normal stream selection by a single character on its left side. |
| `Shift + Right` | Extend selection right one character | Grows or shrinks a normal stream selection by a single character on its right side. |
| `Shift + Up` | Extend selection up one line | Builds a normal stream selection; adding Alt makes it a column block instead. |
| `Shift + Down` | Extend selection down one line | Builds a normal stream selection; with Alt held as well it becomes a column block. |
| `Ctrl + Shift + Left` | Extend selection to previous word | Selects back to the start of the current word, or of the word before it when already there. |
| `Ctrl + Shift + Right` | Select to end of next word | Selects up to the end of the current word first, then to the end of each following word. |
| `Ctrl + Shift + /` | Extend selection to previous word part | Selects backward one CamelCase or underscore segment at a time. |
| `Ctrl + Shift + \` | Extend selection to next word part | Selects forward one CamelCase or underscore segment at a time. |
| `Shift + Home` | Select to first non-blank character | Selects back to the indent; pressed again it reaches the very start of the line. |
| `Shift + End` | Extend selection to end of wrapped line | With line wrap on it selects to the end of the wrapped row first, then to the real line end. |
| `Ctrl + Shift + [` | Extend selection to previous paragraph | Selects from the caret back to the first line of the current or preceding paragraph. |
| `Ctrl + Shift + ]` | Extend selection to next paragraph | Selects from the caret to the first line of the paragraph that follows. |
| `Shift + Page Up` | Extend selection up one page | Selects one screenful upward, or up to the top of the file when less than a page is left. |
| `Shift + Page Down` | Extend selection down one page | Selects one screenful downward, or down to the last line when less than a page is left. |
| `Ctrl + Shift + Home` | Extend selection to start of document | Selects everything between the caret and the first character of the file. |
| `Ctrl + Shift + End` | Extend selection to end of document | Selects everything between the caret and the last character of the file. |
| `Ctrl + Shift + B` | Begin/End Select | Run it once to mark the starting point, move the caret anywhere, then run it again to select everything between. |
| `Ctrl + Alt + B` | Select All In-between {} [] or () | With the caret next to a brace, bracket or parenthesis, selects the pair and everything inside it. |
| `Esc` | Cancel popup or extra selections | Closes an auto-completion list or call tip, keeps only the main selection and leaves column mode. |

### Column mode

| Shortcut | Action | Description |
| --- | --- | --- |
| `Alt + Shift + Up` | Extend column selection up one line | Starts or grows a rectangular block upward from the caret. |
| `Alt + Shift + Down` | Extend column selection down one line | Starts or grows a rectangular block downward; this is the keyboard way into column mode. |
| `Alt + Shift + Left` | Extend column selection left | Moves the open edge of the rectangular block one character to the left. |
| `Alt + Shift + Right` | Extend column selection right | Moves the open edge of the rectangular block one character to the right. |
| `Alt + Shift + Home` | Extend column selection to line start | Stretches the rectangular block to the indent of the caret line, then to column one when already there. |
| `Alt + Shift + End` | Extend column selection to line end | Stretches the rectangular block as far as the last character of the caret line. |
| `Alt + Shift + Page Up` | Extend column selection up one page | Stretches the rectangular block one screenful upward. |
| `Alt + Shift + Page Down` | Extend column selection down one page | Stretches the rectangular block one screenful downward. |
| `Alt + Shift + B` | Begin/End Select in Column Mode | Two-step selection like Begin/End Select, except that the result is a rectangular block. |
| `Alt + C` | Column Editor | Opens a dialog that inserts text or an increasing number on every row of a column selection. |

### Deleting text

| Shortcut | Action | Description |
| --- | --- | --- |
| `Delete` | Delete | Runs the Delete command of the Edit menu, listed as SCI_CLEAR in the Shortcut Mapper. |
| `Backspace` | Delete character to the left | At the start of a line it joins that line to the one before. |
| `Shift + Backspace` | Delete character to the left | Same action as plain Backspace; both keys are bound to SCI_DELETEBACK. |
| `Ctrl + Backspace` | Delete word to the left | After a space it removes everything back to where the preceding word starts. |
| `Ctrl + Delete` | Delete word to the right | Also removes the spaces or tabs that follow the word. |
| `Ctrl + Shift + Backspace` | Delete to start of line | Removes everything between the line start and the caret; the text after the caret stays. |
| `Ctrl + Shift + Delete` | Delete to end of line | Removes everything between the caret and the line end; the text before the caret stays. |

### Find and replace

| Shortcut | Action | Description |
| --- | --- | --- |
| `Ctrl + F` | Find | Opens the Find tab of the search dialog; pressing it again there re-centers the dialog. |
| `Ctrl + H` | Replace | Opens the Replace tab, where matched text can be changed once it is found. |
| `Ctrl + Shift + F` | Find in Files | Opens the tab that searches every file of a chosen directory. |
| `Ctrl + M` | Mark | Opens the Mark tab of the search dialog, which highlights the matches in the current document. |
| `F3` | Find Next | Repeats the current search target downward without opening a dialog; it also works from the Incremental Search bar. |
| `Shift + F3` | Find Previous | Repeats the current search target upward without opening a dialog. |
| `Ctrl + F3` | Select and Find Next | Searches down for the word at the caret or the selected text and stores it for later Find Next. |
| `Ctrl + Shift + F3` | Select and Find Previous | Searches up for the word at the caret or the selected text and stores it as the search target. |
| `Ctrl + Alt + F3` | Find (Volatile) Next | Searches down for the word at the caret or the selected text without storing it in the find history. |
| `Ctrl + Alt + Shift + F3` | Find (Volatile) Previous | Searches up for the word at the caret or the selected text and leaves the remembered search untouched. |
| `Ctrl + Alt + I` | Incremental Search | Opens a small search bar that looks for matches while you type, as web browsers do. |
| `Shift + Enter` | Find in opposite direction | Only inside the Find dialog; plain Enter searches the way the Backward direction box is set. |
| `F7` | Search Results Window | Opens the panel with the hits of earlier searches or gives it the input focus. |
| `F4` | Next Search Result | Jumps in the editor to the following hit listed in the Search results window. |
| `Shift + F4` | Previous Search Result | Jumps in the editor to the preceding hit listed in the Search results window. |

### Bookmarks and marked text

| Shortcut | Action | Description |
| --- | --- | --- |
| `Ctrl + F2` | Toggle Bookmark | Sets or clears the bookmark indicator on the active line. |
| `F2` | Next Bookmark | Moves the caret to the following bookmarked line of the active document. |
| `Shift + F2` | Previous Bookmark | Moves the caret to the preceding bookmarked line of the active document. |
| `Ctrl + 1` | Jump down to 1st style | Goes to the next text highlighted with mark style 1 of the Style All Occurrences of Token menu. |
| `Ctrl + 2` | Jump down to 2nd style | Goes to the next text highlighted with mark style 2 of the Style All Occurrences of Token menu. |
| `Ctrl + 3` | Jump down to 3rd style | Goes to the next text highlighted with mark style 3 of the Style All Occurrences of Token menu. |
| `Ctrl + 4` | Jump down to 4th style | Goes to the next text highlighted with mark style 4 of the Style All Occurrences of Token menu. |
| `Ctrl + 5` | Jump down to 5th style | Goes to the next text highlighted with mark style 5 of the Style All Occurrences of Token menu. |
| `Ctrl + 0` | Jump down to Find Mark style | Goes to the next text highlighted by the Mark tab of the search dialog. |
| `Ctrl + Shift + 1` | Jump up to 1st style | Goes to the previous text highlighted with mark style 1 of the Style All Occurrences of Token menu. |
| `Ctrl + Shift + 2` | Jump up to 2nd style | Goes to the previous text highlighted with mark style 2 of the Style All Occurrences of Token menu. |
| `Ctrl + Shift + 3` | Jump up to 3rd style | Goes to the previous text highlighted with mark style 3 of the Style All Occurrences of Token menu. |
| `Ctrl + Shift + 4` | Jump up to 4th style | Goes to the previous text highlighted with mark style 4 of the Style All Occurrences of Token menu. |
| `Ctrl + Shift + 5` | Jump up to 5th style | Goes to the previous text highlighted with mark style 5 of the Style All Occurrences of Token menu. |
| `Ctrl + Shift + 0` | Jump up to Find Mark style | Goes to the previous text highlighted by the Mark tab of the search dialog. |

### Folding and hiding lines

| Shortcut | Action | Description |
| --- | --- | --- |
| `Alt + 0` | Fold All | Collapses every fold block of the current file. |
| `Alt + Shift + 0` | Unfold All | Reveals every collapsed fold block of the current file. |
| `Ctrl + Alt + F` | Fold Current Level | Collapses the block around the caret line; a preference can make this key toggle the fold instead. |
| `Ctrl + Alt + Shift + F` | Unfold Current Level | Reveals the collapsed block around the caret line again. |
| `Alt + 1` | Fold Level 1 | Collapses every block at nesting level 1 of the active file; level 1 is the outermost block. |
| `Alt + 2` | Fold Level 2 | Collapses every block at nesting level 2 of the active file. |
| `Alt + 3` | Fold Level 3 | Collapses every block at nesting level 3 of the active file. |
| `Alt + 4` | Fold Level 4 | Collapses every block at nesting level 4 of the active file. |
| `Alt + 5` | Fold Level 5 | Collapses every block at nesting level 5 of the active file. |
| `Alt + 6` | Fold Level 6 | Collapses every block at nesting level 6 of the active file. |
| `Alt + 7` | Fold Level 7 | Collapses every block at nesting level 7 of the active file. |
| `Alt + 8` | Fold Level 8 | Collapses every block at nesting level 8 of the active file. |
| `Alt + Shift + 1` | Unfold Level 1 | Reveals every collapsed block at nesting level 1 of the active file. |
| `Alt + Shift + 2` | Unfold Level 2 | Reveals every collapsed block at nesting level 2 of the active file. |
| `Alt + Shift + 3` | Unfold Level 3 | Reveals every collapsed block at nesting level 3 of the active file. |
| `Alt + Shift + 4` | Unfold Level 4 | Reveals every collapsed block at nesting level 4 of the active file. |
| `Alt + Shift + 5` | Unfold Level 5 | Reveals every collapsed block at nesting level 5 of the active file. |
| `Alt + Shift + 6` | Unfold Level 6 | Reveals every collapsed block at nesting level 6 of the active file. |
| `Alt + Shift + 7` | Unfold Level 7 | Reveals every collapsed block at nesting level 7 of the active file. |
| `Alt + Shift + 8` | Unfold Level 8 | Reveals every collapsed block at nesting level 8 of the active file. |
| `Alt + H` | Hide Lines | Hides the active or selected lines until you unhide them at the markers placed in the margin. |

### Macros, run and help

| Shortcut | Action | Description |
| --- | --- | --- |
| `Ctrl + Shift + R` | Toggle macro recording | Starts or stops recording; the command exists only in the Shortcut Mapper, not in the Macro menu. |
| `Ctrl + Shift + P` | Playback | Runs the macro held in the buffer one time at the caret position. |
| `F5` | Run | Opens the Run dialog of the Run menu for starting an external program or command. |
| `F1` | About Notepad++ | Opens the About dialog, which is also reachable from the ? menu. |

### Mouse actions

| Shortcut | Action | Description |
| --- | --- | --- |
| `Alt + Drag` | Select a column block | Hold Alt while dragging with the left button; reshape the block afterwards with Alt + Shift and the arrow keys. |
| `Ctrl + Click` | Add a caret | Multi-Editing: each click sets one more caret, and clicking an extra caret again removes it. |
| `Ctrl + Drag` | Add another selection | Adds a further stream selection once one exists; it does not combine with a column block. |
| `Ctrl + Scroll` | Zoom with the mouse wheel | Wheel up enlarges and wheel down shrinks the text of the current view. |
| `Ctrl + Scroll` | Switch tabs with the wheel | With the pointer over the tab bar, wheel up goes to the tab before and wheel down to the one after. |
| `Ctrl + Shift + Scroll` | Jump to first or last tab | With the pointer over the tab bar, wheel up selects the first tab and wheel down the last. |
