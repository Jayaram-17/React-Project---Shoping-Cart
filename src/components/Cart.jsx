import CartItem from "./CartItem";

function Cart({ cartItems, removeItem }) {
  const total = cartItems.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="cart">
      <h2>Cart</h2>

      {cartItems.length === 0 && <p>Cart is empty</p>}

      {cartItems.map((item) => (
        <CartItem key={item.id} item={item} removeItem={removeItem} />
      ))}

      <h3>Total: ₹{total}</h3>
    </div>
  );
}

export default Cart;
