import {useState,useEffect} from "react";
import {useNavigate} from "react-router-dom";
import logo from "../assets/logo/logo_food.png";
import style from "./Profile.module.css";


export const Profile =()=>{


    const [user,setUser]=useState({});

    const navigate = useNavigate();


    useEffect(()=>{

        const fetchUser = async()=>{

            const userId = localStorage.getItem("userId");

            if(!userId){
                navigate("/login");
                return;
            }


            const res = await fetch(
                `http://localhost:8080/users/user/${userId}`
            );


            const data = await res.json();

            setUser(data);

        };


        fetchUser();

    },[]);



    const handleLogout=()=>{

        localStorage.removeItem("userId");

        navigate("/login");

    };



    return(

        <div className={style.profileContainer}>

            <div className={style.profileCard}>


                <img src={logo}/>


                <h2>{user.name}</h2>

                <p>{user.email}</p>


                <div className={style.info}>

                    <div>
                        <h4>Phone</h4>
                        <span>{user.phone}</span>
                    </div>


                    <div>
                        <h4>Gender</h4>
                        <span>{user.gender}</span>
                    </div>

                </div>




                <button onClick={handleLogout}>
                    Logout
                </button>


            </div>

        </div>

    );

};