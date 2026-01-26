import { useLoaderData } from "react-router";
import Banner from "../../components/banner/Banner";
import LatestFeatures from "../../components/latest_features/LatestFeatures";
import CategoriesExplorer from "../../components/CategoriesExplorer/CategoriesExplorer";
import HowItWorks from "../../components/HowItWorks/HowItWorks";

const Home = () => {
  const latestModelsData = useLoaderData();

  return (
    <div>
      <Banner></Banner>
      <LatestFeatures latestModelsData={latestModelsData}></LatestFeatures>
      <CategoriesExplorer></CategoriesExplorer>
      <HowItWorks></HowItWorks>
    </div>
  );
};

export default Home;
