import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { CardElement, useElements, useStripe } from "@stripe/react-stripe-js";
import { doc, setDoc } from "firebase/firestore";
import { db } from "../firebase";
import { useAuth } from "../Context/GlobalState";
import { getBaskettotal } from "../Context/AppReducer";
import CheckoutProduct from "./CheckoutProduct";
import axios from "./axios";
import "./Payment.css";

const Payment = () => {
  const { basket, user, dispatch } = useAuth();

  const [clientSecret, setClientSecret] = useState("");
  const [error, setError] = useState("");
  const [disabled, setDisabled] = useState(true);
  const [processing, setProcessing] = useState(false);
  const [succeeded, setSucceeded] = useState(false);

  const stripe = useStripe();
  const elements = useElements();
  const navigate = useNavigate();

  useEffect(() => {
    const getClientSecret = async () => {
      if (basket.length === 0) return;

      try {
        const response = await axios.post(
          `/payments/create?total=${getBaskettotal(basket) * 100}`
        );

        setClientSecret(response.data.clientSecret);
      } catch (err) {
        console.error("Axios Error:", err);
      }
    };

    getClientSecret();
  }, [basket]);

  const handleChange = (event) => {
    setDisabled(event.empty);
    setError(event.error ? event.error.message : "");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!stripe || !elements) return;

    setProcessing(true);
console.log("clientSecret =", clientSecret);
    try {
      const { error, paymentIntent } = await stripe.confirmCardPayment(
        clientSecret,
        {
          payment_method: {
            card: elements.getElement(CardElement),
          },
        }
      );

      if (error) {
        setError(error.message);
        setProcessing(false);
        return;
      }

      await setDoc(
        doc(db, "users", user.uid, "orders", paymentIntent.id),
        {
          basket,
          amount: paymentIntent.amount,
          created: paymentIntent.created,
        }
      );

      dispatch({
        type: "EMPTY_BASKET",
      });

      setSucceeded(true);
      setProcessing(false);
      setError("");

      navigate("/orders", { replace: true });
    } catch (err) {
      console.error(err);
      setError(err.message);
      setProcessing(false);
    }
  };

  const total = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(getBaskettotal(basket));

  return (
    <div className="payment">
      <div className="container">
        <h1>
          Checkout (<Link to="/checkout">{basket.length} items</Link>)
        </h1>

        <div className="payment-section">
          <div className="payment-title">
            <h3>Delivery Address</h3>
          </div>

          <div className="payment-address">
            <p>{user?.email}</p>
            <p>Mansoura, Egypt</p>
          </div>
        </div>

        <div className="payment-section">
          <div className="payment-title">
            <h3>Review Items and Delivery</h3>
          </div>

          <div className="payment-items">
            {basket.map((item) => (
              <CheckoutProduct
                key={item.id}
                id={item.id}
                title={item.title}
                image={item.image}
                price={item.price}
                rating={item.rating}
              />
            ))}
          </div>
        </div>

        <div className="payment-section">
          <div className="payment-title">
            <h3>Payment Method</h3>
          </div>

          <div className="payment-details">
            <form onSubmit={handleSubmit}>
              <CardElement onChange={handleChange} />

              <div className="payment-priceContainer">
                <h3>Order Total: {total}</h3>

                <button
                  type="submit"
                  disabled={processing || disabled || succeeded}
                >
                  <span>{processing ? "Processing..." : "Buy Now"}</span>
                </button>
              </div>

              {error && <p style={{ color: "red" }}>{error}</p>}
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Payment;