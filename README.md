# Dog API

A simple and functional web-based application that fetches dog breed information using the Dog API. The application allows users to select how many dog breeds to display and shows comprehensive breed details including descriptions, life spans, weight ranges, and hypoallergenic status in a clean and responsive interface.

## Project Description

This dog breed application provides users with detailed information about various dog breeds from around the world. Users can select a number between 1 and 35 to fetch and display random dog breeds. Each breed is displayed in a card format showing the breed name, description, life span, male and female weight ranges, and whether the breed is hypoallergenic. The interface features a simple design with loading animations, error handling, and responsive layout that works seamlessly across all device sizes.

## How to Run the Project

1. Navigate to the dogs folder in your file system
2. Double-click on the index.html file
3. The dog API application will open in your default web browser

## File Structure

The project consists of exactly three files as required:

1. index.html - Contains the HTML structure and layout of the dog breed application
2. style.css - Contains all styling rules, responsive design, and animations
3. script.js - Contains all JavaScript functions for API calls and DOM manipulation

All files are located in the dogs directory. No inline CSS or JavaScript is used in the HTML file.

## API Documentation

### Base URL

https://dogapi.dog/api/v2

### Endpoints

List Breeds
This endpoint provides a list of all available dog breeds with detailed information.

Endpoint: GET /breeds

Query Parameters:
- page[number]: Page number for pagination (optional)
- page[size]: Number of records per page, max 1000 (optional)

Example Request:
https://dogapi.dog/api/v2/breeds

### Required Parameters

Query Parameters:
- No required parameters for the basic breeds endpoint
- page[number]: Page number for pagination (integer, optional)
- page[size]: Number of records per page (integer, optional, max 1000)

### Authentication

None
This API does not require authentication. All endpoints are publicly accessible without API keys or tokens.

### Sample JSON Response

{
    "data": [
        {
            "id": "036feed0-da8a-42c9-ab9a-57449b530b13",
            "type": "breed",
            "attributes": {
                "name": "Affenpinscher",
                "description": "The Affenpinscher is a small and playful breed of dog that was originally bred in Germany for hunting small game. They are intelligent, energetic, and affectionate, and make excellent companion dogs.",
                "life": {
                    "max": 16,
                    "min": 14
                },
                "male_weight": {
                    "max": 5,
                    "min": 3
                },
                "female_weight": {
                    "max": 5,
                    "min": 3
                },
                "hypoallergenic": true
            },
            "relationships": {
                "group": {
                    "data": {
                        "id": "f56dc4b1-ba1a-4454-8ce2-bd5d41404a0c",
                        "type": "group"
                    }
                }
            }
        }
    ],
    "meta": {
        "pagination": {
            "current": 1,
            "records": 283
        }
    },
    "links": {
        "self": "https://dogapi.dog/api/v2/breeds",
        "current": "https://dogapi.dog/api/v2/breeds?page[number]=1"
    }
}

### Fetch the Data (JavaScript)

The application uses fetch() with async/await to retrieve breed data from the Dog API.

async function fetchRandomBreeds(count) {
    const apiUrl = 'https://dogapi.dog/api/v2/breeds';
    
    try {
        const response = await fetch(apiUrl);
        
        if (!response.ok) {
            throw new Error('Failed to fetch breeds');
        }
        
        const data = await response.json();
        
        if (data.data && Array.isArray(data.data)) {
            const shuffled = data.data.sort(function() {
                return 0.5 - Math.random();
            });
            return shuffled.slice(0, count);
        }
        
        return [];
    } catch (error) {
        throw new Error('Network error. Please check your connection and try again.');
    }
}

### Display in HTML (DOM)

The breed data is displayed using a card layout:

Card Layout
Each breed is displayed in a card container with the following elements:
- Breed name as the card title
- Breed description
- Life span information showing min and max years
- Male weight range in kilograms
- Female weight range in kilograms
- Hypoallergenic status displayed as Yes or No

The cards use CSS Grid for responsive layout, ensuring proper display across all devices. Cards are arranged in a grid that adapts to screen size.

### Error Handling

The application includes comprehensive error handling for various scenarios:

No Results Found
When no breeds are found, the application displays: "No breeds found"

Failed API Call
When the API call fails, the application displays: "Failed to fetch breeds" or "Network error. Please check your connection and try again."

Loading Message
A loading spinner and "Loading..." text are displayed while fetching data from the API.

### Input Validation

The application includes comprehensive input validation:

Check Empty Fields
The dropdown selection is validated to ensure a valid number is selected.

Disable Button While Loading
The fetch button is disabled and shows a loading animation while processing the request to prevent multiple submissions.

Count Validation
The selected count is validated to ensure it is between 1 and 35 before making the API request.

### Loading State

The application displays a loading state while fetching data:

Loading Spinner
A circular spinner animation is displayed in the center of the loading area.

Loading Text
"Loading..." text is displayed below the spinner to inform users that data is being fetched.

The loading state is automatically hidden when data is received or when an error occurs.

### Responsive Design

The application is fully responsive and works on all screen sizes:

Website
The application is optimized for desktop, tablet, and mobile devices with appropriate media queries and flexible layouts.

Mobile Devices
On mobile devices, the controls stack vertically, the grid becomes a single column, and font sizes are adjusted for better readability.

### Comments in Code

The JavaScript code includes comments explaining key functions:

Function Explanations
Comments are provided for the main functions including fetchRandomBreeds and displayBreedCards.

API Call Explanations
The fetchRandomBreeds function includes comments explaining the API call process and error handling.

DOM Manipulation Comments
Comments explain how breed data is displayed in the HTML elements.

### File Requirements

The project includes exactly 3 files:

1. index.html - HTML structure and layout
2. style.css - All styling and responsive design
3. script.js - JavaScript functions and API calls

No inline CSS or JavaScript is used in the HTML file.

### Code Organization

The code is organized using functions only:

Use Functions
All code uses functions, no classes or constructors are used.

Separate API Functions
The fetchRandomBreeds function handles all API communication.

DOM Functions
Functions like displayBreedCards handle DOM manipulation.

Utility Functions
Functions like showLoading, showError, and addLoadingState handle utility operations.

No Duplicated Code
All functions are reusable and there is no code duplication.

### UI Requirements

The interface includes all required elements:

Dropdown
A dropdown select element where users can choose the number of breeds to fetch (1-35).

Buttons
A fetch button to trigger the breed data fetch.

Results Container
A grid container that displays the breed information cards when data is successfully retrieved.

Error Container
A dedicated error message area that displays error messages when something goes wrong.

Footer with Credits
A footer section that credits Dog API as the data source.

### CSS Requirements

The stylesheet includes the following features:

Card Layout
The breed information is displayed in card containers with hover effects.

Grid Gallery
The breed cards are displayed in a responsive grid layout.

Responsive Image
The layout adapts to different screen sizes using media queries.

Hover Effect
The breed cards have a hover effect that adds a shadow for better user interaction.

Custom Color Theme
The application uses a custom color scheme with orange as the primary color for buttons and card borders.

## Features

Breed Information Display
Users can fetch and view detailed information about random dog breeds including name, description, life span, weight ranges, and hypoallergenic status.

Random Selection
The application randomly selects breeds from the available list based on the user's selected count.

Count Selection
Users can select how many breeds to display using a dropdown with options from 1 to 35.

Comprehensive Breed Details
Each breed card displays:
- Breed name
- Full description
- Life span range (min-max years)
- Male weight range (min-max kg)
- Female weight range (min-max kg)
- Hypoallergenic status

Error Handling
Comprehensive error handling for network errors and API failures.

Loading States
Visual loading indicators during API requests to improve user experience.

Responsive Design
Fully responsive layout that works on desktop, tablet, and mobile devices.

Input Validation
Validates user input to prevent invalid API requests.

## Technologies Used

HTML5 - For the structure and semantic markup
CSS3 - For styling, layout, responsive design, and animations
JavaScript (Vanilla) - For API calls, DOM manipulation, and interactivity
Dog API v2 - For breed data

## Usage Instructions

1. Select the number of dog breeds you want to fetch from the dropdown (1-35)
2. Click the Fetch Dogs button
3. Wait for the breed data to load
4. View the breed information displayed in cards
5. Select a different count and fetch again to see different breeds

Example Usage:
1. Select 5 from the dropdown
2. Click Fetch Dogs
3. View 5 random dog breeds with their information

## Code Organization

The JavaScript code is organized using functions only. No classes, constructors, or initialization functions are used. The code structure includes:

Main Functions:
- fetchRandomBreeds() - Fetches all breeds from Dog API and randomly selects the requested count using async/await
- displayBreedCards() - Displays the fetched breed data in card format in the HTML grid
- handleFetch() - Main function that orchestrates the fetch process
- showLoading() - Displays loading state
- hideLoading() - Hides loading state
- showError() - Displays error messages
- hideError() - Hides error messages
- showResults() - Displays the results container
- addLoadingState() - Adds loading animation to button
- removeLoadingState() - Removes loading animation from button

Event Listeners:
- Fetch button click event

## Responsive Design

The application is fully responsive and includes media queries for different screen sizes:

Mobile Devices (max-width: 480px)
- Stacked controls layout
- Single column grid for breed cards
- Reduced font sizes
- Adjusted padding and spacing

Small Mobile Devices (max-width: 360px)
- Further reduced dimensions
- Optimized spacing for very small screens

Tablet and Desktop (min-width: 768px)
- Multi-column grid for breed cards
- Larger font sizes
- Enhanced spacing for better usability

The application uses CSS Grid for the card layout and Flexbox for container alignment, ensuring proper display across all devices.

## Browser Compatibility

This dog breed application works on all modern web browsers including:
- Google Chrome
- Mozilla Firefox
- Microsoft Edge
- Safari
- Opera

## Project Requirements Compliance

The project follows all specified requirements:
- Uses functions only in JavaScript, no constructors or init functions
- No document.onload or similar initialization events
- Separate CSS and JavaScript files, no inline code
- Responsive design for all screen sizes including mobile
- Loading animations on buttons to prevent double clicks
- Unique classnames prefixed with dogApi-
- Proper code indentation and formatting
- Simple and functional UI without fancy elements
- No emojis or icons used
- No gradient colors, only solid colors
- Five Tagalog comments in JavaScript for main functions
- Comprehensive error handling
- Input validation
- Loading states
- Footer with API credits

## License

This project is created for educational purposes.

## Author

Created as part of a web development project.

## Version

Version 1.0.0

