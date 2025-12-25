import { useState } from "react";
import IsSubmited from "./submit";

export default function FormData({ cardData, setCardData }) {
  const [error, setError] = useState({});
  const [submit, setSubmit] = useState(false);

  function handleChange(e) {
    let { name, value } = e.target;

    if (name === "name") {
      value = value
        .replace(/[^a-zA-Z\s]/g, "")
        .replace(/\s+/g, " ")
        .replace(/^\s/, "")
        .toUpperCase();
    }

    if (name === "number") {
      value = value
        .replace(/\D/g, "")
        .replace(/(.{4})/g, "$1 ")
        .slice(0, 19)
        .trim();
    }

    if (name === "month") {
      value = value.replace(/\D/g, "").slice(0, 2);
    }

    if (name === "year") {
      value = value.replace(/\D/g, "").slice(0, 2);
    }

    if (name === "cvc") {
      value = value.replace(/\D/g, "").slice(0, 3);
    }
    setCardData({
      ...cardData,
      [name]: value,
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    const newErrors = {};

    if (!cardData.name) newErrors.name = "Name is required";
    if (!cardData.number || cardData.number.replace(/\s/g, "").length !== 16)
      newErrors.number = "Wrong format or number must be 16 digits";
    if (!cardData.month || cardData.month > 12)
      newErrors.month = `Empty or Invalid date`;
    if (!cardData.year) newErrors.year = "Invalid year";
    if (cardData.cvc.length !== 3) newErrors.cvc = "CVC must be 3 digits";

    setError(newErrors);

    if (Object.keys(newErrors).length === 0) {
      setSubmit(true);
    }
  }

  function handleAfterSubmit(e) {
    e.preventDefault();

    setCardData({ name: "", number: "", month: "", year: "", cvc: "" });
    setSubmit(false);
  }

  return (
    <div className="form-container">
      {!submit && (
        <form className="the-form" onSubmit={handleSubmit}>
          <label className="labelName">CardHolder Name</label>
          <input
            className="input"
            name="name"
            type="text"
            placeholder="e.g. Jane Applessed"
            value={cardData.name}
            // onChange={(e) => setCardData({ ...cardData, name: e.target.value })}
            onChange={handleChange}
          />

          <p className="datecvcErrMsg">{error.name}</p>

          <label className="labelName labelMargin">Card Number</label>
          <input
            className="input"
            name="number"
            type="text"
            placeholder="e.g. 1234 5678 9123 0000"
            value={cardData.number}
            onChange={handleChange}
          />

          <p className="datecvcErrMsg">{error.number}</p>

          <div className="datecvc-label labelMargin">
            <label className="labelName">Exp. Date (mm/yy)</label>
            <label className="labelName">CVC</label>
          </div>

          <div className="datecvc">
            <div>
              <input
                className="input date-input"
                name="month"
                type="text"
                placeholder="MM"
                value={cardData.month}
                onChange={handleChange}
              />
              <input
                className="input date-input"
                name="year"
                type="text"
                placeholder="YY"
                value={cardData.year}
                onChange={handleChange}
              />

              <p className="datecvcErrMsg">{error.month || error.year}</p>
            </div>

            <div>
              <input
                className="input cvc-input"
                name="cvc"
                type="text"
                placeholder="e.g. 123"
                value={cardData.cvc}
                onChange={handleChange}
              />

              <p className="datecvcErrMsg">{error.cvc}</p>
            </div>
          </div>

          <button className="btn">Confirm</button>
        </form>
      )}
      {submit && <IsSubmited handleAfterSubmit={handleAfterSubmit} />}
    </div>
  );
}
