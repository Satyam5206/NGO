import React from "react";
import { useForm } from "react-hook-form";
import emailjs from "@emailjs/browser";

const Contact = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting }
  } = useForm();

  const onSubmit = async (data) => {
    try {
      await emailjs.send(
        "YOUR_SERVICE_ID",
        "YOUR_TEMPLATE_ID",
        {
          from_name: data.name,
          from_email: data.email,
          message: data.message
        },
        "YOUR_PUBLIC_KEY"
      );

      alert("✅ Message sent successfully!");
      reset();
    } catch (error) {
      alert("❌ Failed to send message");
      console.error(error);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-6">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md"
      >
        <h2 className="text-3xl font-bold text-center mb-6 text-green-700">
          Contact Us
        </h2>

        {/* Name */}
        <input
          type="text"
          placeholder="Full Name"
          {...register("name", { required: "Name is required" })}
          className="w-full mb-2 p-3 border rounded-lg"
        />
        {errors.name && (
          <p className="text-red-500 text-sm mb-2">{errors.name.message}</p>
        )}

        {/* Email */}
        <input
          type="email"
          placeholder="Email Address"
          {...register("email", { required: "Email is required" })}
          className="w-full mb-2 p-3 border rounded-lg"
        />
        {errors.email && (
          <p className="text-red-500 text-sm mb-2">{errors.email.message}</p>
        )}

        {/* Message */}
        <textarea
          placeholder="Your Message"
          rows="4"
          {...register("message", { required: "Message is required" })}
          className="w-full mb-2 p-3 border rounded-lg"
        />
        {errors.message && (
          <p className="text-red-500 text-sm mb-2">{errors.message.message}</p>
        )}

        {/* Button */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 transition"
        >
          {isSubmitting ? "Sending..." : "Send Message"}
        </button>
      </form>
    </div>
  );
};

export default Contact;