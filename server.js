if (process.env.NODE_ENV !== "production") {
  require("dotenv").config();
}
const WEATHER_API_KEY = process.env.WEATHER_API_KEY;
const PORT = process.env.PORT || 3000;

const express = require("express");
const app = express();
const axios = require("axios");

app.use(express.json());
app.use(express.static("public"));

app.post("/weather", async (req, res) => {
  const url = `https://api.weatherapi.com/v1/current.json?key=${WEATHER_API_KEY}&q=${req.body.latitude},${req.body.longitude}&aqi=yes`;
  console.log("Request body: " + JSON.stringify(req.body));
  axios({
    url: url,
    responseType: "json",
  }).then((response) => res.json(response.data.current));
});

app.listen(PORT, () => {
  console.log("Weather server is running on port " + PORT);
});
