import { useEffect, useState } from "react";
import style from "./Payment.module.css";


export const Payment = () => {


    const [payments, setPayments] = useState([]);




    useEffect(() => {

        const userId = localStorage.getItem("userId");

        fetch(`http://localhost:8080/payments/user/${userId}`)

            .then(res => res.json())

            .then(data => {

                console.log(data);

                setPayments(data);

            })

            .catch(error => console.log(error));


    }, []);




    return (

        <div className={style.container}>


            <h1>
                Payment History
            </h1>



            <div className={style.paymentList}>


                {

                    payments.map(payment => (


                        <div
                            className={style.card}
                            key={payment.paymentId}
                        >


                            <div className={style.header}>


                                <h3>
                                    Payment #{payment.paymentId}
                                </h3>


                                <span>
                                    {
                                        new Date(payment.paymentDate)
                                            .toLocaleDateString()
                                    }
                                </span>


                            </div>




                            <div className={style.details}>


                                <p>
                                    Amount: ₹{payment.amount}
                                </p>


                                <p>
                                    Method: {payment.method}
                                </p>


                                <p>

                                    Status:

                                    <span className={style.success}>
                                        {payment.status}
                                    </span>

                                </p>


                            </div>



                        </div>


                    ))

                }



            </div>



        </div>


    );


};