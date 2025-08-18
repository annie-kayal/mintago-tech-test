# Mintago Technical Task

This project has been created with [Next.js](https://nextjs.org), leveraging the app router. The app has been seperated with additional folders to accomdate to the task. These folders are components, contexts, constants, mockData and helpers.

Unit testing has been integrated within this project using [Jest](https://jestjs.io/) and [React Testing Library](https://testing-library.com/docs/react-testing-library/intro/).

## Running the application

First, install the dependancies of the project using `npm install`. This should populate your `node_modules` and will allow the project to run.

After installation is successful - the project can be ran using `npm run dev`.

Open [http://localhost:3000](http://localhost:3000) with your browser of choice to view the bundled application.

Once compiled, the pension calculator should be visible which will have 4 inputs to populate:

- Retirement Age (defaulted to 65 as per the designs)
- Annual Income - this is a desired annual income once retirement has started
- Employer monthly contribution in pounds (decimals supported)
- Employee monthly contribution in pounds (decimals supported)

As these values are populated and the save button is clicked, a caluclation will appear underneath the calculator summing total monthly and annual contribution towards pension.
A Graph will also become available which will visualise pension contribution over time based on the inputted values as well as a visualisation of how the total invested amount will decrease over time once retirement starts. A third line is also shown; this demonstrates the pension contributions required for the desired annual income which was inputted.

## Running tests

A script has been added to run the unit tests. Run `npm run test` in a terminal of your choice to view the results.

## Application Structure

As mentioned, the application has been broken into several directories to serve ease of development: 

`Components`: A singular directory for creating the building blocks of the application. Each of these components has a unit test associated.
`Contexts`: This directory houses the `useRetirementPlannerContext`. This is where I have placed almost all of the business logic for the application to create seperation of concern. This also has a unit test.
`Constants`: Directory with a singular file containing constants which do not change.
`MockData`: Folder containing mock data for unit testing asserations.
`Helpers`: This folder contains the `formatCurrency` function which is used throughout the application to display numbers nicely to the user.

## Further Considerations

Error Handling: The inputs do not have error handling on them when information is not inputted - This leads to a poor user experience and in reality we would want to ensure that the `employerContribution`, `employeeContribution` and `desiredAnnualIncome` were required fields before performing a calculation.

Responsiveness: The library chosen to display the graph `chart.js` does not respond well to changing the screen size manually and alters the graph when it is displayed. Although this is an edge case concern - This would be something I would revisit given more time.

Further Testing: Due to the number of components and this being the main red route of the application - I would at minimum integration test the pension calculator and assert values to what I would expect them to be to ensure confidence.

UX Concerns: Before inputting any values, all results show 0 - with some components not displaying. I would have considering some initial loading components with some messaging that these would be available once inputs have been made.
