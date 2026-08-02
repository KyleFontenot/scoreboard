import { EmailMessage } from "cloudflare:email";

export interface EmailOptions {
	from: string;
	subject: string;
	html?: string;
	text?: string;
}

function buildMime(from: string, to: string, subject: string, body: string, isHtml: boolean): string {
	return [
		`From: ${from}`,
		`To: ${to}`,
		`Subject: ${subject}`,
		"MIME-Version: 1.0",
		`Content-Type: ${isHtml ? "text/html" : "text/plain"}; charset=utf-8`,
		"",
		body,
	].join("\r\n");
}

/** Parse CONTACT_TO_EMAILS — comma-separated list of recipient addresses. */
export function parseRecipients(envVar: string): string[] {
	return envVar.split(",").map((e) => e.trim()).filter(Boolean);
}

/** Send to one or more recipients. Each gets a separate EmailMessage (CF API limitation). */
export async function sendEmail(
	binding: App.Platform["env"]["EMAIL"],
	recipients: string[],
	options: EmailOptions
): Promise<void> {
	const isHtml = Boolean(options.html);
	const body = options.html ?? options.text ?? "";

	await Promise.all(
		recipients.map((to) => {
			const raw = buildMime(options.from, to, options.subject, body, isHtml);
			const message = new EmailMessage(options.from, to, raw);
			return binding.send(message);
		})
	);
}
