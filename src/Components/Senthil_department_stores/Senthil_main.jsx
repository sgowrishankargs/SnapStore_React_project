import React from "react";
import rangaLogo from "../../IMAGES/ranga.jpg";
import rice from "../../IMAGES/products/rice.jpg";
import wheat from "../../IMAGES/products/wheat.jpg";
import oil from "../../IMAGES/products/oil.jpg";
import sugar from "../../IMAGES/products/sugar.jpg";
import salt from "../../IMAGES/products/salt.jpg";
import tea from "../../IMAGES/products/tea.jpg";
import milkpowder from "../../IMAGES/products/milkpowder.jpg";
import biscuit from "../../IMAGES/products/biscuit.jpg";
import soap from "../../IMAGES/products/soap.jpg";
import shampoo from "../../IMAGES/products/shampoo.jpg";
import toothpaste from "../../IMAGES/products/toothpaste.jpg";
import detergent from "../../IMAGES/products/detergent.jpg";
import turmeric from "../../IMAGES/products/turmeric-powder.jpg";
import chips from "../../IMAGES/products/chips.jpg";
import cookies from "../../IMAGES/products/cookies.jpg";


const Senthil_main = () => {
  return (
    <>
      {/* Store Header */}
      <div className="store-header">
        <div className="container py-3">
          <div className="row align-items-center">
            <div className="col-md-2">
              <img src={rangaLogo} alt="Sree Ranga Department Store" className="store-logo" />
            </div>
            <div className="col-md-10">
              <h1>Senthil Departmental Stores</h1>
              <p className="mb-0">
                <i className="fas fa-map-marker-alt"></i> 123 Main Street, Dharmapuri |
                <i className="fas fa-clock ms-2"></i> Open 8AM-9PM |
                <i className="fas fa-star ms-2"></i> 4.5 (120 reviews)
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Product Grid */}
      <div className="container mb-5">
        <div className="row">
          {[
            { img: rice, title: "Premium Rice", price: "₹85/kg" },
            { img: wheat, title: "Wheat Flour", price: "₹45/kg" },
            { img: oil, title: "Sunflower Oil", price: "₹180/L" },
            { img: sugar, title: "Sugar", price: "₹42/kg" },
            { img: salt, title: "Iodized Salt", price: "₹20/kg" },
            { img: tea, title: "Tea Powder", price: "₹120/250g" },
            { img: milkpowder, title: "Milk Powder", price: "₹250/500g" },
            { img: biscuit, title: "Biscuits", price: "₹25/pack" },
            { img: soap, title: "Bathing Soap", price: "₹35/piece" },
            { img: shampoo, title: "Shampoo", price: "₹180/200ml" },
            { img: toothpaste, title: "Toothpaste", price: "₹90/100g" },
            { img: detergent, title: "Detergent", price: "₹120/kg" },
            { img: turmeric, title: "Turmeric Powder", price: "₹150/kg" },
            { img: chips, title: "Chips", price: "₹20/pack" },
            { img: cookies, title: "Cookies", price: "₹30/pack" },
          ].map((item, i) => (
            <div className="col-lg-2 col-md-4 col-sm-6 mb-4" key={i}>
              <div className="card product-card">
                <img src={item.img} className="card-img-top product-img" alt={item.title} />
                <div className="card-body">
                  <h6 className="card-title">{item.title}</h6>
                  <p className="card-text">{item.price}</p>
                  <button className="btn btn-sm btn-primary">Add to Cart</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Senthil_main;
