import chekoutad from "../assets/add.jpg";
import { useAuth } from "../Context/GlobalState";
import CheckoutProduct from "./CheckoutProduct";
import Subtotal from "./Subtotal";
import "./Checkout.css";

const Checkout = () => {

  const { user, basket } = useAuth();
  return (
    <div className="checkout">
      <div className="ckeckout-left">
        <div>
          <img className="checkout-ad" src={chekoutad} />

          <h3 className="checkout-email">Hello, {user?.email}</h3>
          <h2 className="checkout-title">Your Shopping Basket</h2>
          {basket.length > 0 ? (
            basket.map((item) => (
              <CheckoutProduct
                key={item.id}
                id={item.id}
                title={item.title}
                image={item.image}
                price={item.price}
                rating={item.rating}
              />
            ))
          ) : (
            <div className="empty-basket">
              <h2>Your Shopping Basket is Empty</h2>
              <p>Add some products to see them here.</p>
            </div>
          )}
        </div>
      </div>
      <div className="ckeckout-right">
        <Subtotal />
      </div>
    </div>
  );
};

export default Checkout;
