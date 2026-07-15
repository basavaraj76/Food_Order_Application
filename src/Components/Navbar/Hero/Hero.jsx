import style from "./Hero.module.css";
import foodImg from "../../../assets/hero/burger.jpg";

export const Hero = () => {
    return (
        <section className={style.hero}>

            <div className={style.left}>

                <h1>
                    Delicious Food Delivered Fast
                </h1>

                <p>
                    Fresh and tasty meals from your favorite restaurant.
                </p>

                

            </div>

            <div className={style.right}>
                <img src={foodImg} alt="Food" />
            </div>

        </section>
    );
};