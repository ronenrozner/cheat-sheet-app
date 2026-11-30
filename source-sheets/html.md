---
title: HTML
intro: This HTML quick reference lists common HTML and HTML5 tags in a readable layout.
tags:
  - web
  - html
  - html5
---

## Getting Started

### hello.html

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta http-equiv="X-UA-Compatible" content="IE=edge" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>HTML5 Boilerplate</title>
  </head>
  <body>
    <h1>Hello world, hello QuickRef.ME!</h1>
  </body>
</html>
```

Or try it out in the [jsfiddle](https://jsfiddle.net/Fechin/1e4wz20b/)

### Comment

```html
<!-- this is a comment -->

<!--
    Or you can comment out a
    large number of lines.
-->
```

### Paragraph

```html
<p>I'm from QuickRef.ME</p>
<p>Share quick reference cheat sheet.</p>
```

See: [The Paragraph element](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/p)

### HTML link

```html
<a href="https://quickref.me">QuickRef</a>
<a href="mailto:jack@abc.com">Email</a>
<a href="tel:+12345678">Call</a>
<a href="sms:+12345678&body=ha%20ha">Msg</a>
```

---

|          |                                                                 |
| -------- | --------------------------------------------------------------- |
| `href`   | The URL that the hyperlink points to                            |
| `rel`    | Relationship of the linked URL                                  |
| `target` | Link target location: `_self`, `_blank`, `_top`, `_parent`      |

See: [The \<a> Attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/a#attributes)

### Image Tag

```html{.wrap}
<img
  loading="lazy"
  src="https://xxx.png"
  alt="Describe image here"
  width="400"
  height="400"
/>
```

---

|           |                                          |
| --------- | ---------------------------------------- |
| `src`     | Required, Image location _(URL \| Path)_ |
| `alt`     | Describe of the image                    |
| `width`   | Width of the image                       |
| `height`  | Height of the image                      |
| `loading` | How the browser should load              |

See: [The Image Embed element](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/img)

### Text Formatting Tags

```html
<b>Bold Text</b>
<strong>This text is important</strong>
<i>Italic Text</i>
<em>This text is emphasized</em>
<u>Underline Text</u>
<pre>Pre-formatted Text</pre>
<code>Source code</code>
<del>Deleted text</del>
<mark>Highlighted text (HTML5)</mark>
<ins>Inserted text</ins>
<sup>Makes text superscripted</sup>
<sub>Makes text subscripted</sub>
<small>Makes text smaller</small>
<kbd>Ctrl</kbd>
<blockquote>Text Block Quote</blockquote>
```

### Headings

```html
<h1>This is Heading 1</h1>
<h2>This is Heading 2</h2>
<h3>This is Heading 3</h3>
<h4>This is Heading 4</h4>
<h5>This is Heading 5</h5>
<h6>This is Heading 6</h6>
```

You should only have one h1 on your page

### Section Divisions

|                 |                                      |
| --------------- | ------------------------------------ |
| `<div></div>`   | Division or Section of Page Content  |
| `<span></span>` | Section of text within other content |
| `<p></p>`       | Paragraph of Text                    |
| `<br>`          | Line Break                           |
| `<hr>`          | Basic Horizontal Line                |

These are the tags used to divide your page up into sections

### Inline Frame

```html
<iframe
  title="New York"
  width="342"
  height="306"
  id="gmap_canvas"
  src="https://maps.google.com/maps?q=2880%20Broadway,%20New%20York&t=&z=13&ie=UTF8&iwloc=&output=embed"
  scrolling="no"
>
</iframe>
```

See: [The Inline Frame element](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/iframe)

### JavaScript in HTML

```html
<script type="text/javascript">
  let text = "Hello QuickRef.ME";
  alert(text);
</script>
```

#### External JavaScript

```html
<body>
  ...

  <script src="app.js"></script>
</body>
```

### CSS in HTML

```html
<style type="text/css">
  h1 {
    color: purple;
  }
</style>
```

#### External stylesheet

```html
<head>
  ...
  <link rel="stylesheet" href="style.css" />
</head>
```

## HTML5 Tags

### Document

```html
<body>
  <header>
    <nav>...</nav>
  </header>
  <main>
    <h1>QuickRef.ME</h1>
  </main>
  <footer>
    <p>©2023 QuickRef.ME</p>
  </footer>
</body>
```

### Header Navigation

```html
<header>
  <nav>
    <ul>
      <li><a href="#">Edit Page</a></li>
      <li><a href="#">Twitter</a></li>
      <li><a href="#">Facebook</a></li>
    </ul>
  </nav>
</header>
```

### HTML5 Tags

|                                                                                    |                                        |
| ---------------------------------------------------------------------------------- | -------------------------------------- |
| [article](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/article)       | Content that’s independent             |
| [aside](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/aside)           | Secondary content                      |
| [audio](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/audio)           | Embeds a sound, or an audio stream     |
| [bdi](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/bdi)               | The Bidirectional Isolate element      |
| [canvas](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/canvas)         | Draw graphics via JavaScript           |
| [data](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/data)             | Machine readable content               |
| [datalist](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/datalist)     | A set of pre-defined options           |
| [details](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/details)       | Additional information                 |
| [dialog](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/dialog)         | A dialog box or sub-window             |
| [embed](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/embed)           | Embeds external application            |
| [figcaption](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/figcaption) | A caption or legend for a figure       |
| [figure](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/figure)         | A figure illustrated                   |
| [footer](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/footer)         | Footer or least important              |
| [header](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/header)         | Masthead or important information      |
| [main](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/main)             | The main content of the document       |
| [mark](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/mark)             | Text highlighted                       |
| [meter](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/meter)           | A scalar value within a known range    |
| [nav](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/nav)               | A section of navigation links          |
| [output](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/output)         | The result of a calculation            |
| [picture](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/picture)       | A container for multiple image sources |
| [progress](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/progress)     | The completion progress of a task      |
| [rp](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/rp)                 | Provides fall-back parenthesis         |
| [rt](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/rt)                 | Defines the pronunciation of character |
| [ruby](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/ruby)             | Represents a ruby annotation           |
| [section](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/section)       | A group in a series of related content |
| [source](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/source)         | Resources for the media elements       |
| [summary](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/summary)       | A summary for the \<details> element   |
| [template](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/template)     | Defines the fragments of HTML          |
| [time](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/time)             | A time or date                         |
| [track](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/track)           | Text tracks for the media elements     |
| [video](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/video)           | Embeds video                           |
| [wbr](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/wbr)               | A line break opportunity               |

### HTML5 Video

```html
<video controls="" width="100%">
  <source
    src="https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4"
    type="video/mp4"
  />
  Sorry, your browser doesn't support embedded videos.
</video>
```

### HTML5 Audio

```html
<audio
  controls
  src="https://interactive-examples.mdn.mozilla.net/media/cc0-audio/t-rex-roar.mp3"
>
  Your browser does not support the audio element.
</audio>
```


### HTML5 Ruby

```html
<ruby>
  汉 <rp>(</rp><rt>hàn</rt><rp>)</rp> 字 <rp>(</rp><rt>zì</rt><rp>)</rp>
</ruby>
```

### HTML5 kdi

```html
<ul>
  <li>User <bdi>hrefs</bdi>: 60 points</li>
  <li>User <bdi>jdoe</bdi>: 80 points</li>
  <li>User <bdi>إيان</bdi>: 90 points</li>
</ul>
```

### HTML5 progress

```html
<progress value="50" max="100"></progress>
```

### HTML5 mark

```html
<p>I Love <mark>QuickRef.ME</mark></p>
```

## HTML Tables

### Table Example

```html
<table>
  <thead>
    <tr>
      <td>name</td>
      <td>age</td>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Roberta</td>
      <td>39</td>
    </tr>
    <tr>
      <td>Oliver</td>
      <td>25</td>
    </tr>
  </tbody>
</table>
```

### HTML Table Tags

| Tag                                                                               | Description                      |
| --------------------------------------------------------------------------------- | -------------------------------- |
| [\<table>](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/table)       | Defines a table                  |
| [\<th>](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/th)             | Defines a header cell in a table |
| [\<tr>](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/tr)             | Defines a row in a table         |
| [\<td>](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/td)             | Defines a cell in a table        |
| [\<caption>](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/caption)   | Defines a table caption          |
| [\<colgroup>](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/colgroup) | Defines a group of columns       |
| [\<col>](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/col)           | Defines a column within a table  |
| [\<thead>](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/thead)       | Groups the header content        |
| [\<tbody>](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/tbody)       | Groups the body content          |
| [\<tfoot>](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/tfoot)       | Groups the footer content        |

### \<td> Attributes

| Attribute | Description                                   |
| --------- | --------------------------------------------- |
| `colspan` | Number of columns a cell should span          |
| `headers` | One or more header cells a cell is related to |
| `rowspan` | Number of rows a cell should span             |

See: [td\#Attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/td#attributes)

### \<th> Attributes

| Attribute                                                                        | Description                                   |
| -------------------------------------------------------------------------------- | --------------------------------------------- |
| `colspan`                                                                        | Number of columns a cell should span          |
| `headers`                                                                        | One or more header cells a cell is related to |
| `rowspan`                                                                        | Number of rows a cell should span             |
| `abbr`                                                                           | Description of the cell's content             |
| [scope](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/th#attr-scope) | The header element relates to                 |

See: [th\#Attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/th#attributes)

## HTML Lists

### Unordered list

```html
<ul>
  <li>I'm an item</li>
  <li>I'm another item</li>
  <li>I'm another item</li>
</ul>
```

See: [The Unordered List element](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/ul)

### Ordered list

```html
<ol>
  <li>I'm the first item</li>
  <li>I'm the second item</li>
  <li>I'm the third item</li>
</ol>
```

See: [The Ordered List element](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/ol)

### Definition list

```html
<dl>
  <dt>A Term</dt>
  <dd>Definition of a term</dd>
  <dt>Another Term</dt>
  <dd>Definition of another term</dd>
</dl>
```

See: [The Description List element](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/dl)

## HTML Forms

### Form tags

```html
<form method="POST" action="api/login">
  <label for="mail">Email: </label>
  <input type="email" id="mail" name="mail" />
  <br />
  <label for="pw">Password: </label>
  <input type="password" id="pw" name="pw" />
  <br />
  <input type="submit" value="Login" />
  <br />
  <input type="checkbox" id="ck" name="ck" />
  <label for="ck">Remember me</label>
</form>
```

The HTML `<form>` element is used to collect and send information to an external source.

### Form Attribute

| Attribute  | Description                              |
| ---------- | ---------------------------------------- |
| `name`     | Name of form for scripting               |
| `action`   | URL of form script                       |
| `method`   | HTTP method, `POST` / `GET` _(default)_        |
| `enctype`  | Media type, See [enctype](https://developer.mozilla.org/en-US/docs/Web/API/HTMLFormElement/enctype)  |
| `onsubmit` | Runs when the form was submit            |
| `onreset`  | Runs when the form was reset             |

### Label tags

```html
<!-- Nested label -->
<label
  >Click me
  <input type="text" id="user" name="name" />
</label>
```

---

```html
<!-- 'for' attribute -->
<label for="user">Click me</label>
<input id="user" type="text" name="name" />
```

`for` in a label references an input's `id` attribute

### Input tags

```html
<label for="Name">Name:</label> <input type="text" name="Name" id="" />
```

### Textarea tags

```html{.wrap}
<textarea rows="2" cols="30" name="address" id="address"></textarea>
```

Textarea is a multiple-line text input control

### Radio Buttons

```html
<input type="radio" name="gender" id="m" />
<label for="m">Male</label>
<input type="radio" name="gender" id="f" />
<label for="f">Female</label>
```

Radio buttons are used to let the user select exactly one

### Checkboxes

```html
<input type="checkbox" name="s" id="soc" />
<label for="soc">Soccer</label>
<input type="checkbox" name="s" id="bas" />
<label for="bas">Baseball</label>
```

Checkboxes allows the user to select one or more

### Select tags

```html
<label for="city">City:</label>
<select name="city" id="city">
  <option value="1">Sydney</option>
  <option value="2">Melbourne</option>
  <option value="3">Cromwell</option>
</select>
```

A select box is a dropdown list of options

### Fieldset tags

```html
<fieldset>
  <legend>Your favorite monster</legend>
  <input type="radio" id="kra" name="m" />
  <label for="kraken">Kraken</label><br />
  <input type="radio" id="sas" name="m" />
  <label for="sas">Sasquatch</label>
</fieldset>
```

### Datalist tags(HTML5)

```html
<label for="b">Choose a browser: </label>
<input list="list" id="b" name="browser" />
<datalist id="list">
  <option value="Chrome"></option>
  <option value="Firefox"></option>
  <option value="Internet Explorer"></option>
  <option value="Opera"></option>
  <option value="Safari"></option>
  <option value="Microsoft Edge"></option>
</datalist>
```

### Submit and Reset Buttons

```html
<form action="register.php" method="post">
  <label for="foo">Name:</label>
  <input type="text" name="name" id="foo" />
  <input type="submit" value="Submit" />
  <input type="reset" value="Reset" />
</form>
```

`Submit` the data to server; `Reset` to default values

## HTML input Tags

### Input Attributes

The input tag is an empty element, identifying the particular type of field information to obtain from a user.

```html
<input type="text" name="?" value="?" minlength="6" required />
```

---

|                         |                                                    |
| ----------------------- | --------------------------------------------------- | - |
| `type="…"`              | The type of data that is being input              |  |
| `value="…"`             | Default value   |  |
|  `name="…"`              | Used to describe this data in the HTTP request   |  |
|`id="…"`                | Unique identifier that other HTML elements        |  |
| `readonly`              | Stops the user from modifying           |
| `disabled`              | Stops any interaction                   |
| `checked`               | The radio or checkbox select or not     |
| `required`              | Being compulsory, See [required](https://developer.mozilla.org/en-US/docs/Web/HTML/Attributes/required#example)     |
| `placeholder="…"`       | Adds a temporary, See [::placeholder](https://developer.mozilla.org/en-US/docs/Web/CSS/::placeholder#examples)  |
| `autocomplete="off"`    | Disable auto completion     |
| `autocapitalize="none"` | Disable auto capitalization   |
| `inputmode="…"`         | Display a specific keyboard, See [inputmode](https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/inputmode)   |
| `list="…"`              | The id of an associated [datalist](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/datalist)  |
| `maxlength="…"`         | Maximum number of characters      |
| `minlength="…"`         | Minimum number of characters      |
| `min="…"`               | Minimum numerical value on range & number   |
| `max="…"`               | Maximum numerical value on range & number   |
| `step="…"`              | How the number will increment in range & number  |
| `pattern="…"`           | Specifies a Regular expression, See [pattern](https://developer.mozilla.org/en-US/docs/Web/HTML/Attributes/pattern) |
| `autofocus`             | Be focused  |
| `spellcheck`            | Perform spell checking  |
| `multiple`              | Whether to allow [multiple](https://developer.mozilla.org/en-US/docs/Web/HTML/Attributes/multiple) values   |
| `accept=""`             | Expected file type in [file](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input/file) upload controls  |

Also see:
[Attributes for the \<input> element](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input#attributes)

### Input types

|                   |                            |
| ----------------- | ---------------------------|
| `type="checkbox"` | Checkbox |
| `type="radio"`    | Radio button |
| `type="file"`     | File browser and selector   |
| `type="hidden"`   | Hidden text   |
| `type="text"`     | Text input     |
| `type="password"` | Password input |
| `type="image"`    | Image |
| `type="reset"`    | Reset button |
| `type="button"`   | Button |
| `type="submit"`   | Submit button  |

#### New Input Types in HTML5

|  Type                   | Description                     |
| ----------------------- | ------------------------------- |
| `type="color"`          | Color selector and viewer       |
| `type="date"`           | Date selector                   |
| `type="time"`           | Time selector                   |
| `type="month"`          | Month selector                  |
| `type="datetime-local"` | Date and Time selector (local)  |
| `type="week"`           | Week selector                   |
| `type="email"`          | Email address input             |
| `type="tel"`            | Telephone number input          |
| `type="url"`            | URL input                       |
| `type="number"`         | Number selector                 |
| `type="search"`         | Search term input               |
| `type="range"`          | Range slider                    |

### Input CSS selectors

|               |                           |
| ------------- | ------------------------- |
| `input:focus` | When its keyboard focused |

## HTML meta Tags

### Meta tags

The meta tag describes meta data within an HTML document. It explains additional material about the HTML.

```html
<meta charset="utf-8" />
```

```html
<!-- title -->
<title>···</title>
<meta property="og:title" content="···" />
<meta name="twitter:title" content="···" />
```

---

```html
<!-- url -->
<link rel="canonical" href="https://···" />
<meta property="og:url" content="https://···" />
<meta name="twitter:url" content="https://···" />
```

---

```html
<!-- description -->
<meta name="description" content="···" />
<meta property="og:description" content="···" />
<meta name="twitter:description" content="···" />
```

---

```html
<!-- image -->
<meta property="og:image" content="https://···" />
<meta name="twitter:image" content="https://···" />
```

---

```html
<!-- ua -->
<meta http-equiv="X-UA-Compatible" content="IE=edge,chrome=1" />
```

---

```html
<!-- viewport -->
<meta name="viewport" content="width=device-width" />
<meta name="viewport" content="width=1024" />
```

### Open Graph

```html
<meta property="og:type" content="website" />
<meta property="og:locale" content="en_CA" />
<meta property="og:title" content="HTML cheatsheet" />
<meta property="og:url" content="https://quickref.me/html" />
<meta property="og:image" content="https://xxx.com/image.jpg" />
<meta property="og:site_name" content="Name of your website" />
<meta property="og:description" content="Description of this page" />
```

Used by Facebook, Instagram, Pinterest, LinkedIn, etc.

### Twitter Cards

```html
<meta name="twitter:card" content="summary" />
<meta name="twitter:site" content="@FechinLi" />
<meta name="twitter:title" content="HTML cheatsheet" />
<meta name="twitter:url" content="https://cheatsheets.zip/html" />
<meta name="twitter:description" content="Description of this page" />
<meta name="twitter:image" content="https://xxx.com/image.jpg" />
```

See: [Twitter Card Documentation](https://developer.twitter.com/en/docs/tweets/optimize-with-cards/overview/summary)

### Geotagging

```html
<meta name="ICBM" content="45.416667,-75.7" />
<meta name="geo.position" content="45.416667;-75.7" />
<meta name="geo.region" content="ca-on" />
<meta name="geo.placename" content="Ottawa" />
```

See: [Geotagging](https://en.wikipedia.org/wiki/Geotagging#HTML_pages)

## Also see

- [HTML 4.01 Specification](https://www.w3.org/TR/REC-html40/cover.html#minitoc) _(w3.org)_
