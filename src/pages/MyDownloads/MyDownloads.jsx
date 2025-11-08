import React, { use, useEffect, useState } from "react";
import { AuthContext } from "../../context/AuthContext";
import { ModelCard } from "../../components/ModelCard/ModelCard";

const MyDownloads = () => {
  const { user } = use(AuthContext);
  const [myDownloads, setMyDownloads] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      fetch(
        `https://3d-models-server-theta.vercel.app/my-downloads?email=${user.email}`,
        {
          headers: {
            authorization: `Bearer ${user.accessToken}`,
          },
        }
      )
        .then((res) => res.json())
        .then((data) => {
          setMyDownloads(data);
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
      <h2 className="text-3xl text-secondary text-center">My Downloads</h2>
      <div className="grid lg:grid-cols-4 md:grid-cols-2 grid-cols-1 gap-4 mt-8 max-w-5xl mx-auto">
        {myDownloads.map((download) => (
          <ModelCard key={download._id} model={download}></ModelCard>
        ))}
      </div>
    </div>
  );
};

export default MyDownloads;
