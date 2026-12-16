import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name (at least 2 characters)").max(120),
  email: z.string().trim().max(254).email("Please enter a valid work or personal email"),
  company: z.string().trim().max(160).optional(),
  budget: z.string().trim().min(1, "Please pick an estimated budget range").max(150),
  services: z.array(z.string().trim().min(1).max(120)).min(1, "Please select at least one service").max(10),
  message: z.string().trim().min(10, "Please share a brief note about what you want to build").max(5000),
});

export type ContactFormData = z.infer<typeof contactSchema>;

export function formatBrief(data: ContactFormData) {
  return [
    `Name: ${data.name}`,
    `Email: ${data.email}`,
    ...(data.company ? [`Company: ${data.company}`] : []),
    `Services: ${data.services.join(", ")}`,
    `Budget: ${data.budget}`,
    "",
    data.message,
  ].join("\n");
}
