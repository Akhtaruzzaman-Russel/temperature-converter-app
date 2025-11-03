import React, { useState } from 'react'
import CelsiusInput from './CelsiusInput'
import FahrenheitInput from './FahrenheitInput';

const TemperatureConverter = () => {

        const [temperature, setTemperature] = useState ({
          celsius: "",
          fahrenheit: ""
        })

        // handle celsius change
        const handleCelsiusChange = (value)=>{
          const celsius = parseFloat(value) || 0;
          const fahrenheit = (celsius *9) / 5 + 32;

          setTemperature({
            celsius: value,
            fahrenheit: fahrenheit.toFixed(2)
          })
        }

        // handle Fahrenheit change

        const handleFahrenheitChange = (value)=>{
                    const fahrenheit = parseFloat(value) || 0;
                    const celsius = ((fahrenheit - 32 ) *5 ) /9 ;

                    setTemperature({
                      celsius: celsius.toFixed(2),
                      fahrenheit: value
                    })

        }

  return (

    <div className='max-w-sm mx-auto mt-10 p-4 border rounded shadow-lg bg-white'>
        <h1 className='text-2xl font-bold mb-6 text-center'>Temperature Converter App</h1>

        <CelsiusInput celsius={temperature.celsius} onTemperatureChange= {handleCelsiusChange}/> 
        <FahrenheitInput fahrenheit={temperature.fahrenheit} onTemperatureChange={handleFahrenheitChange}/>
    </div>
  )
}

export default TemperatureConverter 