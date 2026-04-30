import { Hono } from 'hono';
import { cors } from "hono/cors";
import { sendEmail } from "@runablehq/website-runtime/server";
import { env } from "cloudflare:workers";

const app = new Hono().basePath('api');

app.use(cors({ origin: "*" }));

app.get('/ping', (c) => c.json({ message: `Pong! ${Date.now()}` }));

app.post('/contact', async (c) => {
  try {
    const { name, email, subject, message } = await c.req.json();

    if (!name || !email || !message) {
      return c.json({ success: false, error: "Name, email, and message are required." }, 400);
    }

    const contactEmail = (env as any).CONTACT_EMAIL || "wambwaalton7@gmail.com";

    await sendEmail({
      url: (env as any).RUNABLE_URL,
      to: contactEmail,
      subject: `[Alton Assists] ${subject || "New Inquiry"} — from ${name}`,
      replyTo: email,
      html: `
        <div style="font-family: 'DM Sans', Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #0A1628; color: #F0F4FF; padding: 40px; border-radius: 12px;">
          <div style="border-bottom: 2px solid #00D4C8; padding-bottom: 20px; margin-bottom: 30px;">
            <h1 style="font-size: 24px; font-weight: 800; margin: 0; color: #F0F4FF;">
              Alton<span style="color: #00D4C8;">Assists</span>
            </h1>
            <p style="color: #8A9BC0; margin: 4px 0 0; font-size: 13px;">New inquiry from your website</p>
          </div>

          <table style="width: 100%; border-collapse: collapse; margin-bottom: 24px;">
            <tr>
              <td style="padding: 10px 0; border-bottom: 1px solid rgba(0,212,200,0.1);">
                <span style="color: #8A9BC0; font-size: 12px; text-transform: uppercase; letter-spacing: 0.1em;">Name</span><br />
                <strong style="color: #F0F4FF;">${name}</strong>
              </td>
            </tr>
            <tr>
              <td style="padding: 10px 0; border-bottom: 1px solid rgba(0,212,200,0.1);">
                <span style="color: #8A9BC0; font-size: 12px; text-transform: uppercase; letter-spacing: 0.1em;">Email</span><br />
                <strong style="color: #00D4C8;">${email}</strong>
              </td>
            </tr>
            <tr>
              <td style="padding: 10px 0; border-bottom: 1px solid rgba(0,212,200,0.1);">
                <span style="color: #8A9BC0; font-size: 12px; text-transform: uppercase; letter-spacing: 0.1em;">Subject</span><br />
                <strong style="color: #F0F4FF;">${subject || "General Inquiry"}</strong>
              </td>
            </tr>
          </table>

          <div style="background: #0F1E35; border-radius: 8px; border-left: 3px solid #00D4C8; padding: 20px; margin-bottom: 30px;">
            <p style="color: #8A9BC0; font-size: 12px; text-transform: uppercase; letter-spacing: 0.1em; margin: 0 0 10px;">Message</p>
            <p style="color: #F0F4FF; line-height: 1.7; margin: 0; white-space: pre-wrap;">${message}</p>
          </div>

          <p style="text-align: center; color: #8A9BC0; font-size: 12px; margin: 0;">
            Reply directly to this email to respond to ${name}.
          </p>
        </div>
      `,
    });

    return c.json({ success: true });
  } catch (error: any) {
    console.error("Contact form error:", error);
    return c.json({ success: false, error: "Failed to send message. Please try again." }, 500);
  }
});

export default app;
