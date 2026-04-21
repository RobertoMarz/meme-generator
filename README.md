# CTRL + ALT + MEME

A responsive meme generator built with **HTML, CSS, and vanilla JavaScript**. The project allows users to create custom memes by entering an image URL and adding top and bottom text, then renders each meme dynamically into a reusable history gallery.

## Live Demo
Link: https://robertomarz.github.io/meme-generator/

## Overview

This project was built as a front-end exercise focused on **DOM manipulation**, **form handling**, and **responsive UI design**. Users can generate memes by submitting an image URL with custom overlay text, and each created meme is added instantly to a history section on the page. The layout was designed with a **mobile-first approach** and scales into a larger multi-column gallery on desktop.

## Features

- Generate memes from user-provided image URLs
- Add custom top and bottom overlay text
- Dynamically render new meme cards without refreshing the page
- Delete generated memes from the history gallery
- Mobile-first responsive layout
- Desktop grid layout for browsing meme history
- Touch-friendly behavior with always-visible delete controls on non-hover devices

## Tech Stack

- **HTML5**
- **CSS3**
- **JavaScript (ES6+)**

## How It Works

1. Enter top text, bottom text, and an image URL
2. Submit the form to generate a meme
3. JavaScript creates a new meme card dynamically in the DOM
4. The meme is added to the history gallery for display
5. Users can remove any meme by clicking its delete button

## What I Focused On

This project was a chance to strengthen core front-end development skills, especially:

- building dynamic UI elements with JavaScript
- handling user input with forms
- styling positioned text overlays on images
- creating reusable interactive components
- practicing mobile-first responsive design
- improving usability across desktop and touch devices

## Running the Project

This project can be run locally by opening `index.html` in the browser. For a smoother development workflow, it can also be run with Live Server in VS Code.

## Future Improvements

Potential future enhancements include:
- download/save meme functionality
- drag-and-drop image uploads
- editable meme history items
- text styling controls such as font size, color, and positioning
- localStorage support for saving generated memes between sessions

## Author

Built by Roberto Martinezcardozo as a portfolio project focused on front-end development, responsive design, and interactive DOM-based user interfaces.