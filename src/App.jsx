// /* eslint-disable react-hooks/exhaustive-deps */
// import { Route, Routes } from "react-router-dom";
// import "../src/App.css";
// import Header from "./components/Header";
// import Login from "./components/Login";
// import { useEffect } from "react";
// import { auth } from "./firebase";
// import { useAuth } from "./Context/GlobalState.jsx";
// import Home from "./components/Home";
// import Checkout from "./components/Checkout.jsx";
// import Payment from "./components/Payment.jsx";

// const App = () => {
//   const { dispatch } = useAuth();
//   useEffect(() => {
//     auth.onAuthStateChanged((authUser) => {
//       if (authUser) {
//         dispatch({
//           type: "SET_USER",
//           user: authUser,
//         });
//       } else {
//         dispatch({
//           type: "SET_USER",
//           user: null,
//         });
//       }
//     });
//   }, []);
//   return (
//     <div className="app">
//       <Routes>
//         <Route
//           path="/"
//           element={
//             <>
//               <Header />
//               <Home />
//             </>
//           }
//         />
//         <Route
//           path="/checkout"
//           element={
//             <>
//               <Header />
//               <Checkout />
//             </>
//           }
//         />
//         <Route
//           path="/payment"
//           element={
//             <>
//               <Header />
//               <Payment />
//             </>
//           }
//         />
//         <Route path="/login" element={<Login />} />
//         <Route path="*" element={<h1>page not found</h1>} />
//       </Routes>
//     </div>
//   );
// };

// export default App;
import { useEffect } from "react";
import { Route, Routes } from "react-router-dom";
import { onAuthStateChanged } from "firebase/auth";
import { loadStripe } from "@stripe/stripe-js";
import { Elements } from "@stripe/react-stripe-js";

import "./App.css";

import { auth } from "./firebase";
import { useAuth } from "./Context/GlobalState";

import Header from "./components/Header";
import Home from "./components/Home";
import Login from "./components/Login";
import Checkout from "./components/Checkout";
import Payment from "./components/Payment";
import Orders from "./components/Orders";

const App = () => {
  const { dispatch } = useAuth();
  const stripePromise = loadStripe(
    "pk_test_51To2OAGsbkLdccW0CEH8EnTZGW1yuMO2wcxDcfw48bzQrNSujl1bRqLeSAe9ydAbIhKoTOVbDorujv4hgYNnGzqN00ECymLTB8",
  );

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (authUser) => {
      dispatch({
        type: "SET_USER",
        user: authUser,
      });
    });

    return unsubscribe;
  }, [dispatch]);

  return (
    <div className="app">
      <Routes>
        <Route
          path="/"
          element={
            <>
              <Header />
              <Home />
            </>
          }
        />

        <Route
          path="/checkout"
          element={
            <>
              <Header />
              <Checkout />
            </>
          }
        />

        <Route
          path="/payment"
          element={
            <>
              <Header />
              <Elements stripe={stripePromise}>
                <Payment />
              </Elements>
            </>
          }
        />

        <Route
          path="/orders"
          element={
            <>
              <Header />
              <Orders />
            </>
          }
        />

        <Route path="/login" element={<Login />} />

        <Route path="*" element={<h1>Page Not Found</h1>} />
      </Routes>
    </div>
  );
};

export default App;
