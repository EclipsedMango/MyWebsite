export const CONTACT_METHODS = [
  { id: "email", label: "Email", value: "michael@iordanou.net", href: "mailto:michael@iordanou.net" },
  { id: "github", label: "GitHub", value: "EclipsedMango", href: "https://github.com/EclipsedMango" },
  { id: "linkedin", label: "LinkedIn", value: "Michael Iordanou", href: "https://www.linkedin.com/in/michael-iordanou-79126237a/" },
];

function melbourneTimezone() {
  const offset = new Intl.DateTimeFormat("en-AU", { timeZone: "Australia/Melbourne", timeZoneName: "shortOffset" })
    .formatToParts(new Date())
    .find((part) => part.type === "timeZoneName").value;

  return offset === "GMT+11" ? "AEDT (UTC+11)" : "AEST (UTC+10)";
}

export const CONTACT_STATUS = [
  { id: "availability", label: "Availability", value: "Open to work" },
  { id: "timezone", label: "Timezone", value: melbourneTimezone() },
  { id: "replyTime", label: "Reply time", value: "Probably within a few days (No promises)" },
];

export const contactEmail = CONTACT_METHODS.find((method) => method.id === "email")?.value ?? "";

/* Links are copied as full URLs, email as the bare address. */
export function copyValue(method) {
  return method.href && !method.href.startsWith("mailto:") ? method.href : method.value;
}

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
