import { Link } from "react-router-dom";
import userProfile from "../../assets/images/icon/profile.svg";
const CheckInOutApprovalDetail = () => {
  return (
    <div className="">
      <div className="flex">
        <Link to="/check-in-out-approval">
          <img src="" alt="" />
          <span>Check In/Out Approval</span>
        </Link>
      </div>
      <div className="flex">
        <h6>Form Details</h6>
        <div className="flex">
          <img src={userProfile} alt="" />
          <div>
            <h6>U Thein Naing (Employee)</h6>
            <p>09 695584631</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckInOutApprovalDetail;
