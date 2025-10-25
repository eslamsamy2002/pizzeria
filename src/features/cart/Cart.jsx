import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import Button from "../../ui/Button";
import LinkButton from "../../ui/LinkButton";
import CartItem from "./CartItem";
import { clearCart, getCart } from "./cartSlice";
import EmptyCart from "./EmptyCart";
import Lottie from "lottie-react";
import orderAnim from "../../../public/Pizza Delivery.json"; // same Lottie animation
import { useNavigate } from "react-router-dom";

function Cart() {
  const cart = useSelector(getCart);
  const dispatch = useDispatch();
  const username = useSelector((state) => state.user.username);
  const navigate = useNavigate();

  const [showAnim, setShowAnim] = useState(false);

  if (!cart.length) return <EmptyCart />;

  const handleOrder = () => {
    setShowAnim(true);
    setTimeout(() => {
      setShowAnim(false);
      navigate("/order/new");
    }, 1200);
  };

  return (
    <>

      {showAnim && (
        <div className="fixed inset-0 flex flex-col items-center justify-center bg-black/40 backdrop-blur-sm z-[9999] transition-opacity duration-300">
          <p className="text-white text-2xl sm:text-3xl font-bold mb-4 animate-bounce">
            Preparing your order...
          </p>
          <Lottie
            animationData={orderAnim}
            className="w-[220px] h-[220px] sm:w-[550px] sm:h-[550px]"
          />
        </div>
      )}


      <div
        className={`px-4 py-3 mx-auto max-w-3xl md:max-w-5xl transition-all duration-300 ${
          showAnim ? "blur-sm" : ""
        }`}
      >
        <LinkButton to="/menu">&larr; Back to menu</LinkButton>

        <h2 className="mt-7 text-xl font-semibold">
          Your cart, {username}
        </h2>

        <ul className="divide-y divide-stone-200 border-b mt-3">
          {cart.map((item) => (
            <CartItem item={item} key={item.pizzaId} />
          ))}
        </ul>

        <div className="mt-6 space-x-2">
          <Button type="primary" onClick={handleOrder}>
            Order pizzas
          </Button>
          <Button
            type="secondary"
            onClick={() => dispatch(clearCart())}
          >
            Clear cart
          </Button>
        </div>
      </div>
    </>
  );
}

export default Cart;
