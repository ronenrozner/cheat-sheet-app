---
title: IntelliJ IDEA
intro: IntelliJ IDEA is a Java IDE. Most of its commands can be activated using keyboard shortcuts.
tags:
  - jetbrains
  - java
---

## IntelliJ IDEA Keyboard Shortcuts

### General

| Action | Windows / Linux | Mac |
| :--- | :--- | :--- |
| **Search Everywhere** A double tap of Shift opens one search box for classes, files, symbols, actions and settings. | `Shift` then `Shift` | `Shift` then `Shift` |
| **Find Action** Finds any IDE command by name, including commands that have neither a shortcut nor a menu entry. | `Ctrl+Shift+A` | `Cmd+Shift+A` |
| **Open Settings** Opens the Settings dialog, whose Keymap page shows every binding and lets you reassign it. | `Ctrl+Alt+S` | `Cmd+,` |
| **Project Structure** Opens the dialog that holds the project SDK, the language level, the compiler output paths and the libraries. | `Ctrl+Alt+Shift+S` | `Cmd+;` |
| **Run Anything** A double tap of Ctrl on both systems; the popup launches run configurations and commands by name. | `Ctrl` then `Ctrl` | `Ctrl` then `Ctrl` |
| **Save All** | `Ctrl+S` | `Cmd+S` |
| **New file in current directory** Creates a new item in the directory of the file that is open in the editor. | `Ctrl+Alt+Insert` | `Ctrl+Option+N` |
| **New scratch file** Creates a temporary file that is kept outside the project, for trying out a piece of code. | `Ctrl+Alt+Shift+Insert` | `Cmd+Shift+N` |
| **Increase editor font size** Enlarges the code font globally rather than in the active tab only. | `Alt+Shift+.` | `Ctrl+Shift+.` |
| **Decrease editor font size** Makes the code font smaller in all editors; an indicator shows the current size. | `Alt+Shift+,` | `Ctrl+Shift+,` |
| **Switcher** Hold Ctrl and keep pressing Tab to walk through open files and tool windows. | `Ctrl+Tab` | `Ctrl+Tab` |
| **Open the Switch menu** One popup for changing the color scheme, the keymap or the viewing mode; press the key again to undo the change. | `` `Ctrl+` `` | `` `Ctrl+` `` |

### Editing

| Action | Windows / Linux | Mac |
| :--- | :--- | :--- |
| **Cut** | `Ctrl+X` | `Cmd+X` |
| **Copy** | `Ctrl+C` | `Cmd+C` |
| **Paste** | `Ctrl+V` | `Cmd+V` |
| **Paste as Plain Text** Pastes the clipboard text as it is, without the reformatting a normal paste applies. | `Ctrl+Alt+Shift+V` | `Cmd+Option+Shift+V` |
| **Paste from History** Lists earlier clipboard entries so that an older copy can be chosen and pasted. | `Ctrl+Shift+V` | `Cmd+Shift+V` |
| **Copy Paths** Puts the path of the current or selected file on the clipboard. | `Ctrl+Shift+C` | `Cmd+Shift+C` |
| **Copy Reference** Copies a reference to the class, method or line at the caret rather than its text. | `Ctrl+Alt+Shift+C` | `Cmd+Option+Shift+C` |
| **Undo** | `Ctrl+Z` | `Cmd+Z` |
| **Redo** Redo is the Undo key plus Shift in both keymaps; Ctrl with Y is taken by Delete Line. | `Ctrl+Shift+Z` | `Cmd+Shift+Z` |
| **Indent Selection** Moves the selected lines one indent level to the right. | `Tab` | `Tab` |
| **Unindent Line or Selection** Moves the current line or the selected lines one indent level to the left. | `Shift+Tab` | `Shift+Tab` |
| **Auto-Indent Lines** Corrects the indentation of the current line or selection and leaves other formatting alone. | `Ctrl+Alt+I` | `Ctrl+Option+I` |
| **Start New Line** Adds a line below and moves the caret there without breaking the current line. | `Shift+Enter` | `Shift+Return` |
| **Start new line above** Inserts an empty line above the caret's line and puts the caret on it. | `Ctrl+Alt+Enter` | `Cmd+Option+Return` |
| **Delete Line** Removes the whole line at the caret; the macOS keymap uses Cmd with Backspace. | `Ctrl+Y` | `Cmd+Backspace` |
| **Join Lines** Merges the following line into the current one; the macOS keymap keeps Ctrl for it. | `Ctrl+Shift+J` | `Ctrl+Shift+J` |
| **Duplicate Line or Selection** Copies the current line, or the selected fragment, right below itself. | `Ctrl+D` | `Cmd+D` |
| **Toggle Case** Switches the selected text between upper and lower case. | `Ctrl+Shift+U` | `Cmd+Shift+U` |
| **Move Statement Up** Moves the whole statement at the caret above the one before it. | `Ctrl+Shift+Up` | `Cmd+Shift+Up` |
| **Move Statement Down** Moves the whole statement at the caret below the one after it. | `Ctrl+Shift+Down` | `Cmd+Shift+Down` |
| **Move Element Left** Swaps the element at the caret, for example a method argument, with its left neighbour. | `Ctrl+Alt+Shift+Left` | `Cmd+Option+Shift+Left` |
| **Move Element Right** Swaps the element at the caret with its right neighbour; the vendor table labels the row Move Statement Right. | `Ctrl+Alt+Shift+Right` | `Cmd+Option+Shift+Right` |
| **Move Line Up** Moves only the current line up, whatever statement it belongs to. | `Alt+Shift+Up` | `Option+Shift+Up` |
| **Move Line Down** Moves only the current line down, whatever statement it belongs to. | `Alt+Shift+Down` | `Option+Shift+Down` |
| **Toggle line comment** Comments or uncomments the current line, or every line of the selection. | `Ctrl+/` | `Cmd+/` |
| **Toggle block comment** Wraps the selection in a block comment; the Mac binding takes Option where Windows takes Shift. | `Ctrl+Shift+/` | `Cmd+Option+/` |
| **Unwrap or remove** Shows a popup with the unwrap and remove actions that apply to the statement at the caret. | `Ctrl+Shift+Delete` | `Cmd+Shift+Delete` |

### Code completion and generation

| Action | Windows / Linux | Mac |
| :--- | :--- | :--- |
| **Basic Completion** Suggests names that are valid at the caret; the macOS keymap keeps Ctrl for all three completion keys. | `Ctrl+Space` | `Ctrl+Space` |
| **Type-Matching Completion** Narrows the suggestions to items whose type fits what the code at the caret expects. | `Ctrl+Shift+Space` | `Ctrl+Shift+Space` |
| **Second Basic Completion** | `Ctrl+Alt+Space` | `Ctrl+Option+Space` |
| **Complete Current Statement** Adds the trailing symbols a statement still needs and moves the caret to where the next one starts. | `Ctrl+Shift+Enter` | `Cmd+Shift+Return` |
| **Parameter Info** Shows which parameters the method call at the caret accepts. | `Ctrl+P` | `Cmd+P` |
| **Quick Documentation** Shows the documentation of the symbol at the caret in a popup; the Mac key is plain F1. | `Ctrl+Q` | `F1` |
| **External Documentation** Opens the documentation of the symbol in a web browser instead of the popup. | `Shift+F1` | `Shift+F1` |
| **Quick Definition** Previews the definition of the entry selected in the completion list; on a Mac the key is Option with Space. | `Ctrl+Shift+I` | `Option+Space` |
| **Type Info** Shows the type of the expression at the caret; when several expressions qualify, a popup asks which one. | `Ctrl+Shift+P` | `Ctrl+Shift+P` |
| **Context Info** Shows the declaration of the enclosing method or class in a tooltip when it has scrolled out of view. | `Alt+Q` | `Ctrl+Shift+Q` |
| **Generate** Opens the Generate popup with constructors, getters and setters, equals and hashCode, toString and other members. | `Alt+Insert` | `Cmd+N` |
| **Override Methods** Lists the superclass methods that can still be overridden and generates the ones you select; same key on a Mac. | `Ctrl+O` | `Ctrl+O` |
| **Implement Methods** Generates the methods of an interface or abstract class that the current class has not implemented yet. | `Ctrl+I` | `Ctrl+I` |
| **Surround With** Wraps the selected code in a construct picked from a list, such as if, a loop or try/catch. | `Ctrl+Alt+T` | `Cmd+Option+T` |
| **Surround with live template** Wraps the selected block in a live template chosen from a list. | `Ctrl+Alt+J` | `Cmd+Option+J` |
| **Reformat Code** Applies the current code style to the selected fragment, or to the whole file when nothing is selected. | `Ctrl+Alt+L` | `Cmd+Option+L` |
| **Reformat File dialog** Opens the dialog in which reformatting a file can be combined with cleaning up its imports. | `Ctrl+Alt+Shift+L` | `Cmd+Option+Shift+L` |
| **Optimize Imports** Cleans up the import statements of the current file, or of a file or directory selected in the Project tool window. | `Ctrl+Alt+O` | `Ctrl+Option+O` |

### Caret movement

| Action | Windows / Linux | Mac |
| :--- | :--- | :--- |
| **Caret to previous word** | `Ctrl+Left` | `Option+Left` |
| **Caret to next word** | `Ctrl+Right` | `Option+Right` |
| **Caret to line start** A PC keyboard uses Home; the macOS keymap uses Cmd with the Left arrow. | `Home` | `Cmd+Left` |
| **Caret to line end** A PC keyboard uses End; the macOS keymap uses Cmd with the Right arrow. | `End` | `Cmd+Right` |
| **Caret to matching brace** Jumps between the opening and the closing brace of the pair at the caret. | `Ctrl+Shift+M` | `Ctrl+M` |
| **Jump to code block start** Jumps to the opening brace of the block that encloses the caret. | `Ctrl+[` | `Cmd+Option+[` |
| **Jump to code block end** Jumps to the closing brace of the block that encloses the caret. | `Ctrl+]` | `Cmd+Option+]` |
| **Caret to page top** Puts the caret on the first line visible in the editor. | `Ctrl+Page Up` | `Cmd+Page Up` |
| **Caret to page bottom** Puts the caret on the last line visible in the editor. | `Ctrl+Page Down` | `Cmd+Page Down` |
| **Page Up** | `Page Up` | `Page Up` |
| **Page Down** | `Page Down` | `Page Down` |
| **Caret to start of file** | `Ctrl+Home` | `Cmd+Home` |
| **Caret to end of file** | `Ctrl+End` | `Cmd+End` |

### Selecting text

| Action | Windows / Linux | Mac |
| :--- | :--- | :--- |
| **Select All** | `Ctrl+A` | `Cmd+A` |
| **Extend selection left** | `Shift+Left` | `Shift+Left` |
| **Extend selection right** | `Shift+Right` | `Shift+Right` |
| **Select to previous word** | `Ctrl+Shift+Left` | `Option+Shift+Left` |
| **Select to next word** | `Ctrl+Shift+Right` | `Option+Shift+Right` |
| **Select to line start** | `Shift+Home` | `Cmd+Shift+Left` |
| **Select to line end** | `Shift+End` | `Cmd+Shift+Right` |
| **Extend selection up** | `Shift+Up` | `Shift+Up` |
| **Extend selection down** | `Shift+Down` | `Shift+Down` |
| **Select to code block start** Selects from the caret back to the opening brace of the enclosing block. | `Ctrl+Shift+[` | `Cmd+Option+Shift+[` |
| **Select to code block end** Selects from the caret forward to the closing brace of the enclosing block. | `Ctrl+Shift+]` | `Cmd+Option+Shift+]` |
| **Select to page top** Selects up to the first line visible in the editor. | `Ctrl+Shift+Page Up` | `Cmd+Shift+Page Up` |
| **Select to page bottom** Selects down to the last line visible in the editor. | `Ctrl+Shift+Page Down` | `Cmd+Shift+Page Down` |
| **Select a page up** | `Shift+Page Up` | `Shift+Page Up` |
| **Select a page down** | `Shift+Page Down` | `Shift+Page Down` |
| **Select to start of file** | `Ctrl+Shift+Home` | `Cmd+Shift+Home` |
| **Select to end of file** | `Ctrl+Shift+End` | `Cmd+Shift+End` |
| **Extend Selection** Each press widens the selection to the next larger code construct; on a Mac it is Option with Up. | `Ctrl+W` | `Option+Up` |
| **Shrink Selection** Takes the selection back one step, to the smaller construct it grew from. | `Ctrl+Shift+W` | `Option+Down` |

### Code folding

| Action | Windows / Linux | Mac |
| :--- | :--- | :--- |
| **Expand** Opens the folded fragment at the caret; the plus is the key on the numeric keypad. | `Ctrl+Num +` | `Cmd+Num +` |
| **Collapse** Folds the fragment at the caret; the minus is the key on the numeric keypad. | `Ctrl+Num -` | `Cmd+Num -` |
| **Expand Recursively** Opens the fragment at the caret together with every fragment nested in it. | `Ctrl+Alt+Num +` | `Cmd+Option+Num +` |
| **Collapse Recursively** Folds the fragment at the caret together with every fragment nested in it. | `Ctrl+Alt+Num -` | `Cmd+Option+Num -` |
| **Expand All** Opens every collapsed fragment in the file. | `Ctrl+Shift+Num +` | `Cmd+Shift+Num +` |
| **Collapse All** Folds every foldable fragment in the file. | `Ctrl+Shift+Num -` | `Cmd+Shift+Num -` |
| **Fold Selection** Turns the selected code into a folded fragment of its own. | `Ctrl+.` | `Cmd+.` |
| **Expand to level** A two-step key: the chord first, then a digit for the nesting depth to which the current fragment opens. | `Ctrl+Num *` then `1-5` | `Cmd+Num *` then `1-5` |
| **Expand all to level** Opens the collapsed fragments of the whole file down to the nesting depth of the digit pressed. | `Ctrl+Shift+Num *` then `1-5` | `Cmd+Option+Num *` then `1-5` |
| **Go to custom folding region** Jumps to a folding region you marked yourself with editor-fold or region comments. | `Ctrl+Alt+.` | `Cmd+Option+.` |

### Multiple carets

| Action | Windows / Linux | Mac |
| :--- | :--- | :--- |
| **Add or remove a caret** Click with the modifiers held to place another caret; click an existing caret to remove it. | `Alt+Shift+Click` | `Option+Shift+Click` |
| **Toggle Column Selection Mode** Switches the editor between ordinary selection and rectangular, column-wise selection. | `Alt+Shift+Insert` | `Cmd+Shift+8` |
| **Clone Caret Above** Press the modifier twice, keep it down the second time, then press Up. | `Ctrl` then `Ctrl`+`Up` | `Option` then `Option`+`Up` |
| **Clone Caret Below** Press the modifier twice, keep it down the second time, then press Down. | `Ctrl` then `Ctrl`+`Down` | `Option` then `Option`+`Down` |
| **Caret on every selected line** Puts one caret at the end of each line of the selection. | `Alt+Shift+G` | `Option+Shift+G` |
| **Select next occurrence** Selects the next match of the word or selection and adds a caret to it. | `Alt+J` | `Ctrl+G` |
| **Select All Occurrences** Selects every match in the file at once, each with a caret of its own. | `Ctrl+Alt+Shift+J` | `Cmd+Ctrl+G` |
| **Deselect last occurrence** Removes the match that was added last from the multiple selection. | `Alt+Shift+J` | `Ctrl+Shift+G` |
| **Rectangular selection to click** Middle-click with the modifiers held to select the column block between caret and pointer. | `Alt+Shift+Middle-click` | `Option+Shift+Middle-click` |
| **Rectangular selection by dragging** Hold the modifier and drag with the left button to mark a column block. | `Alt+Click` | `Option+Click` |
| **Add another rectangular selection** Dragging with these modifiers keeps the column blocks already selected and adds one more. | `Ctrl+Alt+Shift+Click` | `Cmd+Option+Shift+Click` |

### Navigation

| Action | Windows / Linux | Mac |
| :--- | :--- | :--- |
| **Go to Class** Opens Search Everywhere already narrowed to classes; type part of a class name and press Enter. | `Ctrl+N` | `Cmd+O` |
| **Go to File** Finds a file or directory by part of its name. | `Ctrl+Shift+N` | `Cmd+Shift+O` |
| **Go to Symbol** Finds a method, field, constant or any other code element by name. | `Ctrl+Alt+Shift+N` | `Cmd+Option+O` |
| **Recent Files** Lists the files opened lately in a popup, usually a quicker route than the tab bar. | `Ctrl+E` | `Cmd+E` |
| **Recent Locations** Lists recently visited code fragments, newest first; a second press keeps only the edited ones. | `Ctrl+Shift+E` | `Cmd+Shift+E` |
| **Recent Changes** Shows a popup with the latest local changes made in the project. | `Alt+Shift+C` | `Option+Shift+C` |
| **Last Edit Location** Returns the caret to the place where code was changed last. | `Ctrl+Shift+Backspace` | `Cmd+Shift+Backspace` |
| **Navigate back** Goes to the previous caret location in the navigation history. | `Ctrl+Alt+Left` | `Cmd+[` |
| **Navigate forward** Goes forward again after Back has been used. | `Ctrl+Alt+Right` | `Cmd+]` |
| **Go to Declaration** Jumps to the declaration of the symbol at the caret; pressed on a declaration, it shows the usages instead. | `Ctrl+B` | `Cmd+B` |
| **Go to Type Declaration** Opens the declaration of the type of the variable or field at the caret. | `Ctrl+Shift+B` | `Cmd+Shift+B` |
| **Go to Implementation** Lists the classes or methods that implement the interface or method at the caret. | `Ctrl+Alt+B` | `Cmd+Option+B` |
| **Go to Super Method** Jumps to the superclass or interface method that the current method overrides or implements. | `Ctrl+U` | `Cmd+U` |
| **Go to Test** Jumps from a class to its test, or from a test back to the class it covers. | `Ctrl+Shift+T` | `Cmd+Shift+T` |
| **Find Usages** Collects every place in the project where the symbol is used and lists them in the Find tool window. | `Alt+F7` | `Option+F7` |
| **Show Usages** Lists the usages in a popup at the caret, without opening a tool window. | `Ctrl+Alt+F7` | `Cmd+Option+F7` |
| **Highlight Usages in File** Marks every use of the symbol at the caret within the current file. | `Ctrl+Shift+F7` | `Cmd+Shift+F7` |
| **Find Usages in File** Limits the usage search to the current file and selects the first hit. | `Ctrl+F7` | `Cmd+F7` |
| **Find Usages with options** Lets you set the scope and other search options before the usages are collected. | `Ctrl+Alt+Shift+F7` | `Cmd+Option+Shift+F7` |
| **File Structure** Pops up the members of the current file so that one can be picked by typing its name. | `Ctrl+F12` | `Cmd+F12` |
| **Type Hierarchy** Shows the superclasses and subclasses of the selected class in the Hierarchy tool window. | `Ctrl+H` | `Ctrl+H` |
| **Method Hierarchy** Place the caret at a method declaration first; the result opens in the Hierarchy tool window. | `Ctrl+Shift+H` | `Cmd+Shift+H` |
| **Call Hierarchy** Works on a method or field at its declaration or at a usage; the Mac binding keeps Ctrl. | `Ctrl+Alt+H` | `Ctrl+Option+H` |
| **Next Method** Moves the caret to the following method; the Mac binding is Ctrl and Shift with Down. | `Alt+Down` | `Ctrl+Shift+Down` |
| **Previous Method** Moves the caret to the preceding method; the Mac binding is Ctrl and Shift with Up. | `Alt+Up` | `Ctrl+Shift+Up` |
| **Go to Line or Column** Asks for a line number, optionally with a column, and moves the caret there. | `Ctrl+G` | `Cmd+L` |
| **Select In** Offers the places where the current file can be shown, such as the Project tool window. | `Alt+F1` | `Option+F1` |
| **Jump to navigation bar** Moves the focus to the navigation bar; on a Mac the key is Cmd with the Up arrow. | `Alt+Home` | `Cmd+Up` |
| **Next editor tab** Activates the tab to the right of the current one. | `Alt+Right` | `Cmd+Shift+]` |
| **Previous editor tab** Activates the tab to the left of the current one. | `Alt+Left` | `Cmd+Shift+[` |
| **Close active editor tab** Closes the tab in focus; a click with the mouse wheel anywhere on a tab closes that one. | `Ctrl+F4` | `Cmd+W` |
| **Open file in new window** Opens the selected file in a separate window instead of an editor tab. | `Shift+F4` | `Shift+F4` |
| **Next Occurrence** Goes to the following item of a result list, for example the next search hit. | `Ctrl+Alt+Down` | `Cmd+Option+Down` |
| **Previous Occurrence** Goes to the preceding item of a result list, for example the previous search hit. | `Ctrl+Alt+Up` | `Cmd+Option+Up` |

### Bookmarks

| Action | Windows / Linux | Mac |
| :--- | :--- | :--- |
| **Toggle anonymous bookmark** Adds a bookmark without an identifier to the current line, or removes it; a Mac uses F3. | `F11` | `F3` |
| **Toggle mnemonic bookmark** Adds a bookmark and lets you give it a digit or a letter as its identifier. | `Ctrl+F11` | `Option+F3` |
| **Toggle bookmark with digit** Sets or clears the bookmark for the digit pressed together with the modifiers. | `Ctrl+Shift+0-9` | `Ctrl+Shift+0-9` |
| **Go to numbered bookmark** Hold Ctrl and press the digit of a bookmark to jump to it. | `Ctrl+0-9` | `Ctrl+0-9` |
| **Show all bookmarks** Opens a popup with all line bookmarks set in the code. | `Shift+F11` | `Cmd+F3` |
| **Show Mnemonic Bookmarks** Opens a popup that holds only the bookmarks with a digit or a letter. | `Ctrl+Shift+F11` | `Cmd+Option+F3` |

### Find and replace

| Action | Windows / Linux | Mac |
| :--- | :--- | :--- |
| **Find** Searches for text in the current file. | `Ctrl+F` | `Cmd+F` |
| **Find Next** Goes to the following match of the current search; the macOS keymap uses Cmd with G. | `F3` | `Cmd+G` |
| **Find Previous** Goes to the preceding match of the current search. | `Shift+F3` | `Cmd+Shift+G` |
| **Replace** Opens the search bar with a replacement field for the current file. | `Ctrl+R` | `Cmd+R` |
| **Find in Files** Searches for text across the project or a narrower scope. | `Ctrl+Shift+F` | `Cmd+Shift+F` |
| **Replace in Files** Finds and replaces text across the project or a narrower scope. | `Ctrl+Shift+R` | `Cmd+Shift+R` |
| **Find word at caret** Jumps to the following place where the word under the caret appears; the macOS keymap page gives it no key. | `Ctrl+F3` | — |

### Code inspection

| Action | Windows / Linux | Mac |
| :--- | :--- | :--- |
| **Show Context Actions** Offers quick-fixes for a highlighted problem and intention actions for the code at the caret; the keymap table says Show Intention Actions. | `Alt+Enter` | `Option+Return` |
| **Error Description** Shows the description of the error or warning at the caret. | `Ctrl+F1` | `Cmd+F1` |
| **Next Highlighted Error** Moves the caret to the next problem highlighted in the file. | `F2` | `F2` |
| **Previous Highlighted Error** Moves the caret to the previous problem highlighted in the file. | `Shift+F2` | `Shift+F2` |
| **Run Inspection by Name** Asks for the name of one inspection and runs just that inspection on a scope you choose. | `Ctrl+Alt+Shift+I` | `Cmd+Option+Shift+I` |

### Building and running

| Action | Windows / Linux | Mac |
| :--- | :--- | :--- |
| **Build Project** Compiles the project or the module selected in the Project tool window. | `Ctrl+F9` | `Cmd+F9` |
| **Rebuild** The keymap table calls this key Rebuild; the Build menu shows it as Recompile for the class open in the editor. | `Ctrl+Shift+F9` | `Cmd+Shift+F9` |
| **Run** Starts the selected run configuration; the vendor table names the row Run context configuration. | `Shift+F10` | `Ctrl+R` |
| **Run from configuration list** Opens a popup with the run configurations so that one can be picked and started. | `Alt+Shift+F10` | `Ctrl+Option+R` |
| **Run test at caret** Runs the test method or test class under the caret; on a folder in the Project tool window, everything inside it. | `Ctrl+Shift+F10` | `Ctrl+Shift+R` |
| **Rerun** In the Run tool window, stops the application and starts it once more. | `Ctrl+F5` | `Cmd+R` |
| **Stop** Ends the program that is running or being debugged. | `Ctrl+F2` | `Cmd+F2` |
| **Stop Background Processes** Lists the background tasks of the IDE so that one can be cancelled. | `Ctrl+Shift+F2` | `Cmd+Shift+F2` |

### Debugging

| Action | Windows / Linux | Mac |
| :--- | :--- | :--- |
| **Debug** Starts the selected run configuration under the debugger. | `Shift+F9` | `Ctrl+D` |
| **Debug from configuration list** Opens a popup with the run configurations so that one can be picked and debugged. | `Alt+Shift+F9` | `Ctrl+Option+D` |
| **Attach to Process** Connects the debugger to a process that is already running. | `Ctrl+Alt+F5` | `Option+Shift+F5` |
| **Resume Program** Lets the suspended program run on until the next breakpoint. | `F9` | `Cmd+Option+R` |
| **Step Over** Runs the current line and stops at the next one without entering the methods it calls. | `F8` | `F8` |
| **Force Step Over** Steps to the next line even if the methods called on the way contain breakpoints. | `Alt+Shift+F8` | `Option+Shift+F8` |
| **Step Into** Enters the method called on the current line. | `F7` | `F7` |
| **Smart Step Into** Lets you pick the method to enter when the line holds several calls. | `Shift+F7` | `Shift+F7` |
| **Force Step Into** Enters a method even when the debugger's stepping settings would skip it. | `Alt+Shift+F7` | `Option+Shift+F7` |
| **Step Out** Finishes the current method and stops in the method that called it. | `Shift+F8` | `Shift+F8` |
| **Run to Cursor** Resumes the program and suspends it at the line where the caret is. | `Alt+F9` | `Option+F9` |
| **Force Run to Cursor** Runs to the caret line and skips any breakpoints on the way. | `Ctrl+Alt+F9` | `Cmd+Option+F9` |
| **Show Execution Point** Brings the editor back to the line where the program is suspended. | `Alt+F10` | `Option+F10` |
| **Evaluate Expression** Opens a dialog that computes an expression in the context of the suspended program. | `Alt+F8` | `Option+F8` |
| **Quick Evaluate Expression** Shows the value of the selected expression in a popup, without the dialog. | `Ctrl+Alt+F8` | `Cmd+Option+F8` |
| **Toggle Line Breakpoint** Sets a breakpoint on the line at the caret, or removes the one that is there. | `Ctrl+F8` | `Cmd+F8` |
| **Toggle temporary breakpoint** Sets a breakpoint that is removed as soon as it has been hit once. | `Ctrl+Alt+Shift+F8` | `Cmd+Option+Shift+F8` |
| **View Breakpoints** Opens the Breakpoints dialog, which lists all breakpoints with their settings. | `Ctrl+Shift+F8` | `Cmd+Shift+F8` |
| **Edit Breakpoint** Shares its key with View Breakpoints: on a breakpoint it opens the full list of that breakpoint's properties. | `Ctrl+Shift+F8` | `Cmd+Shift+F8` |
| **Set Value** Changes the value of the selected variable while the program is suspended. | `F2` | `F2` |

### Refactoring

| Action | Windows / Linux | Mac |
| :--- | :--- | :--- |
| **Refactor This** Lists the refactorings that apply to the element at the caret, such as rename, move, copy and safe delete. | `Ctrl+Alt+Shift+T` | `Ctrl+T` |
| **Rename** Renames the symbol at the caret and updates the references to it. | `Shift+F6` | `Shift+F6` |
| **Change Signature** Changes a method's name, parameters or return type and updates the calls. | `Ctrl+F6` | `Cmd+F6` |
| **Inline** Replaces the uses of a variable or method with its body, the reverse of an extraction. | `Ctrl+Alt+N` | `Cmd+Option+N` |
| **Move** Moves the selected class, member or file elsewhere and corrects the references to it. | `F6` | `F6` |
| **Copy** Creates a copy of the selected class or file under the name and in the location you give in the dialog. | `F5` | `F5` |
| **Extract Method** Turns the selected statements into a new method and calls it in their place. | `Ctrl+Alt+M` | `Cmd+Option+M` |
| **Introduce Variable** Puts the selected expression into a new local variable. | `Ctrl+Alt+V` | `Cmd+Option+V` |
| **Extract Constant** Replaces the selected expression with a constant; pressing the key twice opens the dialog with visibility and target class. | `Ctrl+Alt+C` | `Cmd+Option+C` |
| **Introduce Field** Puts the selected expression into a new field of the class. | `Ctrl+Alt+F` | `Cmd+Option+F` |
| **Introduce Parameter** Turns the selected expression into a new parameter of the enclosing method. | `Ctrl+Alt+P` | `Cmd+Option+P` |
| **Safe Delete** Searches for usages before deleting; on a Mac the key is Cmd with the forward Delete key. | `Alt+Delete` | `Cmd+Delete` |

### Version control

| Action | Windows / Linux | Mac |
| :--- | :--- | :--- |
| **VCS Operations Popup** Opens a quick list of the version control commands; the help also calls it the Git Operations Popup. | `` `Alt+` `` | `Ctrl+V` |
| **Commit** Opens the Commit tool window with the changed files. | `Ctrl+K` | `Cmd+K` |
| **Commit and Push** Commits and sends the commit to the remote in one step. | `Ctrl+Alt+K` | `Cmd+Option+K` |
| **Stage file** Stages the whole file that is selected in the Commit tool window. | `Ctrl+Alt+A` | `Cmd+Option+A` |
| **Update Project** Brings the project up to date with the changes in the remote repository. | `Ctrl+T` | `Cmd+T` |
| **Push** Opens the Push dialog for sending local commits to the remote repository. | `Ctrl+Shift+K` | `Cmd+Shift+K` |
| **Rollback** Reverts local changes in the selected files. | `Ctrl+Alt+Z` | `Cmd+Option+Z` |
| **Next Change** Moves the caret to the next changed fragment in the editor; the Mac binding keeps Ctrl. | `Ctrl+Alt+Shift+Down` | `Ctrl+Option+Shift+Down` |
| **Previous Change** Moves the caret to the previous changed fragment in the editor. | `Ctrl+Alt+Shift+Up` | `Ctrl+Option+Shift+Up` |

### Comparing files

| Action | Windows / Linux | Mac |
| :--- | :--- | :--- |
| **Show Diff** For a file selected in a list of changes, opens the diff viewer. | `Ctrl+D` | `Cmd+D` |
| **Compare Files** With two files selected in the Project tool window, opens them side by side. | `Ctrl+D` | `Cmd+D` |
| **Next Difference** In the diff viewer, goes to the following difference. | `F7` | `F7` |
| **Previous Difference** In the diff viewer, goes to the preceding difference. | `Shift+F7` | `Shift+F7` |
| **Accept Left Side** Takes the version shown in the left pane; the Mac binding is Cmd and Ctrl with Right. | `Ctrl+Alt+R` | `Cmd+Ctrl+Right` |
| **Accept Right Side** Takes the version shown in the right pane; the Mac binding is Cmd and Ctrl with Left. | `Ctrl+Alt+A` | `Cmd+Ctrl+Left` |
| **Select Opposite Diff Pane** Moves the caret to the other pane of the diff viewer. | `Ctrl+Shift+Tab` | `Ctrl+Shift+Tab` |
| **Diff viewer settings** Shows a popup menu with the diff commands that are used most often. | `Ctrl+Shift+D` | `Cmd+Shift+D` |

### Tool windows

| Action | Windows / Linux | Mac |
| :--- | :--- | :--- |
| **Show Project window** Shows or hides the Project tool window; the other numbered tool windows answer to their digit the same way. | `Alt+1` | `Cmd+1` |
| **Show Bookmarks window** | `Alt+2` | `Cmd+2` |
| **Show Find window** Brings back the tool window with the latest search and usage results. | `Alt+3` | `Cmd+3` |
| **Show Run window** Opens the tool window with the output of the application that was started. | `Alt+4` | `Cmd+4` |
| **Show Debug window** | `Alt+5` | `Cmd+5` |
| **Show Problems window** Opens the list of errors and warnings that code analysis has found. | `Alt+6` | `Cmd+6` |
| **Show Structure window** Opens the structure of the current file as a tool window rather than a popup. | `Alt+7` | `Cmd+7` |
| **Show Services window** | `Alt+8` | `Cmd+8` |
| **Show Version Control window** | `Alt+9` | `Cmd+9` |
| **Show Commit window** Opens the tool window in which changed files are staged and committed. | `Alt+0` | `Cmd+0` |
| **Show Terminal window** Opens the built-in terminal; unlike the numbered windows it keeps the same function key on a Mac. | `Alt+F12` | `Option+F12` |
| **Hide Active Tool Window** Hides the tool window that has the focus; its own shortcut brings it back. | `Shift+Esc` | `Shift+Esc` |
| **Hide All Tool Windows** Hides every tool window so the editor fills the frame; a second press brings them back. | `Ctrl+Shift+F12` | `Cmd+Shift+F12` |
| **Focus last tool window** Moves the focus from the editor to the tool window that was active last. | `F12` | `F12` |
| **Jump to Source** From an item selected in a tool window, opens its file at that place; a Mac uses Cmd with Down. | `F4` | `Cmd+Down` |
| **Maximize Tool Window** Enlarges the active tool window to its full width or height. | `Ctrl+Shift+'` | `Cmd+Shift+'` |
| **Stretch to Left** Resizes a vertical tool window by moving its border to the left. | `Ctrl+Alt+Shift+Left` | `Ctrl+Option+Left` |
| **Stretch to Right** Resizes a vertical tool window by moving its border to the right. | `Ctrl+Alt+Shift+Right` | `Ctrl+Option+Right` |
| **Stretch to Top** Resizes a horizontal tool window by moving its border up. | `Ctrl+Alt+Shift+Up` | `Ctrl+Option+Up` |
| **Stretch to Bottom** Resizes a horizontal tool window by moving its border down. | `Ctrl+Alt+Shift+Down` | `Ctrl+Option+Down` |
| **Restore default layout** Puts the tool windows back into the arrangement saved as the Default layout. | `Shift+F12` | `Shift+F12` |
| **New item in Project tool window** With the focus in the project tree, the editor's Generate key creates a class, file, package or directory instead. | `Alt+Insert` | `Cmd+N` |
| **Open in Right Split** With a file selected in the Project tool window, opens it beside the current editor rather than as a new tab. | `Shift+Enter` | `Shift+Return` |
| **Show diagram** Draws a diagram, such as a UML class diagram, of the item selected in the Project tool window. | `Ctrl+Alt+Shift+U` or `Ctrl+Alt+U` | `Cmd+Option+Shift+U` or `Cmd+Option+U` |
| **New terminal tab** In the Terminal tool window, opens another shell session; in the editor the same Windows key is Go to Test. | `Ctrl+Shift+T` | `Cmd+T` |
| **List terminal tabs** Shows every open terminal session in a popup so that one can be picked. | `Alt+Down` | `Ctrl+Shift+Down` |
| **Close Run tab** Ends the process shown in the active Run tab and removes that tab. | `Ctrl+Shift+F4` | `Ctrl+Shift+F4` |

## Also See

- [IntelliJ IDEA keyboard shortcuts](https://www.jetbrains.com/help/idea/mastering-keyboard-shortcuts.html)
