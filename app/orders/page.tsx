"use client";

import { useEffect, useState } from "react";
import axios from "axios";

export default function OrdersPage() {

  const [orders, setOrders] = useState([]);

  useEffect(() => {

    const token =
      localStorage.getItem("token");

    axios.get(
      `${process.env.NEXT_PUBLIC_API_URL}/api/orders/my-orders`,
      {
        headers: {
          Authorization:
            `Bearer ${token}`
        }
      }
    )
    .then((res) => {

      setOrders(res.data);

    })
    .catch((err) => {

      console.log(err);

    });

  }, []);

  return (

    <div className="max-w-6xl mx-auto p-10">

      <h1 className="text-4xl font-black mb-10">

        My Orders

      </h1>

      {orders.map((order:any) => (

        <div
          key={order.id}
          className="border rounded-xl p-6 mb-5"
        >

          <h2 className="text-2xl font-bold">

            Order #{order.id}

          </h2>

          <p>Name: {order.customer_name}</p>

          <p>Email: {order.customer_email}</p>

          <p>Phone: {order.phone}</p>

          <p>Amount: ₹{order.amount}</p>

          <p>Status: {order.status}</p>
          <p className="text-green-600 font-bold">
           Tracking Status:
           {order.tracking_status}
          </p>
          <p>Date: {order.created_at}</p>

        </div>

      ))}

    </div>

  );
}