import { z } from "zod";
import { randomUUID } from "node:crypto";
import nodemailer from "nodemailer";
import { NextResponse } from "next/server";
import { contactInfo } from "@/data/navigation";
import { contactSchema, formatBrief } from "@/lib/contact";
import { shopifySchema, shopifyBrief, intents } from "@/lib/shopify";
import { campaignPattern } from "@/lib/measurement";
import { getSmtpConfig } from "@/lib/contact-smtp";

export const runtime = "nodejs";

const sourceSchema = z.object({
  campaign: z.string().regex(campaignPattern).optional(),
  fax: z.literal("").optional(),
});

function failure(status: number) {
  return NextResponse.json({ success: false }, { status });
}

export async function POST(request: Request) {
  if (!request.headers.get("content-type")?.startsWith("application/json")) {
    return failure(415);
  }

  const body = await request.json().catch(() => null);
  const source = sourceSchema.safeParse(body);
  if (!source.success) return failure(400);
  const schema = body?.intent !== undefined ? shopifySchema : contactSchema;
  const result = schema.safeParse(body);
  if (!result.success) return failure(400);
  const data = result.data;
  const topic = "intent" in data ? intents[data.intent] : "New project brief";
  const brief = "intent" in data ? shopifyBrief(data) : formatBrief(data);
  const campaign = source.data.campaign;

  const config = getSmtpConfig();
  if (!config) return failure(503);

  const referenceId = `INC-${randomUUID().slice(0, 8).toUpperCase()}`;
  try {
    const transport = nodemailer.createTransport(config);
    const info = await transport.sendMail({
      from: { name: "Incorelab", address: contactInfo.email },
      to: contactInfo.email,
      replyTo: data.email,
      subject: `${topic} [${referenceId}]`,
      text: campaign ? `${brief}\n\nCampaign: ${campaign}` : brief,
    });
    if (!info.accepted.length) return failure(502);
  } catch {
    return failure(502);
  }

  return NextResponse.json({ success: true, data: { referenceId } });
}
