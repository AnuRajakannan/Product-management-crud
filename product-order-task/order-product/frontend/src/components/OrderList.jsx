import { useState } from "react";


function OrderList(props) {
  const [filter, setFilter] = useState("");

  const shownOrders = props.orders.filter(function (order) {
    return filter === "" || order.status === filter;
  });

  return (
    <section className="box">
      <div className="list-head">
        <h2>Orders <span className="count">({shownOrders.length})</span></h2>
        <select className="search" value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option value="">All orders</option>
          <option value="Pending">Pending</option>
          <option value="Confirmed">Confirmed</option>
          <option value="Delivered">Delivered</option>
          <option value="Cancelled">Cancelled</option>
        </select>
      </div>

      {shownOrders.length === 0 ? (
        <p className="empty">No orders found.</p>
      ) : (
        <div className="table-box">
          <table>
            <thead>
              <tr>
                <th>Customer</th>
                <th>Product</th>
                <th>Qty</th>
                <th>Amount</th>
                <th>Status</th>
                <th>Date</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {shownOrders.map(function (order) {
                return (
                  <tr key={order._id}>
                    <td>{order.customerName}</td>
                    <td>{order.productName}</td>
                    <td>{order.quantity}</td>
                    <td>Rs.{order.amount}</td>
                    <td>
                      <span className={"badge " + order.status}>{order.status}</span>
                    </td>
                    <td>{new Date(order.createdAt).toLocaleDateString()}</td>
                    <td>
                      {order.status === "Pending" && (
                        <button className="small" onClick={() => props.onChangeStatus(order._id, "Confirmed")}>
                          Confirm
                        </button>
                      )}
                      {order.status === "Confirmed" && (
                        <button className="small" onClick={() => props.onChangeStatus(order._id, "Delivered")}>
                          Deliver
                        </button>
                      )}
                      {(order.status === "Pending" || order.status === "Confirmed") && (
                        <button className="small red" onClick={() => props.onChangeStatus(order._id, "Cancelled")}>
                          Cancel
                        </button>
                      )}
                      {(order.status === "Delivered" || order.status === "Cancelled") && "-"}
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

export default OrderList;
