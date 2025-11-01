import React from "react";
import { Link } from "react-router-dom";
import "./Home.css"; // CSS in same folder

const stores = [
  { img: "ranga.jpg", name: "Ranga Department Store", desc: "Trusted name in Dharmapuri for 30+ years", link: "/ranga" },
  { img: "vetrivelan.jpg", name: "Vetrivelan SuperMarket", desc: "Fresh groceries & essentials", link: "/vetrivelan" },
  { img: "grace.jpg", name: "Grace SuperMarket", desc: "Quality meets convenience", link: "/grace" },
  { img: "senthildepartmentstore.jpg", name: "Senthil Department Stores", desc: "One-stop for groceries & essentials", link: "/senthil" },
  { img: "ramstore.jpg", name: "Ram Stores", desc: "Reliable, affordable & nearby", link: "/ram" },
  { img: "lakshmistores.jpg", name: "Lakshmi Supermarket", desc: "Freshness, variety, and value", link: "/lakshmi" },
];

const Main = () => {
  return (
    <main>
      <div className="container supermarket-section mt-5">
        <h2 className="text-center mb-4">Local Supermarkets</h2>
        <div className="row">
          {stores.map((store, index) => (
            <div className="col-md-4" key={index}>
              <div className="card supermarket-card">
                <img
                  src={require(`../../IMAGES/${store.img}`)}
                  className="card-img-top"
                  alt={store.name}
                  height="250"
                />
                <div className="card-body">
                  <h5 className="card-title">{store.name}</h5>
                  <p className="card-text">{store.desc}</p>
                  {/* Navigate to the respective page */}
                  <Link to={store.link} className="btn btn-primary">
                    Shop Now
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
};

export default Main;
