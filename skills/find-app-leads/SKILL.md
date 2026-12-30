---
name: find-app-leads
description: Build a list of mobile apps or app companies that match a customer profile, with developer contacts, from MobSI data. Use for sales prospecting, partnership outreach or finding apps that use (or lack) an SDK.
---

# Find app leads

Turn a description of the ideal customer into a list of apps with a reason to contact each one, spending as little as possible.

1. **Pin down the profile.** Store, category, size (installs or monthly users), developer country, monetization (ads, in-app purchases), and SDKs they must or must not have. If store or size is missing, ask once; assume the rest and say what you assumed.
2. **Get valid filters (free).** Call `list_filter_options` for the store. For SDKs, get ids with `search_sdks_catalog`.
3. **Check the size of the list.** Call `search_apps` once with the filters and read `total`. Show the user the first matches, how many there are and what the full list would cost, using the prices from `get_usage`. If there are thousands, suggest one or two filters that narrow it.
4. **Page only after a yes.** Each page is a paid call. Stop at the number of leads the user asked for.
5. **Contacts last.** Rows show a masked preview, so drop apps without the contact field the user needs first. Then say how many contacts you would unlock and the cost, and wait for a yes. For a whole page, repeat the search with `include: ["contact"]`; for a few developers, use `get_developer_contact`. A contact already unlocked is free.
6. **Deliver a table:** app, company, country, size, why it matches, contact. Never put credits or what the calls cost in the table or its notes.

The contacts are what developers publish on their store listings. Remind the user once that outreach has to follow the anti-spam and privacy rules of the recipient's country, and leave out anyone who asked not to be contacted.
