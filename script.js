const searchBtn = document.querySelector("#search-btn");
const inputfield = document.querySelector("#inputfield");
const cityName = document.querySelector("#cityName");
const temp = document.querySelector("#cityTemp");
const cityTime = document.querySelector("#cityTime");
const body = document.querySelector("body");
const weatherIcon = document.querySelector("#icon");
const card = document.querySelector("#card");

//add even listener to input field to ge value on change for fetching data
// Optional: log value when it changes (can be removed)
inputfield.addEventListener("change", () => {
  console.log("input:", inputfield.value);
});

// fetching weather data from api
async function getWeather(cityname) {
  try {
    const resp = await fetch(
      `https://api.weatherapi.com/v1/current.json?key=651a00ba08ce44dda4252554251511&q=${encodeURIComponent(
        cityname
      )}&aqi=yes`
    );
    const data = await resp.json();
    if (data && data.error) {
      throw new Error(data.error.message || "API error");
    }
    return data;
  } catch (err) {
    throw err;
  }
}

// adding event listener to button to fetch data on click

searchBtn.addEventListener("click", async (e) => {
  const value = inputfield.value.trim();
  if (!value) {
    cityName.textContent = "Please enter a city name";
    return;
  }

  try {
    const weatherdata = await getWeather(value);
    console.log(weatherdata);
    cityName.textContent = `${weatherdata.location.name}, ${weatherdata.location.country}`;
    cityTime.textContent = `${weatherdata.location.localtime}`;
    temp.textContent = `${weatherdata.current.temp_c}°C`;
    let icon = weatherdata.current.condition.icon || "";
    if (icon.startsWith("//")) icon = "https:" + icon;
    weatherIcon.src = icon;
    const temperature = weatherdata.current.temp_c;
    if (temperature <= 10) {
      card.style.backgroundColor = "rgba(116, 185, 255, 0.2)";
      card.style.color = "white";
    } else if (temperature > 10) {
      card.style.backgroundColor = "rgba(85, 239, 196, 0.2)";
      card.style.color = "white";
    } else if (temperature > 25) {
      card.style.backgroundColor = "rgba(85, 239, 196, 0.2)";
      card.style.color = "white";
    } else if (temperature > 35) {
      card.style.backgroundColor = '"rgba(255, 234, 167, 0.2)';
      card.style.color = "white";
    } else {
      card.style.backgroundColor = "rgba(255, 118, 117, 0.2)";
      card.style.color = "white";
    }

    localStorage.setItem("city", value);
    localStorage.setItem("weatherdata", JSON.stringify(weatherdata));
  } catch (err) {
    console.error(err);
    cityName.textContent = "City not found";
    cityTime.textContent = "";
    temp.textContent = "";
    weatherIcon.src = "img2.png";
  }
});
// allow Enter key to trigger search
inputfield.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    searchBtn.click();
  }
});
//color change based on temperature

// on window load chech if data is present in local storage on load and display it
// and preserve data on reload
window.addEventListener("load", () => {
  const city = localStorage.getItem("city");
  const weatherinfo = localStorage.getItem("weatherdata");
  if (city && weatherinfo) {
    try {
      const data = JSON.parse(weatherinfo);
      inputfield.value = city;
      cityName.textContent = `${data.location.name}, ${data.location.country}`;
      cityTime.textContent = `${data.location.localtime}`;
      temp.textContent = `${data.current.temp_c}°C`;
      let icon = data.current.condition.icon || "";
      if (icon.startsWith("//")) icon = "https:" + icon;
      weatherIcon.src = icon;
    } catch (err) {
      console.error("Error parsing stored weather data", err);
      localStorage.removeItem("weatherdata");
    }
  }
});
