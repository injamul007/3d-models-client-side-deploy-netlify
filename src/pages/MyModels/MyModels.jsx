import React from "react";
import { use } from "react";
import { useEffect } from "react";
import { AuthContext } from "../../context/AuthContext";
import { useState } from "react";
import { ModelCard } from "../../components/ModelCard/ModelCard";

const MyModels = () => {
  const { user } = use(AuthContext);
  const [myModels, setMyModels] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      fetch(
        `https://3d-models-server-theta.vercel.app/my-models?email=${user.email}`,
        {
          headers: {
            authorization: `Bearer ${user.accessToken}`,
          },
        }
      )
        .then((res) => res.json())
        .then((data) => {
          setMyModels(data);
          setLoading(false);
        });
    }, 1000);
  }, [user]);

  if (loading)
    return (
      <div className="flex items-center h-[50vh] justify-center mx-auto">
        <span className="loading loading-infinity loading-xl"></span>
      </div>
    );

  return (
    <div>
      <h2 className="text-secondary text-3xl text-center">
        My Models Collections
      </h2>
      <div className="grid lg:grid-cols-4 md:grid-cols-2 grid-cols-1 gap-4 mt-8 max-w-5xl mx-auto">
        {myModels.map((m) => (
          <ModelCard key={m._id} model={m}></ModelCard>
        ))}
      </div>
    </div>
  );
};

export default MyModels;
