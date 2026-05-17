# Weather App

A simple Express weather app that lets a user search for a place with Google
Places autocomplete and displays the current weather for that location.

## Features

- Google Places-powered city/location search.
- Current weather lookup by latitude and longitude through WeatherAPI.
- Displays condition, temperature, precipitation, wind speed, and the weather
  condition icon.
- Keeps the WeatherAPI key on the server by proxying browser requests through
  `POST /weather`.

## Requirements

- Node.js
- npm
- A WeatherAPI API key
- A Google Maps JavaScript API key with the Places library enabled

## Setup

Install dependencies:

```bash
npm install
```

Create a `.env` file in the project root:

```bash
WEATHER_API_KEY=your_weatherapi_key
PORT=3000
```

Update the Google Maps script tag in `public/index.html` by replacing
`{API_KEY}` with your Google Maps JavaScript API key:

```html
<script
    defer
    src="https://maps.googleapis.com/maps/api/js?key=your_google_maps_key&libraries=places"
></script>
```

The API key placeholder is intentional so a real Google Maps key is not checked
into the repository.

## Running Locally

Start the development server:

```bash
npm run devStart
```

Then open:

```text
http://localhost:3000
```

If `PORT` is set in `.env`, use that port instead.

## How It Works

The frontend in `public/script.js` listens for a selected Google Places result,
extracts its latitude and longitude, and sends them to the server:

```http
POST /weather
```

The Express server in `server.js` calls WeatherAPI's current weather endpoint
with the server-side `WEATHER_API_KEY`, then returns the current weather payload
to the browser. Static files are served from the `public` directory.

## Project Structure

```text
.
├── public/
│   ├── index.html
│   ├── script.js
│   └── style.css
├── server.js
├── package.json
└── README.md
```
