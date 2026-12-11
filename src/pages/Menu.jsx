
import { useState, useEffect } from "react";

function Menu() {
  const [menuItems, setMenuItems] = useState(() => {
    const savedItems = localStorage.getItem("dineflow_menu");

    return savedItems
      ? JSON.parse(savedItems)
      : [
          { id: 1, name: "Chicken Biryani", category: "Main Course", price: 220 },
          { id: 2, name: "Veg Fried Rice", category: "Main Course", price: 150 },
          { id: 3, name: "Paneer Butter Masala", category: "Main Course", price: 180 },
          { id: 4, name: "Chocolate Cake", category: "Dessert", price: 100 },
        ];
  });

  const [name, setName] = useState("");
  const [category, setCategory] = useState("Main Course");
  const [price, setPrice] = useState("");
  const [search, setSearch] = useState("");

  useEffect(() => {
    localStorage.setItem("dineflow_menu", JSON.stringify(menuItems));
  }, [menuItems]);

  function addItem(e) {
    e.preventDefault();

    if (!name.trim() || !price || Number(price) <= 0) {
      alert("Please enter a valid food name and price.");
      return;
    }

    const newItem = {
      id: Date.now(),
      name: name.trim(),
      category,
      price: Number(price),
    };

    setMenuItems([...menuItems, newItem]);

    setName("");
    setPrice("");
  }

  function deleteItem(id) {
    setMenuItems(menuItems.filter((item) => item.id !== id));
  }

  const filteredItems = menuItems.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="menu-page">
      <div className="page-heading">
        <h1>Menu Management</h1>
        <p>Manage your restaurant food items</p>
      </div>

      <form className="menu-form" onSubmit={addItem}>
        <input
          type="text"
          placeholder="Food name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option>Main Course</option>
          <option>Starters</option>
          <option>Dessert</option>
          <option>Beverages</option>
        </select>

        <input
          type="number"
          placeholder="Price (₹)"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          min="1"
        />

        <button type="submit">Add Food Item</button>
      </form>

      <input
        className="menu-search"
        type="text"
        placeholder="Search food items..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="menu-list">
        <h2>Food Items ({filteredItems.length})</h2>

        {filteredItems.length === 0 ? (
          <p>No food items found.</p>
        ) : (
          filteredItems.map((item) => (
            <div className="menu-item" key={item.id}>
              <div>
                <h3>{item.name}</h3>
                <p>{item.category}</p>
              </div>

              <strong>₹{item.price}</strong>

              <button
                className="delete-btn"
                onClick={() => deleteItem(item.id)}
              >
                Delete
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Menu;
