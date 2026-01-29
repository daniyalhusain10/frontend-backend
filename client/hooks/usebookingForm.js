import { useState } from "react";

export const useBookingForm = (initialPrice) => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    currentAddress: "",
    city: "",
    postalCode: "",
    paymentMethod: "Credit Card",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleBooking = (e) => {
    if(e) e.preventDefault();
    alert(`Processing Booking for ${formData.firstName}! Total: PKR ${initialPrice.toLocaleString()}`);
  };

  return { formData, handleChange, handleBooking, setFormData };
};