import { useLoaderData } from "react-router";
import Banner from "../../components/banner/Banner";
import { ModelCard } from "../../components/ModelCard/ModelCard";

const Home = () => {
  const latestModelsData = useLoaderData();

  return (
    <div>
      <Banner></Banner>

      <div className="text-center text-xl font-bold mt-10">Latest Model</div>
      <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-3 mt-10">
        {
            latestModelsData.map(latest => <ModelCard key={latest._id} model={latest}></ModelCard>)
        }
        </div>
    </div>
  );
};

export default Home;
