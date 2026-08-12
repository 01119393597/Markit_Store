import starIcon from "../assets/star-solid-full.svg";
import { useAuth } from "../Context/GlobalState";
import "./CheckoutProduct.css";

/*props */
const CheckoutProduct = ({ id, image, title, price, rating, hiddenButton }) => {
  const { dispatch } = useAuth();
  const removeFromBasket = () => {
    dispatch({
      type: "REMOVE_FROM_BASKET",
      id: id,
    });
  };
  return (
    <div className="checkout-product">
      <img className="checkoutproduct-img" src={image} />
      <div className="checkoutproduct-info">
        <p className="checkoutproduct-title">{title}</p>
        <p className="checkoutproduct-price">
          <small>$</small>
          <strong>{price}</strong>
        </p>
        <div className="checkoutproduct-rating">
          {Array(rating)
            .fill()
            .map((_, i) => (
              <img className="checkoutproduct-star" key={i} src={starIcon} />
            ))}
        </div>
        {!hiddenButton && (
          <button className="remove-btn" onClick={removeFromBasket}>
            Remove from Basket
          </button>
        )}
      </div>
    </div>
  );
};

export default CheckoutProduct;
