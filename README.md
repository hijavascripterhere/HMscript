# HMscript
A simpler alternative to React for developers who are more comfortable with JavaScript.

## Setup

To get started, make sure your script tag contains the correct script type.

```html
<script src="./index.js" type="module"></script>
```

Then import HMscript into your JavaScript file.

```javascript
import * as HMscript from "https://hmscript.vercel.app/HMscript.js"
```

Inside your HTML `<body>` tag, make sure you give it an ID. HMscript will use this as your main container.

```html
<body id="body">
    <script src="./index.js" type="module"></script>
</body>
```

You can now access your body element in JavaScript.

```javascript
const body = document.getElementById("body");
```

## Basics

Let's start with the basics. Now that everything is set up, let's see what we can create with HMscript.

Currently, HMscript has three main functions that work together to create HTML elements directly through JavaScript.

```javascript
HMscript.Create(element)
HMscript.CreateAttribute(element, attributes)
HMscript.Mount(container, element)
```

### Create()

The `Create()` function creates an HTML element.

For example:

```javascript
const MyButton = HMscript.Create("button")
```

This creates a button element that you can modify using JavaScript.

### CreateAttribute()

The `CreateAttribute()` function allows you to add attributes and properties to an existing element.

For example:

```javascript
const MyButton = HMscript.Create("button")

HMscript.CreateAttribute(MyButton, {
    id: "btn",
    textContent: "Click me"
})
```

You can add multiple attributes at once using an object.

### Mount()

The `Mount()` function allows you to insert your created element into a container.

For example:

```javascript
const MyButton = HMscript.Create("button")

HMscript.CreateAttribute(MyButton, {
    id: "btn",
    textContent: "Click me"
})

HMscript.Mount(body, MyButton)
```
