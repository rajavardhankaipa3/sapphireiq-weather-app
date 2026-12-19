# Weather Application

**Student:** Kaipa Venkata Raja Vardhan Reddy

**Domain:** Frontend Development

**Internship:** SapphireIQ

**Live link:** https://sapphireiq-weather-app.vercel.app/

**Repository:** https://github.com/rajavardhankaipa3/sapphireiq-weather-app


## 1. Overview

A responsive weather application developed using React, Material UI and the OpenWeatherMap API as part of the SapphireIQ Frontend Development Internship.

The application allows users to search for cities and view current weather conditions, temperature, humidity and wind speed through a responsive interface with dynamic weather visuals and clear feedback for loading, empty and error states.

## 2. Tech Stack

| Technology | Version | Purpose |
|---|---|---|
| HTML | HTML5 | Application structure |
| CSS | CSS3 | Styling and responsive layouts |
| JavaScript | ES6+ | Application logic |
| React | 19.3.1 | Component-based frontend development |
| React DOM | 19.3.1 | Rendering React components |
| Material UI | 9.6.0 | User interface components |
| Material UI Icons | 9.6.0 | Weather and interface icons |
| Emotion React | 11.14.0 | Component styling |
| Emotion Styled | 11.14.1 | Styled components |
| Vite | 8.4.2 | Development server and production build |
| Vite React Plugin | 6.3.1 | React integration |
| Oxlint | 1.97.0 | Code quality checks |
| Node.js | 26.13.1 | Development environment |
| npm | 10.9.2 | Package management |
| OpenWeatherMap API | 2.5 | Current weather information |
| Git and GitHub | - | Version control |
| Vercel | - | Frontend deployment |

## 3. Features

### Module 1 - Material UI Integration

- [x] React and Vite project setup
- [x] Material UI components and icons
- [x] Red Delete button with Delete icon
- [x] Green Submit button with Send icon
- [x] Outlined disabled button
- [x] Separate ButtonTest exercise component

### Module 2 - SearchBox and Form Handling

- [x] Controlled city input using React state
- [x] Material UI TextField and Button
- [x] Form submission using onSubmit
- [x] Prevention of default form submission
- [x] Empty and whitespace input validation
- [x] Minimum two-character validation
- [x] Real-time validation messages

### Module 3 - Weather API Integration

- [x] OpenWeatherMap REST API integration
- [x] Asynchronous requests using fetch and async/await
- [x] API key configuration using environment variables
- [x] Current, minimum and maximum temperatures
- [x] Humidity and feels-like temperature
- [x] Weather description
- [x] Wind speed and country information
- [x] Network and API error handling

### Module 4 - Weather Information Card

- [x] Reusable InfoBox component
- [x] Material UI Card, CardContent and CardMedia
- [x] Weather information using Typography
- [x] Responsive weather card layout
- [x] Current temperature emphasis
- [x] Red temperature indicator above 30 degrees Celsius
- [x] Blue temperature indicator below 10 degrees Celsius

### Module 5 - Component Architecture and State Management

- [x] Centralized state in WeatherApp
- [x] Parent-to-child communication using props
- [x] Child-to-parent communication using callbacks
- [x] Default weather information for Hyderabad
- [x] Automatic weather fetching on initial load
- [x] Last updated timestamp

### Module 6 - Dynamic Visuals and Error Handling

- [x] Dynamic weather images
- [x] Sunny, cloudy, rainy and snowy weather icons
- [x] Thunderstorm and atmospheric condition icons
- [x] Snowy weather visuals for freezing temperatures
- [x] Material UI Alert for invalid city searches
- [x] Celsius and Fahrenheit temperature conversion

### Additional Features

- [x] Loading indicators during API requests
- [x] Empty API response handling
- [x] Clear previous weather information during new searches
- [x] Reset outdated timestamps
- [x] Missing and invalid API key handling
- [x] API rate-limit handling
- [x] Weather server error handling
- [x] Responsive mobile, tablet and desktop layouts
- [x] Weather image fallback
- [x] Environment configuration template
- [x] Vercel SPA rewrite configuration
- [x] Frontend deployment on Vercel

## 4. Screenshots

### 4.1 Live Dashboard

![Live Dashboard](screenshots/01-live-dashboard.png)

### 4.2 Successful City Search

![City Search](screenshots/02-city-search.png)

### 4.3 Fahrenheit Conversion

![Fahrenheit Conversion](screenshots/03-fahrenheit-conversion.png)

### 4.4 Input Validation

![Input Validation](screenshots/04-input-validation.png)

### 4.5 Invalid City Error Handling

![Invalid City Error](screenshots/05-invalid-city-error.png)

### 4.6 Snowy Weather

![Snowy Weather](screenshots/06-snowy-weather.png)

### 4.7 Mobile Responsive Layout

![Mobile Responsive Layout](screenshots/07-mobile-responsive.png)

### 4.8 Vercel Deployment

![Vercel Deployment](screenshots/08-vercel-deployment.png)

## 5. Getting Started

### Prerequisites

- Node.js compatible with Vite 8
- npm
- Git
- OpenWeatherMap API key
- Internet connection

The project was developed using Node.js 26.13.1 and npm 10.9.2.

### Step 1 - Clone the repository

```bash
git clone https://github.com/rajavardhankaipa3/sapphireiq-weather-app.git
```

### Step 2 - Navigate to the application directory

```bash
cd sapphireiq-weather-app/weather-app
```

### Step 3 - Install dependencies

```bash
npm install
```

### Step 4 - Configure environment variables

Copy the provided `.env.example` file to `.env`.

For Windows PowerShell:

```powershell
Copy-Item .env.example .env
```

For macOS or Linux:

```bash
cp .env.example .env
```

Obtain an API key from https://openweathermap.org/api.

Open the `.env` file and enter your API key as the value of `VITE_WEATHER_API_KEY`.

Do not commit the `.env` file or real API key to GitHub.

### Step 5 - Start the development server

```bash
npm run dev
```

Open http://localhost:5173 or the URL displayed in the terminal.

### Step 6 - Create a production build

```bash
npm run build
```

The production files are generated in the `dist` directory.

### Step 7 - Preview the production build

```bash
npm run preview
```

Open the preview URL displayed in the terminal.

## 6. Environment Variables

| Variable | Description | Required |
|---|---|---|
| VITE_WEATHER_API_KEY | OpenWeatherMap API key used to retrieve current weather information | Yes |

The `.env.example` file contains the required environment variable name without a real API key.

Local environment files are excluded from Git version control.

Vite frontend environment variables are accessible in the browser. Environment files prevent accidental Git exposure but do not make frontend API keys private.

## 7. Application Architecture

The application follows a component-based frontend architecture.

| Component | Responsibility |
|---|---|
| App | Renders the main weather application |
| WeatherApp | Manages weather information and the last updated timestamp |
| SearchBox | Handles city input, validation, API requests, loading, empty and error states |
| InfoBox | Displays weather information, images, icons and temperature conversion |
| ButtonTest | Demonstrates Material UI buttons and icons as a learning exercise |

### Data Flow

```text
App
 |
WeatherApp
 |
 +-- SearchBox
 |     |
 |     +-- OpenWeatherMap API
 |     |
 |     +-- Weather update callback
 |
 +-- InfoBox
 |
 +-- Last Updated Timestamp
```

Weather information is managed through React state in WeatherApp. SearchBox retrieves weather data and sends it to the parent component using a callback. WeatherApp passes the information to InfoBox through props.

### Project Structure

```text
sapphireiq-weather-app/
|-- .gitignore
|-- README.md
|-- screenshots/
|-- weather-app/
    |-- .env.example
    |-- .gitignore
    |-- .oxlintrc.json
    |-- index.html
    |-- package.json
    |-- package-lock.json
    |-- vercel.json
    |-- vite.config.js
    |-- public/
    |   |-- favicon.svg
    |-- src/
        |-- App.jsx
        |-- App.css
        |-- index.css
        |-- main.jsx
        |-- components/
            |-- ButtonTest.jsx
            |-- SearchBox.jsx
            |-- InfoBox.jsx
            |-- WeatherApp.jsx
```

## 8. Tests

### Code Quality

Run the lint command from the `weather-app` directory:

```bash
npm run lint
```

### Production Build Verification

```bash
npm run build
```

### Manual Functional Testing

The following scenarios are used to verify application behaviour:

| Test Scenario | Expected Behaviour |
|---|---|
| Initial application load | Hyderabad weather information appears |
| Valid city search | Weather information for the requested city appears |
| Invalid city search | City not found error message appears |
| Empty city input | Required input validation appears |
| Single-character input | Minimum length validation appears |
| API request in progress | Loading indicators appear |
| Empty API response | Informational no-results message appears |
| Missing API key | Configuration error appears |
| Invalid API key | Authentication error appears |
| API rate limit | Rate-limit error message appears |
| Server failure | Server unavailable message appears |
| Network failure | Connection error message appears |
| New city search | Previous weather information is cleared |
| Successful API response | Weather information and timestamp appear |
| Temperature unit switch | Celsius and Fahrenheit values are displayed |
| Freezing temperature | Snowy weather visuals appear |
| Mobile viewport | Responsive layout is displayed |
| Desktop viewport | Weather dashboard is displayed correctly |

Testing is performed through manual browser verification, lint checks and production build checks. No automated unit or integration test suite is included.

## 9. Known Limitations

- The application provides current weather information rather than hourly or multi-day forecasts.
- Weather information depends on OpenWeatherMap API availability and request limits.
- An internet connection is required to retrieve current weather information.
- Weather images depend on external Unsplash image URLs.
- The frontend API key is accessible through browser requests.
- Temperature unit selection resets when the weather card is recreated during a new search.
- The application is frontend-only and does not include authentication, a database or a custom backend.
- Automated unit and integration tests are not included.

## 10. Deployment

The application is deployed on Vercel.

- Live application: https://sapphireiq-weather-app.vercel.app/
- Hosting platform: Vercel
- Framework: React and Vite
- Root directory: `weather-app`
- Install command: `npm install`
- Build command: `npm run build`
- Output directory: `dist`

The required `VITE_WEATHER_API_KEY` environment variable must be configured in the Vercel project settings.

The `vercel.json` configuration provides SPA fallback support.

## 11. Learning Outcomes

- React functional components and hooks
- State management and state lifting
- Props and callback functions
- Controlled components and form validation
- REST API integration
- Asynchronous JavaScript
- Material UI components and icons
- Conditional rendering
- Loading, empty and error state management
- Responsive web design
- Environment variable configuration
- Git and GitHub version control
- Frontend production builds and deployment

## 12. Author

**Kaipa Venkata Raja Vardhan Reddy**

B.Tech - Computer Science and Engineering

Frontend Development Intern - SapphireIQ

GitHub: https://github.com/rajavardhankaipa3

## 13. Acknowledgements

- SapphireIQ - Internship project guidance
- OpenWeatherMap - Current weather API
- React - Frontend development
- Material UI - UI components and icons
- Unsplash - Weather images
- Vercel - Frontend hosting