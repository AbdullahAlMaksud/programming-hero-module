import { useEffect, useState } from "react";
import Bottle from "../Bottle/Bottle";
import './Bottles.css'
import { addToLS, getStoredCart, removeFromLS } from "../../utilies/localstorage";
import Cart from "../Cart/Cart";

const Bottles = () => {

    const [bottles, setBottles] = useState([]);
    const [cart, setCart] = useState([]);

    useEffect(() => {
        fetch('bottles.json')
            .then(res => res.json())
            .then(data => setBottles(data))
    }, [])

    //Load Cart From Local Storage
    useEffect(() => {
        console.log(bottles.length)
        if (bottles.length > 0) {
            const storeCart = getStoredCart();
            // console.log(storeCart, bottles);
            const savedCart = [];

            for (const id of storeCart) {
                console.log(id)
                const bottle = bottles.find(bottle => bottle.id === id);
                console.log(bottle)
                savedCart.push(bottle);
            }

            console.log('Saved Cart:', savedCart)
            setCart(savedCart);
        }

    }, [bottles])

    const handleAddToCart = bottle => {
        const newCart = [...cart, bottle]
        setCart(newCart);
        // if (cart.filter(bottle => bottle.id === id)) {
        // }
        // else{
        //     alert('Dont Duplicate')
        // }

        // allSeatArray = allSeatArray.filter((item) => item !== seatId);
        addToLS(bottle.id)
    }

    const handleRemoveFromCart = id => {
        //Visual Cart Remove
        const remainingCart = cart.filter(bottle => bottle.id !== id);
        setCart(remainingCart);
        //Remove From LS
        removeFromLS(id);
    }

    console.log(bottles)
    console.log("Bottles Type: ", typeof bottles)

    return (
        <div>
            <h2>Bottles Available: {bottles.length}</h2>
            <div className="flex">

                <div className="bottle-container">
                    {
                        bottles.map(bottle => <Bottle key={bottle.id} bottle={bottle} handleAddToCart={() => handleAddToCart(bottle)}></Bottle>)
                    }
                </div>
                <div className="w-30">
                    <Cart cart={cart} handleRemoveFromCart={handleRemoveFromCart}></Cart>
                </div>

            </div>
        </div>
    );
};

export default Bottles;