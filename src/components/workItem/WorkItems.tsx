import { Breadcrumb, TeamTask } from "@/pages";
import NoDataImg from "../notFound/NoDataImg";
import WorkItemMenuWrapper from "./WorkItemMenuWrapper";
import { useTownshipStore } from "@/store/useTownshipStore";
import { useNavigate } from "react-router-dom";

const breadcrumbItems = [{ label: "Work Items", path: "/work-item" }];

const WorkItems = () => {
  const { setSelectedRegion, selectedRegion } = useTownshipStore();
  const navigate = useNavigate();

  const handleRegionSelect = (region: string | null) => {
    setSelectedRegion(region);
    navigate("/team-task");
  };

  return (
    <>
      {!selectedRegion ? (
        <div>
          <Breadcrumb items={breadcrumbItems} />
          <WorkItemMenuWrapper onRegionSelect={handleRegionSelect}>
            <NoDataImg />
          </WorkItemMenuWrapper>
        </div>
      ) : (
        <TeamTask />
      )}
    </>
  );
};

export default WorkItems;
