
import { useState, useEffect } from "react";

import {
  IndianRupee,
  ShoppingBag,
  Users,
  Utensils
} from "lucide-react";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid
} from "recharts";

import StatCard from "../components/StatCard";

function Dashboard() {
  const [orders, setOrders] = useState([]);
  const [menuItems, setMenuItems] = useState([]);

  useEffect(() => {
    function loadDashboardData() {
      const savedOrders =
        JSON.parse(localStorage.getItem("dineflow_orders")) || [];

      const savedMenu =
        JSON.parse(localStorage.getItem("dineflow_menu")) || [];

      setOrders(savedOrders);
      setMenuItems(savedMenu);
    }

    loadDashboardData();

    window.addEventListener("focus", loadDashboardData);

    return () => {
      window.removeEventListener("focus", loadDashboardData);
    };
  }, []);

  // Calculate total revenue
  const totalRevenue = orders.reduce(
    (sum, order) => sum + Number(order.total || 0),
    0
  );

  // Calculate unique customers
  const totalCustomers = new Set(
    orders.map((order) => order.customer.toLowerCase())
  ).size;

  // Generate sales chart data
  const salesData = Object.values(
    orders.reduce((result, order) => {
      const date = order.date;

      if (!result[date]) {
        result[date] = {
          day: date,
          sales: 0
        };
      }

      result[date].sales += Number(order.total || 0);

      return result;
    }, {})
  );

  // Find popular food items
  const popularItems = Object.values(
    orders.reduce((result, order) => {
      if (!result[order.food]) {
        result[order.food] = {
          name: order.food,
          quantity: 0
        };
      }

      result[order.food].quantity += Number(order.quantity || 0);

      return result;
    }, {})
  )
    .sort((a, b) => b.quantity - a.quantity)
    .slice(0, 4);

  // Display latest orders
  const recentOrders = orders.slice(0, 5);

  return (
    <div className="dashboard">

      <div className="stats-grid">

        <StatCard
          title="Total Revenue"
          value={`₹${totalRevenue.toLocaleString("en-IN")}`}
          change="Based on saved orders"
          icon={IndianRupee}
        />

        <StatCard
          title="Total Orders"
          value={orders.length}
          change="All customer orders"
          icon={ShoppingBag}
        />

        <StatCard
          title="Customers"
          value={totalCustomers}
          change="Unique customers"
          icon={Users}
        />

        <StatCard
          title="Menu Items"
          value={menuItems.length}
          change="Available food items"
          icon={Utensils}
        />

      </div>

      <div className="content-grid">

        <div className="chart-card">

          <h3>Sales Overview</h3>
          <p>Revenue from your saved orders</p>

          {salesData.length === 0 ? (
            <p>No sales data available. Create an order first.</p>
          ) : (
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={salesData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Bar
                  dataKey="sales"
                  fill="#f97316"
                  radius={[6, 6, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          )}

        </div>

        <div className="popular-card">

          <h3>Popular Items</h3>

          {popularItems.length === 0 ? (
            <p>No food orders available yet.</p>
          ) : (
            popularItems.map((item, index) => (
              <div className="popular-item" key={item.name}>
                <span>
                  {index + 1}. {item.name}
                </span>
                <strong>{item.quantity} orders</strong>
              </div>
            ))
          )}

        </div>

      </div>

      <div className="orders-card">

        <h3>Recent Orders</h3>

        <div className="table-wrapper">

          <table>
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Food Item</th>
                <th>Amount</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>

              {recentOrders.length === 0 ? (
                <tr>
                  <td colSpan="5">No orders available</td>
                </tr>
              ) : (
                recentOrders.map((order) => (
                  <tr key={order.id}>
                    <td>#{String(order.id).slice(-6)}</td>
                    <td>{order.customer}</td>
                    <td>{order.food}</td>
                    <td>₹{order.total}</td>
                    <td>
                      <span className={`status ${order.status.toLowerCase()}`}>
                        {order.status}
                      </span>
                    </td>
                  </tr>
                ))
              )}

            </tbody>
          </table>

        </div>

      </div>

    </div>
  );
}

export default Dashboard;
