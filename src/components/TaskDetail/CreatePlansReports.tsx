interface CreatProps {
  setShowCreatePlan: any;
}

const CreatePlansReports: React.FC<CreatProps> = ({ setShowCreatePlan }) => {
  return (
    <div className="w-full">
      <div className="w-full">
        <p className="subtitle-1">Plan</p>
        <div>
          <textarea
            name="plan"
            id="plan"
            className="shodow-md w-full rounded-lg border border-[color:var(--color-green-300)] p-2 focus:outline-none"
            placeholder="Enter your plan"
          ></textarea>
        </div>
        <div className="flex flex-row gap-4">
          <button
            className="w-full cursor-pointer rounded-lg border border-[color:var(--color-neutral-300)] py-2 shadow-lg"
            onClick={() => setShowCreatePlan(false)}
          >
            Cancel
          </button>
          <button className="w-full cursor-pointer rounded-lg bg-[color:var(--color-green-500)] py-2 text-white shadow-lg hover:bg-[color:var(--color-green-600)]">
            Create
          </button>
        </div>
      </div>
    </div>
  );
};
export default CreatePlansReports;
