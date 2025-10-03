import { Button } from "@/components/ui/button";
import ReviewsComponent from "@/components/custom/ReviewsComponent";
import { Input } from "@/components/ui/input";
import { Colors } from "@/constants/colors";
import { starsGenerator } from "@/constants/helper";
import { Circle, IndianRupee, Key, Minus, Plus } from "lucide-react";
import React, { useEffect, useRef, useState } from "react";
import { Textarea } from "@/components/ui/textarea";
import { Link, useNavigate, useParams } from "react-router-dom";

import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "sonner";
import { addToCart } from "@/redux/slices/cartSlice";
import { setProducts } from "@/redux/slices/orderSlice";
import { setRedirect } from "@/redux/slices/redirectSlice";


import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Thumbs } from "swiper/modules"; // modules import
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import ProductViewers from "@/components/custom/ProductViewers";
import TrustBadges from "@/components/custom/TrustBadges";
import { getVisitorId } from "@/lib/visitorId";
import ProductSkeleton from "@/components/custom/ProductSkeleton";



const imagesArray = [
  {
    url: "https://images.pexels.com/photos/51383/photo-camera-subject-photographer-51383.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    id: 1,
  },
  {
    url: "https://images.pexels.com/photos/51383/photo-camera-subject-photographer-51383.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    id: 2,
  },
  {
    url: "https://images.pexels.com/photos/51383/photo-camera-subject-photographer-51383.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    id: 3,
  },
  {
    url: "https://images.pexels.com/photos/51383/photo-camera-subject-photographer-51383.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    id: 4,
  },
];
const productStoke = 10;



const Product = () => {

  const {productId} = useParams();
  const navigate = useNavigate();
  const {isAuthenticated} = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  
  
  

  const [productQuantity, setProductQuantity] = useState(1);
  const [pincode, setPincode] = useState("");
  const [availabilityMessage, setAvailabilityMessage] = useState("");
  const [purchaseProduct, setPurchaseProduct] = useState(false);
  const [address, setAddress] = useState("");
  const [product, setProduct] = useState({});
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState([]);
const [productOriginalPrice, setProductOriginalPrice] = useState("");
 const [expanded, setExpanded] = useState(false);
  const [thumbsSwiper, setThumbsSwiper] = useState(null);
  const swiperRef = useRef(null);
   const [activeIndex, setActiveIndex] = useState(0);

   const visitorId = getVisitorId();
  
  const [imageLoaded, setImageLoaded] = useState(
    new Array(product?.images?.length).fill(false)
  );

  
  const handleImageLoad = (index) => {
    const newLoaded = [...imageLoaded];
    newLoaded[index] = true;
    setImageLoaded(newLoaded);
  };




    //  const _id= product._id;
    //   const  name= product.name;
    //       const quantity= productQuantity;

  useEffect(() => {
    const fetchProductByName = async () => {
      try {
        const res = await axios.get(import.meta.env.VITE_API_URL + `/get-product-by-id/${productId}`);
          const data = await res.data.data;
      setProductOriginalPrice(data.originalPrice);
          setProduct(data);
      } catch (error) {
        toast.error("Not Product found")
      }
    };
    fetchProductByName();
  }, [productId]);

  useEffect(() => {
    if (!productId) return;

    // Track page view
    axios
      .post(import.meta.env.VITE_API_URL + "/analytics/page-view", {
        visitorId,
        productId,
        page: "product",
        name: product.name,
        timestamp: new Date(),
      })
      .catch((err) => console.error("Analytics Error:", err));
      
  }, [productId]);



  const handleAddToCart = () =>{
     const autoSize = product?.sizes[0].label;

     // Agar sirf ek size available hai toh auto select kar do
     if (product?.sizes?.length === 1) {
        dispatch(
          addToCart({
            _id: product._id,
            name: product.name,
            price: product.price,
            quantity: productQuantity,
            image: product?.images?.[0]?.url,
            stock: product.stock,
            blacklisted: product.blacklisted,
            size: autoSize,
            originalPrice: productOriginalPrice,
          })
        ); 
            toast.success(`${product.name}` + " added to cart");

       return;
     }


      if (!selectedSize.length) {
        toast.error("Please select a size before adding to cart");
        return;
      }


    dispatch(
      addToCart({
        _id: product._id,
        name: product.name,
        price: product.price,
        quantity: productQuantity,
        image: product?.images?.[0]?.url,
        stock: product.stock,
        blacklisted: product.blacklisted,
        size: selectedSize,
        originalPrice: productOriginalPrice,
      })
    ); 
    
    setProductQuantity(1);
    

    toast.success(`${product.name}`+" added to cart")
  }

  const handleBuyNow = async ()=>{

      try {
    // Track analytics
    await axios.post(import.meta.env.VITE_API_URL + "/analytics/buy-now", {
      visitorId,
      productId: product._id,
      name: product.name,
      timestamp: new Date(),
    });
  } catch (error) {
    console.error("Analytics error:", error);
  }

    
    // if (!isAuthenticated) {
    //   // current page ka path save karlo
    //   dispatch(setRedirect(location.pathname));
    //   navigate("/login");
    //   return;
    // }


    const autoSize=product?.sizes[0].label;

    // Agar sirf ek size available hai toh auto select kar do
    if (product?.sizes?.length === 1) {
        //  dispatch(
        //    setProducts([
        //      {
        //        id: product._id,
        //        name: product.name,
        //        quantity: productQuantity,
        //        size: autoSize,
        //      },
        //    ])
        //  );
        
    dispatch(
      addToCart({
        _id: product._id,
        name: product.name,
        price: product.price,
        quantity: productQuantity,
        image: product?.images?.[0]?.url,
        stock: product.stock,
        blacklisted: product.blacklisted,
        size: autoSize,
        originalPrice: productOriginalPrice,
      })
    ); 
         navigate("/checkout")
         return;
    }

    
     if (!selectedSize.length) {
       toast.error("Select a size to Continue");
       return;
     }
     
        //  dispatch(
        //    setProducts([
        //      {
        //        id: product._id,
        //        name: product.name,
        //        quantity: productQuantity,
        //        size: selectedSize,
        //      },
        //    ])
        //  );
        
    dispatch(
      addToCart({
        _id: product._id,
        name: product.name,
        price: product.price,
        quantity: productQuantity,
        image: product?.images?.[0]?.url,
        stock: product.stock,
        blacklisted: product.blacklisted,
        size: selectedSize,
        originalPrice: productOriginalPrice,
      })
    ); 


     setProductQuantity(1);  
     navigate("/checkout") 
  }

  const handleThumbnailClick = (id) => {
    setSelectedImage(id);
    if (swiperRef.current) {
      swiperRef.current.slideTo(id); // Swiper ko navigate kar do
    }
  };

  return (
    <>
      <div>
        <ProductViewers productId={product?._id} />

        <main
          className="w-[93vw] lg:w-[70vw] flex flex-col sm:flex-row justify-start
        items-start gap-5 md:gap-8 mx-auto my-0"
        >
          {Object.keys(product).length === 0 ? (
            <ProductSkeleton />
          ) : (
            <>
              {/* LEFT SIDE */}
              <div className="grid sm:w-[50%] gap-3">
                {product?.images?.length > 0 && (
                  <Swiper
                    onSwiper={(swiper) => (swiperRef.current = swiper)}
                    spaceBetween={10}
                    slidesPerView={1}
                    navigation
                    pagination={{ clickable: true }}
                    thumbs={{ swiper: thumbsSwiper }}
                    modules={[Navigation, Pagination, Thumbs]}
                    className="w-full aspect-[4/5] rounded-xl object-center object-cover
              border dark:border-none md:w-[70%] overflow-hidden"
                    onSlideChange={(swiper) =>
                      setActiveIndex(swiper.activeIndex)
                    } // update activeIndex
                  >
                    {product.images.map(({ optimizedUrl, url, id }) => (
                      <SwiperSlide key={id}>
                        <img
                           src={optimizedUrl || url}
                          alt={`Slide ${id}`}
                          width={800} // 👈 Add fixed width
                          height={800} // 👈 Add fixed height
                          loading="lazy"
                          className="w-full h-full object-cover rounded-xl"
                        />
                      </SwiperSlide>
                    ))}
                  </Swiper>
                )}

                {/* Thumbnails */}
                <Swiper
                  onSwiper={setThumbsSwiper}
                  spaceBetween={10}
                  slidesPerView={4}
                  watchSlidesProgress
                  modules={[Thumbs]}
                  loading="lazy"
                  className="w-full  lg:h-[30 rem]  rounded-xl object-center object-cover
              items-center  mt-2 "
                >
                  {product?.images?.map(({ optimizedUrl, url, id }, index) => (
                    <SwiperSlide
                      key={id}
                      className="flex justify-center items-center"
                    >
                      <img
                        src={optimizedUrl || url}
                        alt={`Thumb ${id}`}
                        
                        onClick={() => swiperRef.current?.slideTo(index)}
                        className={`w-full h-auto object-cover rounded-xl ${
                          index === activeIndex
                            ? "border-2 border-blue-500 p-[2px]"
                            : "border-none"
                        }`}
                      />
                    </SwiperSlide>
                  ))}
                </Swiper>
              </div>

              {/* RIGHT SIDE */}
              <div className=" sm:w-1/2 lg:w-1/3 w-full">
                <div className="pb-5">
                  <h2 className="font-extrabold text-2xl text-gray-800 font-serif">
                    {product?.name}
                  </h2>
                  {/* <p className="text-sm my-2 whitespace-pre-line">
                {product?.description}
              </p> */}

                  {/* <p className="text-gray-700 text-[15px] leading-relaxed my-3 whitespace-pre-line bg-gray-50 p-3 rounded-lg border border-gray-200">
                {product?.description}
              </p> */}

                  <div className="flex items-center mt-2">
                    {starsGenerator(product?.rating, "0", 15)}
                    <span className="text-md ml-1">
                      ({product?.ratingCount} ratings)
                    </span>
                  </div>
                </div>
                {/* <div className="py-5 border-t border-b">
              <h3 className="font-bold text-xl">₹{product?.price}</h3>
            </div> */}

                {/* Price Section */}
                <div className="py-5 border-t border-b space-y-2">
                  <div className="flex items-center gap-3">
                    {product.discount > 0 && product.originalPrice && (
                      <span className="text-gray-400 line-through text-lg flex items-center">
                        <IndianRupee size={18} />
                        {productOriginalPrice}
                      </span>
                    )}
                    <span className="font-bold text-2xl text-green-600 flex items-center">
                      <IndianRupee size={23} />
                      {product.price}
                    </span>
                  </div>
                  {product.discount > 0 && (
                    <span
                      className="inline-block px-3 py-1 rounded-full text-white font-bold text-md sm:text-base 
  bg-gradient-to-r from-red-600 to-orange-500 shadow-md animate-pulse"
                    >
                      Today's Special – {product.discount}% OFF
                    </span>
                  )}
                </div>

                <TrustBadges />

                <hr />

                {/*Color */}
                {/* <div className="py-5 border-b">
              <h3 className="font-bold text-lg">Choose Color</h3>
              <div className="flex items-center my-2">
                <Circle
                  fill={Colors.customIsabelline}
                  strokeOpacity={0.2}
                  strokeWidth={0.2}
                  size={40}
                />
                <Circle
                  fill={Colors.customYellow}
                  strokeOpacity={0.2}
                  strokeWidth={0.2}
                  size={40}
                />
              </div>
            </div> */}

                <div className="py-5 border-b">
                  <h3 className="font-bold text-lg mb-2">Choose Size</h3>
                  <div className="flex flex-wrap gap-3">
                    {product?.sizes?.map((s, i) => {
                      if (!s.available) return null; // Only show available sizes
                      const isSelected = selectedSize === s.label;
                      return (
                        <button
                          key={i}
                          onClick={() => setSelectedSize(s.label)} // Auto deselect previous
                          className={`px-4 py-2 border-2 rounded-full font-semibold transition-all ${
                            isSelected
                              ? "bg-yellow-500 text-black border-black"
                              : "bg-white text-gray-700 border-gray-300 hover:bg-gray-100"
                          }`}
                        >
                          {s.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="py-5">
                  <h3 className="font-bold text-lg mb-2">Quantity</h3>
                  <div className="flex gap-3 items-center">
                    <div className="flex items-center gap-5 bg-gray-100 rounded-full px-3 py-2 w-fit">
                      <Minus
                        stroke={Colors.customGray}
                        onClick={() =>
                          setProductQuantity((previousQty) =>
                            previousQty > 1 ? previousQty - 1 : 1
                          )
                        }
                        cursor={"pointer"}
                      />
                      <span className="text-slate-950">{productQuantity}</span>
                      <Plus
                        stroke={Colors.customGray}
                        cursor={"pointer"}
                        onClick={() =>
                          setProductQuantity((previousQty) =>
                            previousQty < productStoke
                              ? previousQty + 1
                              : previousQty
                          )
                        }
                      />
                    </div>
                  </div>
                </div>

                <hr />

                <div className="my-3">
                  <p
                    className={`text-gray-700 text-[15px] leading-relaxed whitespace-pre-line bg-gray-50 pl-2 pr-2 pt-2 rounded-lg border border-gray-200
          ${expanded ? "" : "line-clamp-3"}`}
                  >
                    {product?.description}
                  </p>

                  {/* Toggle Button */}
                  {product?.description?.length > 100 && ( // 100 characters se zyada hoga tabhi button dikhaye
                    <button
                      onClick={() => setExpanded(!expanded)}
                      className="mt-0 ml-1 text-blue-600 font-medium hover:underline"
                    >
                      {expanded ? "Read Less" : "Read More"}
                    </button>
                  )}
                </div>
                {/* {product.stoke - productQuantity > 0 && (
                  <div className="grid text-sm font-semibold text-gray-600">
                    <span>
                      Only
                      <span className="text-yellow-500">
                        {" "}
                        {product.stoke - productQuantity} items{" "}
                      </span>
                      Left
                    </span>
                    <span>Don't miss it</span>
                  </div> */}
                {/* )}
              </div>
            </div> */}
                {/* Pincode Availability Check */}
                {/* <div className="grid gap-3 my-5">
                <div className="flex gap-3">
                  <Input
                    placeholder="Enter Your Pincode Here"
                    onChange={(e) => setPincode(e.target.value)}
                  />
                  <Button>Check Availability</Button>
                </div>
                <p className="text-sm px-2">{availabilityMessage}</p>
              </div> */}
                {/*Button */}
                {/* <div className="flex flex-col sm:flex-row  gap-2 sm:gap-4 w-full border-t pt-5">
              <Button
                className="w-full sm:w-[50%] py-2 px-4"
                onClick={() => setPurchaseProduct(true)}
              >
                Buy Now
              </Button>
              <Button className="w-full sm:w-[50%] py-2 px-4">
                Add to Cart
              </Button>
            </div> */}
                {/* <div className=" bg-white flex flex-row sm:flex-row gap-2 sm:gap-4 w-full border-t p-2">
              <Button
                variant="outline"
                onClick={handleAddToCart}
                className="flex-1 w-1/2 sm:w-[50%] py-6 px-3 text-xl border-2 border-gray-300 
               text-gray-700 font-semibold rounded-md 
               hover:bg-black hover:text-white transition-all"
              >
                ADD TO CART
              </Button>
              <Button
                onClick={handleBuyNow}
                className="flex-1 w-1/2  sm:w-[50%] py-6 px-3 text-xl border-2 border-yellow-800  bg-yellow-500 hover:bg-yellow-600 
               text-black font-bold rounded-md shadow-md transition-all"
              >
                BUY NOW
              </Button>
            </div> */}
                <div className="fixed bottom-0 left-0 z-10 sm:static bg-white flex flex-row sm:flex-row gap-2 sm:gap-4 w-full border-t p-2">
                  <Button
                    variant="outline"
                    onClick={handleAddToCart}
                    className="flex-1 w-1/2 sm:w-[50%] py-6 px-3 text-xl border-2 border-gray-300 
               text-gray-700 font-semibold rounded-md 
               hover:bg-black hover:text-white transition-all"
                  >
                    ADD TO CART
                  </Button>
                  <Button
                    onClick={handleBuyNow}
                    className="flex-1 w-1/2  sm:w-[50%] py-6 px-3 text-xl border-2 border-yellow-800  bg-yellow-500 hover:bg-yellow-600 
               text-black font-bold rounded-md shadow-md transition-all"
                  >
                    BUY NOW
                  </Button>
                </div>
                {/* {purchaseProduct && (
              <div className="my-2 space-y-2">
                <Textarea
                  placeholder="Enter your Address Here..."
                  onChange={(e) => setAddress(e.target.value)}
                />
                <Button>Confirm Order</Button>
              </div>
            )} */}
              </div>
            </>
          )}
        </main>

        {/* REVIEW SECTION */}
        <ReviewsComponent />
      </div>
    </>
  );
};

export default Product;
