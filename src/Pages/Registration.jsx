import { useState } from "react";
import style from "./Registration.module.css";
import { useNavigate } from "react-router-dom";


export const Register = () => {

    const navigate = useNavigate();


    const [user, setUser] = useState({
        name:"",
        email:"",
        password:"",
        confirmPassword:"",
        phone:"",
        gender:"",
        dateOfBirth:""
    });


    const handleChange = (e)=>{

        const {name,value}=e.target;

        setUser({
            ...user,
            [name]:value
        });

    };


    const handleSubmit = async(e)=>{

        e.preventDefault();


        if(user.password !== user.confirmPassword){
            alert("Password not matching");
            return;
        }


        try{

            const res = await fetch(
                "http://localhost:8080/users/add",
                {
                    method:"POST",
                    headers:{
                        "Content-Type":"application/json"
                    },
                    body:JSON.stringify(user)
                }
            );


            const data = await res.json();


            console.log(data);


            // save logged user id
            localStorage.setItem(
                "userId",
                data.userId
            );


            alert("Registration Successful");


            navigate("/profile");


        }
        catch(err){

            console.log(err);

        }

    };



    return(

        <div className={style.registerContainer}>

            <form 
                className={style.form}
                onSubmit={handleSubmit}
            >

                <h2>Create Account</h2>


                <input
                    name="name"
                    placeholder="Name"
                    value={user.name}
                    onChange={handleChange}
                />


                <input
                    name="email"
                    placeholder="Email"
                    type="email"
                    value={user.email}
                    onChange={handleChange}
                />


                <input
                    name="password"
                    placeholder="Password"
                    type="password"
                    value={user.password}
                    onChange={handleChange}
                />


                <input
                    name="confirmPassword"
                    placeholder="Confirm Password"
                    type="password"
                    value={user.confirmPassword}
                    onChange={handleChange}
                />


                <input
                    name="phone"
                    placeholder="Phone"
                    value={user.phone}
                    onChange={handleChange}
                />


                <select
                    name="gender"
                    value={user.gender}
                    onChange={handleChange}
                >

                    <option value="">
                        Select Gender
                    </option>

                    <option>
                        Male
                    </option>

                    <option>
                        Female
                    </option>

                </select>


                <input
                    type="date"
                    name="dateOfBirth"
                    value={user.dateOfBirth}
                    onChange={handleChange}
                />


                <button>
                    Register
                </button>


            </form>

        </div>

    );

};