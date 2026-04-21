type Lead = {
  id: string;
  createdAt: string;
  name: string;
  email: string;
  company: string;
  phone?: string;
  message?: string;
};

declare global {
  var __accredianLeads: Lead[] | undefined;
}

function getStore() {
  if (!globalThis.__accredianLeads) globalThis.__accredianLeads = [];
  return globalThis.__accredianLeads;
}

function isNonEmptyString(v: unknown) {
  return typeof v === "string" && v.trim().length > 0;
}

export async function GET() {
  return Response.json({ ok: true, leads: getStore() });
}

export async function POST(req: Request) {
  const payload = (await req.json().catch(() => null)) as Record<
    string,
    unknown
  > | null;

  if (!payload) {
    return Response.json(
      { ok: false, message: "Invalid JSON body" },
      { status: 400 },
    );
  }

  const name = payload.name;
  const email = payload.email;
  const company = payload.company;

  if (!isNonEmptyString(name) || !isNonEmptyString(email) || !isNonEmptyString(company)) {
    return Response.json(
      { ok: false, message: "Missing required fields" },
      { status: 400 },
    );
  }

  const lead: Lead = {
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    name: String(name).trim(),
    email: String(email).trim(),
    company: String(company).trim(),
    phone: isNonEmptyString(payload.phone) ? String(payload.phone).trim() : undefined,
    message: isNonEmptyString(payload.message)
      ? String(payload.message).trim()
      : undefined,
  };

  getStore().unshift(lead);

  return Response.json({ ok: true, leadId: lead.id });
}
