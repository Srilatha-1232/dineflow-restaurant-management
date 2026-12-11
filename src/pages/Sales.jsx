
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

function Sales() {
  const orders = JSON.parse(
    localStorage.getItem("dineflow_orders")
  ) || [];

  const totalRevenue = orders.reduce(
    (sum, order) => sum + order.total,
    0
  );

  const completedOrders = orders.filter(
    (order) => order.status === "Completed"
  ).length;

  const pendingOrders = orders.filter(
    (order) => order.status === "Pending"
  ).length;

  const salesData = Object.values(
    orders.reduce((result, order) => {
      const date = order.date;

      if (!result[date]) {
        result[date] = {
          date,
          revenue: 0,
        };
      }

      result[date].revenue += order.total;

      return result;
    }, {})
  );

  return (
    <div className="sales-page">
      <div className="page-heading">
        <h1>Sales Summary</h1>
        <p>Monitor your restaurant business performance</p>
      </div>

      <div className="sales-stats">
        <div className="sales-card">
          <h3>Total Revenue</h3>
          <h2>₹{totalRevenue.toLocaleString("en-IN")}</h2>
        </div>

        <div className="sales-card">
          <h3>Total Orders</h3>
          <h2>{orders.length}</h2>
        </div>

        <div className="sales-card">
          <h3>Completed Orders</h3>
          <h2>{completedOrders}</h2>
        </div>

        <div className="sales-card">
          <h3>Pending Orders</h3>
          <h2>{pendingOrders}</h2>
        </div>
      </div>

      <div className="sales-chart">
        <h2>Revenue by Order Date</h2>

        {salesData.length === 0 ? (
          <p>No sales data available. Create an order first.</p>
        ) : (
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={salesData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="revenue" fill="#ff7043" />
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
}

export default Sales;
