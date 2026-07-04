import { useAuth } from "../Context/GlobalState";
import { getBaskettotal } from "../Context/AppReducer";
import { useNavigate } from "react-router-dom";
import "./Subtotal.css";

const Subtotal = () => {
  const { basket } = useAuth();
  const navigate = useNavigate();

  const total = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(getBaskettotal(basket));

  return (
    <div className="subtotal">
      <p>
        Subtotal ({basket.length} items): <strong>{total}</strong>
      </p>

      <small className="subtotal-gift">
        <input type="checkbox" />
        This order contains a gift
      </small>

      <button onClick={() => navigate("/payment")}>Proceed to Checkout</button>
    </div>
  );
};

export default Subtotal;
