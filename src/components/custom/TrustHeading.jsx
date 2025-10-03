import React from "react";

const TrustHeading = () => {
  return (
    <div className="w-full sm:hidden block">
      {/* ✅ Image ko responsive aur mobile friendly banaya */}
      <img
        src="/headingpremique.jpg" // apna image path yahan lagao
        alt="Trust Banner"
        className="w-full h-auto object-cover shadow-md"
      />
    </div>
  );
};

export default TrustHeading;
