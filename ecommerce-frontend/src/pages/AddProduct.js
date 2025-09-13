import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function AddProduct({ setProducts }) {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("haut"); 
  const [imageFile, setImageFile] = useState(null);
  const navigate = useNavigate();

  const handleAddProduct = async () => {
    if (!name || !price || !imageFile || !category)
      return alert("Tous les champs sont requis");

    const formData = new FormData();
    formData.append("name", name);
    formData.append("price", price);
    formData.append("category", category); 
    formData.append("image", imageFile);

    try {
      const res = await fetch("http://localhost:5000/products", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      if (res.ok) {
        const updatedRes = await fetch("http://localhost:5000/products");
        const updatedProducts = await updatedRes.json();
        setProducts(updatedProducts);

        alert("Produit ajouté !");
        navigate("/");
      } else {
        alert(data.message || "Erreur lors de l'ajout");
      }
    } catch (err) {
      console.error(err);
      alert("Erreur serveur");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Ajouter un produit</h1>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "10px",
          maxWidth: "400px",
        }}
      >
        <input
          type="text"
          placeholder="Nom du produit"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{ padding: "8px" }}
        />
        <input
          type="number"
          placeholder="Prix"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          style={{ padding: "8px" }}
        />
        
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          style={{ padding: "8px" }}
        >
          <option value="haut">Vêtements haut</option>
          <option value="bas">Vêtements bas</option>
          <option value="chaussure">Chaussures</option>
          <option value="accessoire">Accessoires</option>
        </select>
        <input
          type="file"
          accept="image/*"
          onChange={(e) => setImageFile(e.target.files[0])}
          style={{ padding: "8px" }}
        />
        <button
          onClick={handleAddProduct}
          style={{
            padding: "8px 12px",
            backgroundColor: "#0b3d91",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          Ajouter
        </button>
      </div>
    </div>
  );
}

export default AddProduct;
