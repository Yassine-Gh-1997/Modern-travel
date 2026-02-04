import Image from "next/image";
import React from "react";
import { FaHeart } from "react-icons/fa";
type Props = {
  a: {
    id: number;
    image: string;
    name: string;
    location: string;
    rating: number;
    reviews: string;
    price: string;
  };
};

const HotelCard = ({ a }: Props) => {
  return (
    <div>
      <div className="relative h-75 w-full rounded-lg cursor-pointer group overflow-hidden">
        {/*add to fav button */}
        <div className="absolute top-4 right-4 z-20 w-8 h-8 bg-white rounded-full text-black flex items-center justify-center flex-col">
          <FaHeart className="w-3 h-3" />
        </div>
        {/*overlay */}
        <div className="absolute inset-0 bg-black opacity-20 z-10"></div>
        {/*image */}
        <Image
          src={a.image}
          alt={a.name}
          width={500}
          height={500}
          className="overflow-hidden h-full w-full transition-all duration-300 object-cover group-hover:scale-110 "
        />
      </div>
      {/*Content */}
      <h1 className="mt-4 text-lg font-semibold text-blue-950 hover:text-black cursor-pointer transition-all duration-200">
        {a.name}
      </h1>
      <p className="text-sm text-gray-500 mt-3 font-medium mb-6">
        {a.location}
      </p>
      {/*ratings */}
      <div className="flex items-center space-x-2">
        <div className="px-2 py-2 bg-blue-800 rounded-md font-bold text-white text-xs">
          {a.rating}
        </div>
        <p className="text-sm text-gray-800">Exceptional</p>
        <p className="text-sm font-bold text-gray-800">{a.reviews} Reviews</p>
      </div>
      {/*price */}
      <p className="mt-3 text-gray-700 font-medium">
        Starting from <span className="text-blue-600 font-bold">US${a.price}</span>
      </p>
    </div>
  );
};

export default HotelCard;
