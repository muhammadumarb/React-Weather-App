import React from 'react'
import '../Style/wheather.css'
const WheatherCard = ({tempInfo}) => {
    const{
        temp,name,country
    }=tempInfo
    const date = new Date()

  return (
    <>
      {/* Main Weather */}
        <div className="abu">

          <div className="left">
            <div className="temperature">
              <h1>{temp}</h1>
              <span>C</span>
            </div>

            <h3>Sunny ☀️</h3>

            <div className="location">
              <h4>{name}</h4>
              <p>{country}</p>
            </div>
          </div>

          <div className="right">
            <h2>{date.toLocaleTimeString()}</h2>
            <p>{date.toLocaleDateString()}</p>
          </div>

        </div>

    </>
  )
}

export default WheatherCard