import cardLogo from "../images/card-logo.svg";

export default function cardDisplay({ cardData }) {
  return (
    <>
      <div className="front_card">
        <img src={cardLogo} alt="Card Logo" className="card_logo" />

        <div className="card_details">
          <p className="cardNumber">
            {cardData.number || "0000 0000 0000 0000"}
          </p>

          <div className="card">
            <p className="cardName">{cardData.name}</p>
            <p className="cardDate">{`${cardData.month}${
              cardData.month ? "/" : ""
            }${cardData.year}`}</p>
          </div>
        </div>
      </div>

      <div className="back_card">
        <div>
          <p className="cardCvc">{cardData.cvc || "000"}</p>
        </div>
      </div>
    </>
  );
}
