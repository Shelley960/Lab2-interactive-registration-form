## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
  - [Useful resources](#useful-resources)
  - [Reflection Questions](#reflection-questions)

## Overview

### The challenge

Users should be able to:

1. Add Products with different names and prices.
2. Ensure each product appears in the list with the correct price.
3. Remove Products from the cart.
4. Total price updates accurately after removing items.
5. Can't add products with empty names or invalid prices.

### Screenshot

![](images/Screenshot.png)


### Links

- Github URL: (https://github.com/Shelley960/Lab2-interactive-registration-form)

## My process

### Built with

- Semantic HTML5 markup
- CSS custom properties
- javascript


### What I learned

Understand how to use DOM manipulation, event handling, HTML5 and JavaScript form validation, and localStorage.  


### Continued development

It is not 100% perfect.


### Useful resources

- [Per Scholas](https://ps-lms.vercel.app/curriculum/se/412) - This helped me understand how to use DOM manipulation, event handling, HTML5 and JavaScript form validation, and localStorage.  It is simplify for me to understand.  
- [w3schools](https://www.ew3schools.com) - This is another good site that help me understand how to use DOM, HTML, javascript, and css.


### Reflection Questions:

1. How did event.preventDefault() help in handling form submission?
    It stops the default from submission.
2. What is the difference between using HTML5 validation attributes and JavaScript-based validation? Why might you use both?
    HTML5 validation is convenient.  That allow you perform basic form valiation without writing any JavaScript.  JavaScript-based validation has more control and flexibility for complex validation scenarios and custom user feedback.  
3. Explain how you used localStorage to persist and retrieve the username. What are the limitations of localStorage for storing sensitive data?
    I used setItem() to store the username in localStorage.  Wheneven I refresh the page, it will put the username in the textbox.  The limitations of localStorage is lack of security and hacker can get the data like username and password.  
4. Describe a challenge you faced in implementing the real-time validation and how you solved it.
    I need to think how to check is that an email formate and meet the password requirement.  It took awhile for me to come up to check is there @ and .  Then, I need to think how to check number and uppercase and lowercase letter.  
5. How did you ensure that custom error messages were user-friendly and displayed at the appropriate times?
    Every single if statement, I need to test is the logic working or not.  I need to print out the console log to let me know first.  Then, I will go to the next one.  