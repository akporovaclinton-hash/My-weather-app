import React, {useState, useEffect} from "react";

function Effect(){
    const [width, setwidth] = useState(window.innerWidth)
    const [height, setheight] = useState(window.innerHeight)

    useEffect(() => {
       window.addEventListener("resize", handleResize);
       console.log("Event listerner added")

       return () => {
        window.addEventListener("resize", handleResize);
        console.log("Event listener remove")
       }
    })
    useEffect(() => {
        document.title = `Size : ${width} x ${height}`
    })



    function handleResize(){
        setwidth(window.innerWidth)
        setheight(window.innerHeight)
    }

    return(<>
        <p>Window width: {width}</p>
        <p>Window height: {height}</p>
    </>)

}
export default Effect