---
title: Markdown
intro: A quick reference to common Markdown syntax.
tags:
  - md
  - markup
  - text
  - format
---

## Markdown Syntax

### Headings

````markdown
# Heading 1
## Heading 2
### Heading 3
#### Heading 4
##### Heading 5
###### Heading 6
````

Setext headings:

```markdown
Heading 1
=========

Heading 2
---------
```

### Text

```markdown
*italic* or _italic_
**bold** or __bold__
***bold italic***
~~strikethrough~~
`inline code`
```

### Paragraphs and breaks

```markdown
A paragraph has one or more lines.

A blank line starts a new paragraph.

Use an HTML break:<br>
or end a line with a backslash.
```

### Blockquotes

```markdown
> This is a blockquote.
>
> > This is nested.
```

### Lists

#### Unordered list

```markdown
- First item
- Second item
  - Nested item
  - Another nested item
```

`*` and `+` can also be used as list markers.

#### Ordered list

```markdown
1. First item
2. Second item
   1. Nested item
   2. Another nested item
```

#### Task list

```markdown
- [ ] Not done
- [x] Done
```

### Links

```markdown
[QuickRef](https://quickref.me/markdown)
<https://quickref.me/markdown>

[Reference link][quickref]

[quickref]: https://quickref.me/markdown
```

### Images

```markdown
![Alt text](/images/example.png)

[![Alt text](/images/example.png)](https://example.com)

![Alt text][logo]

[logo]: /images/example.png "Optional title"
```

### Horizontal rules

```markdown
---
***
___
```

### Code

#### Fenced code block

````markdown
```javascript
console.log('Hello, world!');
```
````

Use a language after the opening fence for syntax highlighting. Tildes work too:

````markdown
~~~css
.button {
  border: none;
}
~~~
````

#### Indented code block

```markdown
    Four spaces create an indented code block.
```

#### Escaping fences

Wrap a fenced example with a longer fence or a different fence character:

`````markdown
````markdown
```bash
echo "Hello"
```
````
`````

### Tables

```markdown
| Left | Center | Right |
| :--- | :----: | ----: |
| One  |  Two   | Three |
| A    |   B    |     C |
```

Alignment markers are optional. Use `:---`, `:---:`, and `---:` for left, center, and right alignment.

### Escaping characters

Prefix Markdown punctuation with a backslash when it should appear as plain text.

| Character            | Escape        |
| -------------------- | ------------- |
| Backslash `\`        | `\\`          |
| Backtick `` ` ``     | `\``          |
| Asterisk `*`         | `\*`          |
| Underscore `_`       | `\_`          |
| Braces `{}`          | `\{` and `\}` |
| Brackets `[]`        | `\[` and `\]` |
| Parentheses `()`     | `\(` and `\)` |
| Hash `#`             | `\#`          |
| Plus `+`             | `\+`          |
| Hyphen `-`           | `\-`          |
| Period `.`           | `\.`          |
| Exclamation mark `!` | `\!`          |

### HTML

Most Markdown renderers allow inline HTML when Markdown alone is not enough.

```html
<kbd>Ctrl</kbd> + <kbd>C</kbd>
<mark>Highlighted text</mark>
```
