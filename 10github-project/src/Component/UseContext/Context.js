import React,{useContext, useState} from 'react'
import MockFollowers from './MockData/MockFollowers';
import MockRepos from './MockData/MockRepos';
import MockUsers from './MockData/MockUsers';
export const appContext=React.createContext()
export const useGlobalContext=()=>{
    return useContext(appContext)
}
export default function AppProvider({children}) {
    const [githubUser, setGithubUser]=useState(MockUsers);
    const [repos, setRepos]=useState(MockRepos);
    const [followers, setFollowers]=useState(MockFollowers);
  return (
    <div>
        <appContext.Provider value={{githubUser, repos, followers}}>
            {children}
        </appContext.Provider>
    </div>
  )
}



