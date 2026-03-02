import React, { useContext } from "react";
import "../assets/main.css";
import WeatherDisplay from "../components/WeatherDisplay";
import SearchBar from "../components/SearchBar";
import { WeatherDataContext } from "../context/weatherDataContext";

const Main = () => {
  const { state } = useContext(WeatherDataContext);
  const { weatherData } = state;
  return (
    <>
      <div className="main">
        <br />
        <h1 className="headline">Weather App</h1>
        <SearchBar />
        <br/>
        {state.error ? <h5 style={{color:"#f00"}}>{state.error}</h5> : <WeatherDisplay data={weatherData} />}
      </div>
    </>
  );
};
export default Main;
