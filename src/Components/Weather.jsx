import React, { useRef, useState } from 'react'
import { useEffect } from 'react';
import '../index.css';
import searchIcon from '../assets/search.png'
import humidityIcon from '../assets/humidity.png'
import clearIcon from '../assets/clear.png'
import cloudIcon from '../assets/cloud.png'
import drizzleIcon from '../assets/drizzle.png'
import rainIcon from '../assets/rain.png'
import snowIcon from '../assets/snow.png'
import windIcon from '../assets/wind.png'

import './weather.css';

const Weather = () => {

    const inputRef=useRef()
    const [weatherData, setWeatherData] = useState(false);

    
    const allIcons = {
        "01d":clearIcon,
        "01n":clearIcon,
        "02d":cloudIcon,
        "02n":cloudIcon,
        "03d":cloudIcon,
        "03n":cloudIcon,
        "04d":drizzleIcon,
        "04n":drizzleIcon,
        "09d":rainIcon,
        "09n":rainIcon,
        "10d":rainIcon,
        "10n":rainIcon,
        "13d":snowIcon,
        "13n":snowIcon
    }

    const search = async(city)=>{

        if(city==="")
        {
            alert('Enter city name')
            return;
        }
        try{
             const URL =`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${import.meta.env.VITE_APP_ID}`;

             const response = await fetch(URL);
             const data = await response.json();
             console.log(data)
             const icon= allIcons[data.weather[0].icon] || clearIcon;
             setWeatherData({
                humidity: data.main.humidity,
                windSpeed:data.wind.speed,
                temperature:Math.floor(data.main.temp),
                location:data.name,
                icon:icon
             })
        }catch(error){ 
            setWeatherData(error)
            console.error('Error in fetching another data.')
         }
    }
    useEffect(()=>{
        search('Delhi')
    },[])
    console.log("API Key:", import.meta.env.VITE_APP_ID);



  return (
    <div className='weather'>
      <div className='search-bar'>
        <input  ref={inputRef} type='text' placeholder='Search'/>
        <img src={searchIcon} alt='' onClick={()=>search(inputRef.current.value)}/>
      </div>
       {weatherData?<>
       <img src={weatherData.icon} alt='' className='weather-icon'/>
      <p className='temprature'>{weatherData.temperature}&deg;C</p>
      <p className='location'>{weatherData.location}</p>

      {/* Weather Data Section */}
      <div className='weather-data'> 

        <div className='col'>
          <img src={humidityIcon} alt="" />
          <div>
            <p>{weatherData.humidity} %</p>
            <span>Humidity</span>
          </div>
        </div>

        <div className='col'>
          <img src={windIcon} alt="" />
          <div>
            <p>{weatherData.windSpeed} Km/h</p>
            <span>Wind Speed</span>
          </div>
        </div>

      </div></>:<></>
      }
      
    </div>
  )
}

export default Weather;
