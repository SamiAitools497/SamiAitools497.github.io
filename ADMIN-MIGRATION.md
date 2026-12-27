# Sami AI Tools — staged Firebase admin migration

**Do not publish the example database rules until the existing Firebase Rules and top-level data paths have been reviewed.** This example is restricted to the three paths used by the current website: `adminAccess`, `referrals`, `reviews`. If Firebase has other legitimate consumers, merge their verified access requirements first. Export a backup of the existing rules and data before any change.

## Firebase Console setup
1. In Firebase Authentication, enable Email/Password. Find the intended existing admin user or create one (do not share passwords).
2. Copy the user's UID. Replace every `REPLACE_WITH_ADMIN_UID` placeholder in the example rules with that exact UID before applying the rules in Firebase Console. There is no need to add any data: the admin reads an empty `adminAccess` path protected by the exact UID. Never grant public read access to that path.
3. Inspect Authentication → Settings → Authorized domains; add `samiaitools.com` if required.
4. Review the old rules and all database paths. The example rules are a proposed merge, not a deployed configuration. In the Rules Playground, verify that a signed-out client cannot read or modify referral records, read or write `adminAccess`, overwrite reviews, or add extra fields. A signed-out user may create only a new structurally valid referral visit or public review. The designated admin should be allowed to read referrals and delete/reset a referral only if deliberately requested.
5. Apply the reviewed rules and coordinate promotion of the staged branch. Test actual sign-in on the upgraded admin UI. Confirm authentication, refresh persistence, sign-out, referral display and product editing after deployment.
6. The legacy admin password was included in client-side source and should be treated as exposed. Do not reuse it. Revoke any GitHub personal access token previously entered into the old admin panel, and if direct publishing is needed, use a short-lived fine-grained token limited to Contents write for this repository. The new panel clears old token storage and does not persist the replacement token.

The web API configuration is public Firebase client configuration, not an admin credential. Authorization is enforced by Database Rules, not the UI. The public intake endpoints accept anonymous append-only writes; schema validation is not anti-spam protection or proof of a real visitor. Consider App Check and moderation/rate-limiting before relying on metrics or reviews.

## Remaining limitations
- No Firebase rules were applied by this branch.
- No private Firebase account was accessed. Live sign-in cannot be validated until the admin UID and rules are configured.
- Static GitHub Pages provides no server-side order/payment processing; direct publishing still requires owner-provided GitHub authorization.
- The old admin page remains live on main until the migration is approved and finished.
