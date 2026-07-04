/* eslint-disable no-unused-vars */
import { Link } from "react-router-dom";
import LogoLogin from "../market.png";
import { useState } from "react";
import { createUserWithEmailAndPassword,signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";
import { useAuth } from "../Context/GlobalState.jsx";
import { useNavigate } from "react-router-dom";
import "./Login.css";

const Login = () => {
  const signIn = (e) => {
    e.preventDefault();
    signInWithEmailAndPassword(auth, email, password).then((auth) => {
      if (auth) {
        navigate("/");
      }
    }).catch((error) => alert(error.message));
  };
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const register = (e) => {
    e.preventDefault();
    createUserWithEmailAndPassword(auth, email, password).then((auth) => {
      if (auth) {
        navigate("/");
      }
    }).catch((error) => alert(error.message));
  };
  return (
    <div className="login">
      <Link to="/">
        <img src={LogoLogin} className="header-logoLogin" alt="Logo" />
      </Link>
      <div className="login-container">
        <h1>Sign In</h1>
        <form>
          <h5>Email</h5>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <h5>Password</h5>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button type="submit" className="login-signInButton" onClick={signIn}>
            Sign In
          </button>
          <p>
            By signing in you agree to the Conditions of Use & Sale. Please see
            our Privacy Notice, our Cookies Notice and our Interest-Based Ads
            Notice.
          </p>
          <button
            type="button"
            className="login-registerButton"
            onClick={register}
          >
            Create your Account
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
