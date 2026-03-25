import React, {useState} from "react"

function Counter(){
    const [car, setcar] = useState("")

    function yearchange(event){
        setcar(c =>({...c, year:event.target.value}))

    }
    function makechange(event){
        setcar(c =>({...c, make:event.target.value}))      
    }
    function modelchange(event){
        setcar(c =>({...c, model:event.target.value}))         
    }

    return(<div>
            <p>Your favorite car is: {car.year} {car.make} {car.model}</p>

            <input type="number" value={car.year} onChange={yearchange}/><br />
            <input type="text" value={car.make} onChange={makechange}/><br />
            <input type="text" value={car.model} onChange={modelchange} />
    </div>)

}
export default Counter

