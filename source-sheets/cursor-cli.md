---
title: Cursor /Grok Build
intro: Cursor AI coding agent.
tags:
  - AI
  - agent
  - cursor
  - coding
  - grok
---

## Cursor AI coding agent Keyboard Shortcuts

### General

| Shortcut | Action | Description |
| --- | --- | --- |
| `Ctrl + I` | Toggle side panel | Shows or hides the Agent side panel, unless the key has been assigned to a specific mode. |
| `Ctrl + L` | Toggle side panel | Second default key for the side panel; with code selected it starts a new chat holding that selection. |
| `Ctrl + E` | Toggle Agent layout | |
| `Ctrl + .` | Mode Menu | Opens the menu for choosing the agent mode; Shift + Tab changes mode without it. |
| `Ctrl + /` | Loop between AI models | Cycles through the models from the keyboard; the new model applies to the current conversation from then on. |
| `Ctrl + Shift + J` | Cursor settings | Opens Cursor's own settings page, which is separate from the general settings. |
| `Ctrl + Shift + Space` | Toggle Voice Mode | |
| `Ctrl + ,` | General settings | |
| `Ctrl + Shift + P` | Command palette | Search it for Keyboard Shortcuts to reach the list where bindings are remapped. |
| `Ctrl + R, Ctrl + S` | Open Keyboard Shortcuts | A two-step sequence: press the first combination, release it, then press the second. |

### Chat

| Shortcut | Action | Description |
| --- | --- | --- |
| `Enter` | Queue message | The default send key: the message waits until Agent finishes its current task. |
| `Ctrl + Enter` | Force send message | While typing, sends the message at once instead of adding it to the queue. |
| `Ctrl + Shift + Backspace` | Cancel generation | Stops the response in progress; with suggested changes pending, the same keys reject them. |
| `Ctrl + V` | Add clipboard as context | With code or a log on the clipboard, pasting attaches it as reference context instead of plain text. |
| `Ctrl + Shift + V` | Paste clipboard into input box | Puts the copied code or log into the input box as text rather than as a reference. |
| `Ctrl + Enter` | Accept all changes | Applies once the agent has suggested changes; while typing, the same keys force-send the message. |
| `Ctrl + Shift + Backspace` | Reject all changes | Discards every suggested change in one step; it needs suggested changes to be pending. |
| `Tab` | Cycle to next message | |
| `Shift + Tab` | Rotate between Agent modes | Changes the agent mode from the chat input; the Mode Menu has its own key. |
| `Ctrl + Alt + /` | Model toggle | |
| `Ctrl + N / Ctrl + R` | New chat | Either key starts a new chat; opening one in a new tab has a separate key. |
| `Ctrl + T` | New chat tab | |
| `Ctrl + [` | Previous chat | |
| `Ctrl + ]` | Next chat | |
| `Ctrl + W` | Close chat | |
| `Esc` | Unfocus field | Takes keyboard focus out of the chat input box. |

### Inline edit

| Shortcut | Action | Description |
| --- | --- | --- |
| `Ctrl + K` | Open inline edit | Select code first, then describe the change; the edit is applied in place without the chat panel. |
| `Ctrl + Shift + K` | Toggle input focus | |
| `Enter` | Submit inline edit | Applies the instruction to the selected code; press it again after a follow-up instruction to refine. |
| `Ctrl + Shift + Backspace` | Cancel inline edit | |
| `Alt + Enter` | Ask quick question | Switches the inline edit box to question mode; type "do it" to apply a change it suggests. |

### Code selection and context

| Shortcut | Action | Description |
| --- | --- | --- |
| `@` | Insert an @-mention | Typed in the chat input, it attaches specific context; keep typing to filter the suggestions. |
| `/` | Shortcut Commands | Typed in the chat input, it opens the skills menu; Enter attaches the chosen skill to one message. |
| `Ctrl + Shift + L` | Add selection to Chat | With code selected, adds it to the chat as context rather than starting a new chat. |
| `Ctrl + Shift + K` | Add selection to Edit | |
| `Ctrl + L` | Add selection to a new chat | With code selected, opens Agent with that code as context; with nothing selected it toggles the side panel. |
| `Ctrl + Enter` | Search codebase in chat | |

### Tab completion

| Shortcut | Action | Description |
| --- | --- | --- |
| `Tab` | Accept suggestion | Takes the whole greyed-out suggestion; pressing it again jumps to the next predicted edit location. |
| `Ctrl + Right` | Accept next word | Takes the suggestion one word at a time instead of all of it. |
| `Esc` | Reject suggestion | Dismisses the greyed-out suggestion; carrying on typing has the same effect. |

### Agents Window

| Shortcut | Action | Description |
| --- | --- | --- |
| `Ctrl + K` | Open command palette | In the Agents Window this key opens the palette, which searches past agent conversations. |
| `Ctrl + F` | Find in conversation | Searches the text of the conversation that is open. |
| `Alt + Enter` | Use skill as Custom Mode | Pressed in the / menu instead of Enter, it keeps the picked skill in context on every turn. |

### Terminal

| Shortcut | Action | Description |
| --- | --- | --- |
| `Ctrl + K` | Open terminal prompt bar | In the terminal the inline edit key opens a bar for generating a command from a description. |
| `Ctrl + Enter` | Run generated command | |
| `Esc` | Accept command | |

## Also see

- [Cursor CLI Docs](https://cursor.com/docs/cli/overview) _(cursor.com)_
- [ACP Protocol Docs](https://cursor.com/docs/cli/acp) _(cursor.com)_
- [Cursor Marketplace](https://cursor.com/marketplace) _(cursor.com)_
- [MCP Overview](https://cursor.com/docs/mcp) _(cursor.com)_
