# Security Specification: Apex Group Firebase Real Estate & Academy

This configuration outlines the Attribute-Based Access Control and schema validation constraints protecting the Apex Group platform resources.

## 1. Safety & Access Guardrails

- **Admins List Auth**: Admin role is established by looking up the trusted Firestore path `/admins/$(request.auth.uid)`. Client claims are bypassed.
- **Read Operations**: All client read queries for listings, galleries, configurations, and testimonials are public (`allow read: if true;`) to support seamless landing page discovery.
- **Write Operations**: All database creations, modifications, and deletions are strictly locked to authenticated admins whose accounts represent principal Rajiv Chandra (`isAdmin()`).
- **Timestamp Integrity**: All server updates require exact timestamp validations matching `request.time`.

---

## 2. Dynamic Schema Invariants

1. **Property**: Must include structured bounds (price is string, beds/baths are numbers, description <= 1500 chars).
2. **GalleryItem**: Category must be one of `['driving', 'property', 'event', 'customer']`.
3. **Configs**: Structural maps that cannot be deleted or bypassed.

---

## 3. The "Dirty Dozen" Exploits & Denied Payloads

The platform explicitly defends against, and blocks, the following exploits:
1. **Unauthenticated Write**: Creating property listings without authentication token (Blocked).
2. **Privilege Escalation**: Attempting to set local credentials or setting administrative roles bypassing the backend admins list (Blocked).
3. **Mismatched Timestamps**: Creating packages with arbitrary timestamps in the future (Blocked).
4. **Invalid Categories Injection**: Inserting a gallery record with category "exploit" (Blocked).
5. **Payload Flooding / Poisoning**: Attempting to bypass limits by writing keys with more than 1MB of text or unbounded array expansion (Blocked).
6. **Value Poisoning**: Passing boolean values as Price strings (Blocked).
7. **Identity Spoofing**: Attempting to alter properties owned or reviewed of another client (Blocked).
8. **Malicious ID Strings**: Using dangerous SQL or directory sequences (e.g. `../` or containing `%20`) as document ID target names (Blocked).
9. **Direct Bypasses**: Modifying PII data field blocks with loose reads (Blocked).
10. **State Shortcutting**: Skipping transaction checks (Blocked).
11. **Denial-Of-Wallet exhaustion**: Running unauthenticated queries that triggers deep databases relational loops (Blocked).
12. **Orphaned Writes**: Writing sub-resources references without root master verification (Blocked).
