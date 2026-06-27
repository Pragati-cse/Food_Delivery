import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

function Home() {
  const [restaurants, setRestaurants] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    getRestaurants();
  }, []);

  const getRestaurants = async () => {
    const res = await axios.get("https://food-delivery-bcny.onrender.com/restaurants");
    setRestaurants(res.data);
  };

  return (
    <>

    <div className="card" style={{marginBottom:"20px"}}>
  <h1>🍔 Food Delivery Platform</h1>
  <p>
    Order food from your favourite restaurants
  </p>
</div>
      <Navbar />

      <div className="container">
        <h1 className="page-title">Restaurants</h1>

        <div className="card-grid">
          {restaurants.map((r) => (
            <div
              className="card"
              key={r._id}
              onClick={() => navigate(`/menu/${r._id}`)}
            >

                <img
  src={r.image}
  alt={r.name}
  style={{
    width: "100%",
    height: "180px",
    objectFit: "cover",
    borderRadius: "8px"
  }}
/>
              <h3>{r.name}</h3>
              <p>{r.location}</p>
              <button className="btn primary">
                View Menu
              </button>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default Home;