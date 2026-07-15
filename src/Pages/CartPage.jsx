import { Cart } from "../Components/Cart/Cart";

export const CartPage = ({ cart, setCart, handleCheckout }) => {
    return (
        <Cart
            cart={cart}
            setCart={setCart}
            handleCheckout={handleCheckout}
        />
    );
};