import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { fetchProducts } from "./redux/productSlice";
import { addItems, removeItems } from "./redux/slice";

const Product = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  const productSelector = useSelector((state) => state.products.items);

  const cartSelector = useSelector((state) => state.cart.items);

  console.log(productSelector);
  console.log(cartSelector.length);
  console.log(cartSelector, "cartselector");

  return (
    <div className="grid">
      {productSelector.map((items) => (
        <div className="card" key={items.id}>
          {/* Product Image */}
          <img src={items.image} alt={items.title} className="product-img" />

          <div className="content">
            <div className="id">ID: {items.id}</div>
            <div className="title">{items.title}</div>
            <div className="price">${items.price}</div>
            <div className="category">{items.category}</div>

            {cartSelector.find((cartItems) => cartItems.id == items.id) ? (
              <button
                onClick={() => dispatch(removeItems(items))}
                className="Remove-To-Cart" 
              >
                Remove To Cart
              </button>
            ) : (
              <button
                type="button"
                onClick={() => dispatch(addItems(items))}
                className="Add-To-Cart"
              >
                Add To Cart
              </button>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

export default Product;
