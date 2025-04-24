import { useCreateKnowledgeMutation } from "@/services/endpoints/knowledge.api";
import { KnowledgeListsCreateType } from "@/types/knowledgeSharing";
import { X } from "lucide-react";
import { useForm } from "react-hook-form";

const KnowledgeSharingModal = ({ onClose }: { onClose: () => void }) => {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<KnowledgeListsCreateType>();

  const [createKnowledge, { isLoading }] = useCreateKnowledgeMutation();
  const onSubmit = async (data: KnowledgeListsCreateType) => {
    try {
      await createKnowledge({}).unwrap();
      onClose();
    } catch (error) {
      console.error("failed to create knowledge lists", error);
    }
  };

  return (
    <>
      <div className="">
        <div className="fixed inset-0 bg-black opacity-50 z-30"></div>
        <div className="fixed inset-0 flex items-center justify-center z-40">
          <div className="bg-white px-5 py-3 w-[400px] rounded-lg shadow-lg">
            <div className=" flex justify-between items-center mb-2">
              <h2 className="text-lg font-semibold">Change Password</h2>
              <button onClick={onClose}>
                <X className="w-6 h-6 text-gray-500 hover:text-black cursor-pointer" />
              </button>
            </div>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
              {/* Current Password */}
              <div className="relative">
                <input
                  type="text"
                  placeholder="Current Password"
                  className="w-full p-2 border border-green-500 rounded-lg focus:outline-none"
                  {...register("title", {
                    required: "Current Password is required",
                  })}
                />
                <div
                  className={`absolute right-3 items-center transform -translate-y-1/2${errors.title ? " top-1/3" : " top-1/2"}`}
                ></div>
              </div>

              {/* Buttons */}
              <div className="flex justify-between gap-4 mb-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-2 py-2 w-1/2 border rounded-lg hover:bg-gray-100 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-2 py-2 w-1/2 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600 cursor-pointer"
                  disabled={isLoading}
                >
                  Change
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default KnowledgeSharingModal;
