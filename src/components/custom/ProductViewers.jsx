import React, { useState, useEffect } from "react";

const Product = ({ productId }) => {
  const [viewers, setViewers] = useState(null);


  useEffect(() => {
    const fetchViewers = async () => {
      try {
        const res = await fetch(
          `${import.meta.env.VITE_API_URL}/product-viewers/${productId}`
        );
        const data = await res.json();
        setViewers(data.count);
      } catch {}
    };

    // fetchViewers();
    const interval = setInterval(fetchViewers, 5000); // refresh every 5s
    return () => clearInterval(interval);
  }, [productId]);

  if (viewers === null) return null; // loader ya blank

  return (
    <div className="p-4">
      {/* <div className="fixed top-22 right-4 bg-white shadow-lg border rounded-full px-3 py-1 flex items-center gap-1 text-sm font-medium text-gray-700 z-60">
        <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
        {viewers} viewing
      </div> */}
    </div>
  );
};

export default Product;

// import React, { useState, useEffect } from "react";

// const Product = ({ productId }) => {
//   // Initial random value based on productId
//   const getRandomInitial = () => {
//     const base = productId
//       ? productId.charCodeAt(0)
//       : Math.floor(Math.random() * 26);
//     return Math.floor(1 + (base % 26)); // 20 - 70 ke beech
//   };

//   const [viewers, setViewers] = useState(getRandomInitial());

//   useEffect(() => {
//     const interval = setInterval(() => {
//       setViewers((prev) => {
//         const change = Math.random() > 0.5 ? 1 : -1;
//         let newCount = prev + change;

//         // Limit between 10 and 100
//         if (newCount < 1) newCount = 1;
//         if (newCount > 26) newCount = 26;

//         return newCount;
//       });
//     }, 5000 + Math.random() * 5000);

//     return () => clearInterval(interval);
//   }, [productId]);

//   return (
//     <div className="p-4">
// {/* Floating viewer count (top-right fixed) */}
//       <div className="fixed top-4 right-4 bg-white shadow-lg border rounded-full px-3 py-1 flex items-center gap-1 text-sm font-medium text-gray-700 z-20">
//         <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
//         {viewers} viewing
//       </div>
//     </div>
//   );
// };

// export default Product;
