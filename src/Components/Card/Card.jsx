import style from "./Card.module.css";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export const Card = ({
    cart,
    setCart,
    wishlist,
    setWishlist,
    search,
    category
}) => {

    const [foods, setFoods] = useState([]);

    useEffect(() => {

    const fetchFoods = async () => {

        try {

            const url =
                search && search.trim() !== ""
                    ? `http://localhost:8080/food/${search}`
                    : "http://localhost:8080/food";

            const res = await fetch(url);
            const data = await res.json();

            // console.log("FOODS LOADED:", data);

            setFoods(Array.isArray(data) ? data : []);

        } catch (err) {
            console.log(err);
            setFoods([]);
        }

    };

    fetchFoods();

}, [search]);

    const filteredFoods = foods.filter(food => {

    const safeCategory = category || "All";

    const matchCategory =
        safeCategory === "All" || food.category === safeCategory;

    const matchSearch =
        food.title?.toLowerCase().includes((search || "").toLowerCase());

    return matchCategory && matchSearch;
});

    // 🛒 CART
    const handleToggle = (food) => {

        setCart((prevCart) => {

            const exists = prevCart.find(i => i.foodId === food.id);

            if (exists) {
                return prevCart.filter(i => i.foodId !== food.id);
            } else {
                return [
                    ...prevCart,
                    {
                        foodId: food.id,
                        title: food.title,
                        price: food.price,
                        quantity: 1
                    }
                ];
            }
        });
    };

    // ❤️ WISHLIST
    const handleWishlist = (food) => {

        setWishlist((prev) => {

            const exists = prev.find(i => i.foodId === food.id);

            if (exists) {
                return prev.filter(i => i.foodId !== food.id);
            } else {
                return [
                    ...prev,
                    {
                        foodId: food.id,
                        title: food.title,
                        price: food.price,
                        image: food.image
                    }
                ];
            }
        });
    };



    return (
        <div>

            <h1 className={style.heading}>Popular</h1>

            <div className={style.cardfull}>

                {filteredFoods.map((food) => (
                    <div className={style.card} key={food.id}>

                        <img
                            src={`http://localhost:8080/images/${food.image}`}
                            alt={food.title}
                        />

                        <input
                            type="checkbox"
                            checked={cart.some(i => i.foodId === food.id)}
                            onChange={() => handleToggle(food)}
                        />

                        <h3>{food.title}</h3>

                        <div className={style.priceSection}>
                            <span className={style.newPrice}>₹{food.price}</span>
                            <span className={style.oldPrice}>₹{food.oldPrice}</span>
                        </div>

                        <div className={style.buttonSection}>

                            <button
                                className={style.wishlist}
                                onClick={() => handleWishlist(food)}
                            >
                                Wishlist
                            </button>

                            <Link to="/cart">
                                <button className={style.order}>
                                Order Now
                            </button>
                            </Link>
                            

                        </div>

                    </div>
                ))}

            </div>

        </div>
    );
};