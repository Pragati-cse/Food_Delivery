import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";

function Orders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = async () => {
    const res = await axios.get(
      "https://food-delivery-bcny.onrender.com/orders/Pragati"
    );

    setOrders(res.data);
  };

  return (
    <>
      <Navbar />

      <div className="container">
        <h1 className="page-title">
          My Orders
        </h1>

        {orders.length === 0 ? (
          <div className="card">
            <h3>No Orders Found</h3>
          </div>
        ) : (
          orders.map((o) => (
            <div
              className="order-card"
              key={o._id}
            >
              <h3>Order Details</h3>

              <p>
                <strong>Total:</strong>
                {" "}₹ {o.total}
              </p>

              <p>
                <strong>Status:</strong>
                {" "}
                {o.status || "Pending"}
              </p>

              <hr
                style={{
                  marginTop: "10px"
                }}
              />
            </div>
          ))
        )}
      </div>
    </>
  );
}

export default Orders;