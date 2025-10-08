# Pittsburgh Picnic Planner API server

## How to use

Ensure that you're running the latest stable version of Node (mine is v22.20.0):

```bash
node -v
```

Clone or download this repo and then run from its root folder:

```bash
npm install
node server.js
```

Visit http://localhost:3000 and http://localhost:3000/history to make sure those endpoints are returning a JSON response.

## Caching logic

While more sophisticated caching strategies can be implemented down the line, I opted to start with this one in the interest of time:

Cache-Control header is sent by the server to tell browsers how long to cache the response locally. Since Open-Meteo's forecast data refreshes frequently, current forecast is cached for 30 minutes, while the historical one is cached for 12 hours (this can be much longer).

You can confirm that the frontend app is reading responses from disk cache by refreshing the page while monitoring the Network tab of your browser's Dev Tools.

## Picnic probability logic

Temperature (60-85 degree range), humidity index (matching highest comfortable temperature number at 85%), and precepitation probability (25%) are all based on my personal comfort level for ideal weather. Base wind speed value (15 mph) is based on what constitutes comfortable wind conditions for kicking in the NFL. Fair weather is just adding or subtracting ``5`` to each number where it makes sense to add some variance. Poor weather falls into extremes outside the aforementioned probabilities.

The exact picnic weather formula I concocted can be found in ``utils.js``