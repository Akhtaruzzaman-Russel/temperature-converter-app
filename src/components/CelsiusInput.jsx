import React from 'react'

const CelsiusInput = ({celsius, onTemperatureChange}) => {
  return (
    <div className='mb-4 '>
        <label className='block font-bold'>Celsius:</label>
        <input value={celsius} onChange={(event) => onTemperatureChange(event.target.value)} type="number" name="celsius" id="celsius" placeholder='0° C' className='border rounded  p-2 w-full'/>
      
      </div>
  )
}

export default CelsiusInput 