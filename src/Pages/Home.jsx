import { Hero } from "../Components/Navbar/Hero/Hero";
import { Categories } from "../Components/Categories/Categories";
import { Card } from "../Components/Card/Card";

export const Home = ({
    cart,
    setCart,
    wishlist,
    setWishlist,
    search,
    category,
    setCategory
}) => {
    return (
        <div>

            <Hero />

            <Categories setCategory={setCategory} />

            <Card
                cart={cart}
                setCart={setCart}
                wishlist={wishlist}
                setWishlist={setWishlist}
                search={search}
                category={category}
            />

        </div>
    );
};