import React from "react";
import { Link } from "react-router-dom";

function Navbar({ cartCount, total, user, setUser, handleFilter }) {
  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem("user");
    localStorage.removeItem("token");
  };

  return (
    <nav
      style={{
        background: "#030f34ed",
        padding: "10px 20px",
        color: "white",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      {/* Partie gauche */}
      <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>
        <Link to="/" style={{ color: "white", textDecoration: "none" }}>
          <h2>🛒 Kivo</h2>
        </Link>

        {!user ? (
          <>
            <Link
              to="/login"
              style={{
                color: "white",
                textDecoration: "none",
                padding: "5px 10px",
                border: "1px solid white",
                borderRadius: "5px",
              }}
            >
              Se connecter
            </Link>
            <Link
              to="/register"
              style={{
                color: "white",
                textDecoration: "none",
                padding: "5px 10px",
                border: "1px solid white",
                borderRadius: "5px",
              }}
            >
              S'inscrire
            </Link>
          </>
        ) : (
          <>
            <span>Bienvenue, {user.username}</span>
            <button
              onClick={handleLogout}
              style={{
                marginLeft: "10px",
                padding: "5px 10px",
                borderRadius: "5px",
                border: "none",
                cursor: "pointer",
                backgroundColor: "grey",
                color: "white",
              }}
            >
              Déconnexion
            </button>
          </>
        )}
      </div>

      
      <div>
        <select
          onChange={(e) => handleFilter(e.target.value)}
          defaultValue="all"
          style={{ padding: "5px 10px", borderRadius: "5px", cursor: "pointer" }}
        >
          <option value="all">Tous</option>
          <option value="haut">Hauts</option>
          <option value="bas">Bas</option>
          <option value="chaussure">Chaussures</option>
          <option value="accessoire">Accessoires</option>
        </select>
      </div>

      
      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
        {user && user.role === "admin" && (
          <Link
            to="/add-product"
            style={{
              color: "white",
              textDecoration: "none",
              padding: "5px 10px",
              border: "1px solid white",
              borderRadius: "5px",
            }}
          >
            Ajouter un produit
          </Link>
        )}

        <Link
          to="/cart"
          style={{
            color: "white",
            textDecoration: "none",
            fontSize: "18px",
            background: "teal",
            padding: "8px 15px",
            borderRadius: "5px",
          }}
        >
          Panier ({cartCount}) - {total} DA
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
