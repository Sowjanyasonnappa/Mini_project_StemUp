const getWeather = async () => {
  const city = document.getElementById('inputValue').value;
  const nameval = document.getElementById('name');
  const temp = document.getElementById('temp');
  const desc = document.getElementById('desc');
  const body = document.body;

  if (!city) {
    alert("Please enter a city name");
    return;
  }

  try {
    const res = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=ba875c124d57fb68422e028797169959`);
    const data = await res.json();

    if (res.ok) {
      let temperature = data.main.temp;

      nameval.innerText = `${data.name}`;
      temp.innerText = `${temperature}°C`;
      desc.innerText = `${data.weather[0].main}`;

      nameval.classList.remove('hidden');
      temp.classList.remove('hidden');
      desc.classList.remove('hidden');

      if (temperature > 30) {
        body.style.backgroundImage = "url('https://wallpaperaccess.com/full/535700.jpg')";
      } else if (temperature >= 20 && temperature <= 30) {
        body.style.backgroundImage = "url('https://images.pexels.com/photos/158163/clouds-cloudporn-weather-lookup-158163.jpeg?cs=srgb&dl=clouds-cloudscape-cloudy-158163.jpg&fm=jpg')";
      } else {
        body.style.backgroundImage = "url('https://www.hdwallpapers.in/download/falling_rain_drops_on_pink_water_lily_flower_green_leaves_hd_rain-1920x1080.jpg')";
      }

      body.style.backgroundSize = "cover";
      body.style.backgroundRepeat = "no-repeat";
      body.style.backgroundPosition = "center";
    } else {
      alert("City not found.");
    }
  } catch (error) {
    alert("Error fetching weather data.");
  }
};

document.getElementById('button').addEventListener('click', getWeather);

document.getElementById('modeToggle').addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');
});