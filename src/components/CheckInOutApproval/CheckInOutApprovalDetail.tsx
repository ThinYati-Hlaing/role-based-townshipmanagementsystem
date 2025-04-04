import { Link } from "react-router-dom";
import userProfile from "../../assets/images/icon/profile.svg";
import MapComponent from "../Map/AddressMap";
import { useState } from "react";
import backarrow from "../../assets/images/icon/backarrow.svg";
const CheckInOutApprovalDetail = () => {
  const [remarks, setRemarks] = useState("");
  return (
    <div className="flex flex-col justify-between py-3">
      <div className="flex flex-col px-4">
        <div className="flex">
          <Link to="/check-in-out-approval" className="flex space-x-3">
            <img src={backarrow} className="w-[10px]" alt="arrow" />
            <span>Check In/Out Approval</span>
          </Link>
        </div>
        <div className="flex mt-4">
          <div className="">
            <p className="">Form Details</p>
          </div>
          <div className="flex flex-col px-4 ml-10">
            <div className="flex space-x-2 mb-4">
              <img
                src={userProfile}
                className="w-[50px] h-[50px]"
                alt="profile"
              />
              <div>
                <p>U Thein Naing (Employee)</p>
                <p>09 695584631</p>
              </div>
            </div>
            <MapComponent setMapLocation={() => {}} />
            <div className="">
              <div className="space-y-0">
                <div className="flex space-x-24">
                  <p className="font-semibold ">Task</p>
                  <p className="text-gray-700">
                    - Fix the car for the client as fast as possible
                  </p>
                </div>

                <div className="flex space-x-10">
                  <p className="font-semibold">Check in Time</p>
                  <p className="text-gray-700">20/2/2025 (1:00 am)</p>
                </div>
                <div className="flex space-x-10">
                  <p className="font-semibold">Type</p>
                  <p className="text-gray-700">Location error</p>
                </div>

                <div className="flex space-x-10">
                  <p className="font-semibold">Reason</p>
                  <p className="text-gray-700">
                    Lorem Ipsum dolor sit amet consectetur.
                  </p>
                </div>

                <div>
                  <textarea
                    className="w-full p-2 border border-(--color-green-300) rounded mt-1"
                    rows={3}
                    // value={remarks}
                    // onChange={(e) => setRemarks(e.target.value)}
                    placeholder="Remarks*"
                  />
                </div>
              </div>

              <div className="flex space-x-2 mt-1">
                <button className=" w-[250px] px-4 text-(--color-danger) rounded border border-(--color-danger)">
                  Reject
                </button>
                <button className=" w-[250px] px-4 text-(--color-green-300) rounded border border-(--color-green-300)">
                  Approve
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckInOutApprovalDetail;
