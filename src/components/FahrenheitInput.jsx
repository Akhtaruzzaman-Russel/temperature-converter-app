import React from 'react'

const FahrenheitInput = ({fahrenheit, onTemperatureChange}) => {


  return (
    <div>
      
    <div className='mb-4 '>
        <label className='block font-bold'>Fahrenheit:</label>
        <input value={fahrenheit} onChange={(e)=> onTemperatureChange(e.target.value)} type="number" name="fahrenheit " id="fahrenheit " placeholder='32° F' className='border rounded  p-2 w-full'/>
      
      </div>

    </div>
  )
}

export default FahrenheitInput 