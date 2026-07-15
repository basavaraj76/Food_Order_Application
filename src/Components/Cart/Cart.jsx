import style from "./Cart.module.css";
import { useState } from "react";
import { CheckoutPayment } from "../CheckoutPayment/CheckoutPayment";


export const Cart = ({ cart, setCart, handleCheckout }) => {


    const [orderType, setOrderType] = useState("");

    const [showPayment, setShowPayment] = useState(false);



    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );



    const increaseQty = (id) => {

        setCart(
            cart.map(item =>
                item.foodId === id
                ?
                {
                    ...item,
                    quantity:item.quantity + 1
                }
                :
                item
            )
        );

    };



    const decreaseQty = (id) => {

        setCart(
            cart.map(item =>
                item.foodId === id && item.quantity > 1
                ?
                {
                    ...item,
                    quantity:item.quantity - 1
                }
                :
                item
            )
        );

    };



    const handleCheckoutClick =()=>{


        if(!orderType){

            alert("Select order type");
            return;

        }


        setShowPayment(true);


    };




    return (

        <div className={style.cart}>


            <h2>Your Cart</h2>



            {
                cart.length === 0

                ?

                <p>Cart is empty</p>

                :

                cart.map(item=>(


                    <div
                    className={style.cartItem}
                    key={item.foodId}
                    >


                        <div>

                            <h4>
                                {item.title}
                            </h4>

                            <p>
                                ₹{item.price}
                            </p>


                        </div>



                        <div className={style.quantity}>


                            <button
                            onClick={()=>decreaseQty(item.foodId)}
                            >
                                -
                            </button>


                            <span>
                                {item.quantity}
                            </span>



                            <button
                            onClick={()=>increaseQty(item.foodId)}
                            >
                                +
                            </button>


                        </div>


                    </div>


                ))

            }




            <hr />



            <div className={style.total}>

                <h3>Total</h3>

                <h3>
                    ₹{total}
                </h3>

            </div>





            <div className={style.orderTypeBox}>


                <h4>
                    Select Order Type
                </h4>



                <label>

                    <input
                    type="radio"
                    name="orderType"
                    value="Dine In"
                    onChange={(e)=>setOrderType(e.target.value)}
                    />

                    Dine In

                </label>




                <label>

                    <input
                    type="radio"
                    name="orderType"
                    value="Takeaway"
                    onChange={(e)=>setOrderType(e.target.value)}
                    />

                    Takeaway

                </label>




                <label>

                    <input
                    type="radio"
                    name="orderType"
                    value="Delivery"
                    onChange={(e)=>setOrderType(e.target.value)}
                    />

                    Delivery

                </label>


            </div>





            <button
            className={style.checkout}
            onClick={handleCheckoutClick}
            >

                Checkout

            </button>





            {
                showPayment &&


                <CheckoutPayment

                orderType={orderType}

                handleCheckout={handleCheckout}

                closePayment={()=>setShowPayment(false)}

                />

            }



        </div>

    );


};