function CartItem({ item, removeItem }) {
  return (
    <div className="cart-item">
      <span>{item.title}</span>
      <span>₹{item.price}</span>
      <button onClick={() => removeItem(item.id)}>Remove</button>
    </div>
  );
}

export default CartItem;
