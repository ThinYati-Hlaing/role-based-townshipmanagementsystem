import { useState } from "react";
import NoDataImg from "../notFound/NoDataImg";
import WorkItemMenuWrapper from "./WorkItemMenuWrapper";

const WorkItems = () => {
  const [selectedRegion, setSelectedRegion] = useState<string | null>(null);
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
