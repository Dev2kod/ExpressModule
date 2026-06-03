# 06 — Authentication

Hash passwords with bcrypt. Sign JWTs. Verify them on every protected request. Add roles for fine-grained access.

Three big rules:

1. **NEVER store plaintext passwords.** Use bcrypt.
2. **NEVER put secrets in the token.** JWTs are signed, not encrypted — anyone can read the payload.
3. **NEVER hand-roll the verification.** Use `jsonwebtoken.verify`, not your own equality check.

## Files (in order)

1. `password_hashing.js` — `bcrypt.hash` / `compare`, cost factor.
2. `jwt_basics.js` — sign and verify, algorithms, expiry.
3. `register_login.js` — full register + login flow with Prisma.
4. `auth_middleware.js` — `requireAuth` middleware, `req.user` typing.
5. `roles_rbac.js` — `requireRole('admin')` higher-order middleware.
6. `swagger_bearer.md` — declaring Bearer auth in OpenAPI (ch 12).

## Run them

```powershell
node 06_authentication/password_hashing.js
node 06_authentication/jwt_basics.js
node 06_authentication/register_login.js        # needs db running
node 06_authentication/auth_middleware.js
node 06_authentication/roles_rbac.js
```

## Then

- `node 06_authentication/exercises.js` once you complete the TODOs.
- Mini-project: **`mini_projects/03_notes_api_with_auth/`** — synthesize ch 01-06 into a per-user notes API.
- Next: `07_middleware_and_cors/`.

## The bearer flow in 5 sentences

1. Client POSTs `{ email, password }` to `/auth/login`.
2. Server verifies password with `bcrypt.compare`, signs a JWT, returns it.
3. Client stores it (localStorage in a SPA, a secure cookie in a server-rendered app).
4. Client sends `Authorization: Bearer <token>` on every subsequent request.
5. Server middleware verifies the JWT, attaches `req.user = { id }`, lets the handler proceed.

## Further reading

- bcrypt design: https://en.wikipedia.org/wiki/Bcrypt
- JWT in 5 minutes: https://jwt.io/introduction
- OWASP auth cheat sheet: https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html
