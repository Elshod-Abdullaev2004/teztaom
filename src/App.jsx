import React, { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Categories from "./components/Categories";
import FoodCard from "./components/FoodCard";
import Footer from "./components/Footer";
import "./App.css";

function App() {
  const [cartCount, setCartCount] = useState(0);

  const foods = [
    { id: 1, nom: "Чизбургер Делюкс", narx: 32000, emoji: "🍔" },
    { id: 2, nom: "Плов Самаркандский", narx: 38000, emoji: "🍛" },
    { id: 3, nom: "Пицца Пепперони", narx: 65000, emoji: "🍕" },
    { id: 4, nom: "Шаурма с говядиной", narx: 28000, emoji: "🌯" },
    { id: 5, nom: "Картофель Фри", narx: 16000, emoji: "🍟" },
    { id: 6, nom: "Самса слоёная", narx: 10000, emoji: "🥟" },
    { id: 7, nom: "Хот-дог Классический", narx: 22000, emoji: "🌭" },
    { id: 8, nom: "Лимонад Домашний", narx: 15000, emoji: "🥤" },
  ];

  const handleAddToCart = () => {
    setCartCount((prev) => prev + 1);
  };

  return (
    <div className="app">
      <Navbar cartCount={cartCount} />

      <main>
        <Hero />
        <Categories />

        <section id="menu" className="menu-section">
          <div className="container">
            <h2 className="section-title">Популярные блюда</h2>
            <div className="food-grid">
              {foods.map((item) => (
                <FoodCard
                  key={item.id}
                  food={item}
                  onAddToCart={handleAddToCart}
                />
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default App;
