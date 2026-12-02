---
title: Awk
intro: A quick reference cheat sheet for the GNU Awk, which covers commonly used expressions and commands.
tags:
  - bash
  - text
  - script
---

## Awk -Getting Started

### Invoking awk

| Shortcut | Action | Description |
| --- | --- | --- |
| `awk 'PROGRAM' INPUT-FILE1 INPUT-FILE2 ...` | Run a program on files | Single quotes stop the shell from interpreting the program and hand it to awk as one argument. |
| `awk 'PROGRAM'` | Read from standard input | With no file names awk processes whatever is typed or piped in until end-of-file, normally Ctrl-d. |
| `awk -f SOURCE-FILE INPUT-FILE1 INPUT-FILE2 ...` | Run a program file | Suits programs too long for the command line; any file name can hold the source. |
| `-f SOURCE-FILE` | Read program from a file | Long form --file; repeat it to combine several source files into one program, the usual way to load function libraries. |
| `-F FS` | Set the field separator | Long form --field-separator; the value is treated like an assignment to FS, so it can be a regular expression. |
| `-v VAR=VAL` | Assign a variable before start | Long form --assign; the value is ready inside BEGIN rules, and each further variable needs its own -v. |
| `-e PROGRAM-TEXT` | Pass program text as an option | Long form --source; mixes command-line code with files given by -f, and each piece must be a syntactically whole unit. |
| `-i SOURCE-FILE` | Include a source library | Long form --include; equivalent to an @include line, loads each file only once, and the main program must still come from elsewhere. |
| `-l EXT` | Load a dynamic extension | Long form --load; the shared library is located through AWKLIBPATH and the platform's file suffix is added automatically. |
| `-E FILE` | Run script, end option parsing | Long form --exec; for #! and CGI scripts: later arguments go straight to the program and VAR=VALUE assignments are refused. |
| `--` | End of options | Later arguments go into ARGV even when they begin with a dash, which protects such file names. |
| `-k` | Parse input as CSV | Long form --csv; applies RFC 4180 quoting rules in place of RS and FS, and is a fatal error together with --posix. |
| `-b` | Treat characters as bytes | Long form --characters-as-bytes; input and print output are handled as single-byte data rather than by the locale's multibyte rules. |
| `VAR=VALUE` | Assign a variable between files | Such an argument is not opened as a file; it is applied when awk reaches it, too late for BEGIN. |
| `SOME_COMMAND \| awk -f myprog.awk file1 - file2` | Read standard input between files | A lone dash names standard input, so the piped data is read after file1 and before file2. |
| `#! /bin/awk -f` | Start a self-contained script | Goes on the first line; once the file is executable, typing its name runs it as though awk -f had been used. |
| `-h` | Print a usage summary | Long form --help; shows the short and long options gawk understands, then quits. |
| `-V` | Print version information | Long form --version; shows which gawk release is installed, the detail a bug report should quote. |
| `-C` | Print the licence notice | Long form --copyright; shows the short form of the GNU General Public License, then exits. |

### Debugging and compatibility options

| Shortcut | Action | Description |
| --- | --- | --- |
| `-c` | Compatibility mode | Long form --traditional; switches off the GNU extensions so that gawk acts like Brian Kernighan's awk. |
| `-P` | Strict POSIX mode | Long form --posix; removes every extension POSIX does not allow and takes precedence over --traditional. |
| `-L[VALUE]` | Warn about dubious constructs | Long form `--lint[=VALUE]`; fatal makes warnings errors, invalid reports only invalid code, no-ext mutes extension warnings. |
| `-t` | Warn about non-V7 constructs | Long form --lint-old; flags anything missing from the original awk of Version 7 Unix. |
| `-d[FILE]` | Dump global variables | Long form `--dump-variables[=FILE]`; writes each one's type and last value, sorted, to awkvars.out unless a file name is attached. |
| `-D[FILE]` | Start the debugger | Long form `--debug[=FILE]`; interactive by default, or reads debugger commands from the attached file to run unattended. |
| `-g` | Generate a gettext template | Long form `--gen-pot`; writes a portable object template for the strings marked as translatable to standard output. |
| `-I` | Trace executed byte codes | Long form `--trace`; each internal op code is written to standard error as it runs, with a plus sign in front. |
| `-o[FILE]` | Pretty-print the program | Long form `--pretty-print[=FILE]`; saves a formatted listing to awkprof.out by default, without running the program or optimizing it. |
| `-p[FILE]` | Profile the program | Long form `--profile[=FILE]`; records how often each statement and function ran in awkprof.out by default, with optimization off. |
| `-O` | Enable optimizations | Long form `--optimize`; already on by default, so it only serves to cancel an earlier -s. |
| `-s` | Disable optimizations | Long form `--no-optimize`; turns off the default optimizer pass, which currently does simple constant folding. |
| `-S` | Sandbox mode | Long form `--sandbox`; blocks system(), getline and print redirections and extensions, for running scripts you do not trust. |
| `-M` | Arbitrary-precision arithmetic | Long form `--bignum`; does nothing when gawk was built without MPFR support, a feature the manual calls on parole. |
| `-n` | Read octal and hex input | Long form `--non-decimal-data`; input values written in octal or hexadecimal are converted automatically, which can break old programs. |
| `-N` | Use locale decimal point | Long form `--use-lc-numeric`; numeric input is parsed with the decimal character of the current locale. |
| `-r` | Allow interval expressions | Long form `--re-interval`; intervals in regexps are now the default, so the flag only remains for older scripts. |

### Patterns and actions

| Shortcut | Action | Description |
| --- | --- | --- |
| `[PATTERN] { ACTION }` | Rule with pattern and action | Without a pattern the action runs on every record; a pattern alone prints each record it matches. |
| `/REGULAR EXPRESSION/` | Match records by regexp | Selects each record that contains text fitting the expression anywhere within it. |
| `BEGIN` | Run before any input | Its action runs once before the first record is read; a program with only BEGIN rules reads no input. |
| `END` | Run after all input | Its action runs once when the input is used up, so totals and counts are printed here. |
| `BEGINFILE` | Run before each file | gawk extension: runs before a file's first record with FILENAME already set; test ERRNO here to skip an unreadable file. |
| `ENDFILE` | Run after each file | gawk extension: runs when the last record of a file has been processed, even if the file was empty. |
| `BEGPAT, ENDPAT` | Match a range of records | Turns on at a record matching the first pattern and off after one matching the second, both included. |
| `awk '$1 == "on", $1 == "off"' myfile` | Print on-to-off blocks | Range example: prints every stretch of records from a first field of on through the next off. |
| `EXP ~ /REGEXP/` | Test a value against a regexp | Checks one string, such as a field, rather than the whole record; valid as a pattern or inside if and while. |
| `EXP !~ /REGEXP/` | Test that a regexp fails | True when the string on the left holds no match for the expression. |
| `awk '/edu/ && /li/' mail-list` | Require two matches | Prints only the records that contain both strings; any Boolean expression can serve as a pattern. |
| `awk '! /li/' mail-list` | Invert a match | Prints the records in which the string does not occur. |
| `#` | Start a comment | Everything from the number sign to the end of that line is ignored; it need not be in the first column. |
| `awk -v pat="$pattern" '$0 ~ pat { nmatches++ } END { print nmatches, "found" }' /path/to/data` | Match a shell variable | Passes the shell value with -v and uses it as a dynamic regexp, avoiding quoting tricks inside the program. |

### Fields and records

| Shortcut | Action | Description |
| --- | --- | --- |
| `$0` | Whole input record | Holds the record as read, separators included; assigning to it splits the fields again with the current FS. |
| `$1` | First field | A dollar sign plus a number picks a field, and the number may have several digits, as in $127. |
| `$NF` | Last field | NF is the field count, so this names the final field however long the record is. |
| `$1 = $1` | Rebuild the record | Forces $0 to be reassembled from its fields joined by OFS, needed before print shows a new output separator. |
| `NF` | Number of fields | Updated for every record; raising it creates empty fields and lowering it drops the trailing ones and rebuilds $0. |
| `NR` | Total records read | Counts every record since the program started and keeps counting across all input files. |
| `FNR` | Record number in current file | Starts over at each new input file, whereas NR keeps the running total. |
| `FS` | Input field separator | The default single space means runs of blanks, TABs and newlines; other values are one character or a regexp. |
| `awk 'BEGIN { FS = ":" } ; { print $2 }'` | Set FS inside the program | Assigning in a BEGIN rule makes the new separator apply from the very first record. |
| `awk -F, 'PROGRAM' INPUT-FILES` | Split fields on commas | Plain comma splitting from the command line; quoted fields with embedded commas need -k instead. |
| `-F '\t'` | Split fields on TABs | Keep the quotes: unquoted, the shell strips the backslash and awk is handed a plain t. |
| `RS` | Input record separator | A newline by default; an empty string splits on blank lines, and gawk treats a longer value as a regexp. |
| `BEGIN { RS = "" ; FS = "\n" }` | Read blank-line-separated records | Each paragraph becomes one record and every line inside it a field. |
| `awk '{ print $0 }' RS="u" mail-list` | Set RS on the command line | A VAR=VALUE argument placed before the file name sets the separator for that file and the ones after it. |
| `RT` | Text that ended the record | gawk extension, refreshed on every read with the input that actually matched RS. |
| `FIELDWIDTHS` | Fixed-width field list | gawk extension: space-separated column widths, each optionally preceded by a skip count and colon; overrides FS and FPAT. |
| `FPAT` | Field content pattern | gawk extension: a regexp describing what a field contains instead of what separates fields; overrides FS and FIELDWIDTHS. |
| `FPAT = "([^,]*)\|(\"[^\"]+\")"` | Match quoted CSV fields | A field is either text without commas or a double-quoted string, so commas inside quotes stay in one field. |

### Reading input with getline

| Shortcut | Action | Description |
| --- | --- | --- |
| `getline` | Read the next record now | Replaces $0 and the fields and updates NF, NR and FNR; the rest of the current action then continues. |
| `getline VAR` | Read next record into a variable | Only the variable, NR, FNR and RT change; $0 and NF stay as they are, and no rule sees the line. |
| `getline < FILE` | Read a record from a file | Sets $0 and NF but leaves NR and FNR alone; the file name is a string expression. |
| `getline VAR < FILE` | Read file line into variable | Only the variable and RT are set; every getline form returns 1 for a record, 0 at end of file, -1 on error. |
| `COMMAND \| getline` | Read a record from a command | The left side is executed by the shell and each call fetches the following record of its output into $0. |
| `COMMAND \| getline VAR` | Read command output into a variable | Stores one record of the output without touching $0, as in "date" \| getline current_time. |
| `while ((getline line < "file.txt") > 0)` | Loop over a file's lines | The manual's read-until-EOF idiom; it advises parenthesizing getline in every control expression because some awk versions require it. |
| `close(FILENAME [, HOW])` | Close a file or pipe | Needed before rereading a file or rerunning a command; the argument must be the exact string used to open it. |

### Built-in variables

| Shortcut | Action | Description |
| --- | --- | --- |
| `FILENAME` | Current input file name | Set to - when reading standard input and empty inside BEGIN, where no file has been opened yet. |
| `ARGC` | Count of command-line arguments | One more than the last ARGV index; options and the program text are not counted. |
| `ARGV` | Command-line argument array | Starts at index 0 and ends one below ARGC; holds file names and VAR=VALUE assignments, not options or program text. |
| `ENVIRON` | Environment variable array | Indexed by variable name, so `ENVIRON["HOME"]` returns the home directory path. |
| `ERRNO` | Last system error text | gawk extension: filled in when getline, a redirection or close() fails, and cleared before each input file is opened. |
| `RSTART` | Start of the last match | Set by match() to the position where the matched text begins, or 0 when nothing matched. |
| `RLENGTH` | Length of the last match | Set by match() to the number of characters matched, or -1 when nothing matched. |
| `IGNORECASE` | Case-insensitive matching switch | gawk extension: when nonzero, regexp matches and string comparisons ignore case; array subscripts and single-character FS do not. |
| `CONVFMT` | Number-to-string conversion format | Used when a number is turned into a string in an expression; the default is %.6g. |
| `SUBSEP` | Multidimensional subscript separator | Joins the parts of an index such as `foo["A", "B"]` into one string; the default is \034. |
| `PROCINFO` | Running program information | gawk extension: an array with elements such as "pid", "version", "FS", "strftime" and "sorted_in". |
| `FUNCTAB` | Table of function names | gawk extension covering built-in, your own and extension-provided functions; deleting or assigning its elements is a fatal error. |
| `BINMODE` | Binary I/O mode | gawk extension for non-POSIX systems: 1, 2 or 3 selects binary input, output or both; "r", "w" and "rw" also work. |
| `LINT` | Runtime lint switch | gawk extension: a true value acts like --lint from inside the program, and "fatal" turns the warnings into errors. |
| `PREC` | Working precision in bits | gawk extension for -M arithmetic; floating-point values are computed to this many bits, 53 unless changed. |
| `ROUNDMODE` | Arbitrary-precision rounding mode | gawk extension for -M arithmetic; the default "N" is the IEEE 754 round-to-nearest-even mode. |
| `TEXTDOMAIN` | Text domain for translations | gawk extension: names the message catalog used for translatable strings and dcgettext(); the default is "messages". |

### String functions

| Shortcut | Action | Description |
| --- | --- | --- |
| `length([STRING])` | Count characters | Without an argument it measures $0; given an array, it returns the number of elements. |
| `substr(STRING, START [, LENGTH ])` | Extract a substring | Positions count from 1; without a length the result runs to the end of the string. |
| `index(IN, FIND)` | Find a substring position | Gives the character position of the first occurrence, or 0 when the text is absent; no regexps. |
| `split(STRING, ARRAY [, FIELDSEP [, SEPS ] ])` | Split a string into an array | Returns the number of pieces; the separator defaults to FS, and gawk can store the separators in a fourth array. |
| `sub(REGEXP, REPLACEMENT [, TARGET])` | Replace the first match | Edits the target in place, $0 by default, and returns 0 or 1; & in the replacement stands for the matched text. |
| `gsub(REGEXP, REPLACEMENT [, TARGET])` | Replace every match | Works on $0 unless a target is named and returns how many substitutions were made. |
| `{ gsub(/Britain/, "United Kingdom"); print }` | Replace text on every line | Manual example: swaps the string in each record, then prints the edited record. |
| `{ sub(/candidate/, "& and his wife"); print }` | Reuse the matched text | The ampersand inserts whatever the regexp matched, so the first candidate gains the added words. |
| `gensub(REGEXP, REPLACEMENT, HOW [, TARGET])` | Substitute and return a copy | gawk extension: the original stays unchanged, HOW is "g" or a match number, and \1 to \9 reuse parenthesized groups. |
| `match(STRING, REGEXP [, ARRAY])` | Locate a regexp match | Returns the starting position or 0 and sets RSTART and RLENGTH; gawk can fill an array with parenthesized groups. |
| `sprintf(FORMAT, EXPRESSION1, ...)` | Format into a string | Builds the text printf would produce and returns it without printing anything. |
| `tolower(STRING)` | Convert to lowercase | Returns a copy with uppercase letters changed; other characters are left alone. |
| `toupper(STRING)` | Convert to uppercase | Returns a copy with lowercase letters raised; digits and punctuation pass through. |
| `strtonum(STR)` | Parse a number with base prefix | gawk extension: a leading 0 means octal and 0x hexadecimal, which plain string-to-number conversion ignores. |
| `asort(SOURCE [, DEST [, HOW ] ])` | Sort array values | gawk extension: renumbers the sorted values from 1 and returns the element count; asorti() sorts the indices instead. |

### Numeric and time functions

| Shortcut | Action | Description |
| --- | --- | --- |
| `int(X)` | Truncate to an integer | Cuts off the fractional part, rounding toward zero for negative values as well as positive ones. |
| `sqrt(X)` | Square root | Returns the positive root; a negative argument makes gawk print a warning. |
| `exp(X)` | Exponential function | Raises e to the given power and reports an error when the result is out of range. |
| `log(X)` | Natural logarithm | Needs a positive argument; otherwise the result is NaN and gawk warns for negative input. |
| `sin(X)` | Sine of an angle | The argument is in radians, not degrees. |
| `cos(X)` | Cosine of an angle | |
| `atan2(Y, X)` | Arctangent of a quotient | Result is in radians; atan2(0, -1) is a handy way to obtain pi. |
| `rand()` | Random number below one | Uniformly distributed from 0 up to but not including 1; the sequence repeats on every run unless srand() is called. |
| `srand([X])` | Seed the random generator | Without an argument the current date and time become the seed; the previous seed is returned. |
| `systime()` | Current time as a timestamp | gawk extension: counts seconds from the system epoch, the start of 1970 in UTC on POSIX systems. |
| `strftime([FORMAT [, TIMESTAMP [, UTC-FLAG] ] ])` | Format a timestamp | gawk extension: defaults to the current time and a date-like format; a true third argument gives UTC. |
| `mktime(DATESPEC [, UTC-FLAG ])` | Build a timestamp from a date | gawk extension: the date string lists year, month, day, hour, minute and second; the result is -1 if it cannot be converted. |

### Output

| Shortcut | Action | Description |
| --- | --- | --- |
| `print ITEM1, ITEM2, ...` | Print a list of items | Commas put OFS between the items and ORS is added at the end; parenthesize the list when an item uses >. |
| `print` | Print the current record | With no items it behaves as print $0. |
| `printf FORMAT, ITEM1, ITEM2, ...` | Print with a format string | No newline is added and OFS and ORS are ignored, so end the format with \n when a line break is wanted. |
| `%d` | Decimal integer format | %i is an equivalent spelling kept for ISO C compatibility. |
| `%s` | String format | A precision such as %.3s caps how many characters of the string are printed. |
| `%f` | Floating-point format | The precision sets the digits after the decimal point, so printf "%4.3f", 1950 gives 1950.000. |
| `%g` | Compact number format | Chooses scientific or floating-point notation, whichever is shorter; %G uses an uppercase E. |
| `%%` | Literal percent sign | Takes no argument from the list, and modifiers have no effect on it. |
| `awk '{ printf "%-10s %s\n", $1, $2 }' mail-list` | Print an aligned table | The minus sign left-justifies the first column in a width of 10 characters. |
| `OFS` | Output field separator | Placed between the items of a print statement that are separated by commas; a single space by default. |
| `ORS` | Output record separator | Written after every print statement; a newline unless changed. |
| `OFMT` | Number format for print | Controls how print turns numbers into text; the default is %.6g. |
| `awk 'BEGIN { OFS = ";"; ORS = "\n\n" } { print $1, $2 }' mail-list` | Change both output separators | Output fields are joined with a semicolon and each record is followed by an empty line. |
| `print ITEMS > OUTPUT-FILE` | Write output to a file | The file is emptied on the first write only; later prints to the same name append while it stays open. |
| `print ITEMS >> OUTPUT-FILE` | Append output to a file | Existing contents are kept, and the file is created when it does not exist. |
| `print ITEMS \| COMMAND` | Pipe output to a command | The command is a string run by the shell; the pipe stays open until awk exits or close() is called with that string. |
| `print "Serious error detected!" > "/dev/stderr"` | Print to standard error | gawk handles this file name itself; the double quotes around it are required. |
| `fflush([FILENAME])` | Flush buffered output | With no argument every open output file and pipe is flushed; returns 0 on success. |
| `system(COMMAND)` | Run a shell command | Waits for the command to finish and returns its exit status; disabled by --sandbox. |

### Control flow and arrays

| Shortcut | Action | Description |
| --- | --- | --- |
| `if (CONDITION) THEN-BODY [else ELSE-BODY]` | Conditional statement | The condition counts as false when it is zero or the empty string; the else branch may be left out. |
| `while (CONDITION) BODY` | Loop while a condition holds | The test comes first, so the body may run zero times. |
| `do BODY while (CONDITION)` | Run a loop at least once | The body executes before the condition is first checked, then repeats while it stays true. |
| `for (INITIALIZATION; CONDITION; INCREMENT) BODY` | Counted loop | Runs the initialization once, then repeats body and increment for as long as the condition is true. |
| `for (VAR in ARRAY) BODY` | Loop over array indices | Visits every index once in an order awk does not define; gawk can fix it through `PROCINFO["sorted_in"]`. |
| `switch (EXPRESSION) { case VALUE OR REGULAR EXPRESSION: CASE-BODY default: DEFAULT-BODY }` | Branch on a value | gawk extension: cases are constants or regexps tried in order, and execution falls through until a break. |
| `break` | Leave the innermost loop | Jumps out of the enclosing for, while or do loop, and is also what ends a switch case. |
| `continue` | Skip to the next iteration | The remaining statements of the current pass are not executed and the loop moves on at once. |
| `next` | Skip to the next record | Stops all processing of the current record, so no later rule sees it. |
| `nextfile` | Skip to the next file | Abandons the current data file, updates FILENAME and resets FNR before the first rule runs again. |
| `exit [RETURN CODE]` | Stop the program | Remaining input is ignored but an END rule still runs; the optional value becomes the exit status. |
| `SELECTOR ? IF-TRUE-EXP : IF-FALSE-EXP` | Conditional expression | Evaluates only one of the two branches, as in C; x >= 0 ? x : -x gives an absolute value. |
| `function NAME([PARAMETER-LIST])` | Define a function | Definitions may sit anywhere between rules, even after the first call, because awk reads the whole program first. |
| `return [EXPRESSION]` | Return from a function | Hands control, and optionally a value, back to the caller. |
| `INDX in ARRAY` | Test for an array index | Yields 1 or 0 without creating the element, unlike a comparison against `ARRAY[INDX]`. |
| `delete ARRAY[INDEX-EXPRESSION]` | Remove one array element | Afterwards the element is gone as if it had never been assigned, and an in test returns 0. |
| `delete ARRAY` | Clear a whole array | Removes every element in one statement, faster than deleting them in a loop. |

### One-liners from the manual

| Shortcut | Action | Description |
| --- | --- | --- |
| `awk '/li/ { print $0 }' mail-list` | Print lines containing a string | The slashes mark li as a regexp; since printing is the default action, the braces could be dropped. |
| `awk 'length($0) > 80' data` | Print lines over 80 characters | A comparison used as the pattern with no action, so matching records are simply printed. |
| `awk '{ if (length($0) > max) max = length($0) } END { print max }' data` | Print the longest line length | Tracks the maximum while reading and reports it from the END rule. |
| `awk 'NF > 0' data` | Remove blank lines | A line with no fields has NF equal to 0, so only non-empty lines are printed. |
| `awk 'BEGIN { for (i = 1; i <= 7; i++) print int(101 * rand()) }'` | Print seven random integers | Each value lies between 0 and 100 inclusive; needs no input because everything happens in BEGIN. |
| `ls -l FILES \| awk '{ x += $5 } END { print "total bytes: " x }'` | Sum file sizes | Adds up the fifth column of the listing, which holds each file's size in bytes. |
| `awk -F: '{ print $1 }' /etc/passwd \| sort` | List login names in order | Splits each password-file entry on colons, prints the first field and lets sort arrange the output. |
| `awk 'END { print NR }' data` | Count lines in a file | NR still holds the number of records read when the END rule runs. |
| `awk 'NR % 2 == 0' data` | Print even-numbered lines | Change the test to NR % 2 == 1 to get the odd-numbered lines instead. |
| `awk '/li/ { print $1, $NF }' mail-list` | Print first and last fields | Searches the whole record for the string, then prints two fields of each matching line. |
| `awk -F: '$5 == ""' /etc/passwd` | Find users without a full name | Prints the password-file entries whose fifth colon-separated field is empty. |
| `awk '{ print $n }' n=4 inventory-shipped n=2 mail-list` | Print a different field per file | Each n=VALUE argument takes effect just before the file that follows it is opened. |
| `awk 'BEGIN { print "Don\47t Panic!" }'` | Print an apostrophe | \47 is an escape that produces a single quote without fighting the shell's quoting. |
| `awk '{ print "Field number one: " $1 }' mail-list` | Join text and a field | Two expressions written side by side are concatenated; awk has no operator symbol for it. |
| `{ print FNR, $0 }` | Number lines per file | Puts the line's number within its own file in front of each line. |
| `BEGIN { FS = ":" } { print $1 \| "sort" }` | Sort login names inside awk | Pipes the first colon-separated field of each line to sort from within the program. |

## Also see

- [The GNU Awk User's Guide](https://www.gnu.org/software/gawk/manual/gawk.html)
- [Handy One-Liner scripts for AWK](https://gist.github.com/Rafe/3102414)
