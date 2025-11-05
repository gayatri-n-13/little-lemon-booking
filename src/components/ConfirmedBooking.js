import React from "react";
import { Link } from "react-router-dom";

function ConfirmedBooking() {
  return (
    <section aria-label="Booking confirmed">
      <h2>Your booking has been confirmed!</h2>
      <p>We look forward to seeing you at Little Lemon.</p>
      <Link to="/">Make another reservation</Link>
    </section>
  );
}

export default ConfirmedBooking;
