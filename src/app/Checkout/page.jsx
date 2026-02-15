"use client";

import React from "react";
import { useForm } from "react-hook-form";
import { useMutation } from "@tanstack/react-query";

const submitOrder = async (formData) => {
  return { success: true };
};

function CheckoutPage() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();

  const mutation = useMutation({
    mutationFn: submitOrder,
    onSuccess: () => {
      alert("Order Placed Successfully!");
      reset();
    },
  });

  const onSubmit = (data) => {
    mutation.mutate(data);
    console.log(data);
  };

  return (
    <div className="mx-auto container py-12 px-4">
      <h1 className="text-2xl font-bold mb-6 text-center py-4">Checkout</h1>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-4 p-6 rounded-lg shadow  mx-auto w-full "
      >
        {/* Name */}
        <input
          type="text"
          placeholder="Name"
          {...register("name", { required: "Name required" })}
          className="w-full border px-3 p-3 py-2 rounded"
        />
        {errors.name && (
          <p className="text-red-500 text-sm">{errors.name.message}</p>
        )}

        {/* Email */}
        <input
          type="email"
          placeholder="Email"
          {...register("email", {
            required: "Email required",
            pattern: {
              value: /^\S+@\S+$/i,
              message: "Invalid Email",
            },
          })}
          className="w-full border px-3  p-3 py-2 rounded"
        />
        {errors.email && (
          <p className="text-red-500 text-sm">{errors.email.message}</p>
        )}

        {/* Address */}
        <textarea
          placeholder="Address"
          {...register("address", { required: "Address required" })}
          className="w-full border px-3  p-3 rounded"
        />
        {errors.address && (
          <p className="text-red-500 text-sm">{errors.address.message}</p>
        )}

        {/* Submit */}
        <button
          type="submit"
          className="w-full bg-orange-500 text-white py-3 rounded font-bold hover:bg-orange-600"
        >
          Submit Order
        </button>
      </form>
    </div>
  );
}

export default CheckoutPage;
