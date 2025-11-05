import React, { useState } from "react";
import BookingForm from "./BookingForm";

function BookingPage() {
  const [availableTimes, setAvailableTimes] = useState([
    "17:00",
    "18:00",
    "19:00",
    "20:00",
  ]);

  const updateTimes = (date) => {
    // Example logic for updating available times
    const newTimes = date.getDay() === 5 ? ["17:00", "19:00", "21:00"] : ["18:00", "20:00"];
    setAvailableTimes(newTimes);
  };

  return (
    <section>
      <h2>Reserve a Table</h2>
      <BookingForm availableTimes={availableTimes} updateTimes={updateTimes} />
    </section>
  );
}

export default BookingPage;
