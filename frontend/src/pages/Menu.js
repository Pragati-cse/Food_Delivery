import { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

function Menu() {
  const { id } = useParams();
  const [foods, setFoods] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    loadFoods();
  }, []);

  const loadFoods = async () => {
    const res = await axios.get(
      `https://food-delivery-bcny.onrender.com/foods/${id}`
    );

    setFoods(res.data);
  };

  const addToCart = (food) => {
    let cart =
      JSON.parse(localStorage.getItem("cart")) || [];

    cart.push(food);

    localStorage.setItem(
      "cart",
      JSON.stringify(cart)
    );

    alert("Added To Cart");
  };

  return (
    <>
      <Navbar />

      <div className="container">
        <h1 className="page-title">Restaurant Menu</h1>

        <div className="card-grid">
          {foods.map((food) => (
            <div className="card" key={food._id}>
                <img
  src={food.image}
  alt={food.name}
  style={{
    width: "100%",
    height: "180px",
    objectFit: "cover",
    borderRadius: "8px"
  }}
/>
              <h3>{food.name}</h3>

              <p>
                <strong>Price:</strong> ₹ {food.price}
              </p>

              <button
                className="btn primary"
                onClick={() => addToCart(food)}
              >
                Add To Cart
              </button>
            </div>
          ))}
        </div>

        <br />

        <button
          className="btn primary"
          onClick={() => navigate("/cart")}
        >
          Go To Cart
        </button>
      </div>
    </>
  );
}

export default Menu;