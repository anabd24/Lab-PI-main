# Lab PI ℼ

This project will use concepts we have gone over so far.
This project will [prompt](https://developer.mozilla.org/en-US/docs/Web/API/Window/prompt) the user to enter the radius
of a circle and then will calculate the area.
The result of the calculation will be displayed in
an [alert](https://developer.mozilla.org/en-US/docs/Web/API/Window/alert).

## How to run the project

Detailed instructions on how to run the project can be
found [here](https://github.com/IHCC-JS#how-to-complete-the-labs).
But to get you up and running quickly:

```bash
# install dependencies
npm install
# run the project
npm run dev
# you will need to install playwright once
npx playwright install
# how to run tests
npm test
```

> ⚠ Your goal is to get the given tests to pass.

### HTML

Make a simple HTML template feel free to use [Emmet](https://docs.emmet.io/cheat-sheet/) to make this. Include the
following elements in your page.

- A `<!-- comment --> ` with your name and date.
- A `<h1>` with the name of the project.
- A `<p>` with a paragraph explaining the project.
- Use an external JavaScript `<script>`

### JS

Make a JavaScript file that includes the following:

- Declare a variable that holds the value of PI. Use
  the [Math.PI](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/PI) method.
- [Prompt](https://developer.mozilla.org/en-US/docs/Web/API/Window/prompt) the user for the radius of the circle.
    - Validate the user input for; null, NaN, white space, and negative.
- Calculate the area of the circle. Use the formula below
    ```
    Area = π × r^2
    ```
- Display the
  area [format to the hundredth](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/toFixed)
  place using an [alert](https://developer.mozilla.org/en-US/docs/Web/API/Window/alert)

## UI/UX

### UI

Your website should look similar.

![UIExample](instructions/UI1.webp)
![UIExample](instructions/UI2.webp)
![UIExample](instructions/UI3.webp)

### UX

On boot the user will be asked to enter the radius of a circle.
After pressing "Ok" the calculated answer will be displayed.
After pressing "OK" one more time, the user is taken to the stylized website.

## Rubric

Project is graded based on execution and quality of the code submitted. Each feature is evaluated individually.
Function of the code will partly be determined based on whether the test suite passes.
It is assumed that all work is done by the student that submitted the work unless otherwise cited.

| Topic              | Task                                                                                                                                                 | Points |
|--------------------|------------------------------------------------------------------------------------------------------------------------------------------------------|--------|
| **HTML**           | HTML file was submitted and follows [W3](https://html.spec.whatwg.org/multipage/) standards                                                          | 2      |
|                    | Page has H1 and p tags displaying the name and description of the project                                                                            | 2      |
|                    | HTML file includes comment with student name and date                                                                                                | 1      |
| **JS**             | JavaScript file was made and linked correctly in HTML file                                                                                           | 1      |
|                    | Script uses [Math.PI](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/PI) method to find PI **not hard coded** | 1      |
|                    | A [Prompt](https://developer.mozilla.org/en-US/docs/Web/API/Window/prompt) is displayed asking the user for the radius.                              | 2      |
|                    | User input is validated for; null, NaN, and negative.                                                                                                | 5      |
|                    | The area is calculated correctly.                                                                                                                    | 2      |
|                    | The area of the circle is displayed via an [alert](https://developer.mozilla.org/en-US/docs/Web/API/Window/alert)                                    | 2      |
| **Code Standards** | Project meets coding standards [outlined here](https://github.com/IHCC-JS#keeping-your-project-up-to-dates)                                          | 3      |                                                                                                    
| **Total**          |                                                                                                                                                      | 20     |
