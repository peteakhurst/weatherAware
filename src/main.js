import './style.css'

document.querySelector('#app').innerHTML = `

<header class="container mx-auto max-h-10 py-10">
  <nav class="flex flex-row justify-between">
    <p>WeatherAware</p>
    <ul class="flex flex-row gap-2">
        <li><a href="#">Home</a></li>
        <li><a href="#">Work</a></li>
        <li><a href="#">About</a></li>
    </ul>
  </nav>
</header>

<div class="container mx-auto">
    <div class="max-h-full">
    <div class="weather">
      <h2> &mdash; &deg;C </h2>
      <p>&mdash;</p>
    </div>
      <img src="/photo.jpg" alt="photo" class="h-screen object-cover object-center w-full">
    </div>
  </div>
`

document.querySelector('#app')

const panel = document.querySelector('div.weather');
const temp = panel.querySelector('h2');
const weather = panel.querySelector('p');

const body = document.querySelector('body');

const codeToWeather = (code) => {
  switch (code) {
    case 0:
      return 'Clear Skies'     
      
    case 1: 
      return 'Mainly Clear'
      
    case 2: 
      return 'Cloudy'
      
    case 3: 
      return 'Overcast'
      
    case 51: 
      return 'Drizzling'
    default: 
      return 'Unknown'
      
  }
}

const codeToClass = (code) => {
  switch (code) {
    case 0:
    case 1:   
      return "clear"
      break;
    case 2:
    case 3: 
      return 'cloud'
    default:
      return ''
      break;
  }
}

const grab = async () => {
 const request = await fetch(
 "https://api.open-meteo.com/v1/forecast?latitude=-37.814&longitude=144.9633&current=temperature_2m,precipitation,weather_code,wind_speed_10m&forecast_days=1")

  const response = await request.json()

  temp.innerHTML = `${response.current.temperature_2m}${response.current_units.temperature_2m}`
  weather.innerHTML = codeToWeather(response.current.weather_code);

  body.classList.add(codeToClass(response.current.weather_code))
}

grab()
