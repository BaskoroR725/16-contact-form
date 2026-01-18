# Frontend Mentor - Contact Form Solution

This is a solution to the [Contact form challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/contact-form-76rwaX0v_Z). Frontend Mentor challenges help you improve your coding skills by building realistic projects.

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
- [Author](#author)

## Overview

### The challenge

Users should be able to:

- Complete the form and see a success message upon successful submission.
- Receive validation messages if:
    - A field is missed.
    - The email address is not formatted correctly.
- See hover and focus states for all interactive elements on the page.

### Screenshot

|        Desktop Version                |        Mobile Version               |         Toast States              |
| :----------------------------:        | :---------------------------:       | :---------------------------:     |
| ![desktop](./screenshots/desktop.png) | ![mobile](./screenshots/mobile.png) | ![toast](./screenshots/toast.png) |

### Links

- Solution URL: [Solution url](https://github.com/BaskoroR725/11-time-tracking-js-fetch.git)
- Live Site URL: [Live site](https://baskoror725.github.io/11-time-tracking-js-fetch/)

## My process

### Built with

- Semantic HTML5 markup
- CSS Custom Properties
- Flexbox & CSS Grid
- Mobile-first workflow
- **Sass (SCSS)** - Preprocessor for organized styling
- **BEM Methodology** - For maintainable and scalable CSS classes
- **Vanilla JavaScript** - For form validation and UI interaction

### What I learned

In this project, I practiced implementing complex form logic and custom styling for radio/checkbox inputs. Learn form accessbility.

**CSS Grid for Form Layout:**
I used CSS Grid to handle the responsive transition from a single-column mobile layout to a two-column desktop layout efficiently.

```scss
.contact-form__grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.5rem;

  @media (min-width: 640px) {
    grid-template-columns: 1fr 1fr;
  }
}
```

Custom Radio State with :has(): I utilized the modern CSS :has() pseudo-class to style the parent container of a radio button based on its checked state, avoiding extra JavaScript for visual toggles.

```scss
.contact-form__radio-item:has(input:checked) {
  background-color: $color-green-200;
  border-color: $color-green-600;
}
```

## Author

- Baskoro Ramadhan
