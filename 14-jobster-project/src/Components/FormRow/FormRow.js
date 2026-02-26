import React from 'react'

export default function FormRow({type, name, value, handleChange, labelText}) {
  return (
    <div>
        <label htmlFor={name}>{name}</label>
        <input type={type} value={value} name={name} onChange={handleChange}/>
    </div>
  )
}
