import { useState, useEffect } from "react";
import API from "../services/api";

export default function SubmitProblem() {
  const [message, setMessage] = useState("");

  // Load Flutterwave script
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://checkout.flutterwave.com/v3.js";
    script.async = true;
    document.body.appendChild(script);
    return () => document.body.removeChild(script);
  }, []);

  const handleSubmit = async () => {
    try {
      const res = await API.post("/message/submit", { message });
      const paymentData = res.data.paymentData;

      // Open Flutterwave Checkout
      FlutterwaveCheckout({
        public_key: process.env.REACT_APP_FLW_PUBLIC_KEY, // set in .env
        tx_ref: paymentData.tx_ref,
        amount: paymentData.amount,
        currency: paymentData.currency,
        customer: paymentData.customer,
        customizations: paymentData.customizations,
        callback: function (data) {
          window.location.href = "/payment-success";
        },
        onclose: function () {
          alert("Payment not completed");
        },
      });
    } catch (err) {
      alert(err.response?.data?.message || "Error submitting");
    }
  };

  return (
    <div>
      <h2>Submit Your Problem</h2>
      <textarea
        placeholder="Write your problem..."
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      ></textarea>
      <button onClick={handleSubmit}>Pay 3,000 TZS & Submit</button>
    </div>
  );
}
