---
title: jQuery
intro: A quick reference cheat sheet for JQuery 3.x for beginners and experienced devs.
tags:

---

## JQuery -Getting Started

### Including jQuery

```html
<script src="https://ajax.googleapis.com/ajax/libs/jquery/3.5.1/jquery.min.js"></script>
```

Official CDN:

```html
<script src="https://code.jquery.com/jquery-3.5.1.min.js" crossorigin="anonymous"></script>
```

### jQuery syntax

```javascript
$(selector).methodOrFunction();
```

`$` defines access to jQuery. The selector finds the element, and the method performs the action.

Example:

```javascript
$('#menu').on('click', () => {
  $(this).hide();
});

$('body').css('background', 'red');
```

### jQuery document ready

Runs code after the DOM is fully loaded:

```javascript
$(document).ready(function () {
  // Runs after the DOM is loaded.
  alert('DOM fully loaded!');
});
```

Shorthand:

```javascript
$(function () {
  // Runs after the DOM is loaded.
  alert('DOM fully loaded!');
});
```

### jQuery Selectors

Selectors select (capture) DOM elements to manipulate them.

Example:

```javascript
$('button').click(() => {
  $(':button').css('color', 'red');
});
```

#### Combining selectors

```javascript
$('selector1, selector2, ...selectorN');
```

#### Element selectors

```javascript
$('p')              // all <p> elements
$('#id')             // element with id
$('.class')          // all elements with class
$('*')               // all elements
'elem1 elem2'        // descendant (all elem2 inside elem1)
'parent > child'     // direct children
'prev + next'        // next sibling
'prev ~ siblings'    // following siblings
```

#### Attribute selectors

```javascript
'[href]'             // elements with an href attribute
'[href="#"]'         // href equals "#"
'[href="#"]'         // value equals
'[href!="#"]'        // value not equal (or missing)
'[href~="#"]'        // value contains word
'[href|="#"]'        // value equals or starts with `value-`
'[href^="#"]'        // value starts with
'[href$="#"]'        // value ends with
'[href*="#"]'        // value contains substring
```

#### Filter selectors

```javascript
$('li:first-child')  // first <li> child
$('li:last-child')   // last <li> child
$('li:nth-child(2)') // second <li> child
$('li:not(.red)')    // <li> without class red
$('p:first')         // first <p> on the page
$('p:last')          // last <p> on the page
$('img:even')        // even images
($('img:odd')        // odd images
$('.myClass:visible')// visible elements with class
```

### jQuery Attributes

Set/get HTML attributes, properties, and CSS.

```javascript
$('h2').css({
  color: 'blue',
  backgroundColor: 'gray',
  fontSize: '24px'
});
```

#### Classes

```javascript
$('.button').addClass('active');
$('.button').removeClass('active');
$('.choice').toggleClass('highlighted');
```

#### Attributes

```javascript
$('input').attr('type');   // get
$('input').attr('type', 'text'); // set
$('input').removeAttr('type');   // remove
```

#### Data (jQuery data())

```javascript
$('div').data('key');       // get stored value
$('div').data('key', 'val'); // set stored value
```

#### CSS

```javascript
$('p').css('color');        // get
$('p').css('color', 'red'); // set
```

#### Dimensions

```javascript
$('img').width();           // content width
$('img').height();          // content height
$('img').innerWidth();      // content + padding
$('img').innerHeight();     // content + padding
$('img').outerWidth();      // content + padding + border
$('img').outerHeight();     // content + padding + border
```

#### Offset

```javascript
$('img').offset();          // { top, left } relative to document
$('img').position();        // { top, left } relative to parent
```

### jQuery Manipulation

#### Removing

```javascript
$('p').remove();            // remove from DOM (keeps data)
$('p').empty();             // remove children
$('p').detach();            // remove, keeping data for reinsertion
```

#### Copying

```javascript
$('p').clone();             // create a copy
```

#### Insertion — Inside

```javascript
$('p').append('<b>New</b>');        // append to end of <p>
$('p').prepend('<b>New</b>');       // prepend to start of <p>
$('b').after('<i>text</i>');        // insert after <b>
$('b').before('<i>text</i>');       // insert before <b>
```

#### Insertion — Around

```javascript
$('span').wrap('<p></p>');          // wrap each <span> in <p>
$('span').wrapAll('<p></p>');       // wrap all <span> in one <p>
$('span').wrapInner('<b></b>');     // wrap children of <span> in <b>
```

#### Replacement

```javascript
$('p').replaceAll('div');           // replace all <div> with <p>
$('div').replaceWith('<p>...</p>'); // replace <div> with <p>
```

### jQuery Traversing

#### Filtering

```javascript
$('li').first();    // first matched
$('li').last();     // last matched
$('li').eq(2);      // element at index 2
$('li').filter('.red'); // elements matching selector
$('li').not('.red');// elements NOT matching selector
```

#### Tree Traversal

```javascript
$('p').parent();            // direct parent
$('p').parents();           // all ancestors
$('p').parents('div');      // ancestor <div> elements
$('p').children();          // direct children
$('p').find('span');        // descendant <span>
$('p').siblings();          // sibling elements
$('p').next();              // next sibling
$('p').prev();              // previous sibling
```

#### Miscellaneous

```javascript
$('div').index();           // position of <div>
$('div').index('#special'); // position relative to selector
```

### jQuery Events

#### Examples

```javascript
// Mouse event
$('#menu-button').on('click', () => {
  $('#menu').show();
});

// Keyboard event
$('#textbox').on('keyup', () => {
  $('#menu').show();
});

// Scroll event
$('#scroll-area').on('scroll', () => {
  $('#menu').show();
});
```

#### Event object

```javascript
$('#menu').on('click', event => {
  $(event.currentTarget).hide();
  event.preventDefault();   // prevent default action
  event.stopPropagation();  // stop bubbling
});
```

#### Method chaining

```javascript
$('#menu-btn').on('mouseenter', () => {
  $('#menu').show();
}).on('mouseleave', () => {
  $('#menu').hide();
});
```

#### Mouse events

```javascript
.click(fn)          // click
.dblclick(fn)       // double click
.mouseenter(fn)     // mouse enters
.mouseleave(fn)     // mouse leaves
.mouseover(fn)      // mouse hovers over
.mouseout(fn)       // mouse leaves hovered element
.mousemove(fn)      // mouse moved over
```

#### Keyboard events

```javascript
.keydown(fn)        // key pressed
.keyup(fn)          // key released
.keypress(fn)       // key pressed (repeatable)
```

#### Form events

```javascript
.submit(fn)         // form submitted
.change(fn)         // value changed
.focus(fn)          // element focused
.blur(fn)           // element blurred
```

#### Document loading

```javascript
$(document).ready(fn);   // DOM loaded
$(window).load(fn);      // page (and assets) fully loaded
```

### jQuery Effects

#### Fading

```javascript
$('#menu').fadeIn();          // show
$('#menu').fadeOut();         // hide
$('#menu').fadeTo(400, 0.5);  // fade to opacity
$('#menu').fadeToggle();      // toggle
```

#### Sliding

```javascript
$('#menu').slideDown();   // slide down (reveal)
$('#menu').slideUp();     // slide up (hide)
$('#menu').slideToggle(); // toggle
```

#### Custom (animate)

```javascript
$('#menu').animate({
  opacity: 0.5,
  left: '250px',
  top: '100px'
}, 1000, () => {
  console.log('Animation complete');
});
```

### jQuery Ajax

#### $.ajax

```javascript
$.ajax({
  url: this.action,
  type: this.method,
  data: $(this).serialize()
})
  .done(function (serverData) {
    console.log('success' + serverData);
  })
  .fail(function (jqXHR, status, err) {
    console.log('fail' + err);
  });
```

#### Shorthand methods

```javascript
$.get(url, data, callback);      // GET request
$.post(url, data, callback);     // POST request
$.getJSON(url, data, callback);  // GET, expects JSON
$.load(url, data, callback);     // load HTML via GET
```

#### Global event handlers

```javascript
$(document).ajaxSuccess(function () { /* ... */ });
$(document).ajaxError(function () { /* ... */ });
$(document).ajaxStart(function () { /* ... */ });
$(document).ajaxStop(function () { /* ... */ });
```

### Miscellaneous

#### jQuery Object

```javascript
$.isArray(obj);       // check array
$.isFunction(obj);    // check function
$.trim('  text  ');   // trim whitespace
```

#### Utilities

```javascript
$.each(array, function (i, v) { /* ... */ }); // iterate
$.extend({}, obj1, obj2);  // merge objects
```

#### $.when (multiple deferreds)

```javascript
$.when($.get('a.js'), $.get('b.js')).then(function () {
  // both requests resolved
});
```

#### Deferred

```javascript
var dfd = $.Deferred();
dfd.resolve();          // resolved
dfd.reject();           // rejected
dfd.promise();          // return promise
```

## See Also

- [jQuery](https://jquery.com/)
