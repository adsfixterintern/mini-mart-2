import Image from "next/image";
import Link from "next/link";
import React from "react";
import { HiOutlineArrowRight } from "react-icons/hi";

function Hero() {
  return (
    <div className="grid min-h-[50vh] grid-cols-1 md:grid-cols-2 items-center gap-10 container mx-auto px-4 py-10">
      {/* left text container  */}
      <div className="md:w-4/5">
        <h1 className="leading-tight dark:text-gray-100  md:leading-[60px] text-3xl md:text-5xl font-bold text-gray-900">
          Shop Smart. Save More. <br /> Discover Trends You’ll Love. <br />{" "}
          <span className="text-orange-500">Quality Products</span> Delivered
          Fast.
        </h1>

        <p className="mt-5 text-lg leading-7 text-gray-600">
          Handpicked collections designed for quality, style, and performance.
          Experience shopping redefined.
        </p>

        <div className="flex flex-wrap items-center gap-5 mt-8">
          <button className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-lg font-semibold transition shadow-lg flex items-center gap-2 group">
            Shop now
          </button>
          <Link
            href="/products"
            className="border-2 border-gray-200 hover:border-orange-500 hover:bg-orange-500 hover:text-white px-8 py-3 rounded-lg font-semibold text-gray-900 transition flex items-center gap-2 group"
          >
            Explore Shop
            <HiOutlineArrowRight className="text-xl group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>

      {/* Right Image Container  */}
      <div className="w-full h-[500px] flex gap-4">
        {/* Left Column: two small images */}
        <div className="w-1/3 flex flex-col gap-4">
          {/* Box 1 (Top Left image) */}
          <div className="h-1/2 bg-gray-100 rounded-2xl overflow-hidden relative group border border-gray-200">
            <Image
              src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&q=80"
              alt="Headphones"
              fill
              className="object-cover group-hover:scale-110 transition-transform duration-500"
              sizes="(max-width: 768px) 33vw, 15vw"
            />
            <span className="absolute top-3 left-3 bg-orange-500 text-white text-[10px] font-bold px-2 py-1 rounded z-10">
              NEW
            </span>
          </div>

          {/* Box 2 (Bottom Left image) */}
          <div className="h-1/2 bg-gray-100 rounded-2xl overflow-hidden relative group border border-gray-200">
            <Image
              src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&q=80"
              alt="Watch"
              fill
              className="object-cover group-hover:scale-110 transition-transform duration-500"
              sizes="(max-width: 768px) 33vw, 15vw"
            />
            <span className="absolute top-3 left-3 bg-gray-900 text-white text-[10px] font-bold px-2 py-1 rounded z-10">
              POPULAR
            </span>
          </div>
        </div>

        {/* Right Column: One Big Box */}
        <div className="w-2/3 h-full bg-gray-100 rounded-2xl overflow-hidden relative group border border-gray-200">
          <Image
            src="https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=600&q=80"
            alt="Smart Device"
            fill
            className="object-cover group-hover:scale-110 transition-transform duration-500"
            sizes="(max-width: 768px) 66vw, 35vw"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-6 z-10">
            <span className="absolute top-4 left-4 bg-orange-500 text-white text-xs font-bold px-3 py-1 rounded">
              FEATURED
            </span>
            <h3 className="text-white text-xl font-bold">Premium Gadgets</h3>
            <p className="text-gray-200 text-sm mt-1">
              Get up to 40% off on all new arrivals.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Hero;
