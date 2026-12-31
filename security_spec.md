# Bharat QuizVerse Leaderboard Security Spec

## Data Invariants
1. **Owner-Only Writes**: A player may only create, update, or delete `/leaderboard/{userId}` when `request.auth != null`, `request.auth.token.email_verified == true`, and `request.auth.uid == userId`.
2. **No PII Exposure**: Leaderboard documents never contain `email`, `phone`, `address`, or private auth tokens. Only public nickname, avatar token/emoji, state/country region code, and numeric game metrics are permitted.
3. **Strict Keys & Types**: `create` requires all 16 schema fields and forbids any extra shadow fields (`hasAll` + `hasOnly`). `update` validates the complete incoming document and allows mutating only the 14 mutable fields while protecting `userId` and `createdAt`.
4. **Bounded Numeric & String Values**: String lengths (`displayName` 1..40, `avatarEmoji` 1..16, `regionTag` 2..12 matching `^[A-Z0-9\\-]+$`, `weekKey` exactly 8 matching `^[0-9]{4}-W[0-9]{2}$`, `userId` 1..128) and numeric bounds (`bestPercentage` 0..100, `totalQuizzes` 0..100000, `totalCorrect` 0..1000000, streaks 0..10000, `totalXp` & `weeklyXp` 0..10000000) prevent payload poisoning.
5. **Temporal Integrity**: `createdAt` must equal `request.time` on create and remain immutable on update; `updatedAt` must equal `request.time` on create and update.
6. **Rule-Enforced Public Listing**: `allow list` enforces `resource.data.isPublic == true` so hidden entries cannot be listed or scraped.

## Dirty Dozen Adversarial Payloads
1. Unauthenticated write to `/leaderboard/alice` -> DENIED
2. Authenticated `bob` writing to `/leaderboard/alice` -> DENIED
3. Authenticated `alice` creating doc with `userId: "bob"` (identity spoof) -> DENIED
4. Unverified email (`email_verified: false`) writing to `/leaderboard/alice` -> DENIED
5. Shadow field injection (`isAdmin: true`) on create -> DENIED
6. Shadow field injection (`verified: true`) on update -> DENIED
7. Invalid path ID (`../admin` or 150-char string) on get/create/update/delete -> DENIED
8. Oversized `displayName` (120 chars) or malformed `regionTag` (`IN/../../bad`) -> DENIED
9. Out-of-bounds `bestPercentage` (`150` or `-5`) or negative `weeklyXp` -> DENIED
10. Client-forged timestamp (`createdAt` or `updatedAt` != `request.time`) or invalid `weekKey` (`"next-week"`) -> DENIED
11. Mutating immutable `createdAt` or `userId` on update -> DENIED
12. Querying `/leaderboard` without `where('isPublic', '==', true)` when private entries exist -> DENIED
