# Copilot Instructions for lesson 13

## Project Overview
- This is a simple JavaScript project with a single HTML entry point (`index.html`) and a JavaScript file (`javaS.js`).
- The main logic is in `javaS.js`, which defines a `Student` class with properties and methods for age and average grade calculation.
- The HTML file loads the JavaScript via a `<script src="javaScript.js"></script>` tag. (Note: The actual file is named `javaS.js`, so ensure the script tag matches the filename.)

## Key Files
- `index.html`: Minimal HTML, loads the JavaScript file.
- `javaS.js`: Contains all business logic, including:
  - `Student` class with constructor, `getAge()` method, and `average` getter.
  - Example instantiation and usage of the `Student` class.
  - Usage of `localStorage` for storing and retrieving a username.

## Patterns & Conventions
- All logic is currently in a single JS file; no module system is used.
- Uses ES6 class syntax and array methods.
- Data persistence (for demonstration) uses `localStorage`.
- Console output is used for debugging and demonstration.

## Developer Workflow
- Open `index.html` in a browser to run the project.
- Edit `javaS.js` to change logic or add features; refresh the browser to see changes.
- No build, test, or dependency management tools are present or required.

## Project-Specific Notes
- The script filename in the HTML (`javaScript.js`) does not match the actual file (`javaS.js`). Update the HTML or rename the JS file for correct loading.
- No external libraries or frameworks are used.
- No special project structure or configuration files are present.

## Example Usage
```js
let student1 = new Student("noam","brihun",2002,[20,30,40]);
console.log(student1.getAge()); // Outputs: 23
console.log(student1.average); // Outputs: 30
```

## How to Extend
- Add more methods to the `Student` class for additional functionality.
- Add more HTML elements and interact with them via DOM manipulation in `javaS.js`.
- For more complex projects, consider splitting code into multiple files and using a module system.
