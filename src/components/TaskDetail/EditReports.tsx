interface CreatProps {
  setShowEditReport: any;
  plan: any;
  taskId: number;
}
import { useUpdateReportMutation } from "@/services/endpoints/planreport.api";
import { useGetTaskDetailQuery } from "@/services/endpoints/task.api";
import { useState } from "react";

const EditPlans: React.FC<CreatProps> = ({
  setShowEditReport,
  plan,
  taskId,
}) => {
  const [description, setDescription] = useState<string>(
    plan?.description || "",
  );
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [updateReport, { isLoading }] = useUpdateReportMutation();
  const { refetch } = useGetTaskDetailQuery({ id: taskId });

  const handleUpdateReport = async () => {
    const data = {
      description,
    };
    try {
      const response = await updateReport({ id: plan?.id, data }).unwrap();
      console.log(response, "response");
      await refetch();
      setShowEditReport(false);
    } catch (error: any) {
      console.log(
        error?.data?.message ||
          "You cannot edit this plan as it was created more than one hour ago.",
      );
      setErrorMessage(
        error?.data?.message ||
          "You cannot edit this plan as it was created more than one hour ago.",
      );
    }
  };

  return (
    <div className="w-full">
      <div className="w-full">
        <div>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            name="plan"
            id="plan"
            className="shodow-md w-full rounded-lg border border-[color:var(--color-green-300)] p-2 focus:outline-none"
            placeholder="Enter your plan"
          ></textarea>
        </div>
        <div className="flex flex-row gap-4">
          <button
            className="w-full cursor-pointer rounded-lg border border-[color:var(--color-neutral-300)] py-2 shadow-lg"
            onClick={() => setShowEditReport(false)}
          >
            Cancel
          </button>
          <button
            className={`w-full rounded-lg py-2 text-white shadow-lg ${isLoading ? "cursor-not-allowed bg-[color:var(--color-green-300)]" : "cursor-pointer bg-[color:var(--color-green-500)] hover:bg-[color:var(--color-green-600)]"} `}
            onClick={isLoading ? undefined : handleUpdateReport}
            disabled={isLoading}
          >
            {isLoading ? "Saving..." : "Save"}
          </button>
        </div>
        {errorMessage && (
          <p className="mt-2 text-sm text-red-500">{errorMessage}</p>
        )}
      </div>
    </div>
  );
};
export default EditPlans;
