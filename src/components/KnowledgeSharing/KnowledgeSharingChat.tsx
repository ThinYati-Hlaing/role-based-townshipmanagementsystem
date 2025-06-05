import { Link } from "react-router-dom";
import backarrow from "../../assets/images/icon/backarrow.svg";

const KnowledgeSharingChat = () => {
  return (
    <div className="flex flex-col px-3  py-3">
      <div className="flex py-1">
        <Link to={`/knowledge-sharing`} className="flex space-x-3">
          <img src={backarrow} className="w-[10px]" alt="arrow" />
          <span className="font-semibold">Knowledge Sharing </span>
        </Link>
      </div>
    </div>
  );
};

export default KnowledgeSharingChat;
