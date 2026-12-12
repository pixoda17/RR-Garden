/**
 * Enquiry schema shared by the form (client) and /api/enquiry (server), so
 * both sides apply exactly the same rules.
 */

export const plotSizes = [
  "6.5 – 8.3 Cents",
  "15 Cents",
  "20 Cents",
  "30 Cents",
  "Not Sure – Need Guidance",
] as const;

export type PlotSize = (typeof plotSizes)[number];

export type Enquiry = {
  name: string;
  mobile: string;
  plotSize: PlotSize | "";
  message: string;
  /** Honeypot — real users never fill this. */
  company?: string;
};

export type EnquiryErrors = Partial<Record<keyof Enquiry, string>>;

export function validateEnquiry(e: Partial<Enquiry>): EnquiryErrors {
  const errors: EnquiryErrors = {};
  const name = (e.name ?? "").trim();
  const mobile = (e.mobile ?? "").trim();
  const digits = mobile.replace(/\D/g, "");
  const message = (e.message ?? "").trim();

  if (name.length < 2) errors.name = "Please enter your full name.";
  else if (name.length > 80) errors.name = "That name looks too long.";

  // Indian mobile: 10 digits starting 6–9, optionally prefixed with +91 / 91 / 0
  const local = digits.replace(/^(91|0)(?=\d{10}$)/, "");
  if (!mobile) errors.mobile = "Please enter your mobile number.";
  else if (!/^[+\d\s\-()]+$/.test(mobile) || !/^[6-9]\d{9}$/.test(local))
    errors.mobile = "Please enter a valid 10-digit mobile number.";

  if (!e.plotSize) errors.plotSize = "Please choose a preferred plot size.";
  else if (!plotSizes.includes(e.plotSize as PlotSize)) errors.plotSize = "Please choose an option from the list.";

  if (message.length > 1500) errors.message = "Please keep your message under 1,500 characters.";

  return errors;
}
