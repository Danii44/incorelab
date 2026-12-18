# Incorelab mail setup

The production site is https://www.incorelab.com. The mailbox uses the root domain, contact@incorelab.com.

## Set up the mailbox

1. Open [Zoho Mail Admin Console](https://mailadmin.zoho.com/). Add the existing domain `incorelab.com`. Pick a plan that supports a custom domain and authenticated SMTP.
2. In [Vercel Domains](https://vercel.com/danii44s-projects/~/domains), open `incorelab.com` and its DNS records. Add Zoho's ownership TXT record at the root. Use the exact verification value from Zoho. Verify it in Zoho. Keep the existing website records and nameservers.
3. Create `contact@incorelab.com` in Zoho and sign in to that mailbox. Enable two-factor authentication and create a dedicated app password for this website.
4. Add the MX records and priorities from Zoho's domain setup to Vercel DNS. Check the region in the admin console. All mail exchangers should belong to the mail service in use. Do not copy the old hosting provider's MX entries.
5. Add one SPF TXT record at the root, using Zoho's value. If another sender needs SPF, merge its entry into that record. In Zoho, generate a DKIM selector, publish the TXT record at the specified selector under `_domainkey`, then verify and enable DKIM. Check SPF and DKIM on a message sent to a separate inbox.
6. Start DMARC in monitoring mode with one TXT record at `_dmarc` containing `v=DMARC1; p=none` if no policy exists. Review authentication before enforcing a stricter policy.
7. Test sending to and receiving from another provider before connecting the forms.

## Connect the website

Open [Vercel environment variables](https://vercel.com/danii44s-projects/incorelab/settings/environment-variables). Set these for Production. Mark the password as sensitive. Keep it out of source control, screenshots and chat.

| Name | Value |
| --- | --- |
| SMTP_HOST | Exact outgoing server from Zoho Mail under Server Configuration Details |
| SMTP_PORT | 587 for STARTTLS or 465 for SSL |
| SMTP_USER | contact@incorelab.com |
| SMTP_PASS | Website app password from the contact mailbox |

Redeploy production from [Deployments](https://vercel.com/danii44s-projects/incorelab/deployments). Open /contact, /shopify, /shopify/redesign and /shopify/review. Each form should show its send button. Submit a test with an email address you control. Match the INC reference to the inbox message and verify Reply addresses the visitor. SMTP acceptance alone cannot confirm inbox delivery.

If the mailbox is unavailable, remove the production SMTP settings and redeploy to use the WhatsApp flow. The visitor must send the message in WhatsApp.

[Zoho verification](https://www.zoho.com/mail/help/adminconsole/domain-verification.html) · [MX](https://www.zoho.com/mail/help/adminconsole/configure-email-delivery.html) · [SPF](https://www.zoho.com/mail/help/adminconsole/spf-configuration.html) · [DKIM](https://www.zoho.com/mail/help/adminconsole/dkim-configuration.html) · [SMTP](https://www.zoho.com/mail/help/zoho-smtp.html)
