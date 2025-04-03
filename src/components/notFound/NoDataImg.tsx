import selectRegion from "../../assets/images/icon/dashboardImg.svg";

const NoDataImg = () => {
  return (
    <div className="flex flex-col items-center justify-center">
      <img src={selectRegion} alt="No Data" className="w-[580px] " />
      <p className="text-[#888888] font-[500] text-[20px]">
        Please select the region
      </p>
    </div>
  );
};

export default NoDataImg;
