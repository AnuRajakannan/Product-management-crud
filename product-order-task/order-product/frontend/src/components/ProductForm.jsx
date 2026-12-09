import { useState, useEffect } from "react";


function ProductForm(props) {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [quantity, setQuantity] = useState("");
  const[shortName,setShortName]=useState("");
  const [error, setError] = useState("");

  const isEditing = props.editProduct !== null;

  
  useEffect(
    function () {
      if (props.editProduct) {
        setName(props.editProduct.name);
        setPrice(props.editProduct.price);
        setQuantity(props.editProduct.quantity);
        setShortName(props.editProduct.shortName);
        setError("");
      }
    },
    [props.editProduct]
  );

  function clearForm() {
    setName("");
    setPrice("");
    setQuantity("");
    setShortName("");
    setError("");
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (name.trim() === "") {
      setError("Please enter the product name");
      return;
    }
    if (price === "" || Number(price) <= 0) {
      setError("Price must be more than 0");
      return;
    }
    if (quantity === "" || Number(quantity) < 0 || Number(quantity) % 1 !== 0) {
      setError("Quantity must be a whole number (0 or more)");
      return;
    }

    if(shortName.length>4|| shortName.trim()===""){

      setError("ShortName length must be only 4 Characters");
      return;
    }
    setError("");

    const product = { name: name, price: Number(price), quantity: Number(quantity),shortName:shortName };
    const id = isEditing ? props.editProduct._id : null;

    const worked = await props.onSave(id, product);
    if (worked) clearForm();
  }

  function handleCancel() {
    clearForm();
    props.onCancelEdit();
  }

  return (
    <section className="box">
      <h2>{isEditing ? "Edit Product" : "Add Product"}</h2>

      {error !== "" && <p className="error-text">{error}</p>}

      <form onSubmit={handleSubmit}>
        <label>Name</label>
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Wireless Mouse" />

        <label>Price (Rs.)</label>
        <input type="number" value={price} onChange={(e) => setPrice(e.target.value)} placeholder="500" />

        <label>Quantity</label>
        <input type="number" value={quantity} onChange={(e) => setQuantity(e.target.value)} placeholder="10" />

 <label>ShortName</label>
 <input type="text" value={shortName} onChange={(e) => setShortName(e.target.value)} placeholder="WM" />
 
 
 
         <div className="btn-row">
          <button type="submit">{isEditing ? "Update" : "Add Product"}</button>
          {isEditing && (
            <button type="button" className="grey" onClick={handleCancel}>
              Cancel
            </button>
          )}
        </div>
      </form>
    </section>
  );
}

export default ProductForm;
