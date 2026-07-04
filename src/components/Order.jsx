import moment from "moment";
import CheckoutProduct from "./CheckoutProduct";
import CurrencyFormat from "react-currency-format";

const Order = ({ order }) => {
  return (
    <div className="order">
      <h2>Order</h2>
      <p>{moment.unix(order.created).format("MMMM Do YYYY, h:mm:ss a")}</p>
      <p className="order-id">
        <small>Order ID: {order.id}</small>
      </p>
      {order.basket?.map((item) => (
        <CheckoutProduct
          key={item.id}
          item={item}
          title={item.title}
          price={item.price}
          image={item.image}
          rating={item.rating}
          hiddenButton
        />
      ))}
      <CurrencyFormat
        renderText={(value) => (
          <h3 className="order-total">Order Total: {value}</h3>
        )}
        value={order.amount * 100} // Convert to cents
        decimalScale={2}
        displayType={"text"}
        thousandSeparator={true}
        prefix={"$"}
      />
    </div>
  );
};

export default Order;
