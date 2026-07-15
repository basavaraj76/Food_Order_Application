import { useEffect, useState } from "react";
import style from "./OrderHistory.module.css";


export const OrderHistory = () => {


    const [orders, setOrders] = useState([]);



    useEffect(()=>{


        const fetchOrders = async()=>{


            try{


                const userId = localStorage.getItem("userId");


                const res = await fetch(
                    `http://localhost:8080/orders/user/${userId}`
                );


                const orderData = await res.json();



                const ordersWithItems = await Promise.all(

                    orderData.map(async(order)=>{


                        const itemResponse = await fetch(

                            `http://localhost:8080/order-items/${order.orderId}`

                        );


                        const items = await itemResponse.json();



                        return {

                            ...order,

                            items:items

                        };


                    })

                );



                console.log(ordersWithItems);


                setOrders(ordersWithItems);



            }
            catch(error){

                console.log(error);

            }


        };



        fetchOrders();



    },[]);





    return (

        <div className={style.container}>


            <h1>
                My Orders
            </h1>



            <div className={style.orderList}>


            {
                orders.map(order=>(


                    <div 
                    className={style.card}
                    key={order.orderId}
                    >



                        <div className={style.header}>


                            <h3>
                                Order #{order.orderId}
                            </h3>


                            <span>

                                {
                                new Date(order.orderDate)
                                .toLocaleDateString()
                                }

                            </span>


                        </div>




                        <div className={style.items}>


                            {
                                order.items.map((item)=>(
                                    
                                    <p key={item.orderItemId}>

                                        🍽️ {item.foodName} x {item.quantity}

                                    </p>

                                ))
                            }


                        </div>





                        <div className={style.footer}>


                            <h3>
                                Total ₹{order.total}
                            </h3>


                        </div>



                    </div>


                ))
            }



            </div>


        </div>

    );

};