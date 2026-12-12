"use server";

import { z } from "zod";

import { budgetRanges, projectTypes, site, whatsappLink } from "@/lib/site-data";
import type { InquiryState } from "@/lib/inquiry";

const inquirySchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your name.")
    .max(80, "Please use a shorter name."),
  contact: z
    .string()
    .trim()
    .min(5, "Please enter your email or WhatsApp number.")
    .refine(
      (value) => {
        const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
        const digits = value.replace(/\D/g, "");
        const isPhone = digits.length >= 10;
        return isEmail || isPhone;
      },
      "Enter a valid email address or phone number.",
    ),
  projectType: z.enum(projectTypes as [string, ...string[]], {
    message: "Choose the type of project you need.",
  }),
  budget: z.enum(budgetRanges as [string, ...string[]], {
    message: "Pick a budget range.",
  }),
  message: z
    .string()
    .trim()
    .min(10, "Give me at least 10 characters to work with.")
    .max(2000, "Please keep the brief under 2000 characters."),
});

export async function submitInquiry(
  _prev: InquiryState,
  formData: FormData,
): Promise<InquiryState> {
  const parsed = inquirySchema.safeParse({
    name: formData.get("name"),
    contact: formData.get("contact"),
    projectType: formData.get("projectType"),
    budget: formData.get("budget"),
    message: formData.get("message"),
  });

  if (!parsed.success) {
    const errors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "form");
      if (!errors[key]) errors[key] = issue.message;
    }

    return {
      status: "error",
      message: "Please fix the highlighted fields and try again.",
      errors,
    };
  }

  const { name, contact, projectType, budget, message } = parsed.data;

  const brief = [
    `Hi Sachiin, I'm ${name}.`,
    ``,
    `Project type: ${projectType}`,
    `Budget: ${budget}`,
    `Contact: ${contact}`,
    ``,
    `Brief:`,
    message,
  ].join("\n");

  const mailBody = encodeURIComponent(brief);

  return {
    status: "success",
    message: "Your brief is ready to send.",
    errors: {},
    name,
    whatsappUrl: whatsappLink(brief),
    emailUrl: `mailto:${site.email}?subject=${encodeURIComponent(
      `Project inquiry — ${projectType}`,
    )}&body=${mailBody}`,
  };
}
