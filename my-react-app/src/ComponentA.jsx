import React, {useState, createContext} from "react"
import ComponentB from "./ComponentB.jsx"

export const userContent = createContext()

function ComponentA(){
    
    const [user, setUser] = useState("Clinton")
    
    return(
        <div className="box">
            <h1>ComponentA</h1>
            <h2>{`Hello ${user}`}</h2>
            <userContent.Provider value={user}>
               <ComponentB user = {user}/>  
            </userContent.Provider>

        </div>
    )
}
export default ComponentA