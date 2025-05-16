import DeleteAlertIcon from "../../assets/images/icon/deleteAlertIcon.svg";

const DeleteCashReceiveModal = ({
  onClose,
  handledelete,
}: {
  onClose: () => void;
  handledelete: () => void;
}) => {
  return (
    <div>
      <div className="fixed inset-0 z-40 flex items-center justify-center">
        <div className="z-40 w-[350px] rounded-lg border-l-4 border-[#E94242] bg-white px-5 py-3 shadow-lg">
          <div className="flex items-center space-x-4">
            <img src={DeleteAlertIcon} className="h-5 w-5 text-blue-600" />
            <h6 className="font-semibold">Delete Cash Receive</h6>
          </div>
          <p className="text-md mt-2 text-black">
            Are you sure you want to delete this cash receive?
          </p>
          <div className="mt-4 flex justify-between space-x-4">
            <button
              onClick={onClose}
              className="w-1/2 cursor-pointer rounded-lg border px-2 py-1 shadow-md hover:bg-gray-100"
            >
              Cancel
            </button>
            <button
              onClick={handledelete}
              className="w-1/2 cursor-pointer rounded-lg bg-[#E94242] px-2 py-1 text-white shadow-md hover:bg-red-600"
            >
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DeleteCashReceiveModal;
