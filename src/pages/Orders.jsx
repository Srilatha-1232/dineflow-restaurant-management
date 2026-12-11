
import { useState, useEffect } from "react";

function Orders() {
  const [menuItems] = useState(() => {
    return JSON.parse(localStorage.getItem("dineflow_menu")) || [];
  });

  const [orders, setOrders] = useState(() => {
    return JSON.parse(localStorage.getItem("dineflow_orders")) || [];
  });

  const [customer, setCustomer] = useState("");
  const [foodId, setFoodId] = useState("");
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    localStorage.setItem("dineflow_orders", JSON.stringify(orders));
  }, [orders]);

  const selectedFood = menuItems.find(
    (item) => item.id === Number(foodId)
  );

  const total = selectedFood
    ? selectedFood.price * Number(quantity)
    : 0;

  function placeOrder(e) {
    e.preventDefault();

    if (!customer.trim() || !selectedFood || Number(quantity) < 1) {
      alert("Please enter valid order details.");
      return;
    }

    const newOrder = {
      id: Date.now(),
      customer: customer.trim(),
      food: selectedFood.name,
      quantity: Number(quantity),
      total: total,
      status: "Pending",
      date: new Date().toLocaleDateString(),
    };

    setOrders((previousOrders) => [newOrder, ...previousOrders]);

    setCustomer("");
    setFoodId("");
    setQuantity(1);

    alert("Order placed successfully!");
  }

  function completeOrder(id) {
    setOrders((previousOrders) =>
      previousOrders.map((order) =>
        order.id === id
          ? { ...order, status: "Completed" }
          : order
      )
    );
  }

  return (
    <div className="orders-page">
      <div className="page-heading">
        <h1>Orders Management</h1>
        <p>Create and manage customer orders</p>
      </div>

      <form className="order-form" onSubmit={placeOrder}>
        <h2>Create New Order</h2>

        <input
          type="text"
          placeholder="Customer Name"
          value={customer}
          onChange={(e) => setCustomer(e.target.value)}
        />

        <select
          value={foodId}
          onChange={(e) => setFoodId(e.target.value)}
          required
        >
          <option value="">Select Food Item</option>

          {menuItems.map((item) => (
            <option key={item.id} value={item.id}>
              {item.name} - ₹{item.price}
            </option>
          ))}
        </select>

        <input
          type="number"
          min="1"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
          placeholder="Quantity"
        />

        <div className="order-total">
          Total Amount: ₹{total}
        </div>

        <button type="submit">Place Order</button>
      </form>

      <div className="orders-list">
        <h2>Recent Orders ({orders.length})</h2>

        {orders.length === 0 ? (
          <p>No orders available. Create your first order!</p>
        ) : (
          orders.map((order) => (
            <div className="order-item" key={order.id}>
              <div>
                <h3>{order.customer}</h3>
                <p>{order.food} × {order.quantity}</p>
                <small>{order.date}</small>
              </div>

              <strong>₹{order.total}</strong>

              <span className={order.status === "Completed" ? "completed" : "pending"}>
                {order.status}
              </span>

              {order.status === "Pending" && (
                <button
                  className="complete-btn"
                  onClick={() => completeOrder(order.id)}
                >
                  Complete
                </button>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Orders;
