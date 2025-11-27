import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

const Details = () => {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:8000/api/project")
      .then((res) => {
        // Wrap single object in array if API returns one project
        setProjects(Array.isArray(res.data) ? res.data : [res.data]);
      })
      .catch((err) => console.log(err));
  }, []);

  return (
    <>
      <div className="flex justify-center items-center font-thin text-2xl gap-3">
        <Link to="/dashboard">Dashboard</Link>
        <span className="text-2xl font-bold text-pink-600">|</span>
        <Link to="/">Home</Link>
      </div>
      <div className="flex flex-col justify-center items-center mt-16 mb-10 px-4">
        <div className="mb-4">
          <h1 className="text-3xl md:text-4xl font-bold border-l-4 border-yellow-400 text-emerald-400 pl-3 inline-block">
            Our Projects
          </h1>
        </div>
        <span className="text-zinc-600 font-semibold text-2xl mb-2">
          Our Construction Projects
        </span>
        <span className="text-zinc-400 font-mono max-w-2xl text-center mb-8">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Veritatis,
          eaque.
        </span>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-7 w-full max-w-7x px-20">
          {projects.map((data, index) => (
            <div
              key={index}
              className="relative group w-full h-[340px] sm:h-[370px] bg-white shadow-md border border-gray-200 overflow-hidden rounded-2xl transition-transform duration-300 hover:scale-105"
            >
              {/* Card Image */}
              <img
                src={data.building_image}
                alt={data.contractor_name}
                className="h-full w-full object-cover rounded-2xl group-hover:brightness-[.5] transition-all duration-300"
              />

              {/* Bottom Text */}
              <p className="absolute bottom-5 left-5 z-20 text-white text-base font-bold drop-shadow transition-all duration-300 group-hover:opacity-0">
                {data.location}
              </p>

              {/* Details overlay */}
              <div
                className="absolute bottom-0 left-0 right-0 bg-black/80 text-white p-5 rounded-b-2xl 
                  translate-y-full opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 z-30"
              >
                <h1 className="text-lg font-semibold mb-1">More Details</h1>
                <p className="text-sm mb-1">Email: {data.contractor_email}</p>
                <p className="text-sm mb-1">Phone: {data.contractor_number}</p>
                <p className="text-sm mb-1">
                  Spent Amount: {data.spent_amount}
                </p>
                <p className="text-sm mb-3">Location: {data.location}</p>
                <Link
                  to="/dashboard"
                  className="bg-pink-600 hover:bg-pink-700 rounded px-4 py-2 text-xs font-bold text-white shadow"
                >
                  More Details
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Details;
