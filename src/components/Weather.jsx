import Search from "./Search";
import { useState, useEffect } from "react";

const Weather = () => {
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [weatherData, setWeatherData] = useState(null);

  async function fetchWeatherData(param) {
    setLoading(true);
    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${search}&appid=${import.meta.env.VITE_OPENWEATHERMAP_API_KEY}`,
      );
      const data = await response.json();
      setWeatherData(data);
      if (data) {
        setWeatherData(data);
        setLoading(false);
      }
    } catch (error) {
      setLoading(false);
      console.error("Error fetching weather data:", error);
    }
  }

  function handleSearch() {
    fetchWeatherData(search);
  }

  function getCurrentDate() {
    const date = new Date();
    const options = {
      weekday: "long",
      month: "long",
      day: "numeric",
      year: "numeric",
    };
    return date.toLocaleDateString(undefined, options);
  }

  useEffect(() => {
    fetchWeatherData("New York");
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-400 to-indigo-700 p-4">
      <div className="w-full max-w-md bg-white/10 backdrop-blur-lg rounded-2xl shadow-xl p-6 text-white">
        <Search
          search={search}
          setSearch={setSearch}
          handleSearch={handleSearch}
        />

        {loading ? (
          <div className="text-center text-lg mt-6 animate-pulse">
            Loading...
          </div>
        ) : (
          <div className="mt-6 space-y-4 text-center">
            <div>
              <h2 className="text-2xl font-bold">
                {weatherData?.name},{" "}
                <span className="font-medium">{weatherData?.sys?.country}</span>
              </h2>
            </div>

            <div>
              <span className="text-sm text-white/80">{getCurrentDate()}</span>
            </div>

            <div className="text-5xl font-extrabold">
              {weatherData?.main?.temp}°C
            </div>

            <p className="capitalize text-white/90">
              {weatherData && weatherData.weather && weatherData.weather[0]
                ? weatherData.weather[0].description
                : "No weather description available"}
            </p>

            <div className="grid grid-cols-2 gap-4 mt-6 text-sm">
              <div className="bg-white/10 p-3 rounded-xl">
                <p>Wind Speed</p>
                <p className="font-semibold">{weatherData?.wind?.speed} m/s</p>
              </div>

              <div className="bg-white/10 p-3 rounded-xl">
                <p>Humidity</p>
                <p className="font-semibold">{weatherData?.main?.humidity}%</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Weather;
