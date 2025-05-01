import NoDataImg from "../notFound/NoDataImg";
import WorkItemMenuWrapper from "./WorkItemMenuWrapper";
import { useTownshipStore } from "@/store/useTownshipStore";

const WorkItems = () => {
  const { setSelectedRegion, selectedRegion } = useTownshipStore();

  return (
    <>
      <WorkItemMenuWrapper
        onRegionSelect={(region) => setSelectedRegion(region)}
      >
        {!selectedRegion && <NoDataImg />}
      </WorkItemMenuWrapper>
    </>
  );
};

export default WorkItems;
