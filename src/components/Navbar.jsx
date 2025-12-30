function Navbar({ cartCount }) {
  return (
    <nav className="navbar">
      <h2 className="logo">MyShop</h2>
      <div className="nav-links">
        <span>Shop</span>
        <span>Cart ({cartCount})</span>
      </div>
    </nav>
  );
}

export default Navbar;
