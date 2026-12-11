
import { useState } from "react";

function Billing() {
  const orders = JSON.parse(
    localStorage.getItem("dineflow_orders")
  ) || [];

  const [selectedId, setSelectedId] = useState("");

  const selectedOrder = orders.find(
    (order) => order.id === Number(selectedId)
  );

  const tax = selectedOrder ? selectedOrder.total * 0.05 : 0;
  const grandTotal = selectedOrder
    ? selectedOrder.total + tax
    : 0;

  function printBill() {
    window.print();
  }

  return (
    <div className="billing-page">
      <div className="page-heading">
        <h1>Billing Management</h1>
        <p>Generate and print customer bills</p>
      </div>

      <div className="billing-container">
        <h2>Select Customer Order</h2>

        <select
          value={selectedId}
          onChange={(e) => setSelectedId(e.target.value)}
        >
          <option value="">Choose an order</option>

          {orders.map((order) => (
            <option key={order.id} value={order.id}>
              {order.customer} - ₹{order.total}
            </option>
          ))}
        </select>

        {selectedOrder && (
          <div className="bill-receipt">
            <h2>DineFlow Restaurant</h2>
            <p>Customer Invoice</p>

            <hr />

            <p><strong>Customer:</strong> {selectedOrder.customer}</p>
            <p><strong>Order Date:</strong> {selectedOrder.date}</p>
            <p><strong>Order ID:</strong> {selectedOrder.id}</p>

            <hr />

            <div className="bill-row">
              <span>Food Item</span>
              <strong>{selectedOrder.food}</strong>
            </div>

            <div className="bill-row">
              <span>Quantity</span>
              <strong>{selectedOrder.quantity}</strong>
            </div>

            <div className="bill-row">
              <span>Subtotal</span>
              <strong>₹{selectedOrder.total.toFixed(2)}</strong>
            </div>

            <div className="bill-row">
              <span>Tax (5%)</span>
              <strong>₹{tax.toFixed(2)}</strong>
            </div>

            <hr />

            <div className="bill-row grand-total">
              <span>Grand Total</span>
              <strong>₹{grandTotal.toFixed(2)}</strong>
            </div>

            <button onClick={printBill}>
              Print Bill
            </button>
          </div>
        )}

        {orders.length === 0 && (
          <p>No orders available. Please create an order first.</p>
        )}
      </div>
    </div>
  );
}

export default Billing;
