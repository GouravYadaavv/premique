import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function OrderPopup() {
  const [popup, setPopup] = useState(null);
  const [visible, setVisible] = useState(false); // slide animation ke liye
  const navigate = useNavigate();

  useEffect(() => {
    const fetchPopup = async () => {
      try {
        const res = await fetch(`${import.meta.env.VITE_API_URL}/popup`);
        const data = await res.json();
        setPopup(data.popup);
        setVisible(true); // show popup
        // 3 second ke baad slide down
        setTimeout(() => setVisible(false), 3000);
      } catch {}
    };

    // fetchPopup();
    const interval = setInterval(fetchPopup, 10000); // 10 sec interval
    return () => clearInterval(interval);
  }, []);

  if (!popup) return null;

  return (
    <div
      onClick={() => navigate(popup.product.link)}
      className={`
        fixed bottom-5 right-5 bg-yellow-200 shadow-xl rounded-lg border border-yellow-500 px-4 py-3 cursor-pointer z-[9999]
        transform transition-all duration-500
        ${visible ? "translate-y-0 opacity-100" : "translate-y-20 opacity-0"}
      `}
    >
      {/* <p className="text-sm text-gray-700">
        <span className="font-semibold">{popup.name}</span> from {popup.city}{" "}
        {popup.offer}{" "}
        <span className="font-semibold text-orange-600">
          {popup.product.title}
        </span>{" "}
        🎉
      </p> */}
    </div>
  );
}

// import { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";

// // 🔹 Random Arrays
// const names = [
//   "Rohit",
//   "Anjali",
//   "Karan",
//   "Sneha",
//   "Amit",
//   "Priya",
//   "Arjun",
//   "Neha",
//   "Vikas",
//   "Pooja",
// ];
// const cities = [
//   "Delhi",
//   "Mumbai",
//   "Bangalore",
//   "Kolkata",
//   "Pune",
//   "Jaipur",
//   "Hyderabad",
//   "Chennai",
//   "Lucknow",
// ];
// const products = [
//   { title: "TShirt for Girls", link: "/product/TShirt-for-Girls" },
//   {
//     title: "Women Rayon Stylish Mustard Straight Kurtis",
//     link: "/product/Women-Rayon-Stylish-Mustard-Straight-Kurtis",
//   },
//   {
//     title: "Lehenga choli",
//     link: "/product/Black-Color-Rayon-Cotton-Lehenga-choli-With-Jaipuri-bandhani-duptta",
//   },
// ];
// const offers = [
//   "just ordered",
//   "grabbed 50% OFF",
//   "claimed a special offer",

// ];

// // 🔊 Sound files
// const sounds = ["/sounds/pop3.mp3"];

// // Utility
// function pickRandom(arr) {
//   return arr[Math.floor(Math.random() * arr.length)];
// }

// function playRandomSound() {
//   const randomSound = pickRandom(sounds);
//   const audio = new Audio(randomSound);
//   audio.volume = 0.4;
//   audio.play().catch(() => {
//     // agar block ho gaya to kuch mat karo
//   });
// }

// export default function OrderPopup() {
//   const [popup, setPopup] = useState(null);
//   const [soundEnabled, setSoundEnabled] = useState(false);
//   const navigate = useNavigate();

//   useEffect(() => {
//     // ✅ Ek hi bar user interaction ke baad sound enable hoga
//     const enableSound = () => {
//       setSoundEnabled(true);

//       // ek dummy play karo (immediately pause bhi kar do)
//       const audio = new Audio(sounds[0]);
//       audio.volume = 0;
//       audio.play().then(() => {
//         audio.pause();
//         audio.currentTime = 0;
//       });

//       document.removeEventListener("click", enableSound);
//     };

//     document.addEventListener("click", enableSound);
//     return () => document.removeEventListener("click", enableSound);
//   }, []);

//   useEffect(() => {
//     let timer;

//     const showPopup = () => {
//       const randomName = pickRandom(names);
//       const randomCity = pickRandom(cities);
//       const randomProduct = pickRandom(products);
//       const randomOffer = pickRandom(offers);

//       setPopup({
//         name: randomName,
//         city: randomCity,
//         product: randomProduct,
//         offer: randomOffer,
//       });

//       // 🔊 Play sound (only if enabled by user interaction)
//       if (soundEnabled) playRandomSound();

//       // Auto-hide after 5s
//       setTimeout(() => setPopup(null), 5000);

//       // Next popup in 10–25 sec
//       timer = setTimeout(showPopup, 10000 + Math.random() * 15000);
//     };

//     showPopup();
//     return () => clearTimeout(timer);
//   }, [soundEnabled]);

//   if (!popup) return null;

//   return (
//     <div
//       onClick={() => navigate(popup.product.link)}
//       className="fixed bottom-5 left-5 bg-white shadow-xl rounded-lg border border-gray-200 px-4 py-3 cursor-pointer z-[9999] transition-all duration-500 animate-slide-up"
//     >
//       <p className="text-sm text-gray-700">
//         <span className="font-semibold">{popup.name}</span> from {popup.city}{" "}
//         {popup.offer}{" "}
//         <span className="font-semibold text-orange-600">
//           {popup.product.title}
//         </span>{" "}
//         🎉
//       </p>
//     </div>
//   );
// }

// import { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";

// // 🔹 Random Arrays
// const names = [
//   "Rohit",
//   "Anjali",
//   "Karan",
//   "Sneha",
//   "Amit",
//   "Priya",
//   "Arjun",
//   "Neha",
//   "Vikas",
//   "Pooja",
// ];
// const cities = [
//   "Delhi",
//   "Mumbai",
//   "Bangalore",
//   "Kolkata",
//   "Pune",
//   "Jaipur",
//   "Hyderabad",
//   "Chennai",
//   "Lucknow",
// ];
// const products = [
//   { title: "TShirt for Girls", link: "/product/TShirt-for-Girls" },
//   {
//     title: "Women Rayon Stylish Mustard Straight Kurtis",
//     link: "/product/Women-Rayon-Stylish-Mustard-Straight-Kurtis",
//   },
//   {
//     title: "Lehenga choli",
//     link: "/product/Black-Color-Rayon-Cotton-Lehenga-choli-With-Jaipuri-bandhani-duptta",
//   },
// ];
// const offers = ["just ordered", "grabbed 50% OFF", "claimed a special offer"];

// function pickRandom(arr) {
//   return arr[Math.floor(Math.random() * arr.length)];
// }

// export default function OrderPopup() {
//   const [popup, setPopup] = useState(null);
//   const [visible, setVisible] = useState(false);
//   const navigate = useNavigate();

//   useEffect(() => {
//     let timer;

//     const showPopup = () => {
//       const randomName = pickRandom(names);
//       const randomCity = pickRandom(cities);
//       const randomProduct = pickRandom(products);
//       const randomOffer = pickRandom(offers);

//       setPopup({
//         name: randomName,
//         city: randomCity,
//         product: randomProduct,
//         offer: randomOffer,
//       });

//       setVisible(true); // trigger slide-in

//       // Auto-hide after 5s
//       setTimeout(() => setVisible(false), 5000);

//       // Next popup in 10–25 sec
//       timer = setTimeout(showPopup, 10000 + Math.random() * 15000);
//     };

//     showPopup();

//     return () => clearTimeout(timer);
//   }, []);

//   if (!popup) return null;

//   return (
//     <div
//       onClick={() => navigate(popup.product.link)}
//       className={`fixed bottom-5 right-5 bg-yellow-200 shadow-xl rounded-lg border border-yellow-500 px-4 py-3 cursor-pointer z-[9999] transition-all duration-500 ${
//         visible ? "translate-y-0 opacity-100" : "translate-y-12 opacity-0"
//       }`}
//     >
//       <p className="text-sm text-gray-700">
//         <span className="font-semibold">{popup.name}</span> from {popup.city}{" "}
//         {popup.offer}{" "}
//         <span className="font-semibold text-orange-600">
//           {popup.product.title}
//         </span>{" "}
//         🎉
//       </p>
//     </div>
//   );
// }
