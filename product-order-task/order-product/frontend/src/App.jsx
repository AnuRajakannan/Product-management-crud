import { useState, useEffect } from "react";
import ProductForm from "./components/ProductForm";
import OrderForm from "./components/OrderForm";
import ProductList from "./components/ProductList";
import OrderList from "./components/OrderList";


const API = "http://localhost:5001/api";


async function sendRequest(url, method, data) {
  const options = {
    method: method,
    headers: { "Content-Type": "application/json" },
  };
  if (data) {
    options.body = JSON.stringify(data);
  }
  const response = await fetch(url, options);
  const result = await response.json();
  if (response.ok === false) {
    throw new Error(result.message);
  }
  return result;
}

function App() {
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [editProduct, setEditProduct] = useState(null); 
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);


  async function loadData() {
    try {
      setProducts(await sendRequest(API + "/products", "GET"));
      setOrders(await sendRequest(API + "/orders", "GET"));
    } catch (error) {
      showMessage("Cannot connect to the backend. Is it running?", true);
    }
  }


  useEffect(function () {
    loadData();
  }, []);

  
  function showMessage(text, error) {
    setMessage(text);
    setIsError(error);
    setTimeout(function () {
      setMessage("");
    }, 4000);
  }


  async function saveProduct(id, product) {
    try {
      if (id) {
        await sendRequest(API + "/products/" +id, "PUT", product);
        showMessage("Product updated", false);
      } else {
        await sendRequest(API + "/products", "POST", product);
        showMessage("Product added", false);
      }
      setEditProduct(null);
      loadData();
      return true;
    } catch (error) {
      showMessage(error.message, true);
      return false;
    }
  }

  async function deleteProduct(id) {
    if (window.confirm("Delete this product?") === false) return;
    try {
      await sendRequest(API + "/products/" + id, "DELETE");
      showMessage("Product deleted", false);
    } catch (error) {
      showMessage(error.message, true);
    }
    loadData();
  }

 
  async function placeOrder(order) {
    try {
      const newOrder = await sendRequest(API + "/orders", "POST", order);
      showMessage("Order placed. Total: Rs." + newOrder.amount, false);
      loadData();
      return true;
    } catch (error) {
      showMessage(error.message, true);
      loadData();
      return false;
    }
  }

  async function changeStatus(id, status) {
    if (status === "Cancelled") {
      if (window.confirm("Cancel this order? The stock will be returned.") === false) return;
    }
    try {
      await sendRequest(API + "/orders/" + id + "/status", "PATCH", { status: status });
      showMessage("Order is now " + status, false);
    } catch (error) {
      showMessage(error.message, true);
    }
    loadData();
  }

  return (
    <div>
      <header className="header">
        <div className="header-inner">
          <h1>Product & Order Management</h1>
          <p>Manage your inventory and track customer orders in one place</p>
        </div>
      </header>

      {message !== "" && <div className={isError ? "toast error" : "toast success"}>{message}</div>}

      <main className="page">
        <div className="stats">
          <div className="stat">
            <div className="stat-icon i1">📦</div>
            <div><div className="stat-value">{products.length}</div><div className="stat-label">Products</div></div>
          </div>
          <div className="stat">
            <div className="stat-icon i2">🧾</div>
            <div><div className="stat-value">{orders.length}</div><div className="stat-label">Total orders</div></div>
          </div>
          <div className="stat">
            <div className="stat-icon i3">⏳</div>
            <div>
              <div className="stat-value">{orders.filter((o) => o.status === "Pending").length}</div>
              <div className="stat-label">Pending orders</div>
            </div>
          </div>
          <div className="stat">
            <div className="stat-icon i4">💰</div>
            <div>
              <div className="stat-value">
                Rs.{orders.filter((o) => o.status !== "Cancelled").reduce((sum, o) => sum + o.amount, 0)}
              </div>
              <div className="stat-label">Revenue</div>
            </div>
          </div>
        </div>

        <div className="top-row">
          <ProductForm editProduct={editProduct} onSave={saveProduct} onCancelEdit={() => setEditProduct(null)} />
          <OrderForm products={products} onPlaceOrder={placeOrder} />
        </div>

        <ProductList products={products} onEdit={setEditProduct} onDelete={deleteProduct} />

        <OrderList orders={orders} onChangeStatus={changeStatus} />
      </main>
    </div>
  );
}

export default App;
