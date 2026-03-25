import React, {useState} from 'react'

function Mycomponent(){

    const [name, setName] = useState("Guest")
    const [quantity, setquantity] = useState()
    const [comment,setComment] = useState("")
    const [payment, setPayment] = useState("")
    const [shipping, setShipping] = useState()

    function handleNameChange(event){
        setName(event.target.value)
    }
    function handleQuantityChange(event){
        setquantity(event.target.value)
    }
    function handleCommentChange(event){
        setComment(event.target.value)
    }
    function handlePaymentChange(event){
        setPayment(event.target.value)
    }
    function handleShippingChange(event){
        setShipping(event.target.value)
    }

    return(<div>
               <input value={name} onChange={handleNameChange}></input>
               <p>Name: {name}</p>

               <input value={quantity} onChange={handleQuantityChange} placeholder='digit only' type='number'/>
               <p>Quantity: {quantity}</p> 
               <textarea value={comment} onChange={handleCommentChange}
                placeholder='Enter delivery instructions'/>
                <p>comment : {comment}</p>
                <select value={payment} onChange={handlePaymentChange}>
                    <option value=''>Select an option</option>
                    <option value="visa">Visa</option>
                    <option value="mastercard">Mastercard</option>
                    <option value="Giftcard">Giftcard</option>
                </select>
                <p>Payment: {payment}</p>

                <label>
                    <input type="radio" value="Pick up"
                    checked = {shipping == "Pick up"}
                    onChange={handleShippingChange}/>
                    Pick up
                </label><br />

                <label>
                    <input type="radio" value="Delivery"
                    checked = {shipping == "Delivery"}
                    onChange={handleShippingChange}/>
                    Delivery
                </label>
                <p>shipping: {shipping}</p>
          </div>)

}
export default Mycomponent