// import { useState } from "react";
// import Order from "./Order";
// import { useEffect } from "react";
// import { useAuth } from "../Context/GlobalState";
// import { collection } from "firebase/firestore";
// import { db } from "../firebase";
// import { query, orderBy } from "firebase/firestore";
// import { onSnapshot } from "firebase/firestore";

// const Orders = () => {
//   const [orders, setOrders] = useState([]);
//   const { user } = useAuth();
//   useEffect(() => {
//     // Fetch orders from the backend or API
//     if (user) {
//       const collref = collection(db, "users", user?.uid, "orders");
//       const orderedRef = query(collref, orderBy("created", "desc"));
//       onSnapshot(orderedRef, (querySnapshot) => {
//         setOrders(
//           querySnapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })),
//         );
//       });
//     } else {
//       setOrders([]);
//     }
//   }, [user]);
//   return (
//     <div className="orders">
//       <h1>Your Orders</h1>
//       <div className="orders-order">
//         {orders?.map((order) => (
//           <Order key={order.id} order={order} />
//         ))}
//       </div>
//     </div>
//   );
// };

// export default Orders;

import { useEffect, useState } from "react";
import Order from "./Order";
import { useAuth } from "../Context/GlobalState";
import { db } from "../firebase";
import {
  collection,
  query,
  orderBy,
  onSnapshot,
} from "firebase/firestore";

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const { user } = useAuth();

  useEffect(() => {
    if (!user) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setOrders([]);
      return;
    }

    const collRef = collection(db, "users", user.uid, "orders");
    const q = query(collRef, orderBy("created", "desc"));

    const unsubscribe = onSnapshot(q, (snapshot) => {
      setOrders(
        snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }))
      );
    });

    return () => unsubscribe();
  }, [user]);

  if (!user) {
    return (
      <div className="orders">
        <h1>Your Orders</h1>
        <div className="orders-order" />
      </div>
    );
  }

  return (
    <div className="orders">
      <h1>Your Orders</h1>

      <div className="orders-order">
        {orders.map((order) => (
          <Order key={order.id} order={order} />
        ))}
      </div>
    </div>
  );
};

export default Orders;