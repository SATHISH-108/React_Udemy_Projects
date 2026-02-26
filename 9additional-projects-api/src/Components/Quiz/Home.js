import React from 'react'
import { useGlobalContext } from '../Quiz/Context'

export default function Home() {
   const value=useGlobalContext()
  return (
    <div>
        <p>Home Component</p>
        <p>{value}</p>
    </div>
  )
}
