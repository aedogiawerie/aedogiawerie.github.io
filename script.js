document.addEventListener("DOMContentLoaded", function () {

    const form = document.getElementById("nameForm");
    const welcomeMessage = document.getElementById("welcomeMessage");
    const lastVisitDisplay = document.getElementById("lastVisit");

    const weatherCodes = {
        0: "Clear Sky",
        1: "Mainly Clear",
        2: "Partly Cloudy",
        3: "Overcast",
        45: "Fog",
        48: "Depositing Rime Fog",
        51: "Light Drizzle",
        61: "Light Rain",
	66: "Freezing Rain",
	71: "Snow",
        80: "Rain Showers",
        95: "Thunderstorm"
    };

    function getESTTime() {
        const options = {
            timeZone: "America/New_York",
            hour: "numeric",
            minute: "numeric",
            second: "numeric",
            hour12: true
        };

        const dateOptions = {
            timeZone: "America/New_York",
            year: "numeric",
            month: "2-digit",
            day: "2-digit"
        };

        const now = new Date();
        const time = now.toLocaleTimeString("en-US", options);
        const date = now.toLocaleDateString("en-US", dateOptions);

        return { time, date };
    }

    function getGreeting(hour) {
        if (hour < 12) return "Good Morning";
        if (hour < 18) return "Good Afternoon";
        return "Good Evening";
    }

    async function fetchWeather() {
        const url = "https://api.open-meteo.com/v1/forecast?latitude=42.3314&longitude=-83.0458&current_weather=true";

        try {
            const response = await fetch(url);
            const data = await response.json();
            const code = data.current_weather.weathercode;
            return weatherCodes[code] || "Unknown weather";
        } catch (error) {
            return "Weather unavailable";
        }
    }

    async function updateWelcome() {
        const name = localStorage.getItem("username");
        const { time, date } = getESTTime();
        const hour = new Date().toLocaleString("en-US", { timeZone: "America/New_York", hour: "numeric", hour12: false });
        const greeting = getGreeting(parseInt(hour));
        const weather = await fetchWeather();

        welcomeMessage.textContent =
            `${greeting}, ${name}! Today is ${date} and the current time is ${time}. 
            The weather in Detroit, Michigan is ${weather}.`;
    }

    if (form) {
        form.addEventListener("submit", function (e) {
            e.preventDefault();
            const nameInput = document.getElementById("username").value;
            localStorage.setItem("username", nameInput);
            updateWelcome();
        });
    }

    const lastVisit = localStorage.getItem("lastVisit");
    if (lastVisit) {
        lastVisitDisplay.textContent = "Your last visit was: " + lastVisit;
    }

    const now = new Date().toLocaleString("en-US", { timeZone: "America/New_York" });
    localStorage.setItem("lastVisit", now);

    setInterval(updateWelcome, 1000);
    updateWelcome();
});