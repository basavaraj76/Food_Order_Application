import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route, useNavigate } from "react-router-dom";

import "./App.css";

import { Navbar } from "./Components/Navbar/Navbar";
import { Sidebar } from "./Components/Navbar/Sidebar/Sidebar";

import { Home } from "./Pages/Home";
import { CartPage } from "./Pages/CartPage";
import { Login } from "./Pages/Login";
import { Wishlist } from "./Pages/Wishlist";
import { Profile } from "./Pages/Profile";
import { Register } from "./Pages/Registration";

import { OrderHistory } from "./Components/Order_Histroy/OrderHistory";
import { Payment } from "./Components/Payment/Payment";


function AppContent() {


    const navigate = useNavigate();



    const [cart, setCart] = useState(() => {

        const saved = localStorage.getItem("cart");

        return saved ? JSON.parse(saved) : [];

    });



    const [wishlist, setWishlist] = useState(() => {

        const saved = localStorage.getItem("wishlist");

        return saved ? JSON.parse(saved) : [];

    });



    const [search, setSearch] = useState("");

    const [category, setCategory] = useState("All");





    // SAVE CART

    useEffect(() => {

        localStorage.setItem(
            "cart",
            JSON.stringify(cart)
        );

    }, [cart]);





    // SAVE WISHLIST

    useEffect(() => {

        localStorage.setItem(
            "wishlist",
            JSON.stringify(wishlist)
        );

    }, [wishlist]);







    // CHECKOUT FUNCTION

  const handleCheckout = async (orderType, paymentMethod) => {


    if (cart.length === 0) {

        alert("Cart is empty");
        return;

    }


    try {


        const userId = localStorage.getItem("userId");



        const total = cart.reduce(
            (sum, item) =>
                sum + item.price * item.quantity,
            0
        );




        // CREATE ORDER

        const orderResponse = await fetch(

            "http://localhost:8080/orders/add",

            {

                method:"POST",

                headers:{
                    "Content-Type":"application/json"
                },


                body:JSON.stringify({

                    userId:userId,

                    orderDate:new Date(),

                    total:total,

                    orderType:orderType

                })

            }

        );



        const order = await orderResponse.json();





        // CREATE ORDER ITEMS

        for(const item of cart){


            await fetch(

                "http://localhost:8080/order-items/add",

                {

                    method:"POST",

                    headers:{
                        "Content-Type":"application/json"
                    },


                    body:JSON.stringify({

                        orderId:order.orderId,

                        foodName:item.title,

                        quantity:item.quantity,

                        price:item.price

                    })


                }

            );


        }





        // CREATE PAYMENT (OUTSIDE LOOP)

        await fetch(

            "http://localhost:8080/payments/add",

            {

                method:"POST",

                headers:{
                    "Content-Type":"application/json"
                },


                body:JSON.stringify({

                    orderId:order.orderId,

                    userId:userId,


                    amount:total,

                    method:paymentMethod,

                    status:"Paid",

                    paymentDate:new Date()

                })


            }

        );






        alert("Order placed successfully");



        setCart([]);

        localStorage.removeItem("cart");


        navigate("/history");


    }
    catch(error){


        console.log(error);

        alert("Order failed");


    }


};







    return (

        <div className="appLayout">


            <Sidebar />


            <div className="mainSection">


                <Navbar
                    search={search}
                    setSearch={setSearch}
                />



                <div className="content">


                    <Routes>



                        <Route
                            path="/"
                            element={
                                <Home
                                    cart={cart}
                                    setCart={setCart}

                                    wishlist={wishlist}
                                    setWishlist={setWishlist}

                                    search={search}
                                    category={category}
                                    setCategory={setCategory}
                                />
                            }
                        />





                        <Route
                            path="/cart"
                            element={
                                <CartPage

                                    cart={cart}

                                    setCart={setCart}

                                    handleCheckout={handleCheckout}

                                />
                            }
                        />






                        <Route
                            path="/wishlist"
                            element={
                                <Wishlist

                                    wishlist={wishlist}

                                    setWishlist={setWishlist}

                                    cart={cart}

                                    setCart={setCart}

                                />
                            }
                        />





                        <Route
                            path="/login"
                            element={<Login />}
                        />



                        <Route
                            path="/register"
                            element={<Register />}
                        />



                        <Route
                            path="/profile"
                            element={<Profile />}
                        />



                        <Route
                            path="/history"
                            element={<OrderHistory />}
                        />



                        <Route
                            path="/payment"
                            element={<Payment />}
                        />



                    </Routes>


                </div>


            </div>


        </div>

    );

}






function App() {


    return (

        <BrowserRouter>

            <AppContent />

        </BrowserRouter>

    );


}


export default App;