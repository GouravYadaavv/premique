// import React, { useState } from "react";
// import { CheckCircle, CreditCard, Wallet } from "lucide-react";
// import { useNavigate } from "react-router-dom";

// const PaymentOptions = () => {
//   const [selected, setSelected] = useState("");
//   const navigate = useNavigate();

//   const handleOTP = async () => {
//     navigate("/order-success");
//   };

//   return (
//     <div className=" bg-gray-50 flex justify-center items-center p-6">
//       <div className="bg-white w-full max-w-md shadow-xl rounded-2xl p-6">
//         <h2 className="text-2xl font-bold text-gray-800 text-center mb-6">
//           Choose Payment Method
//         </h2>

//         {/* COD Option */}
//         <div
//           onClick={() => setSelected("cod")}
//           className={`flex items-center gap-4 border p-4 rounded-xl mb-4 cursor-pointer transition-all ${
//             selected === "cod"
//               ? "border-green-500 bg-green-50 shadow-md"
//               : "border-gray-300 hover:border-green-400"
//           }`}
//         >
//           <Wallet
//             className={`w-6 h-6 ${
//               selected === "cod" ? "text-green-500" : "text-gray-500"
//             }`}
//           />
//           <div className="flex-1">
//             <h3 className="font-semibold text-gray-800">Cash on Delivery</h3>
//             <p className="text-sm text-gray-500">
//               Pay with cash when your order is delivered
//             </p>
//           </div>
//           {selected === "cod" && (
//             <CheckCircle className="text-green-500 w-6 h-6" />
//           )}
//         </div>

//         {/* Prepaid Option */}
//         <div
//           onClick={() => setSelected("prepaid")}
//           className={`flex items-center gap-4 border p-4 rounded-xl mb-6 cursor-pointer transition-all ${
//             selected === "prepaid"
//               ? "border-green-500 bg-green-50 shadow-md"
//               : "border-gray-300 hover:border-green-400"
//           }`}
//         >
//           <CreditCard
//             className={`w-6 h-6 ${
//               selected === "prepaid" ? "text-green-500" : "text-gray-500"
//             }`}
//           />
//           <div className="flex-1">
//             <h3 className="font-semibold text-gray-800">Prepaid</h3>
//             <p className="text-sm text-gray-500">
//               Pay securely using UPI, Card, or Netbanking
//             </p>
//           </div>
//           {selected === "prepaid" && (
//             <CheckCircle className="text-green-500 w-6 h-6" />
//           )}
//         </div>

//         {/* Continue Button */}
//         <button
//         onClick={handleOTP}
//           disabled={!selected}
//           className={`w-full py-3 rounded-xl font-semibold text-white transition-all ${
//             selected
//               ? "bg-green-500 hover:bg-green-600"
//               : "bg-gray-300 cursor-not-allowed"
//           }`}
//         >
//           {selected
//             ? `Continue with ${selected.toUpperCase()}`
//             : "Select an option"}
//         </button>
//       </div>
//     </div>
//   );
// };

// export default PaymentOptions;



import React, { useState } from "react";
import { CheckCircle, Wallet } from "lucide-react";

const PaymentOptions = ({ onSelect }) => {
  const [selected, setSelected] = useState("cod");

  return (
    <div className="bg-white w-full max-w-md  rounded-2xl p-6 mt-6">
      <h2 className="text-2xl font-bold text-gray-800 text-center mb-6">
        Payment Method
      </h2>

      {/* COD Option (always selected) */}
      <div
        onClick={() => setSelected("cod")}
        className={`flex items-center gap-4 border p-4 rounded-xl mb-4 cursor-pointer transition-all ${
          selected === "cod"
            ? "border-green-500 bg-green-50 shadow-md"
            : "border-gray-300 hover:border-green-400"
        }`}
      >
        <Wallet
          className={`w-6 h-6 ${
            selected === "cod" ? "text-green-500" : "text-gray-500"
          }`}
        />
        <div className="flex-1">
          <h3 className="font-semibold text-gray-800">Cash on Delivery</h3>
          <p className="text-sm text-gray-500">
            Pay with cash when your order is delivered
          </p>
        </div>
        {selected === "cod" && (
          <CheckCircle className="text-green-500 w-6 h-6" />
        )}
      </div>

      {/* Hidden input to send selected payment */}
      <input type="hidden" name="paymentMethod" value={selected} />
    </div>
  );
};

export default PaymentOptions;

