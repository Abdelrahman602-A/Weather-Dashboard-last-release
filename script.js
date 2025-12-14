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
const forecastitemscontainer = document.querySelector('.forecast-items-container');

const apikey = 'f003420bf991127e53306921e20dc05a';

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

// function getWeatherIcon (id){

//     console.log(id)
// }
async function updateWeatherInfo(city) {
    const weatherData = await getFetchData('weather', city);

    if (weatherData.cod != 200) {
        showDisplaySection(notFoundSection);
        return;
    }

    console.log(weatherData);

    const {
        name: country,
        main: { temp, humidity },
        weather: [{ id, main }],
        wind: { speed }
    } = weatherData;

    countryTxt.textContent = country;
    tempTxt.textContent = `${Math.round(temp)} °c`;
    conditionTxt.textContent = main;
    humidityValueTxt.textContent = humidity + '%';
    windValueTxt.textContent = speed + ' M/s';

    currentDataTxt.textContent = new Date().toDateString();

    currentDataTxt.textContent = getCurrentDate()
    // console.log(getCurrentDate())

    weatherSummrayImg.src = getWeatherIcon(id);
    await updateForecastsInfo(city)

    showDisplaySection(weatherInfoSection);
}

async function updateForecastsInfo(city){
    const forecastData = await getFetchData('forecast', city)
    const timeTaken ='12:00:00'
    const todayDate = new Date().toISOString().split('T')[0]
    forecastitemscontainer.innerHTML = ''
    forecastData.list.forEach(forecastWeather => {
        if(forecastWeather.dt_txt.includes(timeTaken) && !forecastWeather.dt_txt.includes(todayDate) ){
            // console.log(forecastWeather)
            updateForecastsItem(forecastWeather)
        }
    })
    // console.log(todayDate)
    // console.log(forecastData)
}

function updateForecastsItem(weatherData){
console.log(weatherData)
const{
    dt_txt: date,
    weather: [{ id }],
    main:{ temp }

}= weatherData


const dateTaken = new Date (date)
const dateOption = {
    day : '2-digit',
    month: 'short'
}
const dateResult =  dateTaken.toLocaleDateString('en-US', dateOption)

const forecastItem = `
   <div class="forecast-items">
      <h5 class="forecast-items-date regular-txt">${dateResult}</h5>
      <img src="${getWeatherIcon(id)}" class="forecast-items-img">
      <h5 class="forecast-items-temp">${Math.round(temp)}°c</h5>
   </div>
`


forecastitemscontainer.insertAdjacentHTML('beforeend', forecastItem)
}

function getWeatherIcon(id) {
    if (id <=232) return "assets/weather/thunderstorm.svg";
    if (id <=321) return "assets/weather/drizzle.svg";
    if (id <=531) return "assets/weather/rain.svg";
    if (id <=622) return "assets/weather/snow.svg";
    if (id <=781) return "assets/weather/atmosphere.svg";
    if (id <=800) return "assets/weather/clear.svg";
    return "assets/weather/clouds.svg";
}


function getCurrentDate(){
const currentDate = new Date()
const options = {
    weekday :'short',
    day :'2-digit',
    month : 'short'
}
return currentDate.toLocaleDateString('en-GB',options)
// console.log(currentDate)
}

function showDisplaySection(section) {
    [weatherInfoSection, searchCitySection, notFoundSection]
        .forEach(sec => sec.style.display = 'none');

    section.style.display = 'flex';
}
