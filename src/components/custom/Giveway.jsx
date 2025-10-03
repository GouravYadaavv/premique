import React, { useState } from "react";

export default function Giveaway() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    upi: "",
    quantity: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState("");
  const [token, setToken] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const generateToken = (length = 12) => {
    const chars =
      "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
    let token = "";
    for (let i = 0; i < length; i++) {
      token += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return token;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const { name, phone, quantity } = formData;

    if (!name || !phone) {
      alert("Name and Phone are mandatory!");
      return;
    }
    if (!quantity) {
      alert("Please choose how many products you've bought.");
      return;
    }

    setSubmitting(true);

    setTimeout(() => {
      let min, max;
      if (quantity === "0") {
        min = 40;
        max = 50;
      } else if (quantity === "1-2") {
        min = 85;
        max = 89;
      } else if (quantity === "3-5") {
        min = 90;
        max = 95;
      } else if (quantity === "6-10") {
        min = 96;
        max = 97;
      } else {
        min = 98;
        max = 99;
      }

      const randomPercent = (Math.random() * (max - min) + min).toFixed(2);
      const newToken = generateToken(12);

      setResult(`Your winning percentage is ${randomPercent}%`);
      setToken(newToken);
      setSubmitted(true);
      setSubmitting(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-tr from-orange-500 via-purple-700 to-pink-600 p-6 flex justify-center items-center relative">
      <div className="bg-white bg-opacity-95 p-8 rounded-2xl shadow-lg w-full max-w-md relative z-10">
        {!submitted ? (
          <>
            <h2 className="text-3xl font-bold text-purple-700 text-center mb-2">
              Premique Giveaway
            </h2>
            <p className="text-center text-gray-700 mb-6">
              Win phones, watches & Prize Pool up to ₹1 Lakh!
            </p>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="name" className="block font-semibold mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  id="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-400"
                  required
                />
              </div>

              <div>
                <label htmlFor="phone" className="block font-semibold mb-1">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  id="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Enter your phone"
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-400"
                  required
                />
              </div>

              <div>
                <label htmlFor="email" className="block font-semibold mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-400"
                />
              </div>

              <div>
                <label htmlFor="upi" className="block font-semibold mb-1">
                  UPI ID
                </label>
                <input
                  type="text"
                  id="upi"
                  value={formData.upi}
                  onChange={handleChange}
                  placeholder="example@upi"
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-400"
                />
                <p className="text-sm text-gray-500 mt-1">
                  ⚠️ Enter the UPI ID where you want to receive the cash.
                </p>
              </div>

              <div>
                <label htmlFor="quantity" className="block font-semibold mb-1">
                  How many products did you buy?
                </label>
                <select
                  id="quantity"
                  value={formData.quantity}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-400"
                  required
                >
                  <option value="">-- Select --</option>
                  <option value="0">0</option>
                  <option value="1-2">1–2</option>
                  <option value="3-5">3–5</option>
                  <option value="6-10">6–10</option>
                  <option value="more">More than 10</option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full bg-purple-700 text-white font-semibold py-3 rounded-lg hover:bg-purple-800 transition"
                disabled={submitting}
              >
                {submitting ? "Submitting..." : "Submit & Participate"}
              </button>
            </form>
          </>
        ) : (
          <>
           
              <div className="text-center animate-fadeIn">
                <h3 className="text-2xl font-bold text-orange-500 mb-3">
                  Thanks for Participating!
                </h3>
                <p className="text-lg mb-3">{result}</p>
                <p className="text-lg mb-3">
                  <strong>Full Name:</strong> {formData.name}
                </p>
                <p className="text-lg mb-3">
                  <strong>Phone:</strong> {formData.phone}
                </p>
                {formData.email && (
                  <p className="text-lg mb-3">
                    <strong>Email:</strong> {formData.email}
                  </p>
                )}
                {formData.upi && (
                  <p className="text-lg mb-3">
                    <strong>UPI ID:</strong> {formData.upi}
                  </p>
                )}
                <p className="text-lg mb-3">
                  Your Token: <span className="font-bold">{token}</span>
                </p>

                <a
                  href="/"
                  className="inline-block bg-orange-500 text-white font-semibold px-6 py-3 rounded-lg hover:bg-orange-600 transition"
                >
                  Shop Now
                </a>
              </div>

              <div className="bg-yellow-50 p-6 mt-4 rounded-2xl shadow-md w-full max-w-2xl mx-auto space-y-4">
                <p className="text-2xl font-extrabold text-gray-800 border-b-2 border-yellow-300 pb-2">
                  ⚠️ Important Instructions
                </p>

                <p className="text-gray-700 text-lg leading-relaxed">
                  1️⃣ Only one registration is allowed per participant.
                </p>

                <p className="text-gray-700 text-lg leading-relaxed">
                  2️⃣ Multiple entries using the same number will lead to
                  disqualification.
                </p>

                <p className="text-gray-700 text-lg leading-relaxed">
                  3️⃣ Keep a screenshot of your token for reference.
                </p>

                <p className="text-gray-700 text-lg leading-relaxed">
                  4️⃣ Winner will be announced on our Instagram{" "}
                  <a
                    href="https://www.instagram.com/premique"
                    target="_blank"
                    className="text-blue-600 underline font-semibold"
                  >
                    @premique
                  </a>{" "}
                  on 10th September.
                </p>

                <p className="text-gray-700 text-lg leading-relaxed">
                  5️⃣ Prize will be sent to your UPI ID.
                </p>
              </div>
            
          </>
        )}
      </div>

      <style>
        {`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fadeIn {
            animation: fadeIn 0.7s ease-in-out;
          }
        `}
      </style>
    </div>
  );
}

// import React, { useState } from "react";

// export default function Giveaway() {
//   const [formData, setFormData] = useState({
//     name: "",
//     phone: "",
//     email: "",
//     upi: "",
//     quantity: "",
//   });
//   const [submitted, setSubmitted] = useState(false);
//   const [result, setResult] = useState("");
//   const [token, setToken] = useState("");

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.id]: e.target.value });
//   };

//   const generateToken = (length = 12) => {
//     const chars =
//       "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
//     let token = "";
//     for (let i = 0; i < length; i++) {
//       token += chars.charAt(Math.floor(Math.random() * chars.length));
//     }
//     return token;
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     const { name, phone, quantity } = formData;

//     if (!name || !phone) {
//       alert("Name and Phone are mandatory!");
//       return;
//     }
//     if (!quantity) {
//       alert("Please choose how many products you've bought.");
//       return;
//     }

//     let min, max;
//     if (quantity === "0") {
//       min = 40;
//       max = 50;
//     } else if (quantity === "1-2") {
//       min = 85;
//       max = 89;
//     } else if (quantity === "3-5") {
//       min = 90;
//       max = 95;
//     } else if (quantity === "6-10") {
//       min = 96;
//       max = 97;
//     } else {
//       min = 98;
//       max = 99;
//     }

//     const randomPercent = (Math.random() * (max - min) + min).toFixed(2);
//     const newToken = generateToken(12);

//     setResult(`Your winning percentage is ${randomPercent}%`);
//     setToken(newToken);
//     setSubmitted(true);
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-tr from-orange-500 via-purple-700 to-pink-600 p-6 relative flex justify-center items-start">
//       {/* Decorative icons */}
//       <div className="absolute text-[120px] opacity-10 top-10 left-5">👗</div>
//       <div className="absolute text-[120px] opacity-10 bottom-20 right-10">
//         👛
//       </div>

//       {/* Form container */}
//       <div className="bg-white bg-opacity-95 p-8 rounded-2xl shadow-lg w-full max-w-md relative z-10">
//         {!submitted ? (
//           <>
//             <h2 className="text-3xl font-bold text-purple-700 text-center mb-2">
//               Premique Giveaway
//             </h2>
//             <p className="text-center text-gray-700 mb-6">
//               Win phones, watches & Prize Pool up to ₹1 Lakh!
//             </p>

//             <form onSubmit={handleSubmit} className="space-y-4">
//               <div>
//                 <label htmlFor="name" className="block font-semibold mb-1">
//                   Full Name *
//                 </label>
//                 <input
//                   type="text"
//                   id="name"
//                   value={formData.name}
//                   onChange={handleChange}
//                   placeholder="Enter your name"
//                   className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-400"
//                   required
//                 />
//               </div>

//               <div>
//                 <label htmlFor="phone" className="block font-semibold mb-1">
//                   Phone Number *
//                 </label>
//                 <input
//                   type="tel"
//                   id="phone"
//                   value={formData.phone}
//                   onChange={handleChange}
//                   placeholder="Enter your phone"
//                   className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-400"
//                   required
//                 />
//               </div>

//               <div>
//                 <label htmlFor="email" className="block font-semibold mb-1">
//                   Email Address
//                 </label>
//                 <input
//                   type="email"
//                   id="email"
//                   value={formData.email}
//                   onChange={handleChange}
//                   placeholder="Enter your email"
//                   className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-400"
//                 />
//               </div>

//               <div>
//                 <label htmlFor="upi" className="block font-semibold mb-1">
//                   UPI ID
//                 </label>
//                 <input
//                   type="text"
//                   id="upi"
//                   value={formData.upi}
//                   onChange={handleChange}
//                   placeholder="example@upi"
//                   className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-400"
//                 />
//               </div>

//               <div>
//                 <label htmlFor="quantity" className="block font-semibold mb-1">
//                   How many products did you buy?
//                 </label>
//                 <select
//                   id="quantity"
//                   value={formData.quantity}
//                   onChange={handleChange}
//                   className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-400"
//                 >
//                   <option value="">-- Select --</option>
//                   <option value="0">0</option>
//                   <option value="1-2">1–2</option>
//                   <option value="3-5">3–5</option>
//                   <option value="6-10">6–10</option>
//                   <option value="more">More than 10</option>
//                 </select>
//               </div>

//               <button
//                 type="submit"
//                 className="w-full bg-purple-700 text-white font-semibold py-3 rounded-lg hover:bg-purple-800 transition"
//               >
//                 Submit & Participate
//               </button>
//             </form>
//           </>
//         ) : (
//           <div className="text-center animate-fadeIn">
//             <h3 className="text-2xl font-bold text-orange-500 mb-3">
//               Thanks for Participating!
//             </h3>
//             <p className="text-lg mb-3">{result}</p>
//             <p className="text-lg mb-6">
//               Your Token: <span className="font-bold">{token}</span>
//             </p>
//             <a
//               href="/"
//               className="inline-block bg-orange-500 text-white font-semibold px-6 py-3 rounded-lg hover:bg-orange-600 transition"
//             >
//               Shop Now
//             </a>
//           </div>
//         )}
//       </div>

//       {/* Tailwind animation */}
//       <style>
//         {`
//           @keyframes fadeIn {
//             from { opacity: 0; transform: translateY(20px); }
//             to { opacity: 1; transform: translateY(0); }
//           }
//           .animate-fadeIn {
//             animation: fadeIn 0.7s ease-in-out;
//           }
//         `}
//       </style>
//     </div>
//   );
// }
