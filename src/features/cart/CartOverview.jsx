import React, { useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { getTotalCartPrice, getTotalCartQuantity } from "./cartSlice";
import { formatCurrency } from "../../utils/helpers";
import Lottie from "lottie-react";
import orderAnim from "../../../public/Pizza Delivery.json"; // same animation as home

function CartOverview() {
  const totalPrice = useSelector(getTotalCartPrice);
  const totalCartQuantity = useSelector(getTotalCartQuantity);
  const navigate = useNavigate();

  const [showAnim, setShowAnim] = useState(false);

  const handleOpenCart = () => {
    setShowAnim(true);
    setTimeout(() => {
      setShowAnim(false);
      navigate("/cart");
    }, 1500);
  };
  if(!totalCartQuantity) return null;
  return (
    <>
      {showAnim && (
        <div className="fixed inset-0 flex flex-col items-center justify-center bg-black/40 backdrop-blur-sm z-[9999] transition-opacity duration-300">
          <p className="text-white text-2xl sm:text-3xl font-bold mb-4 animate-bounce">
            🛵 Delivering your cart...
          </p>
          <Lottie
            animationData={orderAnim}
            className="w-[220px] h-[220px] sm:w-[550px] sm:h-[550px]"
          />
        </div>
      )}

      <div
        className={`flex items-center justify-between bg-stone-800 text-stone-200 uppercase py-4 px-4 sm:px-6 md:text-base transition-all duration-300 ${
          showAnim ? "blur-sm" : ""
        }`}
      >
        <p className="font-semibold text-stone-300 space-x-4 sm:space-x-6">
          <span>{totalCartQuantity} pizzas</span>
          <span>{formatCurrency(totalPrice)}</span>
        </p>
        <button
          onClick={handleOpenCart}
          className="text-yellow-400 hover:text-yellow-300 transition"
        >
          Open cart &rarr;
        </button>
      </div>
    </>
  );
}

export default CartOverview;
