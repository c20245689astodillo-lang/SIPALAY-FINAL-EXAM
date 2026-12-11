import { Resend } from "resend";
import { CONTACT_TO_EMAIL, RESEND_API_KEY } from "astro:env/server";

export const prerender = false;

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function respond(request, payload, status = 200) {
	if (request.headers.get("accept")?.includes("application/json")) {
		return Response.json(payload, { status });
	}

	return Response.redirect(new URL(payload.ok ? "/thanks/" : "/error/", request.url), 303);
}

function getText(formData, name) {
	const value = formData.get(name);
	return typeof value === "string" ? value.trim() : "";
}

function escapeHtml(value) {
	return value.replace(/[&<>"']/g, (character) => ({
		"&": "&amp;",
		"<": "&lt;",
		">": "&gt;",
		'"': "&quot;",
		"'": "&#39;",
	})[character]);
}

export async function POST({ request }) {
	let formData;
	try {
		formData = await request.formData();
	} catch {
		return respond(request, { ok: false, message: "Please submit the form again." }, 400);
	}

	if (getText(formData, "website")) {
		return respond(request, { ok: true, message: "Thank you for getting in touch." });
	}

	const name = getText(formData, "name").replace(/\s+/g, " ");
	const email = getText(formData, "email");
	const message = getText(formData, "message");

	if (
		!name || name.length > 100 ||
		!emailPattern.test(email) || email.length > 254 ||
		message.length < 10 || message.length > 2000
	) {
		return respond(request, { ok: false, message: "Check the form fields and try again." }, 400);
	}

	if (!RESEND_API_KEY || !CONTACT_TO_EMAIL) {
		return respond(request, {
			ok: false,
			message: "The message service is not set up yet. Please try again later.",
		}, 503);
	}

	try {
		const resend = new Resend(RESEND_API_KEY);
		const safeName = escapeHtml(name);
		const safeEmail = escapeHtml(email);
		const safeMessage = escapeHtml(message).replace(/\r\n|\r|\n/g, "<br>");
		const { error } = await resend.emails.send({
			from: "Sipalay Visitor Guide <onboarding@resend.dev>",
			to: [CONTACT_TO_EMAIL],
			replyTo: email,
			subject: "New visitor inquiry — Sipalay Guide",
			text: `NEW VISITOR INQUIRY — SIPALAY GUIDE\n\nFrom: ${name}\nReply to: ${email}\n\nMESSAGE\n${message}\n\nReply directly to this email to answer the visitor.`,
			html: `<!doctype html>
<html lang="en">
	<head><meta charset="utf-8"><meta name="viewport" content="width=device-width"></head>
	<body style="margin:0;background:#f3eee2;padding:0;color:#183d43;font-family:Arial,Helvetica,sans-serif;">
		<table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#f3eee2;padding:32px 14px;">
			<tr><td align="center">
				<table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:660px;background:#fffdf8;border:1px solid #d9ded5;border-radius:18px;overflow:hidden;">
					<tr><td style="background:#173f46;border-top:5px solid #e9b76f;padding:30px 34px 32px;">
						<p style="margin:0 0 24px;color:#c6ddd1;font-size:12px;font-weight:bold;letter-spacing:2px;text-transform:uppercase;">Sipalay Coastal Heritage Guide</p>
						<p style="margin:0 0 10px;color:#f2c982;font-size:12px;font-weight:bold;letter-spacing:2px;text-transform:uppercase;">New visitor inquiry</p>
						<h1 style="margin:0;color:#fffdf8;font-size:30px;line-height:1.2;">Someone reached out about Sipalay</h1>
						<p style="margin:12px 0 0;color:#e4eee9;font-size:15px;line-height:1.6;">A visitor sent a message from your travel guide.</p>
					</td></tr>
					<tr><td style="padding:30px 34px 20px;">
						<p style="margin:0 0 8px;color:#356757;font-size:12px;font-weight:bold;letter-spacing:2px;text-transform:uppercase;">From</p>
						<p style="margin:0;color:#183d43;font-size:23px;font-weight:bold;line-height:1.35;">${safeName}</p>
						<p style="margin:5px 0 24px;font-size:15px;line-height:1.5;"><a href="mailto:${safeEmail}" style="color:#285b49;text-decoration:underline;">${safeEmail}</a></p>
						<table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#f3eee2;border:1px solid #d9ded5;border-radius:12px;">
							<tr><td style="padding:18px 20px;">
								<p style="margin:0 0 10px;color:#356757;font-size:12px;font-weight:bold;letter-spacing:2px;text-transform:uppercase;">Message</p>
								<p style="margin:0;color:#183d43;font-size:16px;line-height:1.7;">${safeMessage}</p>
							</td></tr>
						</table>
						<p style="margin:22px 0 0;color:#566c67;font-size:14px;line-height:1.6;">Use <strong>Reply</strong> to answer the visitor directly. Their email is set as the reply address.</p>
					</td></tr>
					<tr><td style="border-top:1px solid #e1e4dd;padding:17px 34px;color:#566c67;font-size:12px;line-height:1.5;">Sipalay Visitor Guide · A slower way to meet the coast.</td></tr>
				</table>
			</td></tr>
		</table>
	</body>
</html>`,
		});

		if (error) {
			console.error("Resend rejected a visitor inquiry:", error);
			return respond(request, { ok: false, message: "Your message could not be sent. Please try again later." }, 502);
		}
	} catch (error) {
		console.error("Resend failed to send a visitor inquiry:", error);
		return respond(request, { ok: false, message: "Your message could not be sent. Please try again later." }, 502);
	}

	return respond(request, { ok: true, message: "Thanks for your message. We’ll be in touch soon." });
}
