import { useSelector } from "react-redux";

const AddToCart = () => {
  const cartSelector = useSelector((state) => state.cart.items);
  console.log(cartSelector.length);
  return (
    <div className="cart">
      <img
        src="https://media.istockphoto.com/id/1206806317/vector/shopping-cart-icon-isolated-on-white-background.jpg?s=612x612&w=0&k=20&c=1RRQJs5NDhcB67necQn1WCpJX2YMfWZ4rYi1DFKlkNA="
        alt="Cart"
        className="cart-img"
      />
      <span className="cart-count">
        {cartSelector.length ||
          JSON.parse(localStorage.getItem("cart"))?.length ||
          0}
      </span>
    </div>
  );
};
export default AddToCart;
