import useTranslation from "@/hooks/useTranslation";
import localIcon from "../../assets/index";
interface DeleteAddressModalProps {
  title: string;
  description: string;
  setDeleteModal: React.Dispatch<React.SetStateAction<boolean>>;
  handleAddressDelete: () => void;
}
const DeleteAddressModal: React.FC<DeleteAddressModalProps> = ({
  title,
  description,
  setDeleteModal,
  handleAddressDelete,
}) => {
  const { t } = useTranslation();
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[rgba(0,0,0,0.5)]">
      <div className="m-4 w-[350px] rounded-lg border-l-[5px] border-[color:var(--color-red-700)] bg-white p-4 shadow-md">
        <div className="mb-4 flex flex-row items-center justify-start gap-2">
          <img src={localIcon.deleteCustomer} alt="icon" className="h-6 w-6" />
          <span>{title}</span>
        </div>
        <div>
          <p className="text-sm">{description}</p>
        </div>
        <div className="mt-2 flex w-full flex-row items-center justify-center gap-2">
          <button
            className="w-full cursor-pointer rounded-md border border-[color:var(--color-neutral-300)] px-4 py-2 shadow-md"
            onClick={() => setDeleteModal(false)}
          >
            {t("Cancel")}
          </button>
          <button
            className="w-full cursor-pointer rounded-md border bg-[color:var(--color-red-700)] px-4 py-2 text-white shadow-md"
            onClick={handleAddressDelete}
          >
            {t("Delete")}
          </button>
        </div>
      </div>
    </div>
  );
};
export default DeleteAddressModal;
