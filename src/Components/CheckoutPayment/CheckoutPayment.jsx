import {useState} from "react";
import style from "./CheckoutPayment.module.css";


export const CheckoutPayment = ({
    orderType,
    handleCheckout,
    closePayment
})=>{


    const [paymentMethod,setPaymentMethod]=useState("");



    const payNow=()=>{


        if(!paymentMethod){

            alert("Select payment method");

            return;

        }


        handleCheckout(
            orderType,
            paymentMethod
        );


    };




    return(


        <div className={style.overlay}>


            <div className={style.modal}>


                <h2>
                    Select Payment Method
                </h2>




                <label className={style.option}>

                    <input
                    type="radio"
                    name="payment"
                    value="UPI"
                    onChange={(e)=>setPaymentMethod(e.target.value)}
                    />

                    UPI

                </label>





                <label className={style.option}>

                    <input
                    type="radio"
                    name="payment"
                    value="Credit Card"
                    onChange={(e)=>setPaymentMethod(e.target.value)}
                    />

                    Credit Card

                </label>





                <label className={style.option}>

                    <input
                    type="radio"
                    name="payment"
                    value="Debit Card"
                    onChange={(e)=>setPaymentMethod(e.target.value)}
                    />

                    Debit Card

                </label>






                <div className={style.buttons}>


                    <button
                    className={style.payButton}
                    onClick={payNow}
                    >
                        Pay Now
                    </button>



                    <button
                    className={style.cancelButton}
                    onClick={closePayment}
                    >
                        Cancel
                    </button>


                </div>




            </div>


        </div>


    );


};