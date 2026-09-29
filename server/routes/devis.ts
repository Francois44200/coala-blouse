import type { RequestHandler } from "express";
import nodemailer from "nodemailer";
import { z } from "zod";

const DevisSchema = z.object({
  societe: z.string().trim().min(1).max(200),
  contact: z.string().trim().min(1).max(200),
  email: z.string().trim().email().max(200),
  adresse: z.string().trim().min(1).max(500),
  quantite: z.string().trim().min(1).max(20),
  date: z.string().trim().min(1).max(20),
  infos: z.string().trim().max(5000).optional().default(""),
  _honey: z.string().optional(),
});

const clean = (v: string) => v.replace(/[\r\n]+/g, " ");

export const handleDevis: RequestHandler = async (req, res) => {
  const parsed = DevisSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ ok: false, error: "invalid" });
    return;
  }
  const d = parsed.data;
  if (d._honey) {
    res.json({ ok: true });
    return;
  }

  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, DEVIS_TO } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
    console.error("[devis] SMTP not configured");
    res.status(500).json({ ok: false, error: "smtp" });
    return;
  }

  const port = Number(SMTP_PORT || 465);
  const transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port,
    secure: port === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });

  const societe = clean(d.societe);
  const text = [
    "Société : " + societe,
    "Contact : " + clean(d.contact),
    "E-mail : " + clean(d.email),
    "Adresse : " + clean(d.adresse),
    "Quantité souhaitée : " + clean(d.quantite),
    "Date souhaitée de livraison : " + clean(d.date),
    "",
    "Informations complémentaires :",
    d.infos || "—",
  ].join("\n");

  try {
    await transporter.sendMail({
      from: { name: "Site COALA", address: SMTP_USER },
      to: DEVIS_TO || "contact@connectlink.fr",
      replyTo: { name: clean(d.contact), address: d.email },
      subject: "Demande de devis COALA — " + societe,
      text,
    });
    res.json({ ok: true });
  } catch (err) {
    console.error("[devis] send failed", err);
    res.status(502).json({ ok: false, error: "send" });
  }
};
