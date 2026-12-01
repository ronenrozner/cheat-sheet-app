---
title: Vim
intro: Common Vim keybindings and commands.
tags:
---

## Modes

- Normal mode: the default mode for movement and commands.
- Insert mode: press `i` to enter insert mode.
- Visual mode: press `v`, `V`, or `<C-v>` for visual, line, or block selection.

## Getting Started

| Key   | Action                    |
| ----- | ------------------------- |
| `i`   | Insert mode               |
| `Esc` | Return to normal mode     |
| `:q`  | Quit                      |
| `:wq` | Save and quit             |

## Motions

| Shortcut              | Description                    |
| --------------------- | ------------------------------ |
| `h` / `j` / `k` / `l` | Arrow keys                     |
| `<C-u>` / `<C-d>`     | Half-page up/down              |
| `<C-b>` / `<C-f>`     | Page up/down                   |

### Words

| Shortcut   | Description                  |
| ---------- | ---------------------------- |
| `b` / `w`  | Previous / Next word         |
| `ge` / `e` | Previous / Next end of word  |

### Line

| Shortcut  | Description                      |
| --------- | -------------------------------- |
| `0` / `$` | Start / End of line              |
| `^`       | Start of line (non-blank)        |

### Character

|  | Shortcut  | Description                             |
| --------- | ------------------------------------------ |
| `Fe` / `fe` | Move to previous / next `e`              |
| `To` / `to` | Move before / after previous / next `o`  |
| `\|` / `n\|` | Go to first / `n`th column              |

### Document

| Shortcut    | Description                 |
| ----------- | ----------------------------|
| `gg` / `G`  | First / Last line           |
| `:n` / `nG` | Go to line `n`              |
| `{` / `}`   | Next / Previous empty line  |

### Window

| Shortcut | Description |
| ------------ | ------------------------------------ |
| `H` / `M` / `L` | Top / Middle / Bottom screen |
| `zt` / `zz` / `zb` | Top / Center / Bottom this line |

## Insert Mode

| Shortcut        | Description                          |
| --------------- | ------------------------------------ |
| `i` / `a`       | Insert before / after cursor         |
| `I` / `A`       | Insert at start / end of line        |
| `o` / `O`       | Insert new line below / above        |
| `s` / `S`       | Delete char/line and insert          |
| `C` / `cc`      | Change to end of / current line      |
| `gi`            | Insert at last insert point          |
| `Esc` / `<C-[>` | Exit insert mode                     |

## Normal Mode

| Shortcut   | Description                          |
| ---------- | ------------------------------------ |
| `r`        | Replace one character                |
| `R`        | Enter Replace mode                   |
| `u` / `3u` | Undo changes 1 / 3 times             |
| `U`        | Undo changes on one line             |
| `J`        | Join with next line                  |
| `<C-r>` / `5<C-r>` | Redo changes 1 / 5 times     |

## Cut and Paste

| Shortcut  | Description                         |
| --------- | ----------------------------------- |
| `x`       | Delete character (Cut)              |
| `p` / `P` | Paste after / before                |
| `xp`      | Swap two characters                 |
| `D`       | Delete to end of line (Cut)         |
| `dw`      | Delete word (Cut)                   |
| `dd`      | Delete line (Cut)                   |
| `ddp`     | Swap two lines                      |
| `yy`      | Yank line (Copy)                    |
| `"*p` / `"+p` | Paste from system clipboard     |
| `"*y` / `"+y` | Paste to system clipboard       |
| `dx`      | Delete selection (Cut)              |
| `ds`      | Replace selection                   |
| `dy`      | Yank selection (Copy)               |

## Repeating

| Shortcut | Description                                 |
| -------- | ------------------------------------------- |
| `.`      | Repeat last command                         |
| `;`      | Repeat latest `f`, `t`, `F` or `T`          |
| `,`      | Repeat latest `f`, `t`, `F` or `T` reversed |
| `&`      | Repeat last `:s`                            |
| `@:`     | Repeat a command-line command               |

## Visual Mode

| Shortcut  | Description                          |
| --------- | ------------------------------------ |
| `v`       | Enter visual mode                    |
| `V`       | Enter visual line mode               |
| `<C-v>`   | Enter visual block mode              |
| `ggVG`    | Select all text                      |
| `>` / `<` | Shift text right / left              |

## Macros

| Shortcut | Description                    |
| -------- | ------------------------------ |
| `qi`     | Record macro `i`               |
| `q`      | Stop recording macro           |
| `@i`     | Run macro `i`                  |
| `7@i`    | Run macro `i` 7 times          |
| `@@`     | Repeat last macro              |

## Operators

| Operator | Description                              |
| -------- | ---------------------------------------- |
| `d`      | Delete                                   |
| `y`      | Yank (copy)                              |
| `c`      | Change (delete then insert)              |
| `p`      | Paste                                    |
| `=`      | Formats code                             |
| `g~`     | Toggle case                              |
| `gU`     | Uppercase                                |
| `gu`     | Lowercase                                |
| `>`      | Indent right                             |
| `<`      | Indent left                              |
| `!`      | Filter through external program          |

### Counts

| Shortcut | Description                    |
| -------- | ------------------------------ |
| `2dd`    | Delete 2 lines                 |
| `6yy`    | Copy 6 lines                   |
| `d3w`    | Delete 3 words                 |
| `d5j`    | Delete 5 lines downwards       |
| `>4k`    | Indent 4 lines upwards         |

## Text Objects

| Object | Description                              |
| ------ | ---------------------------------------- |
| `p`    | Paragraph                                |
| `w`    | Word                                     |
| `W`    | WORD (surrounded by whitespace)          |
| `s`    | Sentence                                 |
| `[ ( { <` | A `[]`, `()`, or `{}` block           |
| `] ) } >` | A `[]`, `()`, or `{}` block           |
| `' "` + `` ` `` | A quoted string                 |
| `b`    | A block `[(`                             |
| `B`    | A block `[{`                             |
| `t`    | A HTML tag block                         |

### Delete

| Shortcut | Description                          |
| -------- | ------------------------------------ |
| `diw`    | Delete inner word                    |
| `dis`    | Delete inner sentence                |
| `di"`    | Delete in quotes                     |
| `da"`    | Delete in quotes (including quotes)  |
| `dip`    | Delete a paragraph                   |

### Selections

| Shortcut | Description                          |
| -------- | ------------------------------------ |
| `vi"`    | Select inner quotes `"..."`          |
| `va"`    | Select quotes `"..."`                |
| `vi[`    | Select inner brackets `[...]`        |
| `va[`    | Select brackets `[...]`              |
| `viw`    | Select inner word                    |
| `vip`    | Select inner paragraph               |
| `vipip`  | Select more paragraph                |

### Misc

| Shortcut | Description                          |
| -------- | ------------------------------------ |
| `ciw`    | Change inner word                    |
| `ci"`    | Change inner quotes                  |
| `cit`    | Change inner tags (HTML)             |
| `cip`    | Change inner paragraph               |
| `yip`    | Yank inner paragraph                 |
| `yap`    | Yank paragraph (including newline)   |

## Saving and Exiting

| Shortcut        | Description                          |
| --------------- | ------------------------------------ |
| `:w`            | Save                                 |
| `:q`            | Close file                           |
| `:wq` / `:x` / `ZZ` | Save and quit                    |
| `:wqa`          | Save and quit all files              |
| `:q!` / `ZQ`    | Force quit                           |
| `:qa`           | Close all files                      |
| `:qa!`          | Force quit all files                 |
| `:w now.txt`    | Write to `now.txt`                   |
| `:sav new.txt`  | Save and edit `new.txt`              |
| `:w !sudo tee %`| Write to readonly file               |

## Buffers

| Shortcut   | Description                          |
| ---------- | ------------------------------------ |
| `:e file`  | Edit a file in a new buffer          |
| `:bn`      | Go to the next buffer                |
| `:bp`      | Go to the previous buffer            |
| `:bd`      | Remove file from buffer list         |
| `:b 5`     | Open buffer #5                       |
| `:b file`  | Go to a buffer by file               |
| `:ls`      | List all open buffers                |
| `:sp file` | Open and split window                |
| `:vs file` | Open and vertically split window     |
| `:hid`     | Hide this buffer                     |
| `:wn`      | Write file and move to next          |
| `:tab ba`  | Edit all buffers as tabs             |

## Windows

| Shortcut     | Description                          |
| ------------ | ------------------------------------ |
| `<C-w> s`    | Split window                         |
| `<C-w> v`    | Split window vertically              |
| `<C-w> w`    | Switch windows                       |
| `<C-w> q`    | Quit a window                        |
| `<C-w> T`    | Break out into a new tab             |
| `<C-w> x`    | Swap current with next               |
| `<C-w> - / +`| Decrease / Increase height           |
| `<C-w> < / >`| Decrease / Increase width            |
| `<C-w> \|`   | Max out the width                    |
| `<C-w> =`    | Equally high and wide                |
| `<C-w> h / l`| Go to the left / right window        |
| `<C-w> j / k`| Go to the up / down window           |

## Tabs

| Shortcut       | Description                          |
| -------------- | ------------------------------------ |
| `:tabe [file]` | Edit file in a new tab               |
| `:tabf [file]` | Open if exists in new tab            |
| `:tabc`        | Close current tab                    |
| `:tabo`        | Close other tabs                     |
| `:tabs`        | List all tabs                        |
| `:tabr`        | Go to first tab                      |
| `:tabl`        | Go to last tab                       |
| `:tabm 0`      | Move to position 0                   |
| `:tabn`        | Go to next tab                       |
| `:tabp`        | Go to previous tab                   |
| `gt`           | Go to next tab                       |
| `gT`           | Go to previous tab                   |
| `2gt`          | Go to tab number 2                   |

## Search

| Shortcut   | Description                          |
| ---------- | ------------------------------------ |
| `/foo`     | Search forward                       |
| `/foo\c`   | Search forward (case insensitive)    |
| `?foo`     | Search backward                      |
| `/\v\d+`   | Search with regex                    |
| `n`        | Next matching search pattern         |
| `N`        | Previous match                       |
| `*`        | Search for current word forward      |
| `#`        | Search for current word backward     |

## Replace

| Shortcut          | Description                          |
| ----------------- | ------------------------------------ |
| `:s/old/new`      | Replace first                        |
| `:s/old/new/g`    | Replace all                          |
| `:s/\vold/new/g`  | Replace all with regex               |
| `:s/old/new/gc`   | Replace all (Confirm)                |
| `:s/old/new/i`    | Ignore case, replace first           |
| `:2,6s/old/new/g` | Replace between lines 2-6            |
| `:%s/old/new`     | Replace first (whole file)           |
| `:%s/old/new/g`   | Replace all (whole file)             |
| `:%s/old/new/gc`  | Replace all (Confirm)                |
| `:%s/old/new/gi`  | Replace all (ignore case)            |
| `:%s/\vold/new/g` | Replace all with regex (whole file)  |

### Ranges

| Shortcut | Description                    |
| -------- | ------------------------------ |
| `%`      | Entire file                    |
| `'<,'>`  | Current selection              |
| `5`      | Line 5                         |
| `5,10`   | Lines 5 to 10                  |
| `$`      | Last line                      |
| `2,$`    | Lines 2 to Last                |
| `.`      | Current line                   |
| `,3`     | Next 3 lines                   |
| `-3,`    | Forward 3 lines                |

### Global command

| Shortcut      | Description                                        |
| ------------- | -------------------------------------------------- |
| `:g/foo/d`    | Delete lines containing foo                        |
| `:g!/foo/d`   | Delete lines not containing foo                    |
| `:g/^\s*$/d`  | Delete all blank lines                             |
| `:g/foo/t$`   | Copy lines containing foo to EOF                   |
| `:g/foo/m$`   | Move lines containing foo to EOF                   |
| `:g/^/m0`     | Reverse a file                                     |
| `:g/^/t.`     | Duplicate every line                               |
| `:v/foo/d`    | Delete lines not containing foo (also `:g!/foo/d`) |

### Flags

| Flag | Description                    |
| ---- | ------------------------------ |
| `g`  | Replace all occurrences        |
| `i`  | Ignore case                    |
| `I`  | Don't ignore case              |
| `c`  | Confirm each substitution      |

### Substitute expression (magic)

| Shortcut   | Description                          |
| ---------- | ------------------------------------ |
| `&` / `\0` | Replace with the whole matched       |
| `\1...` / `\9` | Replace with group 0-9           |
| `\u`       | Uppercase next letter                |
| `\U`       | Uppercase following characters       |
| `\l`       | Lowercase next letter                |
| `\L`       | Lowercase following characters       |
| `\e`       | End of `\u`, `\U`, `\l` and `\L`     |
| `\E`       | End of `\u`, `\U`, `\l` and `\L`     |

## Editing

| Shortcut | Description                          |
| -------- | ------------------------------------ |
| `ggdG`   | Delete a complete document           |
| `gg=G`   | Indent a complete document           |
| `ggyG`   | Copy a whole document                |
| `>j`     | Indent 2 lines                       |
| `do` / `:diffget` | Obtain (get) difference     |
| `dp` / `:diffput` | Put difference              |
| `:dif`   | Re-scan differences                  |
| `:diffo` | Switch off diff mode                 |
| `:1,$+1diffget` | Get all differences           |
| `ZQ`     | Quit without changes                 |

### Folds

| Shortcut | Description                          |
| -------- | ------------------------------------ |
| `zo` / `zO` | Open                              |
| `zc` / `zC` | Close                             |
| `za` / `zA` | Toggle                            |
| `zv`     | Open folds for this line             |
| `zM`     | Close all                            |
| `zR`     | Open all                             |
| `zm`     | Fold more (foldlevel += 1)           |
| `zr`     | Fold less (foldlevel -= 1)           |
| `zx`     | Update folds                         |

### Case

| Shortcut          | Description              |
| ----------------- | ------------------------ |
| `vU`              | Uppercase character      |
| `vu`              | Lowercase character      |
| `~`               | Toggle case character    |
| `viw U`           | Uppercase word           |
| `viw u`           | Lowercase word           |
| `viw ~`           | Toggle case word         |
| `VU` / `gUU`      | Uppercase line           |
| `Vu` / `guu`      | Lowercase line           |
| `V~` / `g~~`      | Toggle case line         |
| `gggUG`           | Uppercase all text       |
| `ggguG`           | Lowercase all text       |
| `ggg~G`           | Toggle case all text     |

## Jumping

| Shortcut   | Description                          |
| ---------- | ------------------------------------ |
| `<C-o>`    | Go back to previous                  |
| `<C-i>`    | Go forward                           |
| `gf`       | Go to file in cursor                 |
| `ga`       | Display hex, ascii value             |
| `]c`       | Next difference                      |
| `[c`       | Previous difference                  |

## Navigating

| Shortcut | Description                              |
| -------- | ---------------------------------------- |
| `%`      | Nearest / matching `{[()]}`              |
| `[(` / `[`  | Previous `(` or `{`                   |
| `])` / `]`  | Next `)` or `}`                       |
| `[m`     | Previous method start                    |
| `[M`     | Previous method end                      |

## Counters

| Shortcut  | Description                          |
| --------- | ------------------------------------ |
| `<C-a>`   | Increase number                      |
| `<C-x>`   | Decrease number                      |

## Tags

| Shortcut        | Description                          |
| --------------- | ------------------------------------ |
| `:tag Classname`| Jump to first definition             |
| `<C-]`          | Jump to definition                   |
| `g]`            | See all definitions                  |
| `<C-t>`         | Go back to last tag                  |
| `<C-o> <C-i>`   | Back / forward                       |
| `:tselect Classname` | Find definitions of Classname   |
| `:tjump Classname`   | Find definitions (auto-select 1st) |

## Marks

| Shortcut | Description                              |
| -------- | ---------------------------------------- |
| `` `^ `` | Last position of cursor in insert mode   |
| `` `.` ``| Last change in current buffer            |
| `` `; `` | Back to line where jumped from           |
| `` `` `` | Back to position where jumped from       |
| `` `0 `` | In last file edited                      |
| `` `; `` | Last exited current buffer               |
| `` ` `` `| Back to position in current buffer       |
| `` `[ `` | To beginning of previously changed/yanked text |
| `` `] `` | To end of previously changed/yanked text |
| `` `< `` | To beginning of last visual selection    |
| `` `> `` | To end of last visual selection          |
| `ma`     | Mark this cursor position as `a`         |
| `` `a `` | Jump to the cursor position `a`          |
| `` 'a `` | Jump to the beginning of line of mark `a` |
| `d'a`    | Delete from current line to line of mark `a` |
| `` d`a ``| Delete from current position to mark `a` |
| `c'a`    | Change text from current line to line of `a` |
| `` y`a ``| Yank text from current position to mark `a` |
| `:marks` | List all current marks                   |
| `:delm a`   | Delete mark `a`                       |
| `:delm a-d` | Delete marks a, b, c, d               |
| `:delm abc` | Delete marks a, b, c                  |

## Misc command-lines

| Shortcut          | Description                          |
| ----------------- | ------------------------------------ |
| `:h`              | Open help view                       |
| `:edit!`          | Reload current file                  |
| `:2,8m0`          | Move lines 2-8 to 0                  |
| `:noh`            | Clear search highlights              |
| `:sort`           | Sort lines                           |
| `:ter`            | Open a terminal window               |
| `:set paste`      | Enable Insert Paste sub-mode         |
| `:set nopaste`    | Disable Insert Paste sub-mode        |
| `:cq`             | Exit with an error (aborting Git)    |

## Calculator

| Shortcut         | Description       |
| ---------------- | ----------------- |
| `<C-r> = 7*7`    | Shows the result  |
| `<C-r> = 10/2`   | Shows the result  |

## Shell

| Shortcut      | Description                          |
| ------------- | ------------------------------------ |
| `:!<shell>`   | Interpret shell command              |
| `:r!<shell>`  | Read in output of shell              |
| `:r!date`     | Insert date                          |
| `:!!date`     | Replace current line with date       |

## Command line

| Shortcut      | Description                          |
| ------------- | ------------------------------------ |
| `<C-r> <C-w>` | Insert current word into command line|
| `<C-r> "`     | Paste from `"` register              |
| `<C-x> <C-f>` | Auto-completion of path (insert mode)|

## Formatting

| Shortcut  | Description                          |
| --------- | ------------------------------------ |
| `:ce 8`   | Center lines between 8 columns       |
| `:ri 4`   | Right-align lines at 4 columns       |
| `:le`     | Left-align lines                     |
