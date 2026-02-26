import React, { useContext , useEffect, useState} from 'react'
export const appContext=React.createContext()
export const useGlobalContext=()=>{
    return useContext(appContext)
}

const table = {
    sports: 21,
    history: 23,
    politics: 24,
  }

const API_ENDPOINT = 'https://opentdb.com/api.php?'
const tempUrl="https://opentdb.com/api.php?amount=10&category=21&difficulty=easy&type=multiple"

export default function AppProvider({children}) {
    const [waiting, setWaiting]=useState(true);
    const [loading, setLoading]=useState(false);
    const [questions, setQuestions]=useState([]);
    const [index, setIndex]=useState(0);
    const [correct, setCorrect]=useState(0);
    const [error, setError]=useState(false);
    const [isModalOpen, setIsModalOpen]=useState(false);
    const [quiz, setQuiz]=useState({amount:10,
         category:"sports", difficulty:"easy"
        })
    const fetchQuestions=async (url)=>{
        try{
            const response=await fetch(url)
            const data=await response.json()
            if (data.results.length>0){
                setQuestions(data.results);
                setLoading(false);
                // setWaiting(false)
                setError(false)
            }
            else{
                setWaiting(true)
                setError(true)
            }
        }
        catch(error){
        }
    }
    useEffect(()=>{
        fetchQuestions(tempUrl)
    }, [])
    const checkAnswer=(value)=>{
        if(value){
            setCorrect(correct+1)
            nextQuestion()
        }
    }
        const nextQuestion=()=>{
            if(index>questions.length-2){
                openModal()
                // console.log(index)
                // setIndex(0)
                // or
                // return setIndex(0)
                
                
            }
            else{
                // console.log(index)
                // setIndex(index+1) 
                //or 
                return setIndex(index+1)
            }
        }
    const openModal=()=>{
        setIsModalOpen(true)
    }
    const closeModal=()=>{
        setIsModalOpen(false)
        setCorrect(0);
        setWaiting(true);
    }
    const handleChange=(e)=>{
        const name=e.target.name
        const value=e.target.value
        // console.log(name)
        // console.log(value)
        setQuiz({...quiz, [name]: value})
    }
    const handleSubmit=(e)=>{
        e.preventDefault()
        setLoading(true)
        // if (loading){
        //     return <Loading/>
        // }
        const{category, difficulty, amount}=quiz;
        const url=`${API_ENDPOINT}amount=${amount}&category=${table[category]}&difficulty=${difficulty}&type=multiple`
        setWaiting(false);
        fetchQuestions(url)
        
    }
  return (
    <div>
        <appContext.Provider value={{waiting, quiz,  loading,correct, closeModal, nextQuestion, checkAnswer,  questions, index,  error, isModalOpen, setIndex, handleChange, handleSubmit}}>
            {children}
        </appContext.Provider>

    </div>
  )
}







