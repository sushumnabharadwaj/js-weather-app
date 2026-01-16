const API_KEY = "da320f04d291dbc866256365d4fe8fe5"; // Replace with your real key
const searchBtn = document.getElementById('search-btn');

searchBtn.addEventListener('click', async () => {
    const city = document.getElementById('city-input').value;
    if (!city) return alert("Please enter a city");

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;

    try {
        const response = await fetch(url);
        const data = await response.json();

        if (data.cod === "404") {
            alert("City not found");
        } else {
            document.getElementById('city-name').innerText = data.name;
            document.getElementById('temp').innerText = `${Math.round(data.main.temp)}°C`;
            document.getElementById('desc').innerText = data.weather[0].description;
            document.getElementById('weather-result').style.display = 'block';
        }
    } catch (error) {
        console.error("Error fetching weather:", error);
    }
});