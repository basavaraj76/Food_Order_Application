import {useState} from "react";
import style from "./Login.module.css";
import {useNavigate} from "react-router-dom";


export const Login =()=>{


    const navigate = useNavigate();


    const [login,setLogin]=useState({

        email:"",
        password:""

    });



    const handleChange=(e)=>{

        const {name,value}=e.target;

        setLogin({

            ...login,
            [name]:value

        });

    };



    const handleLogin=async()=>{


        try{


            const res = await fetch(
                "http://localhost:8080/users/login",
                {
                    method:"POST",
                    headers:{
                        "Content-Type":"application/json"
                    },
                    body:JSON.stringify(login)
                }
            );


            const data = await res.json();


            console.log(data);


            if(data){

                localStorage.setItem(
                    "userId",
                    data.userId
                );


                navigate("/profile");

            }


        }
        catch(err){

            console.log(err);

        }


    };



    return(

        <div className={style.loginContainer}>


            <div className={style.loginCard}>


                <h1>
                    Welcome Back
                </h1>


                <input

                    name="email"
                    type="email"
                    placeholder="Enter Email"
                    value={login.email}
                    onChange={handleChange}

                />


                <input

                    name="password"
                    type="password"
                    placeholder="Enter Password"
                    value={login.password}
                    onChange={handleChange}

                />


                <button onClick={handleLogin}>
                    Login
                </button>



                <span
                    onClick={()=>navigate("/register")}
                >
                    Don't have account? Register

                </span>


            </div>


        </div>

    );


};