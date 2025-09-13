import React from "react";
import tshirtImg from "../assets/images/tshirt.jpg";
import pantalonImg from "../assets/images/pantalon.jpg";
import chaussuresImg from "../assets/images/chaussures.jpg";

function Products({ products, addToCart }) {
  return (
    <div style={{ padding: "20px", minHeight: "100vh", backgroundColor: "#f5f7fa" }}>
      <h1 style={{ color: "#0d1b2a", marginBottom: "20px" }}>Produits</h1>
      <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
        {products.map((p) => {
          
          let imgSrc;
          if (p.image.startsWith("http")) {
            imgSrc = p.image; 
          } else if (p.image === "tshirt.jpg") {
            imgSrc = tshirtImg;
          } else if (p.image === "pantalon.jpg") {
            imgSrc = pantalonImg;
          } else if (p.image === "chaussures.jpg") {
            imgSrc = chaussuresImg;
          } else {
            imgSrc = `http://localhost:5000/uploads/${p.image}`; 
          }

          return (
            <div
              key={p.id}
              style={{
                borderRadius: "12px",
                overflow: "hidden",
                width: "220px",
                backgroundColor: "white",
                boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
                textAlign: "center",
                transition: "transform 0.2s, box-shadow 0.2s",
                cursor: "pointer",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-5px)";
                e.currentTarget.style.boxShadow = "0 8px 12px rgba(0,0,0,0.2)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "0 4px 6px rgba(0,0,0,0.1)";
              }}
            >
              <img
                src={imgSrc}
                alt={p.name}
                style={{ width: "100%", height: "150px", objectFit: "cover" }}
              />
              <h3 style={{ color: "#0d1b2a", margin: "10px 0" }}>{p.name}</h3>
              <p style={{ color: "#333", marginBottom: "10px" }}>{p.price} DA</p>
              <button
                onClick={() => addToCart(p)}
                style={{
                  marginBottom: "15px",
                  padding: "8px 15px",
                  borderRadius: "25px",
                  border: "none",
                  backgroundColor: "#0d1b2a",
                  color: "white",
                  fontWeight: "bold",
                  cursor: "pointer",
                  transition: "background-color 0.2s, transform 0.2s",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = "#1a2c4a";
                  e.currentTarget.style.transform = "scale(1.05)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = "#0d1b2a";
                  e.currentTarget.style.transform = "scale(1)";
                }}
              >
                Ajouter au panier
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Products;
