import burgerImage from "../../assets/categories/burgercategory.jpg";
import pizza from "../../assets/categories/pizza.jpg";
import drinks from "../../assets/categories/drinks.jpg";
import ice from "../../assets/categories/Ice-Cream.png";
import meals from "../../assets/categories/Meals.jpg";
import fuchka from "../../assets/categories/fuchka.jpeg";
import chicken from "../../assets/categories/chicken.png";

import style from "./Categories.module.css";

export const Categories = ({setCategory}) => {
    return (
        <div>

            <h1 className={style.heading} >
                Explore Categories
            </h1>

            <div className={style.categories} >

                <button className={style.card} onClick={() => setCategory("Burger")}>
                    <img src={burgerImage} alt="" />
                    <p>Burger</p>
                </button>

                <button className={style.card} onClick={() => setCategory("Pizza")}>
                    <img src={pizza} alt="" />
                    <p>Pizza</p>
                </button>

                <button className={style.card} onClick={() => setCategory("Drinks")}>
                    <img src={drinks} alt="" />
                    <p>Drinks</p>
                </button>

                <button className={style.card} onClick={() => setCategory("Meals")}>
                    <img src={meals} alt="" />
                    <p>Meals</p>
                </button>

                <button className={style.card} onClick={() => setCategory("Chicken")}>
                    <img src={chicken} alt="" />
                    <p>Chicken</p>
                </button>

                <button className={style.card} onClick={() => setCategory("Ice cream")}>
                    <img src={ice} alt="" />
                    <p>Ice Cream</p>
                </button>

                <button className={style.card} onClick={() => setCategory("Fuchka")}>
                    <img src={fuchka} alt="" />
                    <p>Fuchka</p>
                </button>

            </div>

        </div>
    );
};