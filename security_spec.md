# Diynosk Projects Security Specification

## 1. Data Invariants

1. **Identity Ownership**: Every `Project`, `LibraryCollection`, `Bookmark`, and `ProjectNote` stores an immutable creator UID (`ownerId` / `authorId`) that must match `request.auth.uid` on creation and can never be reassigned on update.
2. **Email Verification Gate**: All authenticated write operations (`create`, `update`, `delete`) require `request.auth.token.email_verified == true`.
3. **Strict Public vs. Private Isolation**: Unauthenticated or non-owner queries may only access documents with `visibility == 'public'`. Private drafts and bookmarks are strictly owner-only (or admin-accessible for library moderation).
4. **Master Gate for Subcollections**: Build notes under `/projects/{projectId}/notes/{noteId}` verify the parent `/projects/{projectId}` document exists and is readable/accessible before granting read, create, or delete permissions.
5. **Terminal State Locking**: Once a `Project` enters `status == 'Archived'`, non-admin users cannot mutate or reopen it.
6. **Temporal Integrity**: `createdAt` and `updatedAt` must equal `request.time` on creation, `createdAt` is immutable on update, and `updatedAt` must equal `request.time` on update.
7. **Volumetric Bounds & No Shadow Fields**: Every write enforces strict `keys().hasAll(...) && keys().hasOnly(...)` on create, `affectedKeys().hasOnly(...)` on update, bounded string lengths, bounded numeric ranges, safe URL schemes (`https://` or `/src/assets/images/`), and bounded array sizes with index-0 type checking.
8. **Admin Bootstrapping**: Admin rights require either a verified email match to the workspace owner (`matrixcpm.acc114@gmail.com` with `email_verified == true`) or an out-of-band marker document in `/admins/{uid}` (no client writes allowed to `/admins`).

## 2. The "Dirty Dozen" Adversarial Payloads

1. **Identity Spoofing on Create**: `POST /projects/p1` with `ownerId: "victim-uid"` when signed in as `"attacker-uid"`. Expected: `PERMISSION_DENIED`.
2. **Ghost / Shadow Field Injection**: `POST /projects/p2` with all valid fields plus `"isVerified": true`. Expected: `PERMISSION_DENIED`.
3. **Unverified Admin Email Spoof**: Signed-in user with `email: "matrixcpm.acc114@gmail.com"` and `email_verified: false` attempts to delete another user's project. Expected: `PERMISSION_DENIED`.
4. **ID Poisoning Attack**: `POST /projects/bad$id%20...` or 200-char document ID. Expected: `PERMISSION_DENIED`.
5. **JavaScript URL Injection**: `POST /projects/p3` with `coverUrl: "javascript:alert(1)"`. Expected: `PERMISSION_DENIED`.
6. **Material Array Flooding**: `POST /projects/p4` with `materials: [16 strings]`. Expected: `PERMISSION_DENIED`.
7. **Invalid Type in Array**: `POST /projects/p5` with `materials: [12345]`. Expected: `PERMISSION_DENIED`.
8. **Terminal State Bypass**: Non-admin owner sends `UPDATE /projects/archived-proj` changing `status` from `'Archived'` to `'In Progress'`. Expected: `PERMISSION_DENIED`.
9. **Client Timestamp Forgery**: `POST /projects/p6` with `createdAt: "1999-01-01T00:00:00Z"`. Expected: `PERMISSION_DENIED`.
10. **Immutable Owner Swap**: Owner sends `UPDATE /projects/p1` changing `ownerId` to another UID. Expected: `PERMISSION_DENIED`.
11. **Orphaned Build Note**: `POST /projects/nonexistent/notes/n1` referencing a missing parent project. Expected: `PERMISSION_DENIED`.
12. **Private Bookmark Snooping / Cross-User Read**: User A attempts `GET /users/userB/bookmarks/p1`. Expected: `PERMISSION_DENIED`.
