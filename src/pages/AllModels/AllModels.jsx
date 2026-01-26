import React, { useState } from "react";
import { useLoaderData } from "react-router";
import { ModelCard } from "../../components/ModelCard/ModelCard";

const AllModels = () => {
  const modelsData = useLoaderData();
  const [searchModel, setSearchModel] = useState(modelsData);
  const [loading, setLoading] = useState(false);

  const handleSearch = (e) => {
    e.preventDefault();
    const search = e.target.search.value;
    setLoading(true);

    setTimeout(() => {
      fetch(`https://3d-models-server-theta.vercel.app/search?search=${search}`)
        .then((res) => res.json())
        .then((data) => {
          setSearchModel(data);
          setLoading(false);
        });
    }, 1000);
  };

  return (
    <div className="lg:px-0 md:px-6 px-6">
      <h2 className="text-2xl text-center font-bold lg:pt-12 md:pt-8 pt-6"> All Models</h2>
      <p className=" text-center mb-10 ">Explore 3d models.</p>

      <form onSubmit={handleSearch} className="mb-10 text-center">
        <label className="input lg:w-[30%] md:w-[30%] w-36 h-[38px] rounded-l-full">
          <svg
            className="h-[1em] opacity-50"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
          >
            <g
              strokeLinejoin="round"
              strokeLinecap="round"
              strokeWidth="2.5"
              fill="none"
              stroke="currentColor"
            >
              <circle cx="11" cy="11" r="8"></circle>
              <path d="m21 21-4.3-4.3"></path>
            </g>
          </svg>
          <input name="search" type="search" placeholder="Search" />
        </label>
        <button className="btn bg-secondary rounded-r-full text-white">
          Search
        </button>
      </form>

      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-3">
        {loading ? (
          <div className="flex items-center w-screen h-[50vh] justify-center mx-auto">
            <span className="loading loading-infinity loading-xl"></span>
          </div>
        ) : (
          searchModel.map((model) => (
            <ModelCard key={model._id} model={model}></ModelCard>
          ))
        )}
      </div>
    </div>
  );
};

export default AllModels;
