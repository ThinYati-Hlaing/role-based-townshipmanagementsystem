import { PhotoUpload } from "@/components";
import { useEffect, useState } from "react";
import localIcon from "../../assets/index";
type UploadedPhoto = {
  id: string | number;
  file_url: string;
  type: "image" | "file";
  name?: string;
};
import {
  useCreateSuggestionMutation,
  useGetSuggestionListQuery,
} from "@/services/endpoints/suggestion.api";
import useTranslation from "@/hooks/useTranslation";

export default function Suggestion() {
  const { t } = useTranslation();
  const [remark, setRemark] = useState<string>("");
  const [photos, setPhotos] = useState<UploadedPhoto[]>();
  const [suggestionType, setSuggestionType] = useState<number | "">("");
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const { data: suggestionList } = useGetSuggestionListQuery({});
  const [createSuggestion] = useCreateSuggestionMutation();

  const handleCreateSuggestion = async () => {
    try {
      await createSuggestion({
        type_id: suggestionType,
        remark,
        attachment_ids: photos?.map((p) => p?.id) || [],
      }).unwrap();
      setRemark("");
      setPhotos([]);
      setSuggestionType("");
      setShowSuccessModal(true);
    } catch (error) {
      console.error("Failed to create suggestion:", error);
    }
  };
  useEffect(() => {
    if (showSuccessModal) {
      const timer = setTimeout(() => {
        setShowSuccessModal(false);
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [showSuccessModal]);
  const isFormValid = suggestionType !== "" && remark.trim() !== "";
  return (
    <div>
      <div className="mb-4 w-3/4 rounded-lg bg-white p-6 shadow-lg">
        <div className="mb-2 flex flex-row items-center justify-between">
          <span className="sub-title-2 font-semibold">{t("Suggestion")}</span>
        </div>
        <div className="mb-4">
          <select
            value={suggestionType}
            onChange={(e) => setSuggestionType(Number(e.target.value))}
            className="w-full rounded border border-[color:var(--color-green-300)] p-2 focus:outline-none"
          >
            <option value="" disabled className="text-xs">
              {t("Suggestion Type")}
            </option>
            {suggestionList?.map((type: { id: number; type_name: string }) => (
              <option key={type.id} value={type.id}>
                {type.type_name}
              </option>
            ))}
          </select>
        </div>

        <div className="mb-4">
          <textarea
            name="plan"
            value={remark}
            onChange={(e) => setRemark(e?.target?.value)}
            className="w-full rounded border border-[color:var(--color-green-300)] p-2 focus:outline-none"
            placeholder={t("Remark")}
          ></textarea>
        </div>
        <div>
          <PhotoUpload
            photo={photos || []}
            setPhoto={setPhotos}
            onePhoto={false}
            filename="announcement_file"
          />
        </div>

        <div className="flex justify-end gap-2">
          <button className="w-full cursor-pointer rounded-lg border border-[color:var(--color-neutral-3)] bg-white px-4 py-2 shadow-lg">
            {t("Cancel")}
          </button>
          <button
            className={`w-full rounded-lg px-4 py-2 text-white shadow-lg ${
              isFormValid
                ? "cursor-pointer bg-green-500"
                : "cursor-not-allowed bg-green-200"
            }`}
            onClick={handleCreateSuggestion}
          >
            {t("Save")}
          </button>
        </div>
      </div>
      {showSuccessModal && (
        <div className="fixed inset-0 z-50 flex items-start justify-end bg-[rgba(0,0,0,0.5)]">
          <div className="m-4 w-[300px] rounded-lg border-b-[5px] border-[color:var(--color-green-500)] bg-white p-2 shadow-md">
            <div className="flex items-center justify-between">
              <div className="flex items-center justify-start space-x-4">
                <img src={localIcon.successalert} alt="success" />
                <p className="text-lg text-[color:var(--color-green-500)]">
                  Success
                </p>
              </div>
              <div>
                <img
                  src={localIcon.cross}
                  alt="close"
                  className="h-4 w-4 cursor-pointer"
                  onClick={() => setShowSuccessModal(false)}
                />
              </div>
            </div>
            <p className="text-[14px]">
              You have successfully submitted your suggestion!
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
