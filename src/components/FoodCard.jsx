import React from "react";

function FoodCard({ food, onAddToCart }) {
  const { nom, narx, emoji } = food;

  return (
    <div className="food-card">
      <div className="food-emoji">{emoji}</div>
      <h3 className="food-title">{nom}</h3>
      <p className="food-price">{narx.toLocaleString()} сум</p>
      <button className="btn-orange btn-full" onClick={() => onAddToCart(food)}>
        В корзину
      </button>
    </div>
  );
}

export default FoodCard;
