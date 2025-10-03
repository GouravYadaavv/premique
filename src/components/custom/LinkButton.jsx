import React from "react";
import { Link } from "react-router-dom";
import { Button } from "../ui/button";

const LinkButton = ({ to = "/", text = "Click Here" }) => {
  return (
    <>
      <Link to={to} className="w-full block">
        <Button className="w-full">{text}</Button>
      </Link>
    </>
  );
};

export default LinkButton;
