// import React from 'react'
// import "./index.css"
// import { useGlobalContext } from './Context'
// export default function Modal() {
//     const {isModalOpen, closeModal, correct, questions}=useGlobalContext()
//   return (
//     <div>
//         {/* <p>Modal Component</p> */}
//         <div className={`${isModalOpen ? "modal-container isOpen":"modal-container"}`}>
// <div className="modal-content">
//     <h2>Congrats!</h2>
//     <p>You answered {(correct/questions.length)*100}% of questions Correctly</p>
//     <button onClick={closeModal}>Play Again</button>

// </div>
//         </div>
//         </div>
//   )
// }


import React from 'react'
import { useGlobalContext } from './Context'

export default function Modal() {
  const {closeModal,correct,  question}=useGlobalContext()
  return (
    <div>
      <p>Modal Component</p>
      <hr/>
      <p>{(correct/question.length)*100}</p>
      <button onClick={closeModal}>Start</button>
    </div>
  )
}
