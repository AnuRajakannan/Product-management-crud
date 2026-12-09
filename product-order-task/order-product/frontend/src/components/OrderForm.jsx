import { useState } from "react";


function OrderForm(props) {
  const [customerName, setCustomerName] = useState("");
  const [productId, setProductId] = useState("");
  const [quantity, setQuantity] = useState("");
  const [error, setError] = useState("");


  const availableProducts = props.products.filter(function (product) {
    return product.quantity > 0;
  });

 
  const chosenProduct = props.products.find(function (product) {
    return product._id === productId;
  });

  async function handleSubmit(event) {
    event.preventDefault();

    if (customerName.trim() === "") {
      setError("Please enter the customer name");
      return;
    }
    if (productId === "") {
      setError("Please choose a product");
      return;
    }
    if (quantity === "" || Number(quantity) <= 0 || Number(quantity) % 1 !== 0) {
      setError("Quantity must be a whole number more than 0");
      return;
    }
    if (chosenProduct && Number(quantity) > chosenProduct.quantity) {
      setError("Only " + chosenProduct.quantity + " available in stock");
      return;
    }
    setError("");

    const order = { customerName: customerName, productId: productId, quantity: Number(quantity) };

    const worked = await props.onPlaceOrder(order);
    if (worked) {
      setCustomerName("");
      setProductId("");
      setQuantity("");
    }
  }

  return (
    <section className="box">
      <h2>Place Order</h2>

      {error !== "" && <p className="error-text">{error}</p>}

      <form onSubmit={handleSubmit}>
        <label>Customer name</label>
        <input value={customerName} onChange={(e) => setCustomerName(e.target.value)} placeholder="Ravi" />

        <label>Product</label>
        <select value={productId} onChange={(e) => setProductId(e.target.value)}>
          <option value="">-- choose a product --</option>
          {availableProducts.map(function (product) {
            return (
              <option key={product._id} value={product._id}>
                {product.name} - Rs.{product.price} ({product.quantity} left)
              </option>
            );
          })}
        </select>

        <label>Quantity</label>
        <input type="number" value={quantity} onChange={(e) => setQuantity(e.target.value)} placeholder="1" />

        {chosenProduct && Number(quantity) > 0 && (
          <p className="total">Total: Rs.{chosenProduct.price * Number(quantity)}</p>
        )}

        <div className="btn-row">
          <button type="submit">Place Order</button>
        </div>
      </form>
    </section>
  );
}

export default OrderForm;
