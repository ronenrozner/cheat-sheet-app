---
title: Bash
intro: Common Bash command-line shortcuts and built-in patterns.
tags:
- shell
- terminal
- linux
- bash
---

## Bash / Shell Keyboard Shortcuts

### Cursor movement

| Shortcut | Action | Description |
| --- | --- | --- |
| `Ctrl + A` | Go to start of line | The Home key may run the same command, depending on the keyboard. |
| `Ctrl + E` | Go to end of line | The End key may run the same command, depending on the keyboard. |
| `Ctrl + F` | Forward one character | Moves right by one character; the Right arrow key may be bound to the same command. |
| `Ctrl + B` | Back one character | Moves left by one character; the Left arrow key may be bound to the same command. |
| `Alt + F` | Forward one word | Lands after the next word's last character; words are runs of letters and digits. |
| `Alt + B` | Back one word | Lands on the first character of this word or the one before; only letters and digits form words. |
| `Ctrl + Alt + F` | Forward one shell word | Like Alt + F, but words end only at unquoted shell metacharacters such as spaces, pipes and semicolons. |
| `Ctrl + Alt + B` | Back one shell word | Like Alt + B, with word limits set by unquoted shell metacharacters instead of by letters and digits. |
| `Ctrl + ]` | Jump to next typed character | Reads one character and moves forward to where it next appears; a negative argument looks backward. |
| `Ctrl + Alt + ]` | Jump back to typed character | Reads one character and moves to the nearest place it appears earlier in the line. |
| `Ctrl + @` | Set mark | Saves the cursor position as the mark; the text between mark and cursor is called the region. |
| `Ctrl + X, Ctrl + X` | Swap cursor and mark | The cursor jumps to the saved mark, and the mark moves to where the cursor was. |
| `Ctrl + L` | Clear screen | The line being edited is redrawn on the top row; with a numeric argument only that line is refreshed. |
| `Ctrl + Alt + L` | Clear screen and scrollback | Also erases the terminal's scrollback buffer where the terminal allows it, then redraws the line on the top row. |

### Editing text

| Shortcut | Action | Description |
| --- | --- | --- |
| `Ctrl + D` | Delete character at cursor | The Delete key may run the same command, depending on the keyboard. |
| `Ctrl + D` | Send end of file | On an empty line the character is read as end of input; Bash then exits unless IGNOREEOF is set. |
| `Backspace` | Delete previous character | The manual names this key DEL or Rubout; with a numeric argument the removed characters go to the kill ring. |
| `Ctrl + Q / Ctrl + V` | Insert next character literally | The next key is added to the line as typed, which is how a control character gets entered. |
| `Ctrl + T` | Transpose characters | Swaps the character before the cursor with the one under it; at the end of a line, the last two. |
| `Alt + T` | Transpose words | Moves the word before the cursor past the word after it; at the end of a line it swaps the final two words. |
| `Ctrl + Alt + T` | Transpose shell words | Same swap as Alt + T, but with the word limits of the shell-word movement commands. |
| `Alt + U` | Uppercase word | Applies to the current or following word; a negative argument changes the previous word and leaves the cursor in place. |
| `Alt + L` | Lowercase word | Converts the current or following word to lower case; with a negative argument, the word before the cursor. |
| `Alt + C` | Capitalize word | Works on the current or following word, or on the previous one when given a negative argument. |
| `Ctrl + _ / Ctrl + X, Ctrl + U` | Undo last edit | Each press takes back one more change; undo history is kept per line, back to the empty line. |
| `Alt + R` | Revert line | Takes back every change made to the line in one step, returning it to its initial state. |
| `Alt + #` | Comment out the line | Puts the comment-begin string, # by default, in front of the line and accepts it as a shell comment. |

### Killing and yanking

| Shortcut | Action | Description |
| --- | --- | --- |
| `Ctrl + K` | Kill to end of line | Cuts from the cursor to the line's end onto the kill ring; a negative argument kills toward the start instead. |
| `Ctrl + U` | Kill to start of line | Cuts everything in front of the cursor; like any kill, the text can be yanked back. |
| `Ctrl + X, Backspace` | Kill backward to line start | Written C-x Rubout in the manual; a negative argument makes it kill forward to the end instead. |
| `Alt + D` | Kill word after cursor | Kills up to where the current word stops or, between words, the following one; word limits match Alt + F. |
| `Alt + Backspace` | Kill word before cursor | Written M-DEL in the manual; word limits are those of Alt + B, so only letters and digits form the word. |
| `Ctrl + Alt + D` | Kill shell word after cursor | Kills forward over one shell word, using the same word limits as Ctrl + Alt + F. |
| `Ctrl + W` | Kill word back to whitespace | Only white space counts as a word limit here, unlike Alt + Backspace; the text is saved on the kill ring. |
| `Ctrl + Y` | Yank killed text | Inserts the most recently killed text at the cursor; Alt + Y then swaps in earlier kills. |
| `Alt + Y` | Yank earlier kill | Rotates the kill ring and inserts its new top; works only right after Ctrl + Y or another Alt + Y. |

### History

| Shortcut | Action | Description |
| --- | --- | --- |
| `Enter` | Accept the line | Runs the whole line wherever the cursor is and, if it is not empty, adds it to the history list. |
| `Ctrl + P` | Previous command | Steps back through the history list; the Up arrow key may be bound to the same command. |
| `Ctrl + N` | Next command | Steps forward through the history list; the Down arrow key may be bound to the same command. |
| `Alt + <` | First history entry | Jumps to the oldest line that the history list holds. |
| `Alt + >` | End of history | Leaves the stored entries and returns to the new line you were entering. |
| `Ctrl + R` | Search history backward | Incremental: each typed character shows the newest matching entry, and pressing it again finds older matches. |
| `Ctrl + S` | Search history forward | Incremental search toward newer entries, the opposite direction of Ctrl + R. |
| `Alt + P` | Non-incremental search backward | Reads the whole search string first, then finds an older history line containing it anywhere. |
| `Alt + N` | Non-incremental search forward | Reads the whole search string first, then looks toward newer history lines for it. |
| `Ctrl + Alt + Y` | Insert first argument of last command | With a numeric argument N it inserts word N of that command instead; words count from 0. |
| `Alt + . / Alt + _` | Insert last argument of last command | Repeat it to step back through the history, inserting the final word of each earlier line in turn. |
| `Ctrl + O` | Run line and fetch next | Executes the current line, then brings up the history line that follows it for editing. |

### Completion

| Shortcut | Action | Description |
| --- | --- | --- |
| `Tab` | Complete word | Bash tries programmable completion first, then variable, username, hostname and command completion, and finally filenames. |
| `Alt + ?` | List possible completions | Shows the candidates for the text before the cursor; Alt + * inserts them all instead. |
| `Alt + *` | Insert all completions | Puts every completion Alt + ? would have listed into the line, separated by spaces. |
| `Alt + /` | Complete as filename | Skips the other completion types and goes straight to file names. |
| `Ctrl + X, /` | List filename completions | |
| `Alt + ~` | Complete as username | Treats the text before the cursor as a user name. |
| `Ctrl + X, ~` | List username completions | |
| `Alt + $` | Complete as variable | Treats the text before the cursor as the name of a shell variable. |
| `Ctrl + X, $` | List variable completions | |
| `Alt + @` | Complete as hostname | Treats the text before the cursor as a host name. |
| `Ctrl + X, @` | List hostname completions | |
| `Alt + !` | Complete as command name | Candidates come from aliases, then reserved words, functions, builtins and executable files. |
| `Ctrl + X, !` | List command completions | |
| `Alt + Tab` | Complete from history | Looks for completion matches among the entries of the history list. |
| `Alt + {` | Complete into braces | Inserts all matching filenames as one brace expression, which the shell then expands to the full list. |
| `Alt + G` | Complete glob pattern | Reads the word as a pattern with an implied trailing asterisk and offers the matching file names as completions. |

### Expanding and running the line

| Shortcut | Action | Description |
| --- | --- | --- |
| `Ctrl + X, *` | Expand glob pattern | Replaces the pattern before the cursor with the list of file names it matches. |
| `Ctrl + X, G` | List glob expansions | Shows what Ctrl + X, * would insert, then redisplays the line. |
| `Ctrl + Alt + E` | Expand line | Applies alias and history expansion plus the shell word expansions to the text of the line. |
| `Alt + ^` | Expand history references | Replaces history expansions such as !! or !$ in the current line with the text they stand for. |
| `Alt + &` | Expand tilde | Applies only to the word the cursor is on. |
| `Ctrl + X, S` | Correct spelling of word | Reads the current word as a directory or file name and corrects it the way the cdspell option does. |
| `Ctrl + X, Ctrl + E` | Edit line in editor | Opens the line in $VISUAL, $EDITOR or emacs, whichever is found first, and runs what you save. |
| `Ctrl + X, Ctrl + V` | Show Bash version | Prints the version details of the Bash instance you are typing in. |

### Arguments, macros and editor control

| Shortcut | Action | Description |
| --- | --- | --- |
| `Alt + 1` | Start numeric argument | Alt with any digit, M-0 to M-9 in the manual, starts or extends a count for the next command. |
| `Alt + -` | Negative argument | Starts a negative numeric argument, which makes many commands act in the opposite direction. |
| `Ctrl + X, (` | Start recording macro | From here on the typed characters are saved into the current keyboard macro. |
| `Ctrl + X, )` | Stop recording macro | Ends the recording and stores the macro definition. |
| `Ctrl + X, E` | Run last macro | Replays the characters of the most recently defined macro as if you had typed them. |
| `Alt + X` | Run command by name | Prompts for the name of a bindable Readline command and runs it, passing along any numeric argument. |
| `Esc` | Meta prefix for next key | Esc followed by F does the same as Alt + F, for terminals or keyboards without a working Meta key. |
| `Ctrl + G` | Abort current command | Cancels the editing command in progress and rings the bell; during an incremental search it restores the original line. |
| `Ctrl + X, Ctrl + R` | Reload inputrc | Reads the inputrc file again and applies the key bindings and variable settings found there. |

### History expansion

| Shortcut | Action | Description |
| --- | --- | --- |
| `!!` | Repeat previous command | Refers to the previous history entry; the manual gives !-1 as its synonym. |
| `!N` | History entry by number | N is the number that the history builtin prints in front of the entry. |
| `!-N` | Entry N commands back | Counts backward from the current position, so !-2 is the command before the previous one. |
| `!STRING` | Latest command starting with string | Finds the newest earlier entry whose text begins with the given characters. |
| `!?STRING?` | Latest command containing string | The closing ? may be left out when the string is the last thing on the line. |
| `^STRING1^STRING2^` | Quick substitution | Reruns the previous command with STRING1 changed to STRING2; it must start the line. |
| `!#` | Current line so far | Expands to everything typed on the current command line before this point. |
| `!$` | Last argument of previous command | Short for !!:$, the final word of the line before, which is usually its last argument. |
| `!^` | First argument of previous command | Word 1 of the line before; word 0 is the command name itself. |
| `!*` | All arguments of previous command | Every word except word 0, the same range as 1-$; empty if the command had no arguments. |
| `:p` | Print without running | Added after an event, this modifier shows the expanded command instead of executing it. |
| `:s/OLD/NEW/` | Substitute in recalled command | Changes the first OLD in the event line to NEW; another character can replace the slash as delimiter. |
| `:gs/OLD/NEW/` | Substitute everywhere | The g prefix makes the substitution apply across the whole event line, not just to the first match. |
| `:h` | Keep directory part | Strips the last pathname component from the selected word, so only the head remains. |
| `:t` | Keep file name part | Drops every directory in front of the name, so only the tail remains. |
| `:r` | Remove file suffix | Cuts a trailing .suffix from the selected word. |
| `history` | Show history list | Prints the remembered commands with their numbers; history N limits the output to the newest N entries. |
| `history -c` | Clear history list | Empties the list kept by the running shell; other options can then refill it. |
| `history -d OFFSET` | Delete a history entry | OFFSET is the number displayed next to the entry; a negative value counts back from the end. |
| `history -a` | Append session to history file | Writes the lines entered in this session that the history file does not contain yet. |
| `history -w` | Write history file | Saves the current list to the history file, replacing what the file held. |
| `fc` | Edit and rerun previous command | Opens the command in the editor named by FCEDIT, then EDITOR, then vi, and executes the saved result. |
| `fc -l` | List recent commands | Prints commands with their numbers instead of editing; the default range is the last 16. |
| `fc -s` | Re-execute a command | Runs the selected command again without an editor; PAT=REP first replaces every PAT in it with REP. |
| `set +H` | Turn off history expansion | Stops ! from being treated specially in an interactive shell; set -H turns the feature back on. |
| `shopt -s histverify` | Review expansions before running | With Readline in use, an expanded line is loaded back into the edit line for checking instead of running at once. |

### Job control

| Shortcut | Action | Description |
| --- | --- | --- |
| `Ctrl + Z` | Suspend foreground job | Stops the running process at once and hands the terminal back to Bash; pending output and typeahead are discarded. |
| `Ctrl + Y` | Delayed suspend | The process keeps running until it next asks the terminal for input, then stops. |
| `Ctrl + C` | Interrupt foreground command | Usually generates SIGINT, the signal users mean for the command that is running in the foreground. |
| `COMMAND &` | Run command in background | The shell starts it asynchronously in a subshell and returns to the prompt without waiting for it. |
| `jobs` | List active jobs | Each job is shown with its number in brackets; + marks the current job and - the previous one. |
| `jobs -l` | List jobs with process IDs | Adds the process ID of each job to the normal listing. |
| `fg JOBSPEC` | Bring job to foreground | Without a jobspec it resumes the current job; a bare jobspec such as %1 is a synonym for fg %1. |
| `bg JOBSPEC` | Resume job in background | A stopped job continues running as though launched with &; without a jobspec, the current job is used. |
| `%N` | Job by number | A jobspec: pass it to fg, bg, kill, wait or disown to name job number N. |
| `%% / %+` | Current job | The job most recently started in the background or stopped; a lone % means the same. |
| `%-` | Previous job | The job that was current until another job took its place. |
| `%STRING` | Job by name prefix | Selects the job whose command line begins with these characters; Bash reports an error if several match. |
| `%?STRING` | Job by name substring | Selects the job whose command line contains the string anywhere. |
| `kill ID` | Send SIGTERM to job or process | ID is a process ID or a jobspec such as %1; SIGTERM is what gets sent when no signal is named. |
| `kill -s SIGSPEC ID` | Send a chosen signal | The signal is given by name, where the SIG prefix is optional and case is ignored, or by number. |
| `kill -l` | List signal names | Given an exit status as argument, it names the signal that ended that process. |
| `wait` | Wait for background jobs | With no arguments it waits for every running background job; with an ID, for that job or process only. |
| `disown` | Remove job from job table | Given no ID it acts on the current job, which then no longer shows up in the list of jobs. |
| `disown -h` | Keep job after hangup | Leaves the job in the table but marks it so the shell does not pass SIGHUP on to it. |
| `suspend` | Suspend the shell | Stops this shell until it gets SIGCONT; a login shell refuses unless -f is given. |

### Pipelines and redirection

| Shortcut | Action | Description |
| --- | --- | --- |
| `COMMAND1 \| COMMAND2` | Pipe output to next command | Connects the standard output of the first command to the standard input of the second. |
| `COMMAND1 \|& COMMAND2` | Pipe output and errors | Sends standard error through the pipe as well; shorthand for 2>&1 followed by a pipe. |
| `COMMAND1 && COMMAND2` | Run next only on success | The second command is skipped unless the first one exits with status zero. |
| `COMMAND1 \|\| COMMAND2` | Run next only on failure | The second command runs only when the first one exits with a status other than zero. |
| `COMMAND ; COMMAND` | Run commands in sequence | Each command starts only after the one before it has finished; the list's status is that of its final command. |
| `> FILE` | Redirect output to file | Creates the file if needed and otherwise empties it before writing. |
| `>> FILE` | Append output to file | Adds to the end of the file instead of overwriting it, creating the file when it is missing. |
| `< FILE` | Read input from file | Opens the file for reading on standard input, file descriptor 0, unless a descriptor number precedes the operator. |
| `2>&1` | Send errors to standard output | Order matters: after > FILE it sends both streams to the file, before it only standard output goes there. |
| `&> FILE` | Redirect output and errors | Sends both streams to the file; the manual prefers this form over >& FILE. |
| `&>> FILE` | Append output and errors | Works like >> FILE followed by 2>&1, adding both streams to the end of the file. |
| `>\| FILE` | Overwrite despite noclobber | Forces the redirection even when the noclobber option would refuse to overwrite an existing regular file. |
| `<< WORD` | Here document | The lines that follow become the command's standard input, up to a line holding only the delimiter. |
| `<<< WORD` | Here string | Supplies the expanded word, plus a final newline, as the command's standard input. |

### Directories

| Shortcut | Action | Description |
| --- | --- | --- |
| `cd DIRECTORY` | Change directory | A name without a leading slash is also looked up in the directories listed in CDPATH, when that variable exists. |
| `cd` | Go to home directory | With no argument, the target is whatever the HOME variable holds. |
| `cd -` | Return to previous directory | The hyphen is converted to $OLDPWD, and the new directory name is printed after the change. |
| `pwd` | Print working directory | Prints the absolute path; with -P the path contains no symbolic links. |
| `pushd DIR` | Push directory onto stack | Makes DIR the current directory and puts it first on the stack, so popd can return to the old one. |
| `pushd` | Swap top two directories | With no arguments it exchanges the two newest stack entries, which also switches the current directory. |
| `popd` | Pop directory stack | Removes the top entry and changes to the directory that becomes the new top. |
| `dirs -v` | List directory stack | Shows the remembered directories one per line, numbered by stack position. |
| `~` | Home directory | At the start of a word, an unquoted tilde alone expands to the HOME directory. |
| `~-` | Previous directory | Expands to the value of OLDPWD when that variable is set. |

### Shell builtins and settings

| Shortcut | Action | Description |
| --- | --- | --- |
| `set -o vi` | Switch to vi editing mode | Each line starts in insertion mode; Esc enters command mode with the standard vi movement keys. |
| `set -o emacs` | Switch to emacs editing mode | Returns to the default editing mode, the one whose key bindings this page lists. |
| `bind -P` | List key bindings | Prints each Readline command with the keys currently bound to it in your own shell. |
| `bind -p` | List bindings in inputrc format | Terser output than bind -P, in a form that can be pasted into an inputrc file. |
| `alias` | List or define aliases | Alone it prints the defined aliases in reusable form; with NAME=VALUE arguments it defines them. |
| `unalias NAME` | Remove an alias | With -a instead of a name, every alias is removed. |
| `type NAME` | Show how a name resolves | Tells whether the name would run as an alias, a reserved word, a function, a builtin or a file on disk. |
| `help PATTERN` | Help for a builtin | Prints detailed help on the builtins matching the pattern; with no argument it lists them all. |
| `export NAME` | Export variable to environment | Marks the variable so that commands run afterwards receive it; NAME=VALUE assigns a value at the same time. |
| `source FILENAME` | Run script in current shell | Reads and executes the file's commands in the shell you are in; a single dot is the same command. |
| `exit` | Exit the shell | Returns the status of the last command executed unless a number is given; a trap on EXIT runs first. |

### Special parameters

| Shortcut | Action | Description |
| --- | --- | --- |
| `$?` | Exit status of last command | Zero means the most recent command succeeded; any other value reports a failure. |
| `$$` | Shell process ID | A subshell reports its parent shell's ID here rather than its own. |
| `$!` | PID of last background job | Refers to the job most recently put in the background with & or the bg builtin. |
| `$#` | Number of positional parameters | A decimal count of the arguments passed to the script or function. |
| `$@` | All arguments as separate words | Written "$@" it expands to "$1" "$2" and so on, one word per positional parameter. |
| `$*` | All arguments as one word | Written "$*" it joins the positional parameters into a single word, using the first IFS character as separator. |
| `$0` | Name of shell or script | When Bash runs a file of commands this is that file's name; otherwise the name used to invoke Bash. |
| `$_` | Last argument, after expansion | Holds the final argument of the previous simple command run in the foreground. |
| `$-` | Current option flags | Shows the single-letter options in effect, whether given at invocation, through set or turned on by the shell. |
