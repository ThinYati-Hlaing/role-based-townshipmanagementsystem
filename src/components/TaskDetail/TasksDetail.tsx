interface TaskDetailProps {
  selectedTask: any;
}

const TasksDetail: React.FC<TaskDetailProps> = ({ selectedTask }) => {
  return (
    <>
      <div className="grid grid-cols-[100px_10px_auto] gap-x-2 gap-y-1">
        <span className="font-medium">Title</span>
        <span>-</span>
        <span className="block w-full max-w-full break-words sm:max-w-[400px] md:max-w-[600px] lg:max-w-[800px] xl:max-w-[1000px]">
          {selectedTask?.title}
        </span>

        <span className="font-medium">Task</span>
        <span>-</span>
        <span className="block w-full max-w-full break-words sm:max-w-[400px] md:max-w-[600px] lg:max-w-[800px] xl:max-w-[1000px]">
          {selectedTask?.description}
        </span>

        <span className="font-medium">Employee</span>
        <span>-</span>
        <span>{selectedTask?.assignor?.name}</span>

        <span className="font-medium">Customer</span>
        <span>-</span>
        <span>{selectedTask?.customer?.name}</span>

        <span className="font-medium">Address</span>
        <span>-</span>
        <span>{selectedTask?.customer?.location?.title}</span>

        <span className="font-medium">Start Date</span>
        <span>-</span>
        <span>{selectedTask?.start_date}</span>
      </div>
      <div className="grid grid-cols-3 gap-2">
        {selectedTask?.attachment_ids?.map((image: string, index: number) => (
          <img src={image} alt="" key={index} className="w-1/3" />
        ))}
      </div>
    </>
  );
};

export default TasksDetail;
