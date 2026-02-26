import React from 'react'
import { useGlobalContext } from './Context'

export default function Form() {
  const {handleSubmit, handleChange, quiz, error}=useGlobalContext()
  return (
    <div>
      <p>Form Component</p>
      <hr/>
      <form onSubmit={handleSubmit}>
        <div>
        <label htmlFor="Amount">Amount</label>
        <input type="number" placeholder='ENTER NUMBER' value={quiz.amount} id="Amount" onChange={handleChange}/>
        </div>
        {error && <p>Can't Generate Questions. Please Try Different options</p>}
        <div>
          <label htmlFor="category">Category</label>
          <select id="category" name="category" onChange={handleChange} value={quiz.category}>
            <option value="sports">Sports</option>
            <option value="history">History</option>
            <option value="politics">Politics</option>
          </select>
        </div>
        <div>
          <label htmlFor="difficulty">Difficulty</label>
          <select id="difficulty" name="difficulty" onChange={handleChange} value={quiz.difficulty}>
            <option value="easy">Easy</option>
            <option value="medium">Medium</option>
            <option value="hard">Hard</option>
          </select>
        </div>
        <input type="submit" value="Start"/>
      </form>
      </div>

  )
}
