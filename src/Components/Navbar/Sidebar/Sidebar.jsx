import style from "./Sidebar.module.css";
import { Logo } from "../Logo";
import { Link } from "react-router-dom";


export const Sidebar = () => {
    return (
        <div className={style.sidebar}>

            <div className={style.logoSection}>
                <Logo />
            </div>

            <div className={style.menu}>

                {/* <button>Message</button> */}
                
                <Link to="/payment">
                    <button>Payment</button>
                </Link>

                <Link to="/history">
                    <button>Order History</button>
                </Link>

            </div>

        </div>
    );
};