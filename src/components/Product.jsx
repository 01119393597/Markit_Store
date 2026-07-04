import starIcon from "../assets/star-solid-full.svg";
import { useAuth } from "../Context/GlobalState";
import "./Product.css";

const Product = ({ image, title, price, rating, id }) => {
  const { dispatch } = useAuth();
  const addToBasket = () => {
    dispatch({
      type: "ADD_TO_BASKET",
      item: {
        id: id,
        title: title,
        image: image,
        price: price,
        rating: rating,
      },
    });
  };
  return (
    <div className="product">
      <div className="product-info">
        <h3>{title}</h3>

        <p className="product-price">
          <small>$</small>
          <strong>{price}</strong>
        </p>

        <div className="product-rating">
          {Array(rating)
            .fill()
            .map((_, index) => (
              <img key={index} src={starIcon} alt="star" />
            ))}
        </div>
      </div>

      <img className="product-image" src={image} alt={title} />

      <button onClick={addToBasket}>Add to Cart</button>
    </div>
  );
};

export default Product;
