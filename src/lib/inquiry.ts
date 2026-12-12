export type InquiryState = {
  status: "idle" | "success" | "error";
  message: string;
  errors: Record<string, string>;
  whatsappUrl?: string;
  emailUrl?: string;
  name?: string;
};

export const initialInquiryState: InquiryState = {
  status: "idle",
  message: "",
  errors: {},
};
