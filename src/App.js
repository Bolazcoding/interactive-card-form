import { useState } from "react";
import "./App.css";
import FormData from "./component/cardForm";
import FrontCard from "./component/cardDisplay";

export default function App() {
  const [cardData, setCardData] = useState({
    name: "",
    number: "",
    month: "",
    year: "",
    cvc: "",
  });

  return (
    <div className="container">
      <div className="forms">
        {/* <img
          className="background1"
          src={background1}
          alt="purple-gradient-bg"
        /> */}
        <div className="background1"></div>
        <FormData cardData={cardData} setCardData={setCardData} />
      </div>
      <FrontCard cardData={cardData} />
    </div>
  );
}
