import React, { useState } from "react";
import { FaPlus } from "react-icons/fa";
import { FaTimes } from "react-icons/fa";


const faqs = [
  {
    question: "What type of products does Premique offer?",
    answer:
      "Premique offers a wide range of men’s and women’s clothing, including casual wear, formal wear, ethnic wear, and trendy fashion pieces – all at affordable prices with up to 50% OFF.",
  },
  {
    question: "Does Premique provide Cash on Delivery (COD)?",
    answer:
      "Yes, we offer Cash on Delivery (COD) across most locations in India, so you can shop with confidence and pay only when your order arrives.",
  },
  {
    question: "How can I track my order?",
    answer:
      "Once your order is confirmed, you will receive a tracking ID via SMS/email. You can use it to track your shipment in real time.",
  },
  {
    question: "Are the products true to size?",
    answer:
      "Yes, our products are designed to fit standard sizes. We also provide a size chart on every product page to help you pick the right fit.",
  },
  {
    question: "How long does delivery take?",
    answer:
      "Orders are usually delivered within 4-10 business days, depending on your location.",
  },
  {
    question: "Is shopping at Premique secure?",
    answer:
      "Absolutely! Your data and payments are 100% secure with us. We use trusted payment gateways and also provide COD for extra peace of mind.",
  },
  {
    question: "Do you offer discounts regularly?",
    answer:
      "Yes! We run exclusive sales and seasonal discounts throughout the year. Keep an eye on our website and social media pages for the latest offers.",
  },
];

const Faqs = () => {
  const [openStates, setOpenStates] = useState(Array(faqs.length).fill(false));

  const toggleFaq = (index) => {
    const updatedStates = [...openStates];
    updatedStates[index] = !updatedStates[index];
    setOpenStates(updatedStates);
  };

  return (
    <div className="w-full px-5 sm:px-6 md:px-8 lg:px-8 py-2 mt-10">
      <h2 className="text-3xl sm:text-4xl font-semibold text-black text-center mb-10">
        Frequently Asked Questions
      </h2>

      <div className="w-full max-w-screen-xl mx-auto">
        {faqs.map((faq, index) => (
          <div
            key={index}
            className="border border-gray-300 rounded-lg mb-5 bg-white shadow-sm"
          >
            <button
              onClick={() => toggleFaq(index)}
              className="w-full flex justify-between items-center px-5 py-4 text-left text-gray-800 font-medium text-base md:text-lg focus:outline-none"
            >
              <span>{faq.question}</span>
              <span
                className={`transition-transform duration-300 ${
                  openStates[index] ? "rotate-90 text-red-500" : "rotate-0"
                }`}
              >
                {openStates[index] ? <FaTimes /> : <FaPlus />}
              </span>
            </button>

            <div
              className={`overflow-hidden transition-all duration-500 ease-in-out ${
                openStates[index]
                  ? "max-h-[1000px] opacity-100"
                  : "max-h-0 opacity-0"
              }`}
            >
              <div className="px-5 py-4 text-gray-700 text-sm md:text-base whitespace-pre-line">
                {faq.answer}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Faqs;
