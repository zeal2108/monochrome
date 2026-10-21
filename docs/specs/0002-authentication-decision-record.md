# Authentication decision record

**Status**: In Progress

## Summary

Better Auth is the one authority for identity and sessions in this web app. It supports email and password, plus Google when its credentials exist. The old custom JWT path stays only until guest note import is verified, then its accounts, notes, code, cookies, and settings are removed.

## Context

The app currently has two identity systems. Newer pages and the note creation route use Better Auth, while custom JWT helpers, a `token` cookie, a Mongoose `User` model, and server actions still exist. Two sources of identity can give one person different ownership and sign out behavior.

This is a testing environment. No legacy account or note data needs preservation. The app is a personal notes product with no teams, roles, public notes, or regulated data.

## Requirements

* **AC-1**: A person can register or sign in with email and password through Better Auth, receives a session, and lands on their cloud notes list. Sign in failures are neutral, while duplicate email registration states that the account already exists.
* **AC-2**: Google sign in is offered only when both Google credentials are configured. It is hidden otherwise.
* **AC-3**: Better Auth is the only identity and session authority for all new work. Sessions last seven days and renew during active use.
* **AC-4**: Every protected note read, list, create, update, delete, and import operation derives the owner only from the Better Auth session. A missing session receives a 401 response from an API and a redirect to sign in from a page.
* **AC-5**: A user can access only notes whose `createdBy` value equals their Better Auth user id. No roles exist in this first model.
* **AC-6**: During the compatibility period, Better Auth wins when both cookies exist. A temporary logout route clears the legacy JWT cookie even if Better Auth session revocation fails, then returns retry guidance.
* **AC-7**: Cleanup starts only after `/check verify guest local notes` passes and that scope feature is marked done. A dry run must report the affected legacy users and notes before it deletes legacy accounts, notes owned by legacy ids, custom JWT code, the `token` cookie, old auth routes and actions, and legacy environment settings.
* **AC-8**: Authentication logs record registration, sign in, sign out, and failures from the server auth boundary. They include an event name, timestamp, outcome, request id, and one way identity reference, but never passwords, session tokens, cookies, or full email addresses.

## Options considered

### Keep Better Auth and custom JWT together

This avoids migration work now, but leaves two identity authorities and different ownership checks.

### Replace custom JWT with Better Auth

This gives the app one session model and one user id source. It requires a focused cleanup after the current guest note work is verified.

### Move to a hosted identity provider

A hosted service can add features, but would duplicate the Better Auth setup already in the app without a present need.

## Decision

**Chosen option**: Replace custom JWT with Better Auth after guest note import is verified.

**Implementation skills**: None.

Better Auth owns email and password credentials, optional Google accounts, users, and sessions. The current Mongoose `User` model does not survive the cleanup. Password recovery and rate limiting are separate identity work. Cleanup first inventories legacy users, legacy note ownership values, routes, server actions, services, cookies, and configuration. It deletes only confirmed inventory records and needs no backup because all affected data is testing data.

## Standard definition

**Canonical pattern**:

```ts
const session = await auth.api.getSession({ headers: request.headers });

if (!session) {
  return NextResponse.json(
    { success: false, error: { message: "Not authenticated" } },
    { status: 401 },
  );
}

const note = await notesService.getByIdForOwner(noteId, session.user.id);
```

The server gets identity from Better Auth and passes `session.user.id` to services. The browser never supplies an owner id for an authenticated note action.

**Replaces**:

* Reading or validating the legacy `token` cookie to identify a user.
* Accepting a user id from the browser to decide note ownership.
* Custom login and registration routes that only forward requests to Better Auth.

**Enforcement**:

Use the existing `src/app/AGENTS.md` conventions in review. Add focused route and service tests for ownership. No lint rule is justified for this small app.

**Rollout**:

After guest note import verification, make one focused migration change. New code follows the standard immediately.

**Exceptions**:

The legacy routes may retain their current JWT behavior only until the scheduled cleanup. No new route may use it.

## Feature design

**Identity and data model**:

| Entity | Important fields | Rules |
| --- | --- | --- |
| Better Auth user | id, name, email, emailVerified, image, createdAt, updatedAt | Email is unique. This is the only user record after cleanup. |
| Better Auth session | id, userId, token, expiresAt, createdAt, updatedAt, ipAddress, userAgent | It belongs to one user. It expires after seven days and refreshes at most once each day during active use. |
| Better Auth account | id, userId, providerId, accountId, credential data | It belongs to one user. It stores email and password credentials and optional Google identity data. |
| Note | id, title, content, createdBy, createdAt, updatedAt | It belongs to one Better Auth user through `createdBy`. |

Legacy Mongoose users, their custom password hashes, JWT data, and notes owned by their ids are deleted only after the guest note import slice is verified. Existing legacy accounts do not migrate. Before deletion, a dry run must report each affected collection, count, and id type. It must prove that a legacy note owner id matches a confirmed legacy user id, not a Better Auth user id.

**Session and browser contract**:

| Surface | Decision | Failure behavior |
| --- | --- | --- |
| Registration and sign in UI | Call `authClient` directly and redirect success to cloud notes | Keep sign in failures neutral. State that a duplicate email is already registered. |
| Session lookup | Use `auth.api.getSession` with request headers | Return 401 when no session exists. |
| Page guard | Read the Better Auth session on the server | Redirect an unauthenticated person to sign in. |
| Sign out | Use one temporary app logout route to end the Better Auth session and clear legacy `token` during compatibility | Clear the legacy cookie even if session revocation fails, then show retry guidance. |
| Google sign in | Pass a server derived availability flag to the UI and use cloud notes as the callback destination | Hide the control when the provider is unavailable. Do not link accounts automatically by matching email. |
| Protected note routes and services | Derive owner from `session.user.id` and add it to every read and write query | Reject browser supplied ownership values. Return 404 for another user's note id. |

**Cookie policy**:

Better Auth session cookies are HttpOnly, Secure in production, SameSite Lax, and host only. The legacy JWT cookie is cleared on sign out until it is removed.

**Observability**:

The server auth boundary writes structured events for registration, sign in success, sign in failure, and sign out. Each event includes an event name, timestamp, outcome, request id, and a one way identity reference derived on the server. It must not contain passwords, session tokens, raw cookies, or full email addresses.

**Configuration required**:

| Variable | Purpose |
| --- | --- |
| `BETTER_AUTH_URL` | Canonical application URL for Better Auth. |
| `BETTER_AUTH_SECRET` | Secret used to protect Better Auth sessions. |
| `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET` | Optional Google sign in credentials. Both are required to show Google sign in. |

Remove `JWT_SECRET` and unused NextAuth settings after cleanup. Update `.env.example` at the same time.

## Rationale

Better Auth is already integrated with the app MongoDB database and is used by newer code. Making it the one identity authority removes the most serious risk, conflicting user ids and authorization paths. A short compatibility period is reasonable because guest note import already depends on the current session behavior, but it has a named end after verification.

Deleting test accounts and their notes is simpler and safer than translating custom password hashes or trying to repair old note ownership. A hosted provider would add another system without solving a current problem.

## Consequences

**Positive**:

* New work has one session contract and one source for note ownership.
* Sign in methods remain useful without requiring Google configuration in every environment.
* The eventual cleanup removes obsolete secrets and custom credential code.

**Negative and tradeoffs**:

* Testing accounts and their legacy notes are intentionally lost.
* Password recovery and sign in rate limiting remain unavailable until later identity work.
* The short compatibility period still requires care around sign out and cookie precedence.

## Follow up

* [ ] Design password recovery as a separate identity feature before it is needed.
* [ ] Add sign in rate limiting, with a defined policy and storage approach, before public launch.
* [ ] Run `/check verify authentication decision record` after implementation to confirm all migration behavior.
