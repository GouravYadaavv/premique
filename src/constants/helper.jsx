import { Star, StarHalf } from "lucide-react";
import { Colors } from "./colors";

export const starsGenerator = (
  rating,
  stroke = "0",
  size = 15,
  fill = Colors.customYellow
) => {
  return Array.from({ length: 5 }, (_, index) => {
    const full = index + 1; // pura star ka point
    const half = index + 0.5; // aadha star ka point

    return (
      <span key={index} className="relative inline-block">
        {rating >= full ? (
          // FULL STAR
          <Star fill={fill} stroke={stroke} size={size} />
        ) : rating >= half ? (
          // HALF STAR (border + half fill)
          <span className="relative inline-block">
            {/* Empty star border */}
            <Star stroke={Colors.customYellow} size={size} fill="transparent" />
            {/* Upar aadha fill */}
            <span className="absolute top-0 left-0 overflow-hidden w-1/2 h-full">
              <Star fill={fill} stroke="0" size={size} />
            </span>
          </span>
        ) : (
          // EMPTY STAR
          <Star stroke={Colors.customYellow} size={size} />
        )}
      </span>
    );
  });
};
