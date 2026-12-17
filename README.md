# Weather Application

A responsive weather application developed using React, Material UI and the OpenWeatherMap API as part of the SapphireIQ Frontend Development Internship.

The application allows users to search for cities and view current weather information through a simple, responsive and user-friendly interface.

## Features

- Current weather information using OpenWeatherMap API
- City-based weather search
- Default weather information for Hyderabad
- Real-time input validation
- Current, minimum and maximum temperatures
- Humidity and feels-like temperature
- Weather description and wind speed
- Country information
- Dynamic weather images and icons
- Temperature-based color indicators
- Celsius and Fahrenheit conversion
- Last updated timestamp
- Loading indicators
- API error handling
- Responsive desktop and mobile layouts

## Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Application structure |
| CSS3 | Styling and layout |
| JavaScript | Application logic |
| React | Component-based frontend development |
| Material UI | User interface components |
| Vite | Development and production build |
| OpenWeatherMap API | Weather data |
| Git and GitHub | Version control |

## Application Architecture

The application follows a component-based architecture.

- **App:** Main application entry component.
- **WeatherApp:** Manages weather information and the last updated timestamp.
- **SearchBox:** Handles city input, validation, API requests and error handling.
- **InfoBox:** Displays weather information, dynamic images, icons and temperature conversion.
- **ButtonTest:** Demonstrates Material UI buttons and icons.

Weather data is managed through React state, passed to child components using props and updated through callback functions.

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/rajavardhankaipa3/SapphireIQ-Weather-App.git
```

### 2. Navigate to the application directory

```bash
cd SapphireIQ-Weather-App/weather-app
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env.local` file inside the `weather-app` directory.

```env
VITE_WEATHER_API_KEY=your_openweathermap_api_key
```

Obtain an API key from https://openweathermap.org/api.

The local environment file is excluded from Git version control. Vite frontend environment variables are accessible in the browser and should not be treated as private secrets.

### 5. Start the development server

```bash
npm run dev
```

Open http://localhost:5173 in your browser.

## Production Build

```bash
npm run build
```

To preview the production build:

```bash
npm run preview
```

## Code Quality

Run the lint command:

```bash
npm run lint
```

## Testing

The application has been tested for:

- Valid and invalid city searches
- Empty and single-character input validation
- API error handling
- Network connection failures
- Dynamic weather conditions
- Temperature conversion
- Responsive layouts
- Production build functionality

## Deployment

Deployment is planned using Vercel.

## Learning Outcomes

- React functional components and hooks
- State management and props
- Callback functions
- REST API integration
- Asynchronous JavaScript
- Form handling and validation
- Material UI components
- Conditional rendering
- Responsive web design
- Environment variable configuration
- Git and GitHub version control

## Author

**Kaipa Venkata Raja Vardhan Reddy**

B.Tech – Computer Science and Engineering

Frontend Development Intern – SapphireIQ

GitHub: https://github.com/rajavardhankaipa3

## Acknowledgements

- SapphireIQ – Internship project guidance
- OpenWeatherMap – Weather API
- Material UI – UI components and icons
- Unsplash – Weather images