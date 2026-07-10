const API_KEY = 'a13dd22199a28dab212ab84c591c5f8a'

const weatherInfo = document.getElementById("weatherInfo");
const errorMessage = document.getElementById('errorMessage');
let cityInput = document.getElementById("cityInput");
const searchButton = document.getElementById("searchButton");

async function getWeatherData(city) {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;

    try {
    const response = await fetch(url);
    const data = await response.json();
    return data;
    }catch(error) {
        throw error;
    }
}


let refreshTimer;


async function updateWeather(){
    const city = cityInput.value;
    if (!city) {
        displayError('city name cannot be empty!!!');
        return;
    }

    try {
        const {name , sys , main , weather ,wind , cod} = await getWeatherData(city);
        if (cod === '404') {
        displayError('Enter a valid city!!!');
    } 

                weatherInfo.innerHTML =`
                <h2>${name}, ${sys.country}</h2>
                <p>Temperature${main.temp}</p>
                <p>Weather: ${weather[0].description}</p>
                <p>Humidity: ${main.humidity}%</p>
                <p>Wind Speed: ${wind.speed} m/s</p>
                `
                weatherInfo.classList.remove('hidden');
                clearTimeout(refreshTimer);
                refreshTimer = setTimeout(updateWeather, 2 * 60 * 1000);

    }catch (error) {
        displayError('Server error: something went wrong on apps side');
    }
}


searchButton.addEventListener('click', updateWeather);
cityInput.addEventListener('keypress', (event) => {
  if (event.key === 'Enter') {
    updateWeather();
  }
});

