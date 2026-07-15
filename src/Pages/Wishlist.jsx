import style from "./Wishlist.module.css";

export const Wishlist = ({ wishlist, setWishlist, cart, setCart }) => {

    const removeFromWishlist = (id) => {
        setWishlist(wishlist.filter(item => item.foodId !== id));
    };

    const addToCart = (item) => {

        const exists = cart.find(i => i.foodId === item.foodId);

        if (exists) {
            setCart(cart.map(i =>
                i.foodId === item.foodId
                    ? { ...i, quantity: i.quantity + 1 }
                    : i
            ));
        } else {
            setCart([
                ...cart,
                {
                    foodId: item.foodId,
                    title: item.title,
                    price: item.price,
                    quantity: 1
                }
            ]);
        }

        removeFromWishlist(item.foodId);
    };

    return (
        <div>

            <h1 className={style.heading}>My Wishlist</h1>

            <div className={style.wishlistContainer}>

                {wishlist.length === 0 ? (
                    <p>No items in wishlist</p>
                ) : (
                    wishlist.map((item) => (
                        <div className={style.card} key={item.foodId}>

                            <img
                                src={`http://localhost:8080/images/${item.image}`}
                                alt={item.title}
                            />

                            <h3>{item.title}</h3>

                            <p>₹{item.price}</p>

                            <button onClick={() => addToCart(item)}>
                                Add To Cart
                            </button>

                            <button onClick={() => removeFromWishlist(item.foodId)}>
                                Remove
                            </button>

                        </div>
                    ))
                )}

            </div>

        </div>
    );
};