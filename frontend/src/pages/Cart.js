import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

function Cart() {
  const [cart, setCart] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const data =
      JSON.parse(localStorage.getItem("cart")) || [];

    setCart(data);
  }, []);

  const placeOrder = async () => {
    const total = cart.reduce(
      (sum, item) => sum + item.price,
      0
    );

    await axios.post(
      "https://food-delivery-bcny.onrender.com/orders",
      {
        user: "Pragati",
        items: cart,
        total
      }
    );

    localStorage.removeItem("cart");

    alert("Order Placed Successfully");

    navigate("/orders");
  };

  const totalAmount = cart.reduce(
    (sum, item) => sum + item.price,
    0
  );

  return (
    <>
      <Navbar />

      <div className="container">
        <h1 className="page-title">My Cart</h1>

        {cart.length === 0 ? (
          <div className="card">
            <h3>Cart is Empty</h3>
          </div>
        ) : (
          <>
            <div className="card-grid">
              {cart.map((item, index) => (
                <div className="card" key={index}>
                  <h3>{item.name}</h3>

                  <p>
                    <strong>Price:</strong> ₹ {item.price}
                  </p>
                </div>
              ))}
            </div>

            <div
              className="card"
              style={{ marginTop: "20px" }}
            >
              <h2>Total: ₹ {totalAmount}</h2>

              <button
                className="btn primary"
                onClick={placeOrder}
              >
                Place Order
              </button>
            </div>
          </>
        )}
      </div>
    </>
  );
}

export default Cart;