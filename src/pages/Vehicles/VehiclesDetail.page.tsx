import { useParams } from "react-router-dom";
import localIcon from "../../assets/index";
import { useGetVehicleDetailQuery } from "@/services/endpoints/vehicles.api";

export default function VehiclesDetailPage() {
  const { vehicleId } = useParams();

  const { data: vehicleDetail } = useGetVehicleDetailQuery(vehicleId);
  console.log(vehicleDetail, "vehicleDetail");
  return (
    <div>
      <div className="flex flex-row items-center space-x-4 p-4">
        <img src={localIcon?.back} alt="" width={10} height={10} />
        <span className="sub-title-3">Vehicle Detail</span>
      </div>
      <div className="flex flex-row items-center space-x-4 p-4">
        {vehicleDetail?.image ? (
          <img
            src={vehicleDetail?.image}
            alt=""
            className="h-[100px] w-[100px] rounded-lg"
          />
        ) : (
          <img src={localIcon?.car} alt="" width={200} height={100} />
        )}
        <span className="sub-title-1">{vehicleDetail?.last_user?.name}</span>
        <span className="sub-title-3">{vehicleDetail?.name}</span>
      </div>
    </div>
  );
}
