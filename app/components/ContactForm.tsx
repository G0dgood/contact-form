"use client";

import { useState } from "react";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    queryType: "",
    message: "",
    consent: false,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.firstName) newErrors.firstName = "This field is required";
    if (!formData.lastName) newErrors.lastName = "This field is required";
    if (!formData.email) {
      newErrors.email = "Please enter a valid email address";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }
    if (!formData.queryType) newErrors.queryType = "Please select a query type";
    if (!formData.message) newErrors.message = "This field is required";
    if (!formData.consent) newErrors.consent = "To submit this form, please consent to being contacted";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      setIsSubmitted(true);
      // Reset form or handle submission
      setErrors({});
      window.scrollTo({ top: 0, behavior: "smooth" });
      setTimeout(() => setIsSubmitted(false), 5000);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    const val = type === "checkbox" ? (e.target as HTMLInputElement).checked : value;
    setFormData((prev) => ({ ...prev, [name]: val }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  return (
    <div className="relative w-full max-w-2xl mx-auto px-4 py-8">
      {isSubmitted && (
        <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50 bg-grey-900 text-white p-6 rounded-xl shadow-lg max-w-md w-[90%] md:w-full">
          <div className="flex items-center gap-2 mb-2">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M10 0C4.477 0 0 4.477 0 10C0 15.523 4.477 20 10 20C15.523 20 20 15.523 20 10C20 4.477 15.523 0 10 0ZM8 15L3 10L4.41 8.59L8 12.17L15.59 4.58L17 6L8 15Z" fill="white"/>
            </svg>
            <h2 className="font-bold text-lg">Message Sent!</h2>
          </div>
          <p className="text-gray-200">Thanks for completing the form. We&apos;ll be in touch soon!</p>
        </div>
      )}

      <form 
        onSubmit={handleSubmit}
        className="bg-white p-6 md:p-10 rounded-2xl shadow-sm"
      >
        <h1 className="text-3xl font-bold text-grey-900 mb-8">Contact Us</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div className="flex flex-col">
            <label htmlFor="firstName">First Name <span className="text-green-600">*</span></label>
            <input
              type="text"
              id="firstName"
              name="firstName"
              value={formData.firstName}
              onChange={handleChange}
              className={`${errors.firstName ? "border-red" : "border-grey-500"} hover:border-green-600 cursor-pointer`}
            />
            {errors.firstName && <span className="error-text">{errors.firstName}</span>}
          </div>

          <div className="flex flex-col">
            <label htmlFor="lastName">Last Name <span className="text-green-600">*</span></label>
            <input
              type="text"
              id="lastName"
              name="lastName"
              value={formData.lastName}
              onChange={handleChange}
              className={`${errors.lastName ? "border-red" : "border-grey-500"} hover:border-green-600 cursor-pointer`}
            />
            {errors.lastName && <span className="error-text">{errors.lastName}</span>}
          </div>
        </div>

        <div className="flex flex-col mb-6">
          <label htmlFor="email">Email Address <span className="text-green-600">*</span></label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className={`${errors.email ? "border-red" : "border-grey-500"} hover:border-green-600 cursor-pointer`}
          />
          {errors.email && <span className="error-text">{errors.email}</span>}
        </div>

        <div className="mb-6">
          <label className="block mb-4">Query Type <span className="text-green-600">*</span></label>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <label 
              className={`flex items-center gap-3 p-3 border rounded-md cursor-pointer transition-colors ${formData.queryType === "general" ? "bg-green-200 border-green-600" : "border-grey-500 hover:border-green-600"}`}
            >
              <input
                type="radio"
                name="queryType"
                value="general"
                checked={formData.queryType === "general"}
                onChange={handleChange}
                className="accent-green-600 w-4 h-4 cursor-pointer"
              />
              <span className="text-grey-900 font-medium">General Enquiry</span>
            </label>
            <label 
              className={`flex items-center gap-3 p-3 border rounded-md cursor-pointer transition-colors ${formData.queryType === "support" ? "bg-green-200 border-green-600" : "border-grey-500 hover:border-green-600"}`}
            >
              <input
                type="radio"
                name="queryType"
                value="support"
                checked={formData.queryType === "support"}
                onChange={handleChange}
                className="accent-green-600 w-4 h-4 cursor-pointer"
              />
              <span className="text-grey-900 font-medium">Support Request</span>
            </label>
          </div>
          {errors.queryType && <span className="error-text block mt-1">{errors.queryType}</span>}
        </div>

        <div className="flex flex-col mb-10">
          <label htmlFor="message">Message <span className="text-green-600">*</span></label>
          <textarea
            id="message"
            name="message"
            rows={4}
            value={formData.message}
            onChange={handleChange}
            className={`${errors.message ? "border-red" : "border-grey-500"} hover:border-green-600 cursor-pointer min-h-[100px] resize-none`}
          ></textarea>
          {errors.message && <span className="error-text">{errors.message}</span>}
        </div>

        <div className="mb-8">
          <label className="flex items-center gap-4 cursor-pointer group">
            <div className="relative flex items-center">
              <input
                type="checkbox"
                name="consent"
                id="consent"
                checked={formData.consent}
                onChange={handleChange}
                className="sr-only"
              />
              <div className={`w-5 h-5 border rounded-sm flex items-center justify-center transition-colors ${formData.consent ? "bg-green-600 border-green-600" : "border-grey-500 group-hover:border-green-600"}`}>
                {formData.consent && (
                  <svg width="12" height="9" viewBox="0 0 12 9" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M1 4L4.5 7.5L11 1" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                )}
              </div>
            </div>
            <span className="text-grey-900 text-sm md:text-base">I consent to being contacted by the team <span className="text-green-600">*</span></span>
          </label>
          {errors.consent && <span className="error-text block">{errors.consent}</span>}
        </div>

        <button
          type="submit"
          className="w-full bg-green-600 text-white font-bold py-4 rounded-md hover:bg-grey-900 transition-colors duration-200 cursor-pointer text-lg"
        >
          Submit
        </button>
      </form>
    </div>
  );
}
