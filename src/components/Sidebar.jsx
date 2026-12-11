
import {
  LayoutDashboard,
  Utensils,
  ShoppingCart,
  Receipt,
  ChartColumn,
  Settings
} from "lucide-react";

function Sidebar({ activePage, setActivePage }) {

  const menuItems = [
    { name: "Dashboard", icon: LayoutDashboard },
    { name: "Menu", icon: Utensils },
    { name: "Orders", icon: ShoppingCart },
    { name: "Billing", icon: Receipt },
    { name: "Sales", icon: ChartColumn }
  ];

  return (
    <aside className="sidebar">

      <div className="logo">
        <Utensils size={28} />
        <h2>DineFlow</h2>
      </div>

      <p className="menu-label">MAIN MENU</p>

      <nav>
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <button
              key={item.name}
              className={`nav-item ${
                activePage === item.name ? "active" : ""
              }`}
              onClick={() => setActivePage(item.name)}
            >
              <Icon size={20} />
              <span>{item.name}</span>
            </button>
          );
        })}
      </nav>

      <div className="sidebar-bottom">
        <Settings size={19} />
        <span>Settings</span>
      </div>

    </aside>
  );
}

export default Sidebar;
