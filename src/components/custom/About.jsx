import React from "react";

const About = () => {
  return (
    <section className="bg-gray-50 py-16 px-6 md:px-20">
      <div className="max-w-5xl mx-auto text-center">
        {/* Heading */}
        <h2 className="text-4xl font-extrabold text-gray-800 mb-6">
          About <span className="text-blue-600">Premique</span>
        </h2>

        {/* Intro */}
        <p className="text-lg text-gray-600 leading-relaxed mb-8">
          Welcome to <span className="font-semibold">Premique</span> – your
          trusted destination for stylish and affordable fashion. We bring you
          the latest trends in men’s and women’s clothing, crafted to match
          every occasion and personality.
        </p>

        {/* Promise */}
        <div className="bg-white shadow-md rounded-2xl p-6 mb-8">
          <h3 className="text-2xl font-bold text-gray-800 mb-3">Our Promise</h3>
          <p className="text-gray-600 leading-relaxed">
            Premium quality at prices worth it – with{" "}
            <span className="text-blue-600 font-semibold">up to 50% OFF</span>{" "}
            so you never have to compromise on style or budget.
          </p>
        </div>

        {/* Customer First */}
        <div className="grid md:grid-cols-2 gap-6 mb-10">
          <div className="bg-white shadow-md rounded-2xl p-6">
            <h4 className="text-xl font-semibold text-gray-800 mb-2">
              Customer First
            </h4>
            <p className="text-gray-600">
              We put our customers first, always. That’s why we offer{" "}
              <span className="font-semibold text-blue-600">
                Cash on Delivery
              </span>{" "}
              (COD) for a smooth and secure shopping experience.
            </p>
          </div>

          <div className="bg-white shadow-md rounded-2xl p-6">
            <h4 className="text-xl font-semibold text-gray-800 mb-2">
              Dedicated Support
            </h4>
            <p className="text-gray-600">
              Our support team ensures your journey with us is nothing less than
              excellent – from browsing to delivery.
            </p>
          </div>
        </div>

        {/* Closing */}
        <p className="text-lg text-gray-700 font-medium max-w-3xl mx-auto">
          With <span className="text-blue-600 font-semibold">Premique</span>,
          fashion is not just about clothing – it’s about{" "}
          <span className="italic">comfort, confidence, and care</span>.
        </p>
      </div>
    </section>
  );
};

export default About;
