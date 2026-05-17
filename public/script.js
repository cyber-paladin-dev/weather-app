const searchElement = document.querySelector("[data-city-search]");
const searchBox = new google.maps.places.SearchBox(searchElement);
searchBox.addListener("places_changed", () => {
  const place = searchBox.getPlaces()[0];
  if (place == null) return;
  const latitude = place.geometry.location.lat();
  const longitude = place.geometry.location.lng();
  fetch("/weather", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      latitude: latitude,
      longitude: longitude,
    }),
  })
    .then((response) => response.json())
    .then((data) => {
      console.log("Data is " + JSON.stringify(data));
      setWeatherData(data, place.formatted_address);
    });
});

const locationElement = document.querySelector("[data-location]");
const statusElement = document.querySelector("[data-status]");
const temperatureElement = document.querySelector("[data-temperature]");
const precipitationElement = document.querySelector("[data-precipitation]");
const windElement = document.querySelector("[data-wind]");
const canvas = document.querySelector("#icon");
const ctx = canvas.getContext("2d");

function setWeatherData(data, place) {
  locationElement.textContent = place;
  statusElement.textContent = data.condition.text;
  temperatureElement.textContent = data.temp_c + "°C";
  precipitationElement.textContent = "Precipitation: " + data.precip_mm + "mm";
  windElement.textContent = "Wind: " + data.wind_kph + "kph";

  const iconUrl = "https:" + data.condition.icon;
  const img = new Image();
  img.src = iconUrl;
  img.onload = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
  };
}
