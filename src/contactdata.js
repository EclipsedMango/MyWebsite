export const CONTACT_METHODS = [
  { id: "email", label: "Email", value: "michael@iordanou.net", href: "mailto:michael@iordanou.net" },
  { id: "github", label: "GitHub", value: "EclipsedMango", href: "https://github.com/EclipsedMango" },
  { id: "linkedin", label: "LinkedIn", value: "Michael Iordanou", href: "https://www.linkedin.com/in/michael-iordanou-79126237a/" },
];

export const CONTACT_STATUS = [
  { id: "availability", label: "Availability", value: "Open to work" },
  { id: "timezone", label: "Timezone", value: "AEST (UTC+10)" },
  { id: "replyTime", label: "Reply time", value: "Probably within a few days (No promises)" },
];

export const contactEmail = CONTACT_METHODS.find((method) => method.id === "email")?.value ?? "";

export function mailtoLink({ name = "", subject = "", body = "" }) {
  const params = new URLSearchParams();
  const signedBody = name ? `${body}\n\n- ${name}` : body;

  if (subject) {
    params.set("subject", subject);
  }

  if (signedBody.trim()) {
    params.set("body", signedBody);
  }

  const query = params.toString().replaceAll("+", "%20");

  return `mailto:${contactEmail}${query ? `?${query}` : ""}`;
}
