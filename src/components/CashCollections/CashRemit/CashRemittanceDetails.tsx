import { Breadcrumb } from "@/pages";
import { Link, useParams } from "react-router-dom";
import backarrow from "../../../assets/images/icon/backarrow.svg";
import { useGetCashCollectionRemitDetailListQuery } from "@/services/endpoints/cashcollection.api";
import ArrowTopRightIcon from "../../../assets/images/icon/arrow-top-right.svg";
const CashRemittanceDetails = () => {
  const breadcrumbItems = [
    { label: "Work Items", path: "/work-item" },
    { label: "Cash Collection", path: "/cashcollection" },
    { label: "Cash Remittance", path: "/cashcollection" },
    { label: "Submitted", path: "/cashcollection" },
    { label: "Remittance Details", path: "" },
  ];

  const { cashremittanceId } = useParams();

  console.log("cashremittanceId", cashremittanceId);

  const { data: remittanceDetails } = useGetCashCollectionRemitDetailListQuery({
    id: cashremittanceId,
  });

  console.log("remittanceDetails", remittanceDetails);

  return (
    <div>
      <Breadcrumb items={breadcrumbItems} />
      <div className="flex flex-col justify-between px-3  py-3">
        <div className="flex">
          <Link
            to={`/cashcollection?status=remitted`}
            className="flex space-x-3"
          >
            <img src={backarrow} className="w-[10px]" alt="arrow" />
            <span className="font-semibold">Remittance Details</span>
          </Link>
        </div>

        <div className="mt-6 w-full flex space-x-12">
          <div className="w-[150px] ">
            <p className="font-[600]"> Detail Form</p>
          </div>

          <div className="flex flex-col w-full space-y-2">
            <div className="lg:w-3/6 w-full flex   justify-between items-center gap-1 px-3 rounded-full bg-[#FEF8E8] py-2">
              <div className="flex items-center ">
                {remittanceDetails?.cash_receive_ids?.map((cashreceive) => (
                  <span className="">
                    {cashreceive?.customer_id?.name +
                      ` (${cashreceive.customer_id.type_id.name})`}
                  </span>
                ))}
              </div>

              <div className=" flex items-center gap-3">
                {remittanceDetails?.cash_receive_ids?.map((cashreceive) => (
                  <span>{cashreceive?.amount + "Ks"}</span>
                ))}

                <img
                  className="h-4 w-4 cursor-pointer"
                  src={ArrowTopRightIcon}
                  alt=""
                  // onClick={() => handleSelect(undefined)}
                />
              </div>
            </div>
            <div className="lg:w-3/6 w-full flex   justify-between items-center gap-1 px-3 rounded-full bg-[#FBE9B8] py-2">
              <span> Total Amount</span>
              <span>{remittanceDetails?.total_amount + "Ks"}</span>
            </div>

            <div className=" lg:w-3/6 w-full border border-[#54C38A] rounded-lg">
              <p className="p-3">Payment Method</p>
              <div className="w-full  justify-between items-center gap-1 px-3">
                {remittanceDetails?.payment_receipts?.map((payment, index) => (
                  <div className="w-full flex  justify-between items-center gap-1 px-3">
                    <div
                      key={index}
                      className="w-full rounded-full bg-[#F5F5F5] flex justify-between items-center gap-2 space-y-2 px-3 my-2"
                    >
                      <span>{payment?.payment_type?.name}</span>
                      <span>{payment?.amount} Ks</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-4 mb-4 flex  gap-2">
              {remittanceDetails?.attachments?.map((attachment, index) => (
                <img
                  key={index}
                  className="  w-full min-w-[100px] max-w-[200px] border border-gray-200 max-h-[150px] space-x-2  object-cover"
                  src={attachment}
                  alt="image"
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CashRemittanceDetails;
