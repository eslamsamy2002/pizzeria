import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { formatCurrency } from "../../utils/helpers";
import Button from "./../../ui/Button";
import { addItem, getCurrentQuantityById } from "../cart/cartSlice";
import DeleteButton from "./../../ui/DeleteButton";
import UpdateItem from "../cart/UpdateItem";
import Lottie from "lottie-react";
import successAnim from "../../../public/Pizza box order.json";

function MenuItem({ pizza }) {
  const { id, name, unitPrice, ingredients, soldOut, imageUrl } = pizza;
  const dispatch = useDispatch();
  const currentQuantity = useSelector(getCurrentQuantityById(id));
  const isInCart = currentQuantity > 0;

  const [showLottie, setShowLottie] = useState(false);

  function handleAddToCart() {
    const newItem = {
      pizzaId: id,
      quantity: 1,
      name,
      unitPrice,
      totalPrice: unitPrice * 1,
    };
    dispatch(addItem(newItem));

    setShowLottie(true);
    setTimeout(() => setShowLottie(false), 1400);
  }

  return (
    <>
      {showLottie && (
        <div className="fixed inset-0 flex flex-col items-center justify-center bg-black/40 backdrop-blur-sm z-[9999] transition-all duration-300">
          
          <p className="text-white text-2xl sm:text-3xl font-bold mb-4 animate-bounce">
            🍕 Pizza added to the cart
          </p>

          <Lottie
            animationData={successAnim}
            className="w-[200px] h-[200px] sm:w-[400px] sm:h-[400px]"
          />
        </div>
      )}

      <li className="flex gap-4 py-2 relative">
        <img
          src={imageUrl}
          alt={name}
          className={`h-24 ${soldOut ? "opacity-70 grayscale" : ""}`}
        />
        <div className="flex flex-col grow pt-0.5">
          <p className="font-medium">{name}</p>
          <p className="text-sm capitalize italic text-stone-600">
            {ingredients.join(", ")}
          </p>
          <div className="mt-auto flex items-center justify-between">
            {!soldOut ? (
              <p className="text-sm">{formatCurrency(unitPrice)}</p>
            ) : (
              <p className="text-sm font-medium uppercase text-stone-500">
                Sold out
              </p>
            )}

            {isInCart && (
              <div className="flex items-center gap-3 sm:gap-8">
                <UpdateItem pizzaId={id} />
                <DeleteButton pizzaId={id} />
              </div>
            )}

            {!soldOut && !isInCart && (
              <Button type="small" onClick={handleAddToCart}>
                Add to the cart
              </Button>
            )}
          </div>
        </div>
      </li>
    </>
  );
}

export default MenuItem;
