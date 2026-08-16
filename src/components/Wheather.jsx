import React, { useEffect, useState } from 'react'
import '../Style/wheather.css'
import WheatherCard from './WheatherCard'

const Wheather = () => {

  const [searchText, setSearchText] = useState("karachi")
  const [tempInfo, setTempInfo] = useState({})

  const getData = async () => {

    try {

      if (!searchText.trim()) {
        return 
      }

      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${searchText}&appid=63dc9e1d3e44af3d0115ee315a5cb2fd`
      )

      const data = await res.json()

      console.log(data)

      if (!res.ok) {
        console.log(data.message)
        return alert("please Fill Correct city name")
      }

      const { temp, humidity, pressure } = data.main

      const { main: wheathermood, icon } = data.weather[0]

      const { name } = data

      const { speed } = data.wind

      const { country, sunset } = data.sys

      const wheatherDetail = {
        temp,
        humidity,
        pressure,
        wheathermood,
        name,
        speed,
        country,
        sunset,
        icon
      }

      setTempInfo(wheatherDetail)

    } catch (err) {

      console.log(err)

    }
  }

  useEffect(() => {
    getData()
  }, [])

  return (
    <div className="container">

      <div className="container2">

        {/* Search */}

        <div className="input-box">

          <input
            type="text"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            placeholder="Enter your city"
          />

          <button onClick={getData}>
            Search
          </button>

        </div>


        {/* Weather Icon */}

        <div className="logo">

          {tempInfo.icon && (
            <img
              src={`https://openweathermap.org/img/wn/${tempInfo.icon}@2x.png`}
              alt="weather"
            />
          )}

        </div>


        <WheatherCard tempInfo={tempInfo} />
        {/* Weather Details */}

        <div className="footer">

          <div className="weather-info">
            <span>🌅</span>
            <p>{tempInfo.sunset}</p>
            <small>Sunset</small>
          </div>

          <div className="weather-info">
            <span>💧</span>
            <p>{tempInfo.humidity}%</p>
            <small>Humidity</small>
          </div>

          <div className="weather-info">
            <span>🌡️</span>
            <p>{tempInfo.pressure} hPa</p>
            <small>Pressure</small>
          </div>

          <div className="weather-info">
            <span>💨</span>
            <p>{tempInfo.speed} m/s</p>
            <small>Wind Speed</small>
          </div>

        </div>


      </div>

    </div>
  )
}

export default Wheather