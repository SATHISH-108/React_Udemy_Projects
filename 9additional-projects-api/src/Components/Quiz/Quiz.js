import React from 'react'
import { useGlobalContext } from './Context'
import Form from "./Form";
import Loading from './Loading';
import Modal from "./Modal";
import "./index.css";
export default function Quiz() {
    const {waiting, loading,correct, nextQuestion,   questions, index,  checkAnswer}=useGlobalContext()
    if(waiting){
        return <Form/>
    }
    if(loading){
        return <Loading/>
    }
    const {correct_answer, incorrect_answers, question}=questions[index]
    const answers=[...incorrect_answers]
    const tempIndex=Math.floor(Math.random()*4)
    if(tempIndex===3){
        answers.push(correct_answer)
        console.log(answers)
    }
    else{
        answers.push(answers[tempIndex])   
        answers[tempIndex]=correct_answer
    }
    // console.log(tempIndex)
    return (
        <div>
            <Modal/>
            {/* <Form/> */}
    <div className="quiz-container">
        <div className="quiz-question-answer-container">
        {/* <button dangerouslySetInnerHTML={{__html:question}}/> */}
        <p>Correct Answers : {correct}/ {index}</p>
        <h4 className="question">{question}</h4>
        <div>
            {answers.map((answer, index)=>{
                return (
                    <div>
            <button key={index} onClick={()=>checkAnswer(correct_answer===answer)}>{answer}</button>
            </div>
                )
})
}
        </div>
        
        <button className="next-question-btn" onClick={()=>nextQuestion()}>
            Next Question</button>

        </div>
        </div>
        </div>
    )
}



