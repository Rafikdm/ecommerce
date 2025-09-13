import React, { useState } from "react";

function Cart({ cartItems, removeFromCart, clearCart, user }) {
  const [address, setAddress] = useState("");
  const [orderMessage, setOrderMessage] = useState("");

  const total = cartItems.reduce((acc, item) => acc + item.price, 0);

  return (
    <div style={{ maxWidth: "500px", margin: "20px auto" }}>
      {cartItems.length === 0 ? (
        <p>Votre panier est vide</p>
      ) : (
        <>
          {cartItems.map((item, index) => (
            <div
              key={index}
              className="cart-item"
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginBottom: "10px",
              }}
            >
              <span>
                {item.name} - {item.price} DA
              </span>
              <button
                className="remove-btn"
                onClick={() => removeFromCart(item.id)}
              >
                ❌ Retirer
              </button>
            </div>
          ))}

          <h3>Total: {total} DA</h3>

          
          {clearCart && (
            <button
              onClick={clearCart}
              style={{
                marginTop: "10px",
                padding: "6px 12px",
                backgroundColor: "#555",
                color: "white",
                border: "none",
                borderRadius: "4px",
                cursor: "pointer",
              }}
            >
              Vider le panier
            </button>
          )}

          
          <div style={{ marginTop: "20px" }}>
            <h3>Adresse de livraison</h3>
            <textarea
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="Votre adresse complète"
              rows={3}
              style={{ width: "100%", marginBottom: "10px" }}
            />

            <button
              onClick={async () => {
                if (!user)
                  return alert("Vous devez être connecté pour passer une commande");
                if (!address) return alert("Merci de saisir votre adresse");

                try {
                  const res = await fetch("http://localhost:5000/orders", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                      userId: user.id,
                      cart: cartItems,
                      address,
                    }),
                  });

                  const data = await res.json();

                  if (res.ok) {
                    setOrderMessage("✅ Commande passée avec succès !");
                    if (clearCart) clearCart();
                    setAddress("");
                  } else {
                    setOrderMessage(data.message || "Erreur lors de la commande");
                  }
                } catch (err) {
                  console.error(err);
                  setOrderMessage("Erreur serveur");
                }
              }}
              style={{
                padding: "10px 20px",
                backgroundColor: "#0b3d91",
                color: "white",
                border: "none",
                borderRadius: "5px",
                cursor: "pointer",
              }}
            >
              Passer la commande (Paiement à la livraison)
            </button>

            {orderMessage && (
              <p style={{ marginTop: "10px" }}>{orderMessage}</p>
            )}
          </div>
        </>
      )}
    </div>
  );
}

export default Cart;
