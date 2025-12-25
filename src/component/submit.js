import iconComplete from "../images/icon-complete.svg";

export default function SuccessForm({ handleAfterSubmit }) {
  return (
    <div className="success_container">
      <img src={iconComplete} alt="icon-complete" className="icon_complete" />
      <p className="success">Thank you!</p>
      <p className="success_text">We've added your card details</p>
      <button className="btn btn_success" onClick={handleAfterSubmit}>
        Continue
      </button>
    </div>
  );
}
