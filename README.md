# Palindrome Checker

A simple and responsive web application that checks whether a word, number, or phrase is a palindrome using vanilla JavaScript.

This project is part of my JavaScript Learning Journey — **Week 3, Day 20: Loops & Strings**.

## Features

- Check words, numbers, and phrases.
- Case-insensitive comparison.
- Ignore spaces between words.
- Input validation with error messages.
- Dynamic result display.
- Colour-coded positive and negative results.
- Display the original user input.
- Reset functionality.
- Responsive design.

## Technologies Used

- HTML5
- CSS3
- JavaScript (ES6+)

## JavaScript Concepts Practised

- `for...of` loops
- String manipulation
- `replaceAll()` method
- `toLowerCase()` method
- String concatenation
- Conditional statements (`if...else`)
- Strict equality operator (`===`)
- DOM manipulation
- Event listeners
- CSS class manipulation
- Input validation

## How It Works

1. The user enters a word, number, or phrase.
2. The application validates the input.
3. Spaces are removed and letters are converted to lowercase.
4. A `for...of` loop reverses the string.
5. The original normalised string is compared with the reversed string.
6. The result is displayed with the appropriate message and background colour.

## Examples

| Input | Result |
|---|---|
| level | Palindrome |
| Radar | Palindrome |
| 12321 | Palindrome |
| Never odd or even | Palindrome |
| Hello | Not a palindrome |
| 12345 | Not a palindrome |

## Project Structure

- `index.html` — application structure
- `style.css` — styling and responsive layout
- `script.js` — application logic

## Learning Objective

The main objective of this project was to understand how the `for...of` loop works and how to reverse a string without using the built-in `reverse()` method.

## Live Demo

 https://aledjan1.github.io/Palindrome-Checker/

This project also reinforces previously learned JavaScript fundamentals through practical application.

## Author

[GitHub — aledjan1](https://github.com/aledjan1)
