
import { Search, Bell, UserCircle } from "lucide-react";

function Navbar() {
  return (
    <header className="navbar">

      <div>
        <h2>Restaurant Overview</h2>
        <p>Welcome back! Here's what's happening today.</p>
      </div>

      <div className="navbar-right">

        <div className="search-box">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search anything..."
          />
        </div>

        <Bell size={22} />

        <div className="profile">
          <UserCircle size={30} />
          <div>
            <strong>Admin</strong>
            <small>Restaurant Manager</small>
          </div>
        </div>

      </div>

    </header>
  );
}

export default Navbar;
