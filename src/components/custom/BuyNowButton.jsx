import { Link } from "react-router-dom";
import { Button } from "../ui/button";

const BuyNowButton = ({ className }) => {
  return (
    <Link to="/verification">
      <Button className={className}>Buy Now</Button>
    </Link>
  );
};

export default BuyNowButton;
