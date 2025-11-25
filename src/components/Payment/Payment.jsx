import React from 'react';
import { CardElement, useElements, useStripe } from '@stripe/react-stripe-js';
import { Elements } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';

const stripePromise = loadStripe('pk_test_51SUh1IQUxWyjelNEkquUMcdbtVAGd5aezjKbh48oQbU8WQTNHGbzc2RXD2ejIZLtAwWwTTn6XnGyhYTMxOvimQkJ00EYqOGOON');

const CARD_OPTIONS = {
  style: {
    base: {
      color: "#32325d",
      fontSize: "16px",
      '::placeholder': {
        color: '#aab7c4'
      },
    },
    invalid: {
      color: "#fa755a",
    },
  },
};

function ChargePayment() {
  const stripe = useStripe();
  const elements = useElements();

  const handlePayment = async (e) => {
    e.preventDefault();

    if (!stripe || !elements) {
      alert("Stripe not loaded yet");
      return;
    }

    const res = await fetch('http://localhost:5000/api/payments/create-payment', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ amount: 200 }),
    });

    const { clientSecret } = await res.json();

    const result = await stripe.confirmCardPayment(clientSecret, {
      payment_method: {
        card: elements.getElement(CardElement),
      },
    });

    if (result.error) {
      alert(result.error.message);
    } else {
      alert("✅ Payment Successful!");
    }
  };

  return (
    <div style={{ maxWidth: "400px", margin: "50px auto" }}>
      <form onSubmit={handlePayment}>
        <div style={{
          border: "1px solid #ccc",
          padding: "15px",
          borderRadius: "8px",
          marginBottom: "15px"
        }}>
          <CardElement options={CARD_OPTIONS} />
        </div>

        <button type="submit" className="btn btn-success w-100">
          Pay Now
        </button>
      </form>
    </div>
  );
}

export default function Payment() {
  return (
    <Elements stripe={stripePromise}>
      <ChargePayment />
    </Elements>
  );
}
