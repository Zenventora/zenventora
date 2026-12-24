import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2";

const SUPABASE_URL = Deno.env.get("SUPABASE_URL") ?? "";
const SERVICE_ROLE_KEY = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "";
const RESEND_API_KEY = Deno.env.get("RESEND_API_KEY") ?? "";
const RESEND_FROM_EMAIL = Deno.env.get("RESEND_FROM_EMAIL") ?? "";
const RECIPIENT = "sales@zenventora.in";

const allowedOrigins = new Set([
  "https://zenventora.in",
  "https://www.zenventora.in",
  "http://localhost:5500",
  "http://127.0.0.1:5500",
]);

const formConfig = {
  partner: {
    subject: "ZenVentora – Partner Enquiry",
    title: "Partner With Us",
    required: ["full_name", "company_name", "email", "phone", "country", "partnership_type"],
  },
  contact: {
    subject: "ZenVentora – General Enquiry",
    title: "Contact Us",
    required: ["full_name", "email", "enquiry_type", "message"],
  },
  website: {
    subject: "ZenVentora – Website Development Enquiry",
    title: "Website Development Enquiry",
    required: ["full_name", "email", "phone", "country_code", "website_type", "message"],
  },
  online_solutions: {
    subject: "ZenVentora – Online Solutions Enquiry",
    title: "Online Solutions",
    required: ["full_name", "company_name", "email", "phone", "country", "vertical", "solution_type"],
  },
  webinar_registration: {
    subject: "ZenVentora – Webinar Registration Request",
    title: "Webinar Registration Request",
    required: ["full_name", "company_name", "email", "phone", "country", "vertical", "solution_type", "webinar_date"],
  },
  emenu_demo: {
    subject: "ZenVentora – eMenu Demo Request",
    title: "eMenu Demo Request",
    required: ["full_name", "company_name", "email", "phone", "country", "outlet_count"],
  },
} as const;

const fieldLabels: Record<string, string> = {
  full_name: "Full name",
  company_name: "Business / company name",
  email: "Email",
  country_code: "Phone country code",
  phone: "Phone number",
  country: "Country",
  city: "City",
  partnership_type: "Partnership type",
  website_url: "Website",
  website_type: "Website type",
  budget: "Estimated budget",
  timeline: "Target launch timeline",
  features: "Requested features",
  vertical: "Business vertical",
  employee_count: "Number of employees",
  enquiry_type: "Enquiry type",
  solution_type: "Online solution required",
  webinar_date: "Preferred Sunday",
  outlet_count: "Number of outlets",
  current_menu_method: "Current menu method",
  preferred_demo_time: "Preferred demo time",
  message: "Requirements",
};

const corsHeaders = (origin: string | null) => ({
  "Access-Control-Allow-Origin": origin && allowedOrigins.has(origin) ? origin : "https://zenventora.in",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Vary": "Origin",
});

const json = (body: unknown, status = 200, origin: string | null = null) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders(origin), "Content-Type": "application/json; charset=utf-8" },
  });

const clean = (value: unknown, max = 2000): string => {
  if (typeof value !== "string") return "";
  return value.trim().replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").slice(0, max);
};
const escapeHtml = (value: string) => value.replace(/[&<>"']/g, (char) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
}[char] as string));

Deno.serve(async (req: Request) => {
  const origin = req.headers.get("origin");
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders(origin) });
  if (req.method !== "POST") return json({ success: false, message: "Method not allowed." }, 405, origin);
  if (origin && !allowedOrigins.has(origin)) return json({ success: false, message: "Origin not allowed." }, 403, origin);
  if (!SUPABASE_URL || !SERVICE_ROLE_KEY) return json({ success: false, message: "The form service is not configured yet." }, 503, origin);

  let incoming: Record<string, unknown>;
  try { incoming = await req.json(); } catch { return json({ success: false, message: "Please submit a valid form." }, 400, origin); }

  // Honeypot field: silently reject bots without revealing the check.
  if (clean(incoming.website_company, 200)) return json({ success: true, message: "Thank you. Your enquiry has been received." }, 200, origin);

  const formType = clean(incoming.form_type, 40) as keyof typeof formConfig;
  const baseConfig = formConfig[formType];
  if (!baseConfig) return json({ success: false, message: "Unknown form type." }, 400, origin);
  const requestedSolution = clean(incoming.solution_type, 80);
  const demoLabel = requestedSolution === "POS Demo Request" ? "POS" : requestedSolution === "Site Radar Demo Request" ? "Site Radar" : "";
  const config = formType === "emenu_demo" && demoLabel
    ? { ...baseConfig, subject: `ZenVentora – ${demoLabel} Demo Request`, title: `${demoLabel} Demo Request` }
    : baseConfig;

  const fields: Record<string, string> = {};
  for (const key of Object.keys(fieldLabels)) fields[key] = clean(incoming[key], key === "message" ? 4000 : 500);

  for (const required of config.required) {
    if (!fields[required]) return json({ success: false, field: required, message: `Please enter ${fieldLabels[required] ?? required}.` }, 422, origin);
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(fields.email)) return json({ success: false, field: "email", message: "Please enter a valid email address." }, 422, origin);
  if (fields.phone && (!/^[0-9()\s+.-]{7,24}$/.test(fields.phone) || fields.phone.replace(/\D/g, "").length < 7 || fields.phone.replace(/\D/g, "").length > 15)) return json({ success: false, field: "phone", message: "Please enter a valid phone number with 7–15 digits." }, 422, origin);
  if (fields.phone && !fields.country_code) return json({ success: false, field: "country_code", message: "Please select a phone country code." }, 422, origin);
  if (fields.phone && fields.country_code && !/^\+[1-9]\d{0,3}$/.test(fields.country_code)) return json({ success: false, field: "country_code", message: "Please select a valid phone country code." }, 422, origin);
  if (formType === "webinar_registration") {
    const selected = fields.webinar_date;
    const parsed = /^\d{4}-\d{2}-\d{2}$/.test(selected) ? new Date(selected + "T00:00:00Z") : null;
    const indiaParts = new Intl.DateTimeFormat("en-CA", {
      timeZone: "Asia/Kolkata", year: "numeric", month: "2-digit", day: "2-digit",
      hour: "2-digit", minute: "2-digit", hourCycle: "h23"
    }).formatToParts(new Date());
    const indiaNow = Object.fromEntries(indiaParts.filter(part => part.type !== "literal").map(part => [part.type, part.value]));
    const todayIndia = [indiaNow.year, indiaNow.month, indiaNow.day].join("-");
    const isToday = selected === todayIndia;
    const minutesNow = Number(indiaNow.hour) * 60 + Number(indiaNow.minute);
    const todaySlotClosed = isToday && minutesNow >= 15 * 60;
    if (!parsed || Number.isNaN(parsed.getTime()) || parsed.toISOString().slice(0, 10) !== selected || parsed.getUTCDay() !== 0 || selected < todayIndia || todaySlotClosed) {
      return json({ success: false, field: "webinar_date", message: isToday && todaySlotClosed
        ? "Today's webinar registration closes at 3:00 PM IST. Please choose an upcoming Sunday."
        : "Past dates and unavailable sessions cannot be selected. Please choose an upcoming Sunday." }, 422, origin);
    }
    fields.message = [
      "Webinar: Build Your Online Business & Digital Growth Skills",
      "Preferred session: " + selected + " (Sunday, 4:00 PM–5:00 PM IST)",
      fields.message,
    ].filter(Boolean).join("\n\n");
  }

  if (formType === "website") {
    fields.message = [
      "Website type: " + fields.website_type,
      fields.budget ? "Estimated budget: " + fields.budget : "",
      fields.timeline ? "Target launch timeline: " + fields.timeline : "",
      fields.website_url ? "Existing website: " + fields.website_url : "",
      fields.features ? "Requested features: " + fields.features : "",
      "Project requirement: " + fields.message,
    ].filter(Boolean).join("\n\n");
  }

  if (fields.website_url) {
    const enteredUrl = fields.website_url.trim();
    const normalizedUrl = /^[a-z][a-z0-9+.-]*:\/\//i.test(enteredUrl) ? enteredUrl : `https://${enteredUrl}`;
    try {
      const parsedUrl = new URL(normalizedUrl);
      const hostname = parsedUrl.hostname;
      if (
        !["http:", "https:"].includes(parsedUrl.protocol) ||
        !hostname.includes(".") ||
        /\s/.test(enteredUrl) ||
        !/^[a-z0-9.-]+$/i.test(hostname) ||
        hostname.startsWith(".") ||
        hostname.endsWith(".") ||
        hostname.includes("..")
      ) {
        return json({ success: false, field: "website_url", message: "Please enter a valid domain or website URL, for example sample.com." }, 422, origin);
      }
      fields.website_url = normalizedUrl;
    } catch {
      return json({ success: false, field: "website_url", message: "Please enter a valid domain or website URL, for example sample.com." }, 422, origin);
    }
  }
  if (fields.employee_count && (!/^\d+$/.test(fields.employee_count) || Number(fields.employee_count) < 1 || Number(fields.employee_count) > 100000000)) return json({ success: false, field: "employee_count", message: "Please enter a valid employee count." }, 422, origin);
  if (fields.outlet_count && (!/^\d+$/.test(fields.outlet_count) || Number(fields.outlet_count) < 1 || Number(fields.outlet_count) > 1000000)) return json({ success: false, field: "outlet_count", message: "Please enter a valid outlet count." }, 422, origin);
  if (incoming.privacy_consent !== true) return json({ success: false, field: "privacy_consent", message: "Please agree to the privacy notice before submitting." }, 422, origin);
  if (clean(incoming.source_page, 500) && !/^https:\/\/(www\.)?zenventora\.in\//.test(clean(incoming.source_page, 500))) return json({ success: false, message: "Invalid source page." }, 422, origin);

  const supabase = createClient(SUPABASE_URL, SERVICE_ROLE_KEY, { auth: { persistSession: false, autoRefreshToken: false } });
  const since = new Date(Date.now() - 10 * 60 * 1000).toISOString();
  const { count, error: rateError } = await supabase.from("website_enquiries")
    .select("id", { count: "exact", head: true })
    .eq("email", fields.email.toLowerCase())
    .gte("created_at", since);
  if (rateError) return json({ success: false, message: "We could not process the form right now. Please try again shortly." }, 500, origin);
  if ((count ?? 0) >= 5) return json({ success: false, message: "Too many submissions. Please try again in a few minutes." }, 429, origin);

  const row = {
    form_type: formType,
    subject: config.subject,
    full_name: fields.full_name,
    company_name: fields.company_name || null,
    email: fields.email.toLowerCase(),
    country_code: fields.phone ? (fields.country_code || null) : null,
    phone: fields.phone || null,
    country: fields.country || null,
    city: fields.city || null,
    partnership_type: fields.partnership_type || null,
    website_url: fields.website_url || null,
    vertical: fields.vertical || null,
    employee_count: fields.employee_count ? Number(fields.employee_count) : null,
    enquiry_type: fields.enquiry_type || null,
    solution_type: fields.solution_type || null,
    outlet_count: fields.outlet_count ? Number(fields.outlet_count) : null,
    current_menu_method: fields.current_menu_method || null,
    preferred_demo_time: fields.preferred_demo_time || null,
    message: fields.message || null,
    webinar_date: formType === "webinar_registration" ? fields.webinar_date : null,
    privacy_consent: true,
    source_page: clean(incoming.source_page, 500) || `https://zenventora.in/${formType}`,
    email_status: RESEND_API_KEY && RESEND_FROM_EMAIL ? "pending" : "not_configured",
  };
  const { data: saved, error: insertError } = await supabase.from("website_enquiries").insert(row).select("id, created_at").single();
  if (insertError || !saved) {
    console.error("Enquiry insert failed", insertError?.message);
    return json({ success: false, message: "We could not save your enquiry. Please try again." }, 500, origin);
  }

  let adminEmailSent = false;
  let customerEmailSent = false;
  let emailError = "";
  let resendEmailId: string | null = null;
  if (RESEND_API_KEY && RESEND_FROM_EMAIL) {
    const detailRows = Object.entries(fields)
      .filter(([key, value]) => value && key !== "country_code")
      .map(([key, value]) => `<tr><th style="text-align:left;padding:10px;border-bottom:1px solid #e5e7eb;background:#f8fafc;vertical-align:top">${escapeHtml(fieldLabels[key] ?? key)}</th><td style="padding:10px;border-bottom:1px solid #e5e7eb;white-space:pre-wrap">${escapeHtml(key === "phone" && fields.country_code ? `${fields.country_code} ${value}` : value)}</td></tr>`)
      .join("");
    const adminHtml = `<div style="font-family:Arial,sans-serif;color:#172033;max-width:720px;margin:auto"><div style="background:#0f3b68;color:#fff;padding:24px;border-radius:12px 12px 0 0"><p style="margin:0 0 8px;color:#bde7ea;font-size:12px;text-transform:uppercase;letter-spacing:1px">ZenVentora website enquiry</p><h1 style="margin:0;font-size:24px">${escapeHtml(config.title)}</h1><p style="margin:10px 0 0">${escapeHtml(config.subject)}</p></div><div style="padding:20px;border:1px solid #e5e7eb;border-top:0;border-radius:0 0 12px 12px"><p>A new enquiry has been saved to the website enquiries database.</p><p><strong>Reference:</strong> ${escapeHtml(saved.id)}<br><strong>Received:</strong> ${escapeHtml(new Date(saved.created_at).toISOString())}<br><strong>Source:</strong> ${escapeHtml(row.source_page)}</p><table style="width:100%;border-collapse:collapse;font-size:14px">${detailRows}</table></div></div>`;
    const customerHtml = `<div style="font-family:Arial,sans-serif;color:#172033;max-width:640px;margin:auto"><div style="background:#0f3b68;color:#fff;padding:24px;border-radius:12px 12px 0 0"><h1 style="margin:0;font-size:23px">Thank you, ${escapeHtml(fields.full_name)}</h1><p style="margin:10px 0 0">We have received your message.</p></div><div style="padding:24px;border:1px solid #e5e7eb;border-top:0;border-radius:0 0 12px 12px"><p>Thank you for contacting ZenVentora. Your ${escapeHtml(config.title.toLowerCase())} has been received successfully.</p><p>Our team will review your details and get back to you if any further information is required.</p><p>Regards,<br><strong>ZenVentora Team</strong><br>sales@zenventora.in</p></div></div>`;
    const sendEmail = async (payload: Record<string, unknown>) => {
      const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { "Authorization": `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(typeof result.message === "string" ? result.message : `Resend returned ${response.status}`);
      return typeof result.id === "string" ? result.id : null;
    };

    try {
      resendEmailId = await sendEmail({
        from: RESEND_FROM_EMAIL, to: [RECIPIENT], reply_to: fields.email,
        subject: config.subject, html: adminHtml,
        text: `${config.title}\n${config.subject}\nReference: ${saved.id}\n\n${Object.entries(fields).filter(([, value]) => value).map(([key, value]) => `${fieldLabels[key] ?? key}: ${key === "phone" && fields.country_code ? `${fields.country_code} ${value}` : value}`).join("\n")}`,
      });
      adminEmailSent = true;
    } catch (error) {
      emailError = `Admin notification: ${error instanceof Error ? error.message.slice(0, 450) : "Email sending failed."}`;
      console.error("Admin enquiry email failed", emailError);
    }

    try {
      await sendEmail({
        from: RESEND_FROM_EMAIL, to: [fields.email.toLowerCase()],
        subject: `We received your enquiry – ZenVentora`,
        html: customerHtml,
        text: `Hi ${fields.full_name},\n\nThank you for contacting ZenVentora. We have received your ${config.title.toLowerCase()} and our team will review it.\n\nRegards,\nZenVentora Team\nsales@zenventora.in`,
      });
      customerEmailSent = true;
    } catch (error) {
      const customerError = `Customer acknowledgement: ${error instanceof Error ? error.message.slice(0, 450) : "Email sending failed."}`;
      emailError = [emailError, customerError].filter(Boolean).join(" | ").slice(0, 1000);
      console.error("Customer acknowledgement email failed", customerError);
    }

    const bothSent = adminEmailSent && customerEmailSent;
    const anySent = adminEmailSent || customerEmailSent;
    await supabase.from("website_enquiries").update({
      email_status: bothSent ? "sent" : (anySent ? "partial" : "failed"),
      resend_email_id: resendEmailId,
      emailed_at: anySent ? new Date().toISOString() : null,
      email_error: emailError || null,
    }).eq("id", saved.id);
  }

  const emailConfigured = Boolean(RESEND_API_KEY && RESEND_FROM_EMAIL);
  const bothEmailsSent = adminEmailSent && customerEmailSent;
  return json({
    success: true,
    message: bothEmailsSent
      ? "Thank you. Your enquiry has been received. A confirmation email has been sent, and the team has been notified."
      : (emailConfigured
        ? "Your enquiry has been submitted successfully. Thank you."
        : "Your enquiry has been submitted successfully. Thank you."),
    adminEmailSent,
    customerEmailSent,
    emailStatus: !emailConfigured ? "not_configured" : (bothEmailsSent ? "sent" : (adminEmailSent || customerEmailSent ? "partial" : "failed")),
  }, 200, origin);
});
