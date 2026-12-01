---
title: Claude Code
intro: Claude Code is an agentic AI coding tool by Anthropic.
tags:
  - AI
  - CLI
  - Anthropic
  - coding
  - assistant
  - claude
---

## Claude Code Keyboard Shortcuts

### Session controls

| Shortcut | Action | Description |
| --- | --- | --- |
| `Ctrl + C` | Interrupt or clear the prompt | Stops a running operation; when idle, one press empties the prompt and a second quits. |
| `Ctrl + D` | Exit the session | The first press only shows a hint; press again within 800 ms to quit. |
| `Esc` | Stop the response or close a dialog | Work done so far is kept and queued messages go out next; on a permission prompt it declines. |
| `Esc, Esc` | Clear the draft or rewind | With text typed it clears and saves the draft; on an empty prompt it opens the rewind menu. |
| `Shift + Tab / Alt + M` | Cycle permission modes | Steps through default, acceptEdits and plan; Alt + M replaces it on Windows runtimes without VT input mode. |
| `Option + P / Alt + P` | Switch model | Option + P on macOS, Alt + P on Windows and Linux; the text in your prompt stays. |
| `Option + T / Alt + T` | Toggle extended thinking | Does nothing on models that always think; on macOS it works without setting Option as Meta. |
| `Option + O / Alt + O` | Toggle fast mode | Option + O on macOS, Alt + O on Windows and Linux. |
| `Ctrl + O` | Toggle transcript viewer | Shows tool calls in detail, with a timestamp and the model name on every assistant message. |
| `Ctrl + T` | Toggle the task checklist | Shows or hides Claude's to-do list in the status area; running shells and subagents are under /tasks. |
| `Ctrl + L` | Redraw the screen | Repaints a garbled or half-blank display without losing the prompt text or the conversation. |
| `Cmd + K` | Redraw from a Mac terminal | Only where the terminal forwards the key; iTerm2 and Terminal.app wipe their own display and Claude Code repaints it. |
| `Ctrl + Z` | Suspend Claude Code | Unix only: the process drops to your shell and fg brings it back. |
| `Esc / Ctrl + C` | Cancel automatic continue | While the usage-limit wait lines show; Esc needs an empty prompt. |

### Prompt input

| Shortcut | Action | Description |
| --- | --- | --- |
| `Enter` | Send the prompt | While Claude is working, the message is queued instead of interrupting the turn. |
| `\, Enter` | New line with a backslash | Type a backslash and then press Enter; this works in every terminal. |
| `Ctrl + J` | New line in any terminal | Inserts a line break without sending and needs no terminal setup. |
| `Shift + Enter` | Insert a new line | Native in iTerm2, WezTerm, Ghostty, Kitty, Warp, Apple Terminal and Windows Terminal; other terminals need setup. |
| `Option + Enter` | New line on macOS | Needs Option set as Meta in the macOS terminal. |
| `Tab` | Accept autocomplete suggestion | Inserts the highlighted suggestion while the list is showing, for example a file path after @. |
| `Esc` | Dismiss autocomplete menu | |
| `Up` | Previous autocomplete suggestion | |
| `Down` | Next autocomplete suggestion | |
| `Up / Ctrl + P` | Cursor up or previous prompt | Moves within a multi-row prompt first; from the first row it recalls the previous history entry. |
| `Down / Ctrl + N` | Cursor down or next prompt | Moves within a multi-row prompt first; from the last row it steps forward through history. |
| `Tab / Right` | Accept prompt suggestion | Puts the suggested prompt into the input; Enter then submits it. |
| `Ctrl + V / Cmd + V / Alt + V` | Paste image from clipboard | Cmd + V is for iTerm2 and Alt + V for Windows and WSL; an `[Image #N]` chip marks the spot. |
| `Ctrl + G / Ctrl + X, Ctrl + E` | Open prompt in text editor | Edits the prompt in your default editor; the second form is the readline-native binding. |
| `Ctrl + S` | Stash or restore the prompt | Sets the typed text aside and empties the prompt; pressed again on an empty prompt, it brings the text back. |
| `Space` | Dictate by voice | Needs voice dictation enabled; hold to record, or tap after running /voice tap. |
| `Ctrl + X, Enter` | Queue the message | Sends the draft so that it waits for the current turn to end instead of interrupting. |
| `Ctrl + Enter / Ctrl + X, Ctrl + S` | Send queued messages now | Queued messages and the draft go out at once; terminals without extended keys need the second form. |
| `Up` | Take back queued messages | With the cursor on the top row, queued entries return to the input for editing. |

### Editing text

| Shortcut | Action | Description |
| --- | --- | --- |
| `Ctrl + A` | Go to start of line | In a multiline prompt it stays on the same logical line. |
| `Ctrl + E` | Go to end of line | Stays on the current logical line when the prompt has several lines. |
| `Alt + B` | Move back one word | A word is a run of letters and digits; on macOS the terminal must send Option as Meta. |
| `Alt + F` | Move forward one word | Lands at the end of the current word, or of the next one when between words. |
| `Ctrl + K` | Cut to end of line | The removed text is stored and can be pasted back with Ctrl + Y. |
| `Ctrl + U` | Cut back to line start | Repeat it to clear across lines; macOS terminals such as iTerm2 map Cmd + Backspace to it. |
| `Ctrl + W` | Cut back to previous whitespace | One press takes out a whole path or a --flag=value token. |
| `Option + Delete / Ctrl + Backspace` | Delete previous word | Option + Delete on macOS, Ctrl + Backspace on Windows; punctuation such as . and / ends a word. |
| `Alt + D` | Cut to end of word | Removes up to the end of the current or next word and keeps it for Ctrl + Y. |
| `Ctrl + D` | Delete character after cursor | Applies only while the prompt has text; on an empty prompt the same key exits. |
| `Ctrl + Y` | Paste deleted text | Brings back whatever Ctrl + K, Ctrl + U or Ctrl + W last removed. |
| `Alt + Y` | Cycle paste history | Press right after Ctrl + Y to step through earlier deletions; needs Option as Meta on macOS. |
| `Ctrl + _ / Ctrl + Shift + -` | Undo last input edit | Brings back the earlier prompt text together with its cursor position. |

### Typed prefixes

| Shortcut | Action | Description |
| --- | --- | --- |
| `/` | Run a command or skill | At the start of the prompt it lists built-in commands, skills and plugin commands; letters filter the list. |
| `!` | Enter shell mode | The line runs in your shell and its output joins the conversation. |
| `@` | Mention a file path | Opens file path autocomplete; press Tab to accept a match. |
| `:` | Insert an emoji shortcode | A full :name: inserts the emoji; two or more characters open suggestions. |
| `?` | Toggle shortcut help panel | Only on an empty prompt; with text already typed it just inserts the character. |

### History search

| Shortcut | Action | Description |
| --- | --- | --- |
| `Ctrl + R` | Search prompt history | The classic renderer searches inline across all projects; fullscreen rendering opens a search dialog. |
| `Ctrl + R` | Go to an older match | Pressed again during an inline search, it moves to the next older match. |
| `Tab / Esc` | Accept match and keep editing | Inline search: the match lands in the prompt without being run. |
| `Enter` | Run the matched prompt | Inline search: accepts the match and submits it straight away. |
| `Ctrl + C` | Cancel history search | Puts back what you had typed before the search started. |
| `Backspace` | Cancel an empty search | Works only when the search field has no text. |
| `Up / Down` | Move through matches | In the fullscreen search dialog, after typing a filter. |
| `Ctrl + S` | Cycle search scope | Fullscreen dialog only: switches between this session, this project and all projects. |
| `Enter / Tab` | Place match in the prompt | Fullscreen search dialog; there Esc cancels instead of accepting. |

### Transcript viewer

| Shortcut | Action | Description |
| --- | --- | --- |
| `?` | Show transcript shortcuts | Opens the key help panel inside the viewer; needs fullscreen rendering. |
| `{ / }` | Jump between user prompts | Previous or next prompt, like a vim paragraph motion; fullscreen rendering only. |
| `/` | Search the transcript | Fullscreen rendering: Enter keeps the match, Esc cancels and returns to where you were. |
| `n / N` | Next or previous match | Still works once the search bar has been closed. |
| `j / k / Up / Down` | Scroll one line | Part of the less-style navigation that fullscreen rendering adds to transcript mode. |
| `g / G / Home / End` | Go to top or bottom | |
| `Ctrl + U / Ctrl + D` | Scroll half a page | |
| `Ctrl + B / Ctrl + F / Space / b` | Scroll a full page | |
| `Ctrl + E` | Toggle show all content | Classic renderer only; fullscreen rendering has no such toggle. |
| `[` | Write conversation to scrollback | Puts the whole conversation into the terminal's own scrollback so native search can reach it. |
| `v` | Open conversation in editor | Uses a temp file and the editor named in $VISUAL or $EDITOR; fullscreen rendering only. |
| `q / Ctrl + C / Esc` | Exit transcript view | Each of the three keys is rebindable through the transcript:exit action. |

### Fullscreen scrolling and selection

| Shortcut | Action | Description |
| --- | --- | --- |
| `Page Up / Page Down` | Scroll half a screen | Scrolls the conversation inside the app when fullscreen rendering is on. |
| `Ctrl + Home` | Go to start of conversation | |
| `Ctrl + End` | Go to latest message | Also switches auto-follow back on. |
| `Scroll` | Scroll with the mouse wheel | |
| `Drag` | Select text | Selected text is copied on mouse release unless Copy on select is turned off. |
| `Double-click` | Select a word | Follows iTerm2 word boundaries, so a path or a URL is picked up whole. |
| `Triple-click` | Select the line | |
| `Shift + Left` | Extend selection left | |
| `Shift + Right` | Extend selection right | |
| `Shift + Up` | Extend selection up | The view scrolls with it at the top edge. |
| `Shift + Down` | Extend selection down | The view scrolls with it at the bottom edge. |
| `Shift + Home` | Extend selection to line start | |
| `Shift + End` | Extend selection to line end | |
| `Ctrl + Shift + C / Cmd + C` | Copy selected text | Needed when Copy on select is off; Cmd + C requires a terminal with the kitty keyboard protocol. |
| `Ctrl + C` | Copy the active selection | While text is selected in fullscreen rendering it copies rather than interrupting. |
| `Click` | Place cursor in the prompt | |
| `Click` | Expand a collapsed tool result | Click again to collapse; the tool call and its result open together. |
| `Cmd + Click / Ctrl + Click` | Open a link or file path | Cmd on macOS, Ctrl on Linux and Windows; a plain click does not open links. |

### Permission prompts and dialogs

| Shortcut | Action | Description |
| --- | --- | --- |
| `Enter` | Confirm the dialog | Dialogs use the same action to accept even when they ask no yes-or-no question. |
| `Esc` | Decline the action | On a permission prompt this answers No without a comment. |
| `Up` | Previous dialog option | |
| `Down` | Next dialog option | |
| `Space` | Toggle dialog selection | |
| `Tab` | Comment on a permission answer | With Yes or No focused it opens a comment field; a second press closes the field. |
| `Shift + Tab` | Allow for the whole session | On file permission prompts that offer the option; with a comment field open it closes the field. |
| `Tab` | Toggle fast mode in /fast dialog | |
| `Ctrl + C, Ctrl + C / Ctrl + D, Ctrl + D` | Close the dialog | Either key pressed twice closes most dialogs rather than quitting; the hint after the first press says which. |
| `Tab / Right` | Next dialog tab | Switches tabs while the tab row has focus; in /help and /sandbox it also works from the content. |
| `Shift + Tab / Left` | Previous dialog tab | |
| `Up / Down` | Move between tab row and content | A list inside the tab answers keys only while it has focus. |
| `Down / j / Ctrl + N` | Next list option | Applies to generic lists such as the /model picker and the rewind menu. |
| `Up / k / Ctrl + P` | Previous list option | |
| `Page Up` | Page up through options | |
| `Page Down` | Page down through options | |
| `Home` | First list option | |
| `End` | Last list option | |
| `Enter` | Accept list selection | |
| `Esc` | Cancel list selection | |

### Attachments and footer items

| Shortcut | Action | Description |
| --- | --- | --- |
| `Right` | Next attachment | Applies to image attachments shown in select dialogs. |
| `Left` | Previous attachment | |
| `Backspace / Delete` | Remove selected attachment | |
| `Down / Esc` | Leave attachment navigation | |
| `Right` | Next footer item | The footer holds the task, team, diff and artifact indicators. |
| `Left` | Previous footer item | |
| `Up` | Move up in footer | At the top it deselects the footer item. |
| `Down` | Move down in footer | |
| `Enter` | Open selected footer item | Opens it even when Enter is rebound in the Chat context. |
| `Esc` | Clear footer selection | Deselects the row, for example in the subagent panel, instead of interrupting Claude. |

### Pickers and settings panels

| Shortcut | Action | Description |
| --- | --- | --- |
| `Left` | Lower effort in model picker | |
| `Right` | Raise effort in model picker | |
| `s` | Use model for this session only | Acts on the model highlighted in the picker. |
| `Left` | Lower effort on the slider | The slider opens when /effort is run with no arguments; needs v2.1.284 or later. |
| `Right` | Raise effort on the slider | |
| `Tab` | Toggle ultracode | Only when the /effort slider offers ultracode; the switch covers this session. |
| `s` | Use effort for this session only | |
| `Space` | Toggle plugin selection | |
| `i` | Install selected plugins | |
| `f` | Favorite the selected plugin | Favorites are listed close to the top of the Installed tab. |
| `/` | Search settings | Puts the settings panel into search mode. |
| `Enter / Space` | Change the selected setting | Opens a submenu when the setting has one. |
| `r` | Retry loading usage data | Available after the usage data failed to load. |
| `Esc` | Close the settings panel | Each change is saved the moment you make it, so closing loses nothing. |
| `Ctrl + T` | Toggle syntax highlighting | Only inside the /theme picker; decides whether code in responses is coloured. |

### Background tasks and shell mode

| Shortcut | Action | Description |
| --- | --- | --- |
| `Ctrl + B / Ctrl + X, Ctrl + B` | Background the running task | Moves a running Bash command or agent to the background; tmux users press Ctrl + B twice. |
| `Ctrl + X, Ctrl + K` | Stop all background subagents | Press twice within 3 seconds to confirm; it also turns off artifact auto-replies for the session. |
| `Left` | Background session and open agent view | Only on an empty prompt; the session keeps running, and in an attached session the same press detaches. |
| `Esc / Backspace / Ctrl + U` | Leave shell mode | Works on an empty prompt after the ! prefix switched the input to shell mode. |
| `Tab` | Complete a shell command | In shell mode, finishes a partial command from earlier ! commands in the project. |

### Reviewing diffs

| Shortcut | Action | Description |
| --- | --- | --- |
| `Alt + Up / Ctrl + Up` | Scroll file list up | Diff panel in fullscreen rendering, once the changed-file list overflows. |
| `Alt + Down / Ctrl + Down` | Scroll file list down | |
| `Ctrl + X, B` | Cycle the comparison base | Goes from this session to all uncommitted changes, then to everything since the branch split. |
| `Up / Down` | Select a changed file | Diff dialog of the classic renderer; inside an open diff the same keys scroll. |
| `Enter` | Open the file's diff | |
| `Page Up / Page Down` | Scroll an open diff | |
| `Esc` | Back to list or close dialog | |
| `Tab` | Focus the source picker | Then pick Current or a turn view; inside a file's diff, Tab reaches the ask button instead. |

### Earlier diff viewer

| Shortcut | Action | Description |
| --- | --- | --- |
| `Left` | Previous diff source | This viewer opens outside fullscreen rendering only after the cc-plugin-diff mod is disabled. |
| `Right` | Next diff source | |
| `Up / k` | Previous file or line up | Moves through the file list, or scrolls one line in the detail view. |
| `Down / j` | Next file or line down | |
| `Page Up` | Half viewport up | |
| `Page Down` | Half viewport down | |
| `Shift + Space / b` | Full viewport up | |
| `Space` | Full viewport down | |
| `g / Home` | Top of the diff | |
| `Shift + G / End` | Bottom of the diff | |
| `Esc` | Close viewer or return to list | From the detail view it goes back to the file list first. |

### Side question overlay

| Shortcut | Action | Description |
| --- | --- | --- |
| `Space / Enter / Esc` | Dismiss the answer | Closes the /btw overlay; running /btw with no question reopens it. |
| `Up / Down` | Scroll the answer | |
| `Shift + Left / [` | Show older side answers | The bracket is for terminals that do not report Shift with arrow keys; needs v2.1.257 or later. |
| `Shift + Right / ]` | Return toward current answer | |
| `Tab / Shift + Tab` | Cycle through side answers | |
| `c` | Copy answer as Markdown | Copies the raw source text, which mouse selection of the wrapped terminal output would not give. |
| `f` | Fork into a subagent | The fork inherits the conversation plus this exchange and has full tool access; local sessions only. |
| `x` | Clear earlier side questions | |
| `Left` | Detach to agent view | Only in an attached background session; the side question keeps running. |

### Agent view

| Shortcut | Action | Description |
| --- | --- | --- |
| `Up / Down` | Move between rows | |
| `Page Up / Page Down` | Move a screenful of rows | |
| `Home / End` | First or last row | |
| `Enter` | Attach or submit input | Attaches to the selected session, or sends the input's text when it is not a filter. |
| `Right` | Attach to selected session | |
| `Alt + 1-9` | Attach to session 1 to 9 | Counts within the focused session's directory. |
| `Space` | Toggle the peek panel | |
| `Tab` | Browse subagents or apply suggestion | On an empty input it lists all subagents; otherwise it applies the highlighted suggestion. |
| `Shift + Enter` | New line in dispatch input | |
| `Ctrl + J` | New line in dispatch input | |
| `Ctrl + Enter` | Dispatch and attach at once | Only in terminals where the ? overlay lists the key. |
| `Ctrl + G` | Edit dispatch prompt in editor | Opens $VISUAL or $EDITOR; it follows the chat:externalEditor binding. |
| `Ctrl + S` | Switch session grouping | Groups sessions by state or by directory. |
| `Ctrl + T` | Pin or unpin session | |
| `Ctrl + F` | Find sessions by name | |
| `Ctrl + R` | Rename selected session | |
| `Alt + Up / Alt + Down` | Jump between group headers | Ctrl with the same arrows is bound as well by default. |
| `Shift + Up / Shift + Down` | Reorder selected session | |
| `Ctrl + X` | Stop or delete session | The first press stops the session; a second within two seconds deletes it. |
| `Esc` | Close peek, clear input or exit | After backgrounding a session with the Left key, the final press returns to that conversation. |
| `Ctrl + C` | Clear input or exit | One press empties the input; two presses leave agent view. |
| `?` | Show agent view shortcuts | |

### Vim mode switching

| Shortcut | Action | Description |
| --- | --- | --- |
| `Esc / Ctrl + [` | Enter NORMAL mode | From INSERT or VISUAL; with vim mode on, Esc no longer cancels the input. |
| `i` | Insert before cursor | |
| `I` | Insert at line start | |
| `a` | Insert after cursor | |
| `A` | Insert at line end | |
| `o` | Open line below | |
| `O` | Open line above | |
| `v` | Character-wise selection | Starts VISUAL mode; motions then extend the selection. |
| `V` | Line-wise selection | |

### Vim normal mode navigation

| Shortcut | Action | Description |
| --- | --- | --- |
| `h / j / k / l` | Cursor left, down, up, right | |
| `Space` | Move one character right | |
| `w` | Next word | |
| `e` | End of word | |
| `b` | Previous word | |
| `0` | Start of line | |
| `^` | First non-blank character | |
| `$` | End of line | |
| `gg` | Start of input | |
| `G` | Start of last line | |
| `f{char}` | Find character forward | The cursor lands on the next occurrence of the typed character. |
| `F{char}` | Find character backward | |
| `t{char}` | Jump before next character | Stops one position short of the match. |
| `T{char}` | Jump after previous character | |
| `;` | Repeat last character jump | |
| `,` | Repeat character jump in reverse | |
| `j / k / Up / Down` | Browse prompt history | Only when the cursor sits at the start or end of the input and has nowhere left to go. |
| `/` | Open history search | Acts like Ctrl + R; the empty search shows a hint for reaching the command menu instead. |
| `?` | Show the help menu | |

### Vim normal mode editing

| Shortcut | Action | Description |
| --- | --- | --- |
| `x` | Delete character | |
| `r{char}` | Replace character under cursor | |
| `s` | Substitute character | Removes the character under the cursor and switches to INSERT mode; needs v2.1.211 or later. |
| `S` | Substitute line | Empties the line and switches to INSERT mode; needs v2.1.211 or later. |
| `dd` | Delete line | |
| `D` | Delete to line end | |
| `dw / de / db` | Delete by word motion | The second letter is the motion: w for a word, e to its end, b backward. |
| `df{char} / dt{char}` | Delete through or up to character | df removes the matched character too, dt stops just before it. |
| `dj / dk` | Delete line and its neighbour | dj takes the line below as well, dk the line above. |
| `dgg / dG` | Delete to first or last line | |
| `d0 / c0 / y0` | Operate back to line start | Deletes, changes or yanks from the cursor to the line start; needs v2.1.281 or later. |
| `cc` | Change line | |
| `C` | Change to line end | |
| `cw / ce / cb` | Change by word motion | |
| `yy / Y` | Yank line | Yank means copy; both forms take the whole line. |
| `yw / ye / yb` | Yank by word motion | |
| `p` | Paste after cursor | |
| `P` | Paste before cursor | |
| `>>` | Indent line | |
| `<<` | Dedent line | |
| `J` | Join lines | |
| `u` | Undo last change | |
| `.` | Repeat last change | |

### Vim text objects

| Shortcut | Action | Description |
| --- | --- | --- |
| `iw / aw` | Inner or around word | Used after an operator such as d, c or y. |
| `iW / aW` | Inner or around WORD | A WORD is delimited by whitespace only. |
| `i" / a"` | Inside or around double quotes | |
| `i' / a'` | Inside or around single quotes | |
| `i( / a(` | Inside or around parentheses | |
| `i[ / a[` | Inside or around brackets | |
| `i{ / a{` | Inside or around braces | |

### Vim visual mode

| Shortcut | Action | Description |
| --- | --- | --- |
| `d / x` | Delete selection | |
| `y` | Yank selection | |
| `c / s` | Change selection | |
| `p` | Replace selection from register | |
| `r{char}` | Replace selected characters | Every character in the selection becomes the typed one. |
| `~ / u / U` | Change case of selection | ~ toggles case, u makes lowercase and U uppercase. |
| `> / <` | Indent or dedent the selection | |
| `J` | Join selected lines | |
| `o` | Swap cursor and anchor | |
| `iw / aw` | Select a text object | Any text object from the NORMAL mode list selects that span here. |
| `v / V` | Switch selection type or exit | Block-wise selection with Ctrl + V is not supported. |

## Also see

- [Claude Code Docs](https://code.claude.com/docs/en/overview) _(code.claude.com)_
- [CLI Reference](https://code.claude.com/docs/en/cli-reference) _(code.claude.com)_
- [All Slash Commands](https://code.claude.com/docs/en/commands) _(code.claude.com)_
- [Hooks Reference](https://code.claude.com/docs/en/hooks) _(code.claude.com)_
- [MCP Documentation](https://code.claude.com/docs/en/mcp) _(code.claude.com)_
- [Memory & CLAUDE.md](https://code.claude.com/docs/en/memory) _(code.claude.com)_
- [Permission Modes](https://code.claude.com/docs/en/permission-modes) _(code.claude.com)_
- [GitHub Repository](https://github.com/anthropics/claude-code) _(github.com)_
- [Community Discord](https://www.anthropic.com/discord) _(anthropic.com)_
