interface Assignor {
  id: number;
}

interface Task {
  id: number;
  assignor?: Assignor;
}

interface CreatProps {
  //   setShowCreatePlan: (show: boolean) => void;
  setShowCreateReport: (show: boolean) => void;
  selectedTask: Task | null;
}
import { useCreateReportMutation } from "@/services/endpoints/planreport.api";
import { useState } from "react";
const CreateReports: React.FC<CreatProps> = ({
  //   setShowCreatePlan,
  setShowCreateReport,
  selectedTask,
}) => {
  const [description, setDescription] = useState<string>("");
  const [createPlan] = useCreateReportMutation();
  const handleCreateReport = async () => {
    const data = {
      description,
      task_id: selectedTask?.id,
      employee_id: selectedTask?.assignor?.id,
    };
    try {
      const response = await createPlan(data).unwrap();
      console.log(response, "response");
      //   setShowCreatePlan(false);
      setShowCreateReport(false);
    } catch (error) {
      console.error("Error creating plan:", error);
    }
  };
  return (
    <div className="w-full">
      <div className="w-full">
        <p className="subtitle-1">Plan</p>
        <div>
          <textarea
            onChange={(e) => setDescription(e.target.value)}
            value={description}
            name="report"
            id="report"
            className="shodow-md w-full rounded-lg border border-[color:var(--color-green-300)] p-2 focus:outline-none"
            placeholder="Enter your report"
          ></textarea>
        </div>
        <div className="flex flex-row gap-4">
          <button
            className="w-full cursor-pointer rounded-lg border border-[color:var(--color-neutral-300)] py-2 shadow-lg"
            onClick={() => {
              setShowCreateReport(false);
            }}
          >
            Cancel
          </button>
          <button
            className="w-full cursor-pointer rounded-lg bg-[color:var(--color-green-500)] py-2 text-white shadow-lg hover:bg-[color:var(--color-green-600)]"
            onClick={handleCreateReport}
          >
            Create
          </button>
        </div>
      </div>
    </div>
  );
};
export default CreateReports;
