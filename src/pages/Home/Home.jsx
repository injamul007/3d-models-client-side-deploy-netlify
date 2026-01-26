import { useLoaderData } from "react-router";
import Banner from "../../components/banner/Banner";
import LatestFeatures from "../../components/latest_features/LatestFeatures";
import CategoriesExplorer from "../../components/CategoriesExplorer/CategoriesExplorer";

const Home = () => {
  const latestModelsData = useLoaderData();

  return (
    <div>
      <Banner></Banner>
      <LatestFeatures latestModelsData={latestModelsData}></LatestFeatures>
      <CategoriesExplorer></CategoriesExplorer>
    </div>
  );
};

export default Home;
