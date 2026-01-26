import React from "react";
import { ModelCard } from './../ModelCard/ModelCard';

const LatestFeatures = ({ latestModelsData }) => {
  return (
    <div>
      <div className="text-center lg:text-3xl md:text-2xl text-xl font-bold mt-10">Latest Model</div>
      <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-3 mt-10">
        {latestModelsData.map((latest) => (
          <ModelCard key={latest._id} model={latest}></ModelCard>
        ))}
      </div>
    </div>
  );
};

export default LatestFeatures;
