# REACT_LARAVEL_TestingApp

Simple Application to add employee profile with REST api and store in JSON

# POST MAN TESTING FORMAT

{
    "employee": {
        "name": "{{$randomFullName}}",
        "gender": "{{randomGender}}",
        "marital_status": "{{maritalStatus}}",
        "phone": "{{$randomPhoneNumber}}",
        "email": "{{$randomEmail}}",
        "address": "{{$randomStreetAddress}}",
        "date_of_birth": "{{myRandomPastDate}}",
        "nationality": "{{$randomCountry}}",
        "hire_date": "{{myRandomFutureDate}}",
        "department": "{{$randomDepartment}}"
    }
}

# POST MAN SCRIPT
const genders = ["Male", "Female", "Other"];
const randomGender = genders[Math.floor(Math.random() * genders.length)];

// Set the variable so you can use it as {{randomGender}} in your body/params
pm.environment.set("randomGender", randomGender);

const statuses = ["Single", "Married", "Divorced", "Widowed", "Separated"];
const randomStatus = statuses[Math.floor(Math.random() * statuses.length)];

pm.environment.set("maritalStatus", randomStatus);

// Import the built-in moment library
const moment = require('moment');

// Fetch a random future and past date from Postman variables
let futureDate = pm.variables.replaceIn('{{$randomDateFuture}}');
let pastDate = pm.variables.replaceIn('{{$randomDatePast}}');

// Format the dates to standard YYYY-MM-DD format
let formattedFuture = moment(futureDate).format("YYYY-MM-DD");
let formattedPast = moment(pastDate).format("YYYY-MM-DD");

// Save to environment or collection variables for use in your request
pm.variables.set("myRandomFutureDate", formattedFuture);
pm.variables.set("myRandomPastDate", formattedPast);
