"use client";
import React from "react";
import { useQuery } from "@tanstack/react-query";
import Image from "next/image";
import Link from "next/link";

const fetchProducts = async () => {
  const res = await fetch("/data.json");
  if (!res.ok) throw new Error("Network response was not ok");
  return res.json();
};

function FeaturedProducts() {
  const { data, isLoading, error } = useQuery({
    queryKey: ["products"],
    queryFn: fetchProducts,
  });

  if (isLoading) return <p>Loading...</p>;
  if (error) return <p>Error loading data</p>;

  return (
    <div className="container mx-auto mb-5">
      <div className="flex items-center justify-between">
        <h1 className="text-xl mb-5">Featured Products</h1>
        <Link href="/products" className="text-lg text-orange-500">
          View all
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-5">
        {data.slice(0, 5)?.map((p) => (
          <div
            className=" bg-gray-50 rounded-tl-lg rounded-tr-lg overflow-hidden pb-3"
            key={p.id}
          >
            <Image
              className="w-full  hover:scale-110 transition-transform duration-500"
              src={p.image}
              width={200}
              height={200}
              alt={p.name}
            />
            <div className="px-3 ">
              <h1 className="text-lg py-2">{p.name}</h1>
              <div className="flex items-center justify-between ">
                <Link
                  href={`/products/${p.id}`}
                  className="bg-orange-500 text-sm hover:bg-orange-600 text-white px-3 py-1 rounded-sm  transition shadow-lg flex items-center gap-2 group"
                >
                  Details
                </Link>
                <p className="text-orange-500">Price:{p.price}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default FeaturedProducts;
