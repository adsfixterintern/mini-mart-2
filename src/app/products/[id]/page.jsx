"use client";

import React from "react";
import { useParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import Image from "next/image";

const fetchProduct = async (id) => {
  const res = await fetch("/data.json");
  if (!res.ok) throw new Error("Failed to fetch");

  const data = await res.json();
  return data.find((p) => p.id == id);
};

function ProductDetails() {
  const params = useParams();
  const id = params.id;

  const { data, isLoading, error } = useQuery({
    queryKey: ["product", id],
    queryFn: () => fetchProduct(id),
    enabled: !!id,
  });

  // Simple Add To Cart
  const handleAddToCart = (product) => {
    const existingCart = JSON.parse(localStorage.getItem("cart")) || [];

    const existIndex = existingCart.findIndex((item) => item.id === product.id);

    let updatedCart;

    if (existIndex !== -1) {
      // already exist → quantity +1
      updatedCart = existingCart.map((item) =>
        item.id === product.id
          ? { ...item, quantity: (item.quantity || 1) + 1 }
          : item,
      );
    } else {
      // new product → quantity 1
      updatedCart = [...existingCart, { ...product, quantity: 1 }];
    }

    localStorage.setItem("cart", JSON.stringify(updatedCart));

    alert(`${product.name} Added to Cart`);
  };

  if (isLoading) return <p className="text-center py-20">Loading...</p>;
  if (error) return <p className="text-center py-20">Error loading product</p>;

  return (
    // <div className="container mx-auto py-10 px-4">
    //   <div className="grid md:grid-cols-2 gap-10">
    //     {/* Image */}
    //     <div className="w-full bg-gray-50 rounded-xl overflow-hidden flex items-center justify-center p-4">
    //       <Image
    //         src={data?.image}
    //         width={500}
    //         height={500}
    //         alt={data?.name}
    //         className="object-contain w-full h-auto max-h-[400px]"
    //       />
    //     </div>

    //     {/* Info */}

    //     <div>
    //       <h1 className="text-4xl font-bold mb-2">{data?.name}</h1>
    //       <p className="text-orange-500 font-semibold mb-4">{data?.category}</p>
    //       <p className="text-2xl font-bold mb-6">৳ {data?.price}</p>

    //       <p className="text-gray-600 mb-6 leading-relaxed">
    //         {data?.description}
    //       </p>

    //       <button
    //         onClick={() => handleAddToCart(data)}
    //         className="bg-orange-500 hover:bg-orange-600 transition text-white px-8 py-3 rounded-lg font-bold shadow-lg"
    //       >
    //         Add To Cart
    //       </button>
    //     </div>
    //   </div>
    // </div>
    <div className="container mx-auto py-10 px-4">
      <div className="grid md:grid-cols-2 gap-10 items-center">
        {/* Image */}
        <div className="w-full bg-gray-50 rounded-xl overflow-hidden flex items-center justify-center p-6">
          <Image
            src={data?.image}
            width={400}
            height={400}
            alt={data?.name}
            className="object-contain w-full h-auto max-h-[320px] md:max-h-[380px]"
          />
        </div>

        {/* Info */}
        <div className="flex flex-col justify-center">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">{data?.name}</h1>

          <p className="text-orange-500 font-semibold mb-4">{data?.category}</p>

          <p className="text-2xl font-bold mb-6">৳ {data?.price}</p>

          <p className="text-gray-600 mb-6 leading-relaxed">
            {data?.description}
          </p>

          <button
            onClick={() => handleAddToCart(data)}
            className="bg-orange-500 hover:bg-orange-600 transition text-white px-8 py-3 rounded-lg font-bold shadow-lg w-fit"
          >
            Add To Cart
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;
