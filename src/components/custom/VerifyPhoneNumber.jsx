// // import React, { useState } from "react";
// // import { setUpRecaptcha } from "./firebase";
// // import { auth } from "./firebase";
// // import { signInWithPhoneNumber } from "firebase/auth";

// // function VerifyPhoneNumber() {
// //   const [phone, setPhone] = useState("");
// //   const [otp, setOtp] = useState("");
// //   const [confirmationResult, setConfirmationResult] = useState(null);

// //   const sendOtp = async () => {
// //     if (phone === "" || phone.length < 10) return alert("Enter valid number");
// //     try {
// //       const confirmation = await setUpRecaptcha("+91" + phone);
// //       setConfirmationResult(confirmation);
// //       alert("OTP sent to " + phone);
// //     } catch (error) {
// //       console.error(error);
// //     }
// //   };

// //   const verifyOtp = async () => {
// //     if (!otp || !confirmationResult) return;
// //     try {
// //       await confirmationResult.confirm(otp);
// //       alert("Phone number verified successfully!");
// //     } catch (error) {
// //       alert("Invalid OTP");
// //     }
// //   };

// //   return (
// //     <div className="p-5">
// //       <h2>Phone Verification</h2>
// //       <input
// //         type="text"
// //         placeholder="Enter phone number"
// //         value={phone}
// //         onChange={(e) => setPhone(e.target.value)}
// //       />
// //       <div id="recaptcha-container"></div>
// //       <button onClick={sendOtp}>Send OTP</button>

// //       <br />

// //       <input
// //         type="text"
// //         placeholder="Enter OTP"
// //         value={otp}
// //         onChange={(e) => setOtp(e.target.value)}
// //       />
// //       <button onClick={verifyOtp}>Verify OTP</button>
// //     </div>
// //   );
// // }

// // export default VerifyPhoneNumber;


// import React, { useState } from 'react'


// import { getAuth, RecaptchaVerifier, signInWithPhoneNumber } from 'firebase/auth';




// const VerifyPhoneNumber = () => {

//     const [phone, setPhone] = useState("");

//     const sendOtp = async () =>{
//         try {
//             const recaptcha = new RecaptchaVerifier(auth, "recaptcha", {});
//             const confirmation =await signInWithPhoneNumber(auth, phone, recaptcha);
//             console.log(confirmation);
//         } catch (error) {
//             console.log(error);
//         }
//     }
//   return (
//     <div className=" flex items-center justify-center bg-gradient-to-br from-yellow-50 to-white p-4">
//       <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-6 sm:p-8 flex flex-col gap-6">
//         <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 text-center">
//           Phone Verification
//         </h2>

//         <div className="flex flex-col gap-0">
//           {/* Phone input */}
//           <div className="flex flex-col gap-3">
//             <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden">
//               <div className="flex items-center px-3">
//                 <span className="text-lg mr-2">🇮🇳</span>{" "}
//                 {/* Indian Flag Emoji */}
//                 <span className="text-gray-700 select-none">+91</span>
//               </div>
//               <input
//               value={phone}
//               onChange={(phone) =>setPhone("+" + phone)}
//                 type="text"
//                 placeholder="Enter phone number"
//                 className="flex-1 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-yellow-400 transition-all"
//               />
//             </div>
//           </div>

//           <div id="recaptcha-container" className="my-2"></div>

//           <button className="w-full py-3 bg-yellow-500 hover:bg-yellow-600 text-black font-semibold rounded-lg shadow-md transition-all"
//           onClick={sendOtp}>
//             Send OTP
//           </button>
//         </div>


//         <div id='recaptcha'></div>

//         <div className="flex flex-col gap-4">
//           {/* OTP input */}
//           <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden shadow-sm">
//             <div className="flex items-center px-3 ">
//               <span className="text-lg mr-2">🔒</span>{" "}
//               {/* lock icon ya OTP icon optional */}
//               <span className="text-gray-700 select-none">OTP</span>
//             </div>
//             <input
            
//               type="text"
//               placeholder="Enter OTP"
//               className="flex-1 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-yellow-400 transition-all text-center tracking-widest text-lg font-medium"
//               maxLength={6}
//             />
//           </div>

//           <button className="w-full py-3 bg-green-500 hover:bg-green-600 text-white font-semibold rounded-lg shadow-md transition-all">
//             Verify OTP
//           </button>
//         </div>

//         <p className="text-sm text-gray-500 text-center">
//           We will never share your phone number with anyone.
//         </p>
//       </div>
//     </div>
//   );
// }

// export default VerifyPhoneNumber



import React, { useState } from "react";
import { RecaptchaVerifier, signInWithPhoneNumber } from "firebase/auth";
import { auth } from "@/firebase/setup";
import { Link, useNavigate } from "react-router-dom";
 // ✅ yahan tum apna path use karo

const VerifyPhoneNumber = () => {
  const [phone, setPhone] = useState("");
  const [user, setUser] =useState(null);
  const [otp, setOtp] =useState("");
const navigate = useNavigate();

  // Recaptcha setup


  // OTP bhejna
  const sendOtp = async () => {
   
    // if (phone.length < 10) {
    //   alert("Enter valid phone number");
    //   return;
    // }
    try {
       
     const recaptcha = new RecaptchaVerifier(
       "recaptcha",
       {
         size: "invisible",
         callback: (response) => {
        
         },
         "expired-callback": () => {
         
         },
       },
       auth
     );
   
     const confirmation = await signInWithPhoneNumber(
       auth,
       "+91" + phone,
       recaptcha
     );
     setUser(confirmation);
    } catch (error) {
      console.log(error);
      alert("Failed to send OTP");
    }
  };

  const handleVerifyOtp = async () => {
    navigate("/address")
  }

  // OTP verify karna
   const verifyOtp =async() => {
        try {
          const data =  await user.confirm(otp);
          console.log(data);
        } catch (error) {
            console.log(error)
        }
   }

  return (
    <div className="flex items-center justify-center bg-gradient-to-br from-yellow-50 to-white p-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-6 sm:p-8 flex flex-col gap-6">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 text-center">
          Phone Verification
        </h2>

        {/* Phone input */}
        <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden">
          <div className="flex items-center px-3">
            <span className="text-lg mr-2">🇮🇳</span>
            <span className="text-gray-700 select-none">+91</span>
          </div>
          <input
            value={phone}
            onChange={(e) => setPhone( e.target.value)}
            type="text"
            placeholder="Enter phone number"
            className="flex-1 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-yellow-400 transition-all"
          />
        </div>

        {/* Recaptcha container */}
        <div id="recaptcha" className="my-2"></div>

        <button
          onClick={sendOtp}
          className="w-full py-3 bg-yellow-500 hover:bg-yellow-600 text-black font-semibold rounded-lg shadow-md transition-all"
        >
          Send OTP
        </button>

        {/* OTP input */}
        <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden shadow-sm">
          <div className="flex items-center px-3">
            <span className="text-lg mr-2">🔒</span>
            <span className="text-gray-700 select-none">OTP</span>
          </div>
          <input
          value={otp}
           onChange={(e) => setOtp(e.target.value)}
            type="text"
            placeholder="Enter OTP"
            maxLength={6}
            className="flex-1 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-yellow-400 transition-all text-center tracking-widest text-lg font-medium"
          />
        </div>
                <button
         onClick={handleVerifyOtp}
          className="w-full py-3 bg-green-500 hover:bg-green-600 text-white font-semibold rounded-lg shadow-md transition-all"
        >
          Verify OTP
        </button>

        <p className="text-sm text-gray-500 text-center">
          We will never share your phone number with anyone.
        </p>
      </div>
    </div>
  );
};

export default VerifyPhoneNumber;
