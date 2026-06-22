const search = document.querySelector(".search-btn");
const submit_search = document.querySelector(".city_btn");
const tempEl = document.querySelector(".temperture");
const weatherEl = document.querySelector(".wheather");
const humidityEl = document.querySelector(".humidity");
const loader = document.querySelector(".loader");
const iconEl = document.querySelector(".weather-icon");
const API_KEY = "74c3b2da142cf25d0a5ddbbb96d70d75";

function searchCity() {

    const cityName = search.value;

    if (cityName === '') {
        alert("please enter the name of city");
        return;
    }

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&units=metric&appid=${API_KEY}`;


    /////////////////////
    loader.classList.remove("hidden");

    tempEl.textContent = "";
    weatherEl.textContent = "";
    humidityEl.textContent = "";

    //////////////////////////


    fetch(url)
        .then(response => response.json())
        .then(data => {
            if (data.cod !== 200) {
                loader.classList.add("hidden");
                alert("City not found!");
                return;
            }   


            const main = data.weather[0].main.toLowerCase();
            if (main.includes("clear")) {
                iconEl.className = "weather-icon fa-solid fa-sun";
                iconEl.style.color = "#FFD54F";
            }
            else if (main.includes("cloud")) {
                iconEl.className = "weather-icon fa-solid fa-cloud";
                iconEl.style.color = "#CFD8DC";
            }
            else if (main.includes("rain") || main.includes("drizzle")) {
                iconEl.className = "weather-icon fa-solid fa-cloud-rain";
                iconEl.style.color = "#64B5F6";
            }
            else if (main.includes("thunderstorm")) {
                iconEl.className = "weather-icon fa-solid fa-bolt";
                iconEl.style.color = "#FFEB3B";
            }
            else if (main.includes("snow")) {
                iconEl.className = "weather-icon fa-solid fa-snowflake";
                iconEl.style.color = "#E1F5FE";
            }
            else {
                iconEl.className = "weather-icon fa-solid fa-smog";
                iconEl.style.color = "#B0BEC5";
            }


            tempEl.textContent = `🌡️ Temp: ${data.main.temp}°C`;
            humidityEl.textContent = `💧 Humidity: ${data.main.humidity}%`;
            weatherEl.textContent = `☁️ Weather: ${data.weather[0].description}`;

            loader.classList.add("hidden");

        }).catch(error => {
            alert("Network Error");
            loader.classList.add("hidden");
        });




    search.value = "";
}
search.addEventListener("keydown", function (e) {
    if (e.key === "Enter") {
        searchCity();
    }
});

submit_search.addEventListener("click", searchCity);

