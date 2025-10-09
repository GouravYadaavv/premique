

// function shouldIncrease() {
//   const hour = new Date().getHours();

//   // 4 AM – 11:59 PM (high chance), 12 AM – 3:59 AM (low chance)
//   if (hour >= 4) {
//     return Math.random() < 0.8;
//   } else {
//     return Math.random() < 0.4;
//   }
// }

// export default function LiveVisitors() {
//   const [count, setCount] = useState(250);
//   const timerRef = useRef(null);

//   useEffect(() => {
//     const updateCount = () => {
//       setCount((prev) => {
//         let change;
//         if (shouldIncrease()) {
//           change = Math.floor(Math.random() * 3) + 1; // +1 to +3
//         } else {
//           change = -(Math.floor(Math.random() * 3) + 1); // -1 to -3 (smoother)
//         }

//         let next = prev + change;
//         if (next < 100) next = 100;
//         if (next > 1000) next = 1000;
//         return next;
//       });

//       // schedule next update
//       const nextTime = 5000 + Math.random() * 5000;
//       timerRef.current = setTimeout(updateCount, nextTime);
//     };

//     updateCount();

//     return () => clearTimeout(timerRef.current);
//   }, []);

//   const digits = useMemo(() => String(count).split(""), [count]);







// import { useEffect, useState, useRef, useMemo } from "react";
// export default function LiveVisitors() {
//   const [count, setCount] = useState(null);

//   useEffect(() => {
//     const fetchCount = async () => {
//       try {
//         const res = await fetch(
//           import.meta.env.VITE_API_URL + "/live-visitors"
//         );
//         const data = await res.json();
//         setCount(data.count);
//       } catch {}
//     };

//     fetchCount();
//     const interval = setInterval(fetchCount, 5000); // refresh every 5 sec
//     return () => clearInterval(interval);
//   }, []);

//     const digits = String(count).split("");

//   return (
//     <div className="top-20 right-5 z-[9999]">
//       <div className="relative">
//         {/* Glow ring */}
//         <div className="absolute -inset-1 rounded-full  blur-md opacity-80"></div>

//         {/* Main bubble */}
//         <div className="relative flex flex-col items-center bg-white text-gray-800 px-2 py-1 rounded-full shadow-lg border border-orange-300">
//           <div className="flex items-center gap-1">
//             {/* <span className="text-lg">🔥</span> */}
//             <div className="w-2 h-2 rounded-full bg-orange-500 animate-pulse"></div> {" "}
//             <div className="flex gap-1 text-md font-bold text-orange-600">
//               {digits.map((digit, i) => (
//                 <Digit key={i} value={Number(digit)} />
//               ))}
//             </div>
//           </div>
//           {/* <div className="text-xs tracking-wide font-bold text-gray-600 mt-0.5 uppercase">
//             Live Visitors
//           </div> */}
//         </div>
//       </div>
//     </div>
//   );
// }

// function Digit({ value }) {
//   return (
//     <div className="relative w-5 h-7 overflow-hidden">
//       <div
//         className="absolute transition-transform duration-700 ease-in-out"
//         style={{ transform: `translateY(-${value * 1.75}rem)` }}
//       >
//         {Array.from({ length: 10 }, (_, i) => (
//           <div key={i} className="h-7 flex items-center justify-center">
//             {i}
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }




import { useEffect, useState } from "react";
import { Eye, EyeOff } from "lucide-react"; // 👈 stylish icons

export default function LiveVisitors() {
  const [count, setCount] = useState(null);
  const [visible, setVisible] = useState(true); // 👈 toggle state

  useEffect(() => {
    const fetchCount = async () => {
      try {
        const res = await fetch(
          import.meta.env.VITE_API_URL + "/live-visitors"
        );
        const data = await res.json();
        setCount(data.count);
      } catch {}
    };

    // fetchCount();
    const interval = setInterval(fetchCount, 5000);
    return () => clearInterval(interval);
  }, []);

  if (count === null) return null;

  const digits = String(count).split("");

  return (
    <div className="fixed top-20 md:top-5 right-2 z-[9999] flex flex-row items-end gap-2">
      {/* Live counter box */}
      {visible && (
        <div className="flex items-center gap-2 bg-gradient-to-r from-orange-500 to-red-500 text-white px-2 py-1 rounded-full shadow-lg">
          {/* Pulse dot */}
          {/* <div className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" /> */}

          {/* Count */}
          {/* <div className="flex gap-0.5 text-md font-bold tracking-wider">
            {digits.map((digit, i) => (
              <Digit key={i} value={Number(digit)} />
            ))}
          </div> */}

          {/* Label */}
          {/* <span className="ml-0 text-xs font-semibold uppercase opacity-90">
            Live
          </span> */}
        </div>
      )}

      {/* 👁 Toggle Icon */}
      {/* <button
        onClick={() => setVisible((prev) => !prev)}
        className="p-2 bg-white shadow-md rounded-full hover:bg-gray-100 transition"
      >
        {visible ? (
          <EyeOff className="w-5 h-5 text-gray-700" />
        ) : (
          <Eye className="w-5 h-5 text-gray-700" />
        )}
      </button> */}
    </div>
  );
}

function Digit({ value }) {
  return (
    <div className="relative w-4 h-6 overflow-hidden">
      <div
        className="absolute transition-transform duration-700 ease-in-out"
        style={{ transform: `translateY(-${value * 1.5}rem)` }}
      >
        {Array.from({ length: 10 }, (_, i) => (
          <div key={i} className="h-6 flex items-center justify-center">
            {i}
          </div>
        ))}
      </div>
    </div>
  );
}
