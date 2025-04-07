import React from "react";

interface TaskDetailProps {
  selectedTask: any;
}

const MediaDetail: React.FC<TaskDetailProps> = ({ selectedTask }) => {
  return (
    <div>
      <div className="flex flex-row items-start gap-2">
        {selectedTask?.attachment_ids?.map((attachment: any, index: number) => (
          <div key={index}>
            <img
              src={attachment.image_url}
              alt={`Attachment ${attachment.id}`}
              className="h-40 w-40 rounded object-cover"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default MediaDetail;
