"use client";
import { useQuery } from "@tanstack/react-query";
import Image from "next/image";
import Link from "next/link";
import React from "react";

async function productFet() {
  const res = await fetch("/data.json");
  if (!res.ok) throw new Error("Network response was not ok");
  return res.json();
}

function Products() {
  const {
    data: allProducts,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["allProduct"],
    queryFn: productFet,
  });

  if (isLoading) return <p>Loading...</p>;
  if (error) return <p>Error loading data</p>;
  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-5">
      {allProducts?.map((p) => (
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
          <div className="px-3">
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
  );
}

export default Products;
