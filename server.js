const utils = require('./utils');

const express = require('express');
const cors = require('cors');
const app = express();
const port = 3000;

app.use(cors()); // use cors middleware to enable all cross-origin requests

app.get('/', (req, res) => {
  fetch('https://api.open-meteo.com/v1/forecast?latitude=40.4406&longitude=-79.9959&hourly=temperature_2m,relative_humidity_2m,precipitation_probability,wind_speed_10m&timezone=America%2FNew_York&forecast_days=14&wind_speed_unit=mph&temperature_unit=fahrenheit&precipitation_unit=inch')
    .then(response => response.json())
    .then(data => {
      const date = data.hourly.time;
      const temp = data.hourly.temperature_2m;
      const precip = data.hourly.precipitation_probability;
      const humidity = data.hourly.relative_humidity_2m;
      const wind = data.hourly.wind_speed_10m;
      // combine arrays declared above into new response objects based on array items index
      const responseObjects = date.map((date, index) => ({
        date: date.replace('T', ' at '),
        temp: temp[index],
        precip: precip[index],
        humidity: humidity[index],
        wind: wind[index]
      }));
      // add picnic probability value to immutable response objects in the end response
      const newResponse = responseObjects.map(objects => {
        return { ...objects,
          picnic: utils.getPicnicProbability(objects.temp, objects.precip, objects.humidity, objects.wind)
        };
      });
      res.set('Cache-Control', 'public, max-age=1800'); // tell browsers to cache the response for 30 minutes
      res.json(newResponse);
    })
    .catch(error => {
      console.error('Error:', error);
    });
});

app.get('/history', (req, res) => {
  const today = new Date();
  const day = today.getDate().toString().padStart(2, '0'); // add leading zero to day
  const month = (today.getMonth() + 1).toString().padStart(2, '0'); // add 1 because months are zero-indexed, also add leading zero
  const lastYear = today.getFullYear() - 1;
  const yearAgoToday = `${lastYear}-${month}-${day}`;
  fetch(`https://historical-forecast-api.open-meteo.com/v1/forecast?latitude=40.4406&longitude=-79.9959&start_date=${yearAgoToday}&end_date=${yearAgoToday}&daily=precipitation_sum,temperature_2m_max,wind_speed_10m_max&timezone=America%2FNew_York&wind_speed_unit=mph&temperature_unit=fahrenheit&precipitation_unit=inch`)
    .then(response => response.json())
    .then(data => {
      const date = data.daily.time[0];
      const temp = data.daily.temperature_2m_max[0];
      const precip = data.daily.precipitation_sum[0]; // precipitation amount for the day in inches
      const wind = data.daily.wind_speed_10m_max[0];
      const responseObject = {
        date: date,
        temp: temp,
        precip: precip,
        wind: wind,
        picnic: utils.getHistoricPicnicProbability(temp, precip, wind)
      }
      res.set('Cache-Control', 'public, max-age=43200'); // tell browsers to cache the response for half a day
      res.json(responseObject);
    })
    .catch(error => {
      console.error('Error:', error);
    });
});

app.listen(port, () => {
  console.log(`Picnic Planner API server is running on http://localhost:${port}`);
});