import { useLoaderData } from "react-router";
import Banner from "../../components/banner/Banner";
import LatestFeatures from "../../components/latest_features/LatestFeatures";

const Home = () => {
  const latestModelsData = useLoaderData();

  return (
    <div>
      <Banner></Banner>

      <LatestFeatures latestModelsData={latestModelsData}></LatestFeatures>
    </div>
  );
};

export default Home;
