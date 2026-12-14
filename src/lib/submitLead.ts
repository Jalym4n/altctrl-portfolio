import { supabase } from "@/integrations/supabase/client";
import { PRODUCT_NAME } from "@/data/blackBox";

export interface AssessmentLead {
  name: string;
  role: string;
  organization: string;
  organizationType: string;
  staffCount: string;
  province: string;
  useCases: string[];
  email: string;
  phone?: string;
  message?: string;
}

const LEAD_INBOX = "jaleed01@altctrl.run";

/** Plain-text summary of an assessment request, used for the email body and the mailto fallback. */
export function describeLead(lead: AssessmentLead) {
  return [
    `${PRODUCT_NAME}: private AI assessment request`,
    "",
    `Name: ${lead.name}`,
    `Role: ${lead.role}`,
    `Organization: ${lead.organization}`,
    `Organization type: ${lead.organizationType}`,
    `Approx. staff: ${lead.staffCount}`,
    `Province: ${lead.province}`,
    `Use cases: ${lead.useCases.length ? lead.useCases.join(", ") : "Not specified"}`,
    `Email: ${lead.email}`,
    `Phone: ${lead.phone || "Not provided"}`,
    "",
    "Message:",
    lead.message || "(none)",
  ].join("\n");
}

/**
 * Sends the lead through the site's existing `send-contact-request` edge function (the same
 * backend as the Get help form), mapped onto its fields, so no backend change is needed.
 * The full structured request travels in `message`; `source` tags it for the inbox and database.
 */
export async function submitAssessmentLead(lead: AssessmentLead) {
  const { error } = await supabase.functions.invoke("send-contact-request", {
    body: {
      name: lead.name,
      contact: lead.email,
      clientType: `Black Box · ${lead.organizationType}`.slice(0, 80),
      urgency: "Assessment",
      message: describeLead(lead),
      source: "black-box",
    },
  });
  if (error) throw error;
}

/** Fallback when the request cannot be sent: opens the visitor's mail app with the same details. */
export function assessmentMailto(lead: AssessmentLead) {
  const subject = `${PRODUCT_NAME}: private AI assessment request`;
  return `mailto:${LEAD_INBOX}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(describeLead(lead))}`;
}
