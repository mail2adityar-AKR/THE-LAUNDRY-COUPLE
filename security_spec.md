# Security Specification — THE LAUNDRY COUPLE Reviews

## Data Invariants
1. **No PII Storage**: `/reviews/{reviewId}` stores only public review content (`customerName`, `serviceUsed`, `rating`, `review`, `status`, `authorUid`, `createdAt`). Emails, phone numbers, and street addresses are forbidden.
2. **Verified Authorship**: Creating a review requires `request.auth != null`, `request.auth.token.email_verified == true`, and `incoming().authorUid == request.auth.uid`.
3. **Immutable Reviews**: Reviews cannot be mutated after creation (`allow update: if false;`), preventing update-gaps and shadow field injection.
4. **Controlled Deletion**: Only the original verified reviewer (`existing().authorUid == request.auth.uid`) or the verified business owner admin (`request.auth.token.email_verified == true && request.auth.token.email == 'mail2adityar@gmail.com'`) can delete a review.
5. **Strict Schema & Bounds**: Exact key set enforced via `hasAll` + `hasOnly`; all strings bounded; `rating` must be an integer between `1` and `5`; `status` must equal `'published'`; `createdAt` must equal `request.time`.
6. **Public Read Scope**: `get` and `list` are permitted publicly only when `resource.data.status == 'published'`.

## Dirty Dozen Adversarial Payloads (All Must Return PERMISSION_DENIED)
1. **Unauthenticated Create**: Create review with `request.auth == null`.
2. **Unverified Email Spoof**: Create review with `email_verified == false`.
3. **Identity Spoofing**: Signed-in user `alice` creates review with `authorUid: "bob"`.
4. **Shadow Field Injection**: Include extra field `isAdmin: true` or `verifiedPurchase: true`.
5. **PII Leak Field**: Include extra field `email: "test@example.com"` or `phone: "9999999999"`.
6. **Invalid Rating Low**: `rating: 0`.
7. **Invalid Rating High / Float**: `rating: 6` or `rating: 4.5` or `rating: "5"`.
8. **Empty / Short Name or Review**: `customerName: "A"` or `review: "ok"`.
9. **Oversized String Poisoning**: `review` of 2,000 characters (exceeds `800`).
10. **ID Poisoning**: Document ID containing invalid characters or length > 128.
11. **Client-Spoofed Timestamp**: `createdAt` set to a past/future client timestamp instead of `request.time`.
12. **Unauthorized Delete**: Non-owner, non-admin tries to delete another user's review (or any client attempts `update`).
