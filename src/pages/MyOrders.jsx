import OrderData from '@/components/custom/OrderData'
import useErrorLogout from '@/hooks/use-error-logout';
import axios from 'axios';
import React, { useEffect, useState } from 'react'


const MyOrders = () => {
  const [orders, setOrders] =useState([]);
 

  useEffect(() => {
    const getMyOrders = async () =>{
    try {
      const res = await axios.get(import.meta.env.VITE_API_URL + "/get-orders-by-user-id", {
        headers : {
          Authorization : `Bearer ${localStorage.getItem("token")}`
        }
      })
      const {data} = res.data;
      setOrders(data);
    
    } catch (error) {
      return 
    }}
    getMyOrders();
   }, [])

  return (
    <div className="w-[90vw] lg:w-[50vw] mx-auto my-2 sm:my-8 grid gap-3">
      <h1 className="text-2xl font-bold">My Orders</h1>
      {/* {orders.length >= 1 && (
        <h2 className="text-xl font-bold text-gray-800 text-center bg-amber-400 p-4 rounded">
          Your order will be delivered in 4–10 days depending on your location.
        </h2>
      )} */}

      {orders.length >= 1 && (
        <h2 className="text-lg sm:text-xl font-semibold text-gray-900 text-center bg-amber-200/80 p-4 rounded-lg shadow-md border border-amber-300">
          🎉 Your order is confirmed! It will be delivered in{" "}
          <span className="font-bold">4–10 days</span> depending on your
          location.
        </h2>
      )}

      <div className="grid gap-3">
        {orders.length === 0 ? (
          <h1>No order to Show</h1>
        ) : (
          orders.map((order) => (
            <OrderData phone={order.phone} key={order._id} {...order} />
          ))
        )}
      </div>
    </div>
  );
}

export default MyOrders
