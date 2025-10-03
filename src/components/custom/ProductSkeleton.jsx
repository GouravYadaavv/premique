const ProductSkeleton = () => {
  return (
    <div className="grid sm:w-[50%] gap-3 animate-pulse">
      {/* Image skeleton */}
      <div className="w-full aspect-[4/5] bg-gray-200 rounded-xl"></div>
      {/* Thumbnails skeleton */}
      <div className="flex gap-2 mt-2">
        <div className="w-[80px] h-[100px] bg-gray-300 rounded-xl"></div>
        <div className="w-[80px] h-[100px] bg-gray-300 rounded-xl"></div>
        <div className="w-[80px] h-[100px] bg-gray-300 rounded-xl"></div>
        <div className="w-[80px] h-[100px] bg-gray-300 rounded-xl"></div>
      </div>
      {/* Title */}
      <div className="h-8 w-3/4 bg-gray-300 rounded mt-3"></div>
      {/* Price */}
      <div className="h-6 w-1/4 bg-gray-300 rounded mt-2"></div>
      {/* Buttons */}
      <div className="flex gap-2 mt-3">
        <div className="flex-1 h-12 bg-gray-300 rounded"></div>
        <div className="flex-1 h-12 bg-gray-300 rounded"></div>
      </div>
    </div>
  );
};
export default ProductSkeleton;