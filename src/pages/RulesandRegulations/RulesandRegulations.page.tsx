import DOMPurify from "dompurify";

import { useGetPrivacyPolicyQuery } from "@/services/endpoints/dictionary.api";

export default function RulesandRegulations() {
  const { data: RulesandRegulations } = useGetPrivacyPolicyQuery({});
  const cleanHTML =
    typeof window !== "undefined"
      ? DOMPurify.sanitize(RulesandRegulations?.description || "")
      : "";

  return (
    <div className="p-8" dangerouslySetInnerHTML={{ __html: cleanHTML }} />
  );
}
