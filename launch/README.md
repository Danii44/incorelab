# Incorelab | Shopify launch

These files are drafts for a person running the campaigns. They do not create ads or spend money. The domain still needs to point to this build before visitors can use the new URLs.

## Choose a first test

Start with UAE store builds in English if the team can handle enquiries on the listed UAE number. Check Search Console and Keyword Planner for demand and costs before choosing a country and budget. Use a separate campaign for each country. Use presence targeting if you only want people in or regularly in that market.

| Offer | Destination | Visitor action |
| --- | --- | --- |
| Build | /shopify | Request a quote with a product description |
| Redesign | /shopify/redesign | Share an existing public storefront |
| Review | /shopify/review | Request three to five observations by email |

Use the keywords in search-ads.csv as starting points. Check negative keywords against actual search terms. For social-ads.csv, use the matching vertical film and URL. The ads use a design demo and sample prices. Confirm the brand assets and scope before publishing.

Track store reviews separately. A free review request can be useful even if the person has no budget for a paid build. Check intent, fit and timing before marking anyone qualified.

## Before changing the domain

1. Back up the old site and export Search Console landing pages, inbound links and analytics. Compare those exports with migration.csv. This list covers the public WordPress sitemaps only.
2. Keep the current site available for rollback. Check the nine rewritten service pages against the original offers. Confirm which old articles, portfolio items and archives need to move. Do not redirect unrelated pages to the homepage.
3. Verify case study results, testimonials, prices, response times, social accounts, the WhatsApp number and the capacity for free reviews. Replace or remove any unconfirmed claims before advertising.
4. Activate contact@incorelab.com. Set SMTP_HOST, SMTP_PORT, SMTP_USER and SMTP_PASS for the server. See the main README. Test inbox delivery, reply address and spam placement using each form. With no mailbox settings, the forms only copy the request for WhatsApp.
5. Configure analytics if required. Check the notice at /privacy against the actual business processes, retention settings and tags. Use a verified Google Tag Manager container. Set NEXT_PUBLIC_GTM_ID at build time and rebuild. Without it, the site skips the container.
6. Protect the production branch and make a separate preview. Check the host response headers. Non-production Netlify contexts and netlify.app hosts are marked noindex. Check that production has no noindex restriction.
7. Move the web domain only after sign-off. Preserve all mail DNS records. Test HTTPS, the preferred www redirect, old links, forms, page titles and mobile checkout demos on the real host. Submit https://incorelab.com/sitemap.xml to Search Console. Review indexing and 404 reports after the move.

## Measurement

For the campaign suffix in search-ads.csv, use the final URL suffix field without a leading question mark. Only the offer and market encoded in utm_campaign reach the enquiry email. The supported pattern is shopify followed by uae, uk or us and then build, redesign or review, separated by underscores. The page can read its current campaign directly. Storage across the tab requires analytics approval and a configured container.

| Data layer event | Meaning | How to use it |
| --- | --- | --- |
| generate_lead | Mail server accepted the brief | Count once using lead_reference. Check inbox delivery separately. |
| booking_request | The visitor asked for a call on an accepted brief | Secondary event. Confirm a slot manually. |
| whatsapp_click | Visitor opened a WhatsApp link | Secondary event only. Check the chat before recording a lead. |
| brief_copied | The visitor copied the brief | Secondary event only. No message was sent. |

Use GTM custom event triggers and data layer variables for lead_type, campaign_name and lead_reference. Only send the fields you need. Turn off automatic form scraping and avoid sending raw URL parameters containing personal details. Test allow, decline and withdrawal before publishing tags. Confirm delivery in the actual analytics account and avoid counting a GA4 import and a Google Ads tag twice.

Use lead-log.csv privately for one row per real enquiry and campaign-log.csv for spend and results. Enter gross profit before ads and the cost in the same currency. Compare cost per qualified lead with gross profit per sale multiplied by the fraction of qualified leads that buy and the share of profit you can spend on acquisition. Pause if delivery or attribution breaks.

## First review

Use review-template.md for the reply. Start on a phone. Try one collection, an in-stock variant, a second variant and the cart. Stop before payment. Test an ordinary desktop width as a comparison. Record the page and observed behaviour before suggesting changes. Keep customer details out of screenshots. Send the findings to the person who requested them.
