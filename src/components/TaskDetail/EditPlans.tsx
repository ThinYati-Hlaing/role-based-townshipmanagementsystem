interface Plan {
  id: number;
  description: string;
  taskId: number;
}
interface CreatProps {
  setShowEditPlan: any;
  plan: Plan;
  taskId: number;
}
import { useUpdatePlanMutation } from "@/services/endpoints/planreport.api";
import { useGetTaskDetailQuery } from "@/services/endpoints/task.api";
import { useState } from "react";

const EditPlans: React.FC<CreatProps> = ({ setShowEditPlan, plan, taskId }) => {
  const [description, setDescription] = useState<string>(
    plan?.description || "",
  );
  // const planParams = {
  //   task_id: 173,
  // };
  // const { data: plans } = useGetPlanReportListsQuery({
  //   id: 1,
  //   params: planParams,
  // });
  // console.log(plans, "plansssss");
  const [updatePlan] = useUpdatePlanMutation();
  const { refetch } = useGetTaskDetailQuery({ id: taskId });

  const handleUpdatePlan = async () => {
    const data = {
      description,
    };
    try {
      const response = await updatePlan({ id: plan?.id, data }).unwrap();
      console.log(response, "response");
      await refetch();
      setShowEditPlan(false);
    } catch (error) {
      console.error("Error creating plan:", error);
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
            onClick={() => setShowEditPlan(false)}
          >
            Cancel
          </button>
          <button
            className="w-full cursor-pointer rounded-lg bg-[color:var(--color-green-500)] py-2 text-white shadow-lg hover:bg-[color:var(--color-green-600)]"
            onClick={handleUpdatePlan}
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
};
export default EditPlans;
