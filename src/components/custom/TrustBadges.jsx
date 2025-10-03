import { ShieldCheck, RefreshCcw, Truck } from "lucide-react";

export default function TrustBadges() {
  const badges = [
    {
      icon: <ShieldCheck className="w-5 h-5 text-green-600" />,
      text: "COD Available",
    },
    {
      icon: <RefreshCcw className="w-5 h-5 text-blue-600" />,
      text: "7 Days Easy Return",
    },
    {
      icon: <Truck className="w-5 h-5 text-orange-600" />,
      text: "Fast Delivery",
    },
  ];

  return (
    <div className="mt-4 mb-4">
      <div className="grid grid-cols-3 gap-2 text-xs sm:text-sm">
        {badges.map((badge, index) => (
          <div
            key={index}
            className="flex flex-col items-center justify-center text-center border rounded-lg p-2 bg-white shadow-sm"
          >
            {badge.icon}
            <span className="mt-1 font-medium text-gray-800">{badge.text}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
