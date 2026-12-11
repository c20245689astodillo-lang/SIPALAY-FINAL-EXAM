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

	const name = getText(formData, "name");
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
		const { error } = await resend.emails.send({
			from: "Sipalay Visitor Guide <onboarding@resend.dev>",
			to: [CONTACT_TO_EMAIL],
			replyTo: email,
			subject: "New visitor inquiry — Sipalay Guide",
			text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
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
