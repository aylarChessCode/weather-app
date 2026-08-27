import React from "react";
import { useState } from "react";

const App = () => {
  const [city, setCity] = useState("Ashgabat");
  const [weather, setWeather] = useState<any>(null);
  const [errorMsg, setErrorMsg] = useState("");

  async function fetchWeather() {
    const apiKey = import.meta.env.VITE_WEATHER_API_KEY;
    const url = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}`;
    const response = await fetch(url);
    const data = await response.json();

    if (data.error) {
      setErrorMsg("Shaher tapylmady");
      setWeather(null);
    } else {
      setWeather(data);
      setErrorMsg("");
    }
  }
  return (
    <div className="flex items-center justify-center ">
      <div className="bg-blue-500 w-[32%] gap-4 h-auto   rounded-2xl shadow-md p-4 ">
        <input
          placeholder="Shaher ady"
          className="text-white text-2xl border border-white  outline-none rounded-lg border-2"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
        <button
          className="text-2xl  bg-white text-blue-600 px-1 rounded-lg border-2"
          onClick={fetchWeather}
        >
          Gozle
        </button>

        {weather && (
          <div className="bg-white  m-12  	rounded-lg px-6 py-2 shadow-xl text-blue-500">
            <h1 className="text-2xl font-bold text-center ">Howa Maglumaty</h1>
            <img
              src={weather.current.condition.icon}
              alt={weather.current.condition.text}
              className="mx-auto w-20 h-20"
            />
            <p className="text-lg text-center">
              {weather.location.name} -
              <span className="text-2xl font-bold">
                {weather.current.temp_c} °C
              </span>
            </p>
          </div>
        )}

        {errorMsg && (
          <div className="bg-red-500 rounded">
            <p className="text-white text-center mt-4 p-2 font-medium">{errorMsg}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default App;
