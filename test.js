const cityinput = document.querySelector('.city-input');
const searchbtn = document.querySelector('.search-btn');

const notFoundSection = document.querySelector('.not-found');
const searchCitySection = document.querySelector('.search-city');
const weatherInfoSection = document.querySelector('.weather-info');

const countryTxt = document.querySelector('.country-txt');
const tempTxt = document.querySelector('.temp-txt');
const conditionTxt = document.querySelector('.condition-txt');
const humidityValueTxt = document.querySelector('.humidity-value-txt');
const windValueTxt = document.querySelector('.wind-value-txt');
const weatherSummrayImg = document.querySelector('.weather-summray-img');
const currentDataTxt = document.querySelector('.current-data-txt');

const apikey = 'f003420bf991127e53306921e20dc05a';  // Note: For security, consider moving this to a server-side proxy to avoid exposing the key.

searchbtn.addEventListener('click', () => {
    if (cityinput.value.trim() !== '') {
        updateWeatherInfo(cityinput.value);
        cityinput.value = '';
        cityinput.blur();
    }
});

cityinput.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' && cityinput.value.trim() !== '') {
        updateWeatherInfo(cityinput.value);
        cityinput.value = '';
        cityinput.blur();
    }
});

async function getFetchData(endPoint, city) {
    const apiUrl = `https://api.openweathermap.org/data/2.5/${endPoint}?q=${city}&appid=${apikey}&units=metric`;
    const response = await fetch(apiUrl);
    return response.json();
}

async function updateWeatherInfo(city) {
    const weatherData = await getFetchData('weather', city);

    if (weatherData.cod != 200) {
        showDisplaySection(notFoundSection);
        return;
    }

    console.log(weatherData);

    // Fixed destructuring: 'name' is the city, country is in sys.country
    const {
        name: cityName,
        sys: { country },
        main: { temp, humidity },
        weather: [{ id, main }],
        wind: { speed }
    } = weatherData;

    countryTxt.textContent = country;  // Now correctly shows country code (e.g., 'GB')
    tempTxt.textContent = `${Math.round(temp)} °C`;
    conditionTxt.textContent = main;
    humidityValueTxt.textContent = humidity + '%';
    windValueTxt.textContent = speed + ' M/s';

    // Removed redundant date assignment; using getCurrentDate() only
    currentDataTxt.textContent = getCurrentDate();

    weatherSummrayImg.src = getWeatherIcon(id);
    
    // Fixed: Pass city to updateForecastsInfo
    await updateForecastsInfo(city);

    showDisplaySection(weatherInfoSection);
}

async function updateForecastsInfo(city) {
    const forecastData = await getFetchData('forecast', city);
    console.log(forecastData);
    // Note: This function is now functional but minimal. If you want to display forecasts,
    // add code here to process forecastData.list (e.g., loop through and update DOM elements).
    // For now, it just fetches and logs to avoid errors.
}

function getWeatherIcon(id) {
    if (id <= 232) return "assets/weather/thunderstorm.svg";
    if (id <= 321) return "assets/weather/drizzle.svg";
    if (id <= 531) return "assets/weather/rain.svg";
    if (id <= 622) return "assets/weather/snow.svg";
    if (id <= 781) return "assets/weather/atmosphere.svg";
    if (id <= 800) return "assets/weather/clear.svg";
    return "assets/weather/clouds.svg";
}

function getCurrentDate() {
    const currentDate = new Date();
    const options = {
        weekday: 'short',
        day: '2-digit',
        month: 'short',
    };
    return currentDate.toLocaleDateString('en-GB', options);
}

function showDisplaySection(section) {
    [weatherInfoSection, searchCitySection, notFoundSection]
        .forEach(sec => sec.style.display = 'none');
    section.style.display = 'flex';
}
