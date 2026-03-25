import React, {useCallback} from "react"
import { useContext } from "./ComponentA"

function ComponentD(){
    return(
        <div className="box">
            <h1>ComponentD</h1>
            <h2>{`Bye`}</h2>
        </div>
    )
}
export default ComponentD