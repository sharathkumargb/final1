# MedGuard Firestore Security Specification

## 1. Data Invariants
1. **Strict Ownership & PII Isolation**: A user's profile (`/users/{userId}`) holds PII (`email`) and may only be read, created, updated, or deleted by the authenticated owner (`request.auth.uid == userId`). No user can list `/users`.
2. **Master Gate**: A medicine record (`/users/{userId}/medicines/{medicineId}`) can only exist under an existing `/users/{userId}` document belonging to `request.auth.uid`.
3. **Immutable Identity & Temporal Integrity**: `uid`, `email` (on UserProfile), `id`, `ownerId` (on Medicine), and `createdAt` cannot be modified after creation. `createdAt` and `updatedAt` must equal `request.time`.
4. **Terminal State Locking**: Once a medicine's `status` transitions to `'disposed'`, it cannot be mutated or reopened (only deleted if the user wishes to remove the record).
5. **Email Verification**: All writes require `request.auth.token.email_verified == true`.
6. **Zero Shadow Fields & Bounded Strings**: Every document enforces exact allowed/required keys and strict length/regex/range constraints matching `firebase-blueprint.json`.

## 2. The "Dirty Dozen" Attack Payloads
1. **Cross-User Read (`GET /users/victimUid`)**: Attacker attempts to read another user's profile containing `email`. -> **DENIED**.
2. **Identity Spoofing on Profile Create**: Attacker creates `/users/myUid` with `{ uid: "victimUid", email: "victim@example.com", ... }`. -> **DENIED**.
3. **Unverified Email Write**: Authenticated user with `email_verified: false` creates a medicine. -> **DENIED**.
4. **Shadow Field Injection on Create**: Valid medicine payload plus `{ isAdmin: true }`. -> **DENIED**.
5. **Shadow Field Injection on Update**: Update payload altering `{ name: "Crocin", role: "superuser" }`. -> **DENIED**.
6. **Orphaned Medicine Write**: Medicine created under `/users/myUid/medicines/med1` before parent `/users/myUid` exists. -> **DENIED**.
7. **ID Poisoning**: Creating medicine with document ID containing spaces or > 128 chars (`"a".repeat(200)`). -> **DENIED**.
8. **Value Poisoning (Type/Bounds)**: Updating `quantity` to `-5` or `"lots"`, or `name` to a 5,000-character string. -> **DENIED**.
9. **Spoofed Date Format**: Creating medicine with `expiryDate: "tomorrow"` instead of `^\d{4}-\d{2}-\d{2}$`. -> **DENIED**.
10. **Owner Reassignment**: Updating `ownerId` from `myUid` to `victimUid`. -> **DENIED**.
11. **Client Timestamp Forgery**: Creating medicine with `createdAt` set to a past date instead of `request.time`. -> **DENIED**.
12. **Terminal State Mutation**: Updating a medicine whose existing `status` is `'disposed'` back to `'active'` or changing its `quantity`. -> **DENIED**.
