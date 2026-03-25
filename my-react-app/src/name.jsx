import React, {useState} from "react";

function name(){
    const [cars, setcars] = useState([]);
    const [caryear, setcaryear] = useState(new Date().getFullYear())
    const [carmake, setcarmake] = useState("")
    const [carmodel, setcarmodel] = useState("")

    function handleAddcar(){
        const newcar = {year:caryear,
                        make:carmake,
                        model:carmodel};
        setcars(c =>[...c, newcar])

        setcaryear(new Date().getFullYear())
        setcarmake("")
        setcarmodel("")

    }
    function handleRemoveCar(index){
        setcars(c => c.filter((c_,i) => i !== index))


    }
    function handleyearchange(event){
        setcaryear(event.target.value)

    }
    function handlemakechange(event){
        setcarmake(event.target.value)

    }
    function handlemodelchange(event){
        setcarmodel(event.target.value)

    }

    return(<div>
        <h2>List of car Objects</h2>
        <ul>
            {cars.map((car, index) =>
                 <li key ={index} onClick={() =>handleRemoveCar(index)}>
                    {car.year} {car.make} {car.model}
                 </li> 
            )}
        </ul>
        <input type="number" value={caryear} onChange={handleyearchange}/><br /><br />
        <input type="text" value={carmake} onChange={handlemakechange} 
        placeholder="Enter car make"/><br /><br />
        <input type="text" value={carmodel} onChange={handlemodelchange} 
        placeholder="Enter car model"/><br />
        <button onClick={handleAddcar}>Add Car</button>
    </div>)
}
export default name