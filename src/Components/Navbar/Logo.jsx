import logo from "../../assets/logo/logo_food.png";
import style from "./Logo.module.css";

export const Logo = () => {
    return (
        <div className={style.logo}>

            <img src={logo} alt="Food Logo" />

            

        </div>
    );
};