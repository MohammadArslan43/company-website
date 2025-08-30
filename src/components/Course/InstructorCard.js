import React from "react";

const InstructorCard = ({ img, name, title, desc }) => {
  return (
    <div className="bg-gray-900 rounded-xl p-6 flex flex-col items-center text-center hover:scale-105 transition-transform shadow-lg border border-purple-500/30">
      <img
        src={img}
        alt={name}
        className="w-24 h-24 rounded-full mb-4 border-2 border-purple-400"
      />
      <h3 className="text-xl font-bold text-purple-300 mb-1">{name}</h3>
      <p className="text-sm text-purple-400 mb-2">{title}</p>
      <p className="text-gray-400 text-sm">{desc}</p>
    </div>
  );
};

export default InstructorCard;
