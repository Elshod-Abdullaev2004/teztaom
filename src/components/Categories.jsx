import React, { useState } from "react";

function Categories() {
  const categories = ["Все", "Бургеры", "Плов и горячее", "Пицца", "Напитки"];
  const [activeCategory, setActiveCategory] = useState("Все");

  return (
    <section className="categories">
      <div className="container">
        <div className="categories-list">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`category-btn ${activeCategory === category ? "active" : ""}`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Categories;
