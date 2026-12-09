import { useState } from "react";

function ProductList(props) {
  const [search, setSearch] = useState("");

  const shownProducts = props.products.filter(function (product) {
    return product.name.toLowerCase().includes(search.toLowerCase());
  });

  return (
    <section className="box">
      <div className="list-head">
        <h2>Products <span className="count">({props.products.length})</span></h2>
        <input
          className="search"
          placeholder="Search product..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {shownProducts.length === 0 ? (
        <p className="empty">No products found.</p>
      ) : (
        <div className="table-box">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Short</th>
                <th>Price</th>
                <th>Stock</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {shownProducts.map(function (product) {
                return (
                  <tr key={product._id}>
                    <td><strong>{product.name}</strong></td>
                    <td>{product.shortName && <span className="tag">{product.shortName}</span>}</td>
                    <td>Rs.{product.price}</td>
                    <td>
                      {product.quantity === 0 ? (
                        <span className="badge Cancelled">Out of stock</span>
                      ) : product.quantity <= 5 ? (
                        <span className="badge Low">{product.quantity} left</span>
                      ) : (
                        product.quantity
                      )}
                    </td>
                    <td>
                      <button className="small" onClick={() => props.onEdit(product)}>
                        Edit
                      </button>
                      <button className="small red" onClick={() => props.onDelete(product._id)}>
                        Delete
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

export default ProductList;
