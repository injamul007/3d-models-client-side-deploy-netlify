import { useLoaderData } from "react-router";
import Banner from "../../components/banner/Banner";
import LatestFeatures from "../../components/latest_features/LatestFeatures";
import CategoriesExplorer from "../../components/CategoriesExplorer/CategoriesExplorer";
import HowItWorks from "../../components/HowItWorks/HowItWorks";
import PlatformStats from "../../components/PlatformStats/PlatformStats";

const Home = () => {
  const latestModelsData = useLoaderData();

  return (
    <div className="lg:px-0 md:px-6 px-6">
      <Banner></Banner>
      <LatestFeatures latestModelsData={latestModelsData}></LatestFeatures>
      <CategoriesExplorer></CategoriesExplorer>
      <HowItWorks></HowItWorks>
      <PlatformStats></PlatformStats>
    </div>
  );
};

export default Home;
