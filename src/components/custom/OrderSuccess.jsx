import React from "react";
import { motion } from "framer-motion";
import { CheckCircle } from "lucide-react";
import { Link } from "react-router-dom";

const OrderSuccess = () => {
  return (
    <div className="flex items-center justify-center mt-5  px-4">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="bg-white shadow-2xl rounded-2xl p-8 max-w-md w-full text-center"
      >
        {/* ✅ Success Icon */}
        <motion.div
          initial={{ rotate: -180, scale: 0 }}
          animate={{ rotate: 0, scale: 1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="flex justify-center mb-6"
        >
          <CheckCircle className="w-20 h-20 text-green-500 drop-shadow-lg" />
        </motion.div>

        {/* 🎉 Success Text */}
        <h1 className="text-2xl font-bold text-gray-800 mb-3">
          Order Placed Successfully 🎉
        </h1>
        <p className="text-gray-600 text-base mb-8">
          Thank you for your order! We’ll notify you once it’s shipped. Sit back
          & relax — your items are on the way.
        </p>

        {/* 🎯 Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/">
            <button className="w-full sm:w-auto px-6 py-3 bg-green-500 text-white font-semibold rounded-xl shadow-md hover:bg-green-600 transition-all">
              Continue Shopping
            </button>
          </Link>

          <Link to="/orders">
            <button className="w-full sm:w-auto px-6 py-3 bg-gray-100 text-gray-800 font-semibold rounded-xl shadow hover:bg-gray-200 transition-all">
              View My Orders
            </button>
          </Link>
        </div>
      </motion.div>
    </div>
  );
};

export default OrderSuccess;
