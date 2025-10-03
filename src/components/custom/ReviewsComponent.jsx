import { Colors } from "@/constants/colors";
import React, { useState } from "react";
import { Textarea } from "../ui/textarea";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { starsGenerator } from "@/constants/helper";
import { toast } from "sonner";

// Names aur comments pool
const names = [
  "Sourav Singh",
  "Rohit Yadav",
  "Priya Sharma",
  "Ankit Verma",
  "Neha Gupta",

  "anjali",
  "vikram",
  "neha",
  "sanjay",
  "priya",
  "rahul",
  "meena",
  "arjun",
  "sara",
  "vikas",
  "simran",
  "aman",
  "isha",
  "kiran",
  "Rohit Kumar",
  "Kavya Mehta",
  "Tanmay Joshi",
  "Meera Patel",
  "Vikram Chauhan",
  "Isha Rathi",
  "Siddharth Malhotra",
  "Tanya Agarwal",
  "Karan Kapoor",
  "Riya Nair",
  "Arjun Bansal",
  "Nisha Dixit",
  "Manav Choudhary",
  "Pooja Singh",
  "Rahul Khanna",
  "Simran Kaur",
  "Aditya Trivedi",
  "Neel Sharma",
  "Shreya Iyer",
  "Kabir Sinha",
  "Anaya Joshi",
  "Ritesh Mehta",
  "Tara Verma",
  "Dev Sharma",
  "Mira Agarwal",
  "Yash Gupta",
  "Naina Rathi",
  "Parth Bansal",
  "Ira Kapoor",
  "Arnav Singh",
  "Sanya Malhotra",
  "Rohan Chauhan",
  "Diya Nair",
  "Kunal Trivedi",
  "Anvi Sharma",
  "Aarav Mehta",
  "Mehul Joshi",
  "Sakshi Verma",
  "Veer Kapoor",
  "Tanish Singh",
  "Rhea Gupta",
  "Shaurya Sharma",
  "Mahi Agarwal",
  "Advik Bansal",
  "Ishita Nair",
  "Aryan Verma",
  "Nivedita Singh",
  "Rajat Mehta",
  "Sia Joshi",
  "Devansh Kapoor",
  "Kiara Sharma",
  "Neil Verma",
  "raj",
  "rohan",
  "tanvi",
  "nisha",
  "aditya",
  "sakshi",
  "parth",
  "rhea",
  "yash",
  "anya",
  "tanya",
  "om",
  "shivani",
  "kartik",
  "preeti",
  "varun",
];

const comments = [
   "Amazing product! 😍", 
  "Good quality", 
  "👍", 
  "Not what I expected, but okay.", 
  "Perfect!", 
  "Could be better...", 
  "😍😍😍😍", 
  "Value for money", 
  "😊", 
  "Delivery was fast, packaging neat.", 
  "Awesome product, highly recommend to everyone!", 
  "Okay", 
  "💯", 
  "Love it! Using daily 😍", 
  "Decent quality", 
  "Superb!!", 
  "👌", 
  "Works as expected", 
  "😎", 
  "Really happy with this purchase!", 
  "Could improve a bit", 
  "Wow! Just wow! 😍", 
  "Good but a little expensive", 
  "👍👍", 
  "Fast delivery and great quality.", 
  "Meh 😅", 
  "I love it 😍😍😍", 
  "Worth buying!", 
  "😊👌", 
  "Not satisfied 😕", 
  "Superb quality! 💯", 
  "Happy with it", 
  "Wow", 
  "✨✨✨", 
  "Okay product", 
  "Loved it 😍", 
  "Good 👍", 
  "Could be better", 
  "😍", 
  "Nice product", 
  "Super fast delivery!", 
  "💖", 
  "Average quality", 
  "Perfect purchase! 😍", 
  "Okay-ish", 
  "Absolutely love it! 💯", 
  "Good enough", 
  "👍", 
  "Amazing 😍", 
  "Fast shipping!", 
  "💖💖", 
  "Really nice", 
  "Love it 😍", 
  "Good product", 
  "👏👏👏", 
  "Satisfied", 
  "Amazing 😍💖", 
  "Pretty good", 
  "Wow! 💯", 
  "👍👍👍",
  "Excellent product! Highly recommended.",
  "Good quality, fast delivery.",
  "Amazing! Will buy again.",
  "Satisfied with the purchase.",
  "Could be better, but overall okay.",
  "Loved it! Worth every penny.",
  "Not bad, meets expectations.",
  "Fantastic experience!",
  "Top notch quality, will order again.",
  "Very happy with this purchase.",
  "Exceeded my expectations.",
  "Great value for money.",
  "Highly satisfied, will recommend.",
  "Delivery was quick and smooth.",
  "Product matches description perfectly.",
  "Superb quality and fast shipping.",
  "Product is exactly as described.",
  "Really impressed with the quality.",
  "Five stars, no complaints.",
  "Will definitely buy again in future.",
];

// Random count between 10 and 25


// Generate random unique reviews (no repeated name per product)
const generateRandomReviews = (count = 25) => {
  const shuffledNames = [...names].sort(() => 0.5 - Math.random());
  return shuffledNames.slice(0, count).map((name) => ({
    name,
    rating: Math.floor(Math.random() * 5) + 1, // 1-5 rating
    content: comments[Math.floor(Math.random() * comments.length)],
  }));
};

const ReviewsComponent = () => {
  const [reviewText, setReviewText] = useState("");
  const [rating, setRating] = useState("");
  // Random number of reviews between 10 and 25
   const [reviews] = useState(() => {
     // Random number of reviews between 10 and 25
     const randomReviewCount = Math.floor(Math.random() * (25 - 10 + 1)) + 10;
     return generateRandomReviews(randomReviewCount);
   }); // Ek product ke liye unique names

  const handleSubmit = () => {
    if (!reviewText || !rating) {
      toast.error("Please enter both review and rating!");
      return;
    }
    // Rating validation
    if (rating < 1 || rating > 5) {
      toast.error("Rating must be between 1 and 5!");
      return;
    }
    toast.success("Review submitted successfully!");
    setReviewText("");
    setRating("");
  };

  return (
    <div className="my-10 sm:my-20 w-[93vw] lg:w-[70vw] mx-auto">
      <h3 className="font-extrabold text-2xl text-gray-800 dark:text-white mb-8 text-center">
        Reviews
      </h3>

      {/* WRITE REVIEW SECTION */}
      <div className="rounded-lg mb-10">
        <h4 className="font-semibold text-lg text-gray-700 dark:text-customIsabelline mb-4">
          Write a review
        </h4>
        <Textarea
          placeholder="Your Review"
          className="mb-4"
          value={reviewText}
          onChange={(e) => setReviewText(e.target.value)}
        />
        <div className="flex gap-5">
          <Input
            type="number"
            max={5} // maximum 5
            min={1}
            className="mb-4 w-[10rem]"
            placeholder="Rating (1-5)"
            value={rating}
            onChange={(e) => setRating(e.target.value)}
          />
          <Button onClick={handleSubmit}>Submit Review</Button>
        </div>
      </div>

      {/* REVIEWS LIST */}
      <div className="space-y-6">
        {reviews.map((rev, index) => (
          <div
            key={index}
            className="bg-white border border-gray-200 p-6 rounded-2xl shadow-lg dark:bg-zinc-900 dark:border-none"
          >
            <div className="flex items-center mb-4">
              {/* Avatar with first capital letter */}
              <div className="w-10 h-10 rounded-full bg-yellow-500 flex items-center justify-center mr-4 text-white font-bold text-lg">
                {rev.name.charAt(0).toUpperCase()}
              </div>
              <div>
                <h4 className="capitalize">{rev.name}</h4>
                <div className="flex items-center mt-1">
                  {starsGenerator(rev.rating, "0", 15)}
                </div>
              </div>
            </div>
            <p className="text-gray-600 text-sm dark:text-customGray">
              {rev.content}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ReviewsComponent;

// import { Colors } from "@/constants/colors";
// import React from "react";
// import { Textarea } from "../ui/textarea";
// import { Input } from "../ui/input";
// import { Button } from "../ui/button";
// import { starsGenerator } from "@/constants/helper";

// const ReviewsComponent = () => {
//   return (
//     <>
//       <div className="my-10 sm:my-20 w-[93vw] lg:w-[70vw] mx-auto">
//         <h3 className="font-extrabold text-2xl text-gray-800 dark:text-white mb-8 text-center">
//           Reviews
//         </h3>
//         {/* WRITE REVIEW SECTION */}
//         <div className="rounded-lg">
//           <h4 className="font-semibold text-lg text-gray-700 dark:text-customIsabelline mb-4">
//             Write a review
//           </h4>
//           <Textarea placeholder="Your Review" className="mb-4" />
//           <div className="flex gap-5">
//             <Input
//               type="number"
//               max="5"
//               min="1"
//               className="mb-4 w-[10rem]"
//               placeholder="Rating (1-5)"
//             />
//             <Button>Submit reviews</Button>
//           </div>
//         </div>

//         {/* REVIEWS LIST */}
//         <div className="space-y-6 my-10">
//           <div
//             className="bg-white border border-gray-200 p-6 rounded-2xl shadow-lg
//         dark:bg-zinc-900 dark:border-none"
//           >
//             {/* REVIEWER INFO */}
//             <div className="flex items-center mb-4">
//               <img
//                 src="https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=600"
//                 alt=""
//                 className="w-10 h-10 rounded-full mr-4 border-gray-300"
//               />
//               <div>
//                 <h4>Raj Priya</h4>
//                 <div className="flex items-center mt-1">
//                   {starsGenerator(5, "0", 15)}
//                 </div>
//               </div>
//             </div>
//             {/* REVIEW CONTENT */}
//             <p className="text-gray-600 text-sm dark:text-customGray">
//               Lorem ipsum dolor sit amet consectetur adipisicing elit. Cumque,
//               magnam!
//             </p>

//             {/* REPLY SECTION */}
//             <div>
//               <h5 className="font-bold text-sm text-gray-700 mb-3 dark:text-customYellow">
//                 Replies (2)
//               </h5>
//               <div className="space-y-4">
//                 <div className="flex items-start space-x-4 border-b pb-3 last:border-none">
//                   <img
//                     src="https://images.pexels.com/photos/31610834/pexels-photo-31610834/free-photo-of-elegant-black-and-white-portrait-of-a-man.jpeg?auto=compress&cs=tinysrgb&w=600"
//                     alt=""
//                     className="w-8 h-8 rounded-full border-gray-300"
//                   />
//                   <div>
//                     <h6 className="font-medium text-gray-800 text-sm dark:text-customIsabelline capitalize">
//                       Coder29
//                     </h6>
//                     <p className="text-gray-600 text-sm dark:text-customGray">
//                       Lorem ipsum dolor sit amet.
//                     </p>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             <div className="mt-4">
//               <Textarea placeholder="Write your reply..." />
//               <Button size="sm" className="mt-4">
//                 Reply
//               </Button>
//             </div>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// };

// export default ReviewsComponent;
