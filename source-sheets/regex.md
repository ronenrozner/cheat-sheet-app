---
title: RegEX
intro: A quick reference for regular expressions (regex), including symbols, ranges, grouping, assertions and some sample patterns to get you started.
tags:
  - regular expression
  - regexp
  - pattern
---

## Getting Started

### Character Classes

| Shortcut | Action | Description |
| --- | --- | --- |
| `.` | Any character | Skips line terminators unless the s flag is set; inside square brackets it stands for a literal dot. |
| `\d` | Digit character | Equivalent to the class `[0-9]`, so only the ten Arabic numerals count. |
| `\D` | Non-digit character | Matches anything \d would reject, the same as `[^0-9]`. |
| `\w` | Word character | Covers A to Z in both cases, 0 to 9 and the underscore, so an accented letter such as É is left out. |
| `\W` | Non-word character | The opposite of \w, so punctuation, spaces and accented letters such as É match it. |
| `\s` | Whitespace character | Also counts tabs, line breaks, form feeds and other Unicode space characters, not only the plain space. |
| `\S` | Non-whitespace character | Matches any single character that \s would not, letters and punctuation included. |
| `[xyz]` | Character class | Matches one of the listed characters; a hyphen placed first or last in the brackets is taken literally. |
| `[a-c]` | Character range | A hyphen between two characters covers the whole range, so `[a-d]` equals `[abcd]`. |
| `[^xyz]` | Negated character class | A caret right after the opening bracket inverts the class, so any character not listed matches. |
| `\p{UnicodeProperty}` | Unicode property class | Selects characters by a Unicode property such as emoji or Han script; needs the u or v flag. |
| `\P{UnicodeProperty}` | Negated Unicode property | The complement of \p: any code point that lacks the named property, again only with u or v. |

### Escapes

| Shortcut | Action | Description |
| --- | --- | --- |
| `\t` | Horizontal tab | |
| `\r` | Carriage return | |
| `\n` | Line feed | |
| `\v` | Vertical tab | |
| `\f` | Form feed | |
| `[\b]` | Backspace character | Works only inside square brackets; a bare \b is the word-boundary assertion instead. |
| `\0` | NUL character | Never put a further digit straight after it in the pattern. |
| `\cX` | Control character | The X is any letter, upper or lower case, so \cM\cJ finds a carriage return followed by a line feed. |
| `\xhh` | Hex character code | Takes exactly two hex digits giving the code of the character. |
| `\uHHHH` | Unicode escape | Takes exactly four hex digits and stands for one UTF-16 code unit. |
| `\u{H…H}` | Code point escape | Accepts one to six hex digits and works only in Unicode-aware mode, that is with u or v. |
| `\` | Escape next character | Makes a special character literal, as \* for an asterisk, or gives a plain letter a special meaning, as in \b. |
| `\\` | Literal backslash | A backslash escapes itself, so two in a row stand for one backslash in the text. |

### Anchors and boundaries

| Shortcut | Action | Description |
| --- | --- | --- |
| `^` | Start of input | With the m flag it also matches just after each line break; at the start of brackets it negates instead. |
| `$` | End of input | With the m flag it also matches right before each line break, so it can anchor every line. |
| `\b` | Word boundary | Zero-width: it marks the spot between a word character and a non-word character, and consumes nothing. |
| `\B` | Not a word boundary | Matches between two word characters or two non-word characters, as in the middle of a word. |
| `\A` | Start of string | Matches only at the very beginning, even with the m flag; works only in Unicode-aware mode. |
| `\z` | End of string | Matches only at the very end, even when m is on; again Unicode-aware mode only. |
| `\Z` | End before final newline | Like \z, but a single trailing line break, a line terminator or \r\n, may follow. |

Escape these special characters with `\`

### Groups and lookarounds

| Shortcut | Action | Description |
| --- | --- | --- |
| `(x)` | Capturing group | Remembers the match; groups are numbered in the order of their opening parentheses. |
| `(?<Name>x)` | Named capturing group | Puts the match on the result's groups property under that name, so code can read it by name. |
| `(?:x)` | Non-capturing group | Groups part of a pattern without storing it, so it never shows up among the numbered results. |
| `\1` | Numbered backreference | Matches the same text that group 1 captured; any positive number points to that group. |
| `\k<Name>` | Named backreference | Repeats the text that the group with this name captured earlier in the match. |
| `(?flags:x)` | Inline flag modifier | Turns flags on for the enclosed part only; just i, m and s may be used. |
| `(?flags-flags:x)` | Inline flag removal | Flags before the hyphen are switched on and those after it off, for the enclosed part only. |
| `x\|y` | Alternation | Either side may match; wrap it in a group such as (?:x\|y) to use it inside a longer pattern. |
| `x(?=y)` | Lookahead | Matches x only when y comes next; y itself is not part of the match. |
| `x(?!y)` | Negative lookahead | Matches x only when y does not come next, as in \d+(?!\.) for a number without a decimal point. |
| `(?<=y)x` | Lookbehind | Matches x only when y comes right before it; y stays out of the match. |
| `(?<!y)x` | Negative lookbehind | Matches x only when y does not come before it, as in (?<!-)\d+ for a number with no minus sign. |

### Quantifiers

| Shortcut | Action | Description |
| --- | --- | --- |
| `x*` | Zero or more | Repeats the preceding item as often as possible, including not at all. |
| `x+` | One or more | Same as x{1,}: the preceding item has to appear at least once. |
| `x?` | Zero or one | Makes the preceding item optional; placed after another quantifier it makes that quantifier lazy. |
| `x{n}` | Exactly n times | Needs that exact count in a row: a{2} skips the lone a in candy but takes both in caandy. |
| `x{n,}` | At least n times | Leaves the upper limit open, so x{1,} behaves like x+. |
| `x{n,m}` | Between n and m times | Both bounds are included and m must be at least n, as in a{1,3}. |
| `x*?` | Lazy zero or more | Takes as few repetitions as it can, where plain x* takes as many as possible. |
| `x+?` | Lazy one or more | Needs at least one repetition but, unlike the greedy x+, settles for the fewest it can. |
| `x??` | Lazy optional | The lazy version of x?: it tries the item zero times before trying it once. |
| `x{n,m}?` | Lazy counted repeat | Non-greedy form that settles for as few as n repetitions instead of reaching for m. |

### Flags

| Shortcut | Action | Description |
| --- | --- | --- |
| `d` | Match indices | Records the positions of substring matches in the result; read back through the hasIndices property. |
| `g` | Global search | Looks for matches throughout the whole string rather than just one; shows up as the global property. |
| `i` | Ignore case | Treats upper and lower case as equal; reflected in the ignoreCase property. |
| `m` | Multiline anchors | Lets ^ and $ match at every line start and end, not just the ends of the string. |
| `s` | Dot matches newlines | Lets the dot match line breaks too; the matching property is called dotAll. |
| `u` | Unicode mode | Reads the pattern as Unicode code points and turns on escapes such as \u{H…H} and \p{…}. |
| `v` | Unicode sets mode | Upgrade of the u flag with extra Unicode features; reported by the unicodeSets property. |
| `y` | Sticky search | Anchors each attempt to the current position in the string; the property is called sticky. |

### Substitution

| Pattern | Description |
| --- | --- |
| `\0` | Complete match contents |
| `\1` | Contents in capture group 1 |
| `$1` | Contents in capture group 1 |
| `${foo}` | Contents in capture group `foo` |
| `\x20` | Hexadecimal replacement values |
| `\x{06fa}` | Hexadecimal replacement values |
| `\t` | Tab |
| `\r` | Carriage return |
| `\n` | Newline |
| `\f` | Form-feed |
| `\U` | Uppercase Transformation |
| `\L` | Lowercase Transformation |
| `\E` | Terminate any Transformation |

### Group Constructs

| Pattern | Description |
| --- | --- |
| `(...)` | Capture everything enclosed |
| `(a\|b)` | Match either a or b |
| `(?:...)` | Match everything enclosed |
| `(?>...)` | Atomic group (non-capturing) |
| `(?\|...)` | Duplicate subpattern group number |
| `(?#...)` | Comment |
| `(?'name'...)` | Named Capturing Group |
| `(?<name>...)` | Named Capturing Group |
| `(?P<name>...)` | Named Capturing Group |
| `(?imsxXU)` | Inline modifiers |
| `(?(DEFINE)...)` | Pre-define patterns before using them |

### Assertions

| - | - |
| --- | --- |
| `(?(1)yes\|no)` | Conditional statement |
| `(?(R)yes\|no)` | Conditional statement |
| `(?(R#)yes\|no)` | Recursive Conditional statement |
| `(?(R&name\yes\|no)` | Conditional statement |
| `(?(?=...)yes\|no)` | Lookahead conditional |
| `(?(?<=...)yes\|no)` | Lookbehind conditional |

### Lookarounds

| - | - |
| --- | --- |
| `(?=...)` | Positive Lookahead |
| `(?!...)` | Negative Lookahead |
| `(?<=...)` | Positive Lookbehind |
| `(?<!...)` | Negative Lookbehind |

Lookaround lets you match a group before (lookbehind) or after (lookahead) your main pattern without including it in the
result.

### Flags/Modifiers

| Pattern | Description |
| --- | --- |
| `g` | Global |
| `m` | Multiline |
| `i` | Case insensitive |
| `x` | Ignore whitespace |
| `s` | Single line |
| `u` | Unicode |
| `X` | eXtended |
| `U` | Ungreedy |
| `A` | Anchor |
| `J` | Duplicate group names |

### Recurse

| - | - |
| --- | --- |
| `(?R)` | Recurse entire pattern |
| `(?1)` | Recurse first subpattern |
| `(?+1)` | Recurse first relative subpattern |
| `(?&name)` | Recurse subpattern `name` |
| `(?P=name)` | Match subpattern `name` |
| `(?P>name)` | Recurse subpattern `name` |

### POSIX Character Classes

| Character Class | Same as | Meaning |
| --- | --- | --- |
| `[[:alnum:]]` | `[0-9A-Za-z]` | Letters and digits |
| `[[:alpha:]]` | `[A-Za-z]` | Letters |
| `[[:ascii:]]` | `[\x00-\x7F]` | ASCII codes 0-127 |
| `[[:blank:]]` | `[\t ]` | Space or tab only |
| `[[:cntrl:]]` | `[\x00-\x1F\x7F]` | Control characters |
| `[[:digit:]]` | `[0-9]` | Decimal digits |
| `[[:graph:]]` | `[[:alnum:][:punct:]]` | Visible characters (not space) |
| `[[:lower:]]` | `[a-z]` | Lowercase letters |
| `[[:print:]]` | `[ -~] == [ [:graph:]]` | Visible characters |
| `[[:punct:]]` | `[!"#$%&’()\*+,-./:;<=>?@[]^\_\`{\|}~]` | Visible punctuation characters |
| `[[:space:]]` | `[\t\n\v\f\r ]` | Whitespace |
| `[[:upper:]]` | `[A-Z]` | Uppercase letters |
| `[[:word:]]` | `[0-9A-Za-z_]` | Word characters |
| `[[:xdigit:]]` | `[0-9A-Fa-f]` | Hexadecimal digits |
| `[[:<:]]` | `[\b(?=\w)]` | Start of word |
| `[[:>:]]` | `[\b(?<=\w)]` | End of word |

### Control verb

| - | - |
| --- | --- |
| `(*ACCEPT)` | Control verb |
| `(*FAIL)` | Control verb |
| `(*MARK:NAME)` | Control verb |
| `(*COMMIT)` | Control verb |
| `(*PRUNE)` | Control verb |
| `(*SKIP)` | Control verb |
| `(*THEN)` | Control verb |
| `(*UTF)` | Pattern modifier |
| `(*UTF8)` | Pattern modifier |
| `(*UTF16)` | Pattern modifier |
| `(*UTF32)` | Pattern modifier |
| `(*UCP)` | Pattern modifier |
| `(*CR)` | Line break modifier |
| `(*LF)` | Line break modifier |
| `(*CRLF)` | Line break modifier |
| `(*ANYCRLF)` | Line break modifier |
| `(*ANY)` | Line break modifier |
| `\R` | Line break modifier |
| `(*BSR_ANYCRLF)` | Line break modifier |
| `(*BSR_UNICODE)` | Line break modifier |
| `(*LIMIT_MATCH=x)` | Regex engine modifier |
| `(*LIMIT_RECURSION=d)` | Regex engine modifier |
| `(*NO_AUTO_POSSESS)` | Regex engine modifier |
| `(*NO_START_OPT)` | Regex engine modifier |

## Regex examples{.cols-3}

### Characters

| Pattern | Matches |
| --- | --- |
| `ring` | Match ring springboard etc. |
| `.` | Match a, 9, + etc. |
| `h.o` | Match hoo, h2o, h/o etc. |
| `ring\?` | Match ring? |
| `\(quiet\)` | Match (quiet) |
| `c:\\windows` | Match c:\windows |

Use `\` to search for these special characters:
 `[ \ ^ $ . | ? * + ( ) { }`

### Alternatives

| Pattern | Matches |
| --- | --- |
| `cat\|dog` | Match cat or dog |
| `id\|identity` | Match id or identity |
| `identity\|id` | Match id or identity |

Order longer to shorter when alternatives overlap

### Character classes

| Pattern | Matches |
| --- | --- |
| `[aeiou]` | Match any vowel |
| `[^aeiou]` | Match a NON vowel |
| `r[iau]ng` | Match ring, wrangle, sprung, etc. |
| `gr[ae]y` | Match gray or grey |
| `[a-zA-Z0-9]` | Match any letter or digit |
| `[\u3a00-\ufa99]` | Match any [Unicode Hàn (中文)](https://unicode.org/charts/unihan.html) |

In `[ ]` always escape `. \ ]` and sometimes `^ - .`

### Shorthand classes

| Pattern | Meaning |
| --- | --- |
| `\w` | "Word" character _(letter, digit, or underscore)_ |
| `\d` | Digit |
| `\s` | Whitespace _(space, tab, vtab, newline)_ |
| `\W, \D, or \S` | Not word, digit, or whitespace |
| `[\D\S]` | Means not digit or whitespace, both match |
| `[^\d\s]` | Disallow digit and whitespace |

### Occurrences

| Pattern | Matches |
| --- | --- |
| `colou?r` | Match color or colour |
| `[BW]ill[ieamy's]*` | Match Bill, Willy, William's etc. |
| `[a-zA-Z]+` | Match 1 or more letters |
| `\d{3}-\d{2}-\d{4}` | Match a SSN |
| `[a-z]\w{1,7}` | Match a UW NetID |

### Greedy versus lazy

| Pattern | Meaning |
| --- | --- |
| `*  + {n,}` _greedy_ | Match as much as possible |
| `<.+>` | Finds 1 big match in \<b>bold\<\/b> |
| `*?  +? {n,}?` _lazy_ | Match as little as possible |
| `<.+?>` | Finds 2 matches in \<b>bold\<\/b> |

### Scope

| Pattern | Meaning |
| --- | --- |
| `\b` | "Word" edge (next to non "word" character) |
| `\bring` | Word starts with "ring", ex ringtone |
| `ring\b` | Word ends with "ring", ex spring |
| `\b9\b` | Match single digit 9, not 19, 91, 99, etc.. |
| `\b[a-zA-Z]{6}\b` | Match 6-letter words |
| `\B` | Not word edge |
| `\Bring\B` | Match springs and wringer |
| `^\d*$` | Entire string must be digits |
| `^[a-zA-Z]{4,20}$` | String must have 4-20 letters |
| `^[A-Z]` | String must begin with capital letter |
| `[\.!?"')]$` | String must end with terminal puncutation |

### Modifiers

| Pattern | Meaning |
| --- | --- |
| `(?i)`[a-z]\*`(?-i)` | Ignore case ON / OFF |
| `(?s)`.\*`(?-s)` | Match multiple lines (causes . to match newline) |
| `(?m)`^.\*;$`(?-m)` | ^ & $ match lines not whole string |
| `(?x)` | #free-spacing mode, this EOL comment ignored |
| `(?-x)` | free-spacing mode OFF |
| /regex/`ismx` | Modify mode for entire string |

### Groups

| Pattern | Meaning |
| --- | --- |
| `(in\|out)put` | Match input or output |
| `\d{5}(-\d{4})?` | US zip code _("+ 4" optional)_ |

Parser tries EACH alternative if match fails after group.
 Can lead to catastrophic backtracking.

### Back references

| Pattern | Matches |
| --- | --- |
| `(to) (be) or not \1 \2` | Match to be or not to be |
| `([^\s])\1{2}` | Match non-space, then same twice more &nbsp; aaa, ... |
| `\b(\w+)\s+\1\b` | Match doubled words |

### Non-capturing group

| Pattern | Meaning |
| --- | --- |
| `on(?:click\|load)` | Faster than `on(click\|load)` |

Use non-capturing or atomic groups when possible

### Atomic groups

| Pattern | Meaning |
| --- | --- |
| `(?>red\|green\|blue)` | Faster than non-capturing |
| `(?>id\|identity)\b` | Match id, but not identity |

"id" matches, but `\b` fails after atomic group, parser doesn't backtrack into group to retry 'identity'

If alternatives overlap, order longer to shorter.

### Lookaround

| Pattern | Meaning |
| --- | --- |
| `(?= )` | Lookahead, if you can find ahead |
| `(?! )` | Lookahead,if you can not find ahead |
| `(?<= )` | Lookbehind, if you can find behind |
| `(?<! )` | Lookbehind, if you can NOT find behind |
| `\b\w+?(?=ing\b)` | Match warbling, string, fishing, ... |
| `\b(?!\w+ing\b)\w+\b` | Words NOT ending in ing |
| `(?<=\bpre).*?\b` | Match pretend, present, prefix, ... |
| `\b\w{3}(?<!pre)\w*?\b` | Words NOT starting with pre |
| `\b\w+(?<!ing)\b` | Match words NOT ending in ing |

### If-then-else

Match "Mr." or "Ms." if word "her" is later in string

```regex
M(?(?=.*?\bher\b)s|r)\.
```

requires lookaround for IF condition

## RegEx in Python

### Getting started

Import the regular expressions module

```python
import re
```

### Examples

#### re.search()

```python
>>> sentence = 'This is a sample string'
>>> bool(re.search(r'this', sentence, flags=re.I))
True
>>> bool(re.search(r'xyz', sentence))
False
```

#### re.findall()

```python
>>> re.findall(r'\bs?pare?\b', 'par spar apparent spare part pare')
['par', 'spar', 'spare', 'pare']
>>> re.findall(r'\b0*[1-9]\d{2,}\b', '0501 035 154 12 26 98234')
['0501', '154', '98234']
```

#### re.finditer()

```python
>>> m_iter = re.finditer(r'[0-9]+', '45 349 651 593 4 204')
>>> [m[0] for m in m_iter if int(m[0]) < 350]
['45', '349', '4', '204']
```

#### re.split()

```python
>>> re.split(r'\d+', 'Sample123string42with777numbers')
['Sample', 'string', 'with', 'numbers']
```

#### re.sub()

```python
>>> ip_lines = "catapults\nconcatenate\ncat"
>>> print(re.sub(r'^', r'* ', ip_lines, flags=re.M))
* catapults
* concatenate
* cat
```

#### re.compile()

```python
>>> pet = re.compile(r'dog')
>>> type(pet)
<class '_sre.SRE_Pattern'>
>>> bool(pet.search('They bought a dog'))
True
>>> bool(pet.search('A cat crossed their path'))
False
```

### Functions

| Function | Description |
| --- | --- |
| `re.findall` | Returns a list containing all matches |
| `re.finditer` | Return an iterable of match objects (one for each match) |
| `re.search` | Returns a Match object if there is a match anywhere in the string |
| `re.split` | Returns a list where the string has been split at each match |
| `re.sub` | Replaces one or many matches with a string |
| `re.compile` | Compile a regular expression pattern for later use |
| `re.escape` | Return string with all non-alphanumerics backslashed |

### Flags

| - | - | - |
| --- | --- | --- |
| `re.I` | `re.IGNORECASE` | Ignore case |
| `re.M` | `re.MULTILINE` | Multiline |
| `re.L` | `re.LOCALE` | Make `\w`,`\b`,`\s` _locale dependent_ |
| `re.S` | `re.DOTALL` | Dot matches all _(including newline)_ |
| `re.U` | `re.UNICODE` | Make `\w`,`\b`,`\d`,`\s` _unicode dependent_ |
| `re.X` | `re.VERBOSE` | Readable style |

## Regex in JavaScript

### test()

```javascript
let textA = 'I like APPles very much';
let textB = 'I like APPles';
let regex = /apples$/i;

// Output: false
console.log(regex.test(textA));

// Output: true
console.log(regex.test(textB));
```

### search()

```javascript
let text = 'I like APPles very much';
let regexA = /apples/;
let regexB = /apples/i;

// Output: -1
console.log(text.search(regexA));

// Output: 7
console.log(text.search(regexB));
```

### exec()

```javascript
let text = 'Do you like apples?';
let regex = /apples/;

// Output: apples
console.log(regex.exec(text)[0]);

// Output: Do you like apples?
console.log(regex.exec(text).input);
```

### match()

```javascript
let text = 'Here are apples and apPleS';
let regex = /apples/gi;

// Output: [ "apples", "apPleS" ]
console.log(text.match(regex));
```

### split()

```javascript
let text = 'This 593 string will be brok294en at places where d1gits are.';
let regex = /\d+/g;

// Output: [ "This ", " string will be brok", "en at places where d", "gits are." ]
console.log(text.split(regex));
```

### matchAll()

```javascript
let regex = /t(e)(st(\d?))/g;
let text = 'test1test2';
let array = [...text.matchAll(regex)];

// Output: ["test1", "e", "st1", "1"]
console.log(array[0]);

// Output: ["test2", "e", "st2", "2"]
console.log(array[1]);
```

### replace()

```javascript
let text = 'Do you like aPPles?';
let regex = /apples/i;

// Output: Do you like mangoes?
let result = text.replace(regex, 'mangoes');
console.log(result);
```

### replaceAll()

```javascript
let regex = /apples/gi;
let text = 'Here are apples and apPleS';

// Output: Here are mangoes and mangoes
let result = text.replaceAll(regex, 'mangoes');
console.log(result);
```

## Regex in PHP

### Functions

| - | - |
| --- | --- |
| `preg_match()` | Performs a regex match |
| `preg_match_all()` | Perform a global regular expression match |
| `preg_replace_callback()` | Perform a regular expression search and replace using a callback |
| `preg_replace()` | Perform a regular expression search and replace |
| `preg_split()` | Splits a string by regex pattern |
| `preg_grep()` | Returns array entries that match a pattern |

### preg_replace

```php
$str = "Visit Microsoft!";
$regex = "/microsoft/i";

// Output: Visit CheatSheets!
echo preg_replace($regex, "CheatSheets", $str);
```

### preg_match

```php
$str = "Visit CheatSheets";
$regex = "#cheatsheets#i";

// Output: 1
echo preg_match($regex, $str);
```

### preg_matchall

```php
$regex = "/[a-zA-Z]+ (\d+)/";
$input_str = "June 24, August 13, and December 30";
if (preg_match_all($regex, $input_str, $matches_out)) {

    // Output: 2
    echo count($matches_out);

    // Output: 3
    echo count($matches_out[0]);

    // Output: Array("June 24", "August 13", "December 30")
    print_r($matches_out[0]);

    // Output: Array("24", "13", "30")
    print_r($matches_out[1]);
}
```

### preg_grep

```php
$arr = ["Jane", "jane", "Joan", "JANE"];
$regex = "/Jane/";

// Output: Jane
echo preg_grep($regex, $arr);
```

### preg_split

```php
$str = "Jane\tKate\nLucy Marion";
$regex = "@\s@";

// Output: Array("Jane", "Kate", "Lucy", "Marion")
print_r(preg_split($regex, $str));
```

## Regex in Java

### Styles

#### First way

```java
Pattern p = Pattern.compile(".s", Pattern.CASE_INSENSITIVE);
Matcher m = p.matcher("aS");
boolean s1 = m.matches();
System.out.println(s1);   // Outputs: true
```

#### Second way

```java
boolean s2 = Pattern.compile("[0-9]+").matcher("123").matches();
System.out.println(s2);   // Outputs: true
```

#### Third way

```java
boolean s3 = Pattern.matches(".s", "XXXX");
System.out.println(s3);   // Outputs: false
```

### Pattern Fields

| - | - |
| --- | --- |
| `CANON_EQ` | Canonical equivalence |
| `CASE_INSENSITIVE` | Case-insensitive matching |
| `COMMENTS` | Permits whitespace and comments |
| `DOTALL` | Dotall mode |
| `MULTILINE` | Multiline mode |
| `UNICODE_CASE` | Unicode-aware case folding |
| `UNIX_LINES` | Unix lines mode |

### Methods

#### Pattern

- Pattern compile(String regex [, int flags])
- boolean matches([String regex, ] CharSequence input)
- String[] split(String regex [, int limit])
- String quote(String s)

#### Matcher

- int start([int group | String name])
- int end([int group | String name])
- boolean find([int start])
- String group([int group | String name])
- Matcher reset()

#### String

- boolean matches(String regex)
- String replaceAll(String regex, String replacement)
- String[] split(String regex[, int limit])

There are more methods ...

### Examples

Replace sentence:

```java
String regex = "[A-Z\n]{5}$";
String str = "I like APP\nLE";

Pattern p = Pattern.compile(regex, Pattern.MULTILINE);
Matcher m = p.matcher(str);

// Outputs: I like Apple!
System.out.println(m.replaceAll("pple!"));
```

Array of all matches:

```java
String str = "She sells seashells by the Seashore";
String regex = "\\w*se\\w*";

Pattern p = Pattern.compile(regex, Pattern.CASE_INSENSITIVE);
Matcher m = p.matcher(str);

List<String> matches = new ArrayList<>();
while (m.find()) {
    matches.add(m.group());
}

// Outputs: [sells, seashells, Seashore]
System.out.println(matches);
```

## Regex in MySQL

### Functions

| Name | Description |
| --- | --- |
| `REGEXP` | Whether string matches regex |
| `REGEXP_INSTR()` | Starting index of substring matching regex _(NOTE: Only MySQL 8.0+)_ |
| `REGEXP_LIKE()` | Whether string matches regex _(NOTE: Only MySQL 8.0+)_ |
| `REGEXP_REPLACE()` | Replace substrings matching regex _(NOTE: Only MySQL 8.0+)_ |
| `REGEXP_SUBSTR()` | Return substring matching regex _(NOTE: Only MySQL 8.0+)_ |

### REGEXP

```sql
expr REGEXP pat
```

#### Examples

```sql
mysql> SELECT 'abc' REGEXP '^[a-d]';
1
mysql> SELECT name FROM cities WHERE name REGEXP '^A';
mysql> SELECT name FROM cities WHERE name NOT REGEXP '^A';
mysql> SELECT name FROM cities WHERE name REGEXP 'A|B|R';
mysql> SELECT 'a' REGEXP 'A', 'a' REGEXP BINARY 'A';
1   0
```

### REGEXP_REPLACE

```regex
REGEXP_REPLACE(expr, pat, repl[, pos[, occurrence[, match_type]]])

```

#### Examples

```sql
mysql> SELECT REGEXP_REPLACE('a b c', 'b', 'X');
a X c
mysql> SELECT REGEXP_REPLACE('abc ghi', '[a-z]+', 'X', 1, 2);
abc X
```

### REGEXP_SUBSTR

```regex
REGEXP_SUBSTR(expr, pat[, pos[, occurrence[, match_type]]])
```

#### Examples

```sql
mysql> SELECT REGEXP_SUBSTR('abc def ghi', '[a-z]+');
abc
mysql> SELECT REGEXP_SUBSTR('abc def ghi', '[a-z]+', 1, 3);
ghi
```

### REGEXP_LIKE

```regex
REGEXP_LIKE(expr, pat[, match_type])
```

#### Examples

```sql
mysql> SELECT regexp_like('aba', 'b+')
1
mysql> SELECT regexp_like('aba', 'b{2}')
0
mysql> # i: case-insensitive
mysql> SELECT regexp_like('Abba', 'ABBA', 'i');
1
mysql> # m: multi-line
mysql> SELECT regexp_like('a\nb\nc', '^b$', 'm');
1
```

### REGEXP_INSTR

```regex
REGEXP_INSTR(expr, pat[, pos[, occurrence[, return_option[, match_type]]]])
```

#### Examples

```sql
mysql> SELECT regexp_instr('aa aaa aaaa', 'a{3}');
2
mysql> SELECT regexp_instr('abba', 'b{2}', 2);
2
mysql> SELECT regexp_instr('abbabba', 'b{2}', 1, 2);
5
mysql> SELECT regexp_instr('abbabba', 'b{2}', 1, 3, 1);
7
```

## See Also

- [Online regex tester](https://regex101.com/) _(regex101.com)_
