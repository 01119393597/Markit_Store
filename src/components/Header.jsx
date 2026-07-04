import { Link } from "react-router-dom";
import "./Header.css";
import Logo from "../market.png";
import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useAuth } from "../Context/GlobalState";
import {
  faMagnifyingGlass,
  faBasketShopping,
  faBars,
} from "@fortawesome/free-solid-svg-icons";
import { auth } from "../firebase";
import { signOut } from "firebase/auth";

const Header = () => {
  const { user, basket } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleAuthentication = () => {
    if (user) {
      signOut(auth);
    }
  };

  return (
    <div className="header">
      {/* Logo */}
      <Link to="/">
        <img src={Logo} className="header-logo" alt="Logo" />
      </Link>

      {/* Menu Button */}
      <button
        className="menu-btn"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <FontAwesomeIcon icon={faBars} />
      </button>

      {/* Search */}
      <div className="header-search">
        <input
          className="header-searchInput"
          type="text"
          placeholder="Search products..."
        />
        <div className="header-searchIcon">
          <FontAwesomeIcon icon={faMagnifyingGlass} />
        </div>
      </div>

      {/* Navigation */}
      <div className={`header-nav ${menuOpen ? "active" : ""}`}>
        <Link
          to={!user ? "/login" : "/"}
          className="header-link"
          onClick={handleAuthentication}
        >
          <div className="header-option">
            <span className="header-optionLineOne">
              Hello, {user ? user.email : "Guest"}
            </span>
            <span className="header-optionLineTwo">
              {user ? "Sign Out" : "Sign In"}
            </span>
          </div>
        </Link>

        <Link to="/orders" className="header-link">
          <div className="header-option">
            <span className="header-optionLineOne">Returns</span>
            <span className="header-optionLineTwo">& Orders</span>
          </div>
        </Link>

        <Link to="/prime" className="header-link">
          <div className="header-option">
            <span className="header-optionLineOne">Your</span>
            <span className="header-optionLineTwo">Prime</span>
          </div>
        </Link>

        <Link to="/checkout" className="header-link">
          <div className="header-basket">
            <FontAwesomeIcon
              icon={faBasketShopping}
              className="header-basketIcon"
            />
            <span className="header-basketCount">
              {basket?.length}
            </span>
          </div>
        </Link>
      </div>
    </div>
  );
};

export default Header;