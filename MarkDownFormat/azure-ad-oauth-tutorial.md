<h1 style="color:#2563eb;">Azure AD Authentication (OAuth 2.0) Tutorial</h1>

## Goal

<p style="color:#374151;">
Notes aligned with <strong>Harshalkumar Jain</strong> — <strong>Azure AD Authentication (OAuth 2.0) Tutorial</strong> (32 videos). Concepts, demos, and interview-ready explanations for .NET developers.
</p>

<p><strong>Playlist:</strong> <a href="https://www.youtube.com/playlist?list=PLU1w_BFZFd2qNjGLJYBAQR0vbjPe76K3m">YouTube — Azure AD Authentication (OAuth 2.0) Tutorial</a></p>

> **Naming:** Azure AD was renamed to **Microsoft Entra ID** in 2023. The concepts, endpoints (`login.microsoftonline.com`), and libraries covered here still apply. Use both names in interviews.

---

## Topic Index

<ul style="line-height:1.8;">
  <li><a href="#topic-1"><span style="color:#2563eb;font-weight:700;">1.</span> <span style="color:#111827;">Series Roadmap</span></a></li>
  <li><a href="#topic-2"><span style="color:#2563eb;font-weight:700;">2.</span> <span style="color:#111827;">Identity Service vs Identity Provider</span></a></li>
  <li><a href="#topic-3"><span style="color:#2563eb;font-weight:700;">3.</span> <span style="color:#111827;">What Is OAuth2?</span></a></li>
  <li><a href="#topic-4"><span style="color:#16a34a;font-weight:700;">4.</span> <span style="color:#111827;">JWT Token Explained</span></a></li>
  <li><a href="#topic-5"><span style="color:#16a34a;font-weight:700;">5.</span> <span style="color:#111827;">What Is a Tenant?</span></a></li>
  <li><a href="#topic-6"><span style="color:#16a34a;font-weight:700;">6.</span> <span style="color:#111827;">Tenant Demo — User, App, Group</span></a></li>
  <li><a href="#topic-7"><span style="color:#7c3aed;font-weight:700;">7.</span> <span style="color:#111827;">ASP.NET Core Web App with Azure AD</span></a></li>
  <li><a href="#topic-8"><span style="color:#7c3aed;font-weight:700;">8.</span> <span style="color:#111827;">Configure Authentication for Web App</span></a></li>
  <li><a href="#topic-9"><span style="color:#7c3aed;font-weight:700;">9.</span> <span style="color:#111827;">Debug Login Request & JWT</span></a></li>
  <li><a href="#topic-10"><span style="color:#dc2626;font-weight:700;">10.</span> <span style="color:#111827;">Read User Claims in C#</span></a></li>
  <li><a href="#topic-11"><span style="color:#dc2626;font-weight:700;">11.</span> <span style="color:#111827;">Optional Claims</span></a></li>
  <li><a href="#topic-12"><span style="color:#dc2626;font-weight:700;">12.</span> <span style="color:#111827;">Authentication vs Authorization</span></a></li>
  <li><a href="#topic-13"><span style="color:#ea580c;font-weight:700;">13.</span> <span style="color:#111827;">Role-Based Authorization — Steps</span></a></li>
  <li><a href="#topic-14"><span style="color:#ea580c;font-weight:700;">14.</span> <span style="color:#111827;">Role-Based Authorization — Implement</span></a></li>
  <li><a href="#topic-15"><span style="color:#ea580c;font-weight:700;">15.</span> <span style="color:#111827;">How API Authentication Works</span></a></li>
  <li><a href="#topic-16"><span style="color:#0891b2;font-weight:700;">16.</span> <span style="color:#111827;">Create ASP.NET Core Web API</span></a></li>
  <li><a href="#topic-17"><span style="color:#0891b2;font-weight:700;">17.</span> <span style="color:#111827;">Secure Web API with Azure AD</span></a></li>
  <li><a href="#topic-18"><span style="color:#0891b2;font-weight:700;">18.</span> <span style="color:#111827;">Getting a Token for the API — Concept</span></a></li>
  <li><a href="#topic-19"><span style="color:#9333ea;font-weight:700;">19.</span> <span style="color:#111827;">Token & API Call from Postman</span></a></li>
  <li><a href="#topic-20"><span style="color:#9333ea;font-weight:700;">20.</span> <span style="color:#111827;">Service-to-Service (M2M) Calls</span></a></li>
  <li><a href="#topic-21"><span style="color:#9333ea;font-weight:700;">21.</span> <span style="color:#111827;">Web API Project for S2S Auth</span></a></li>
  <li><a href="#topic-22"><span style="color:#2563eb;font-weight:700;">22.</span> <span style="color:#111827;">Implement S2S Authentication</span></a></li>
  <li><a href="#topic-23"><span style="color:#2563eb;font-weight:700;">23.</span> <span style="color:#111827;">S2S Token — Client Credentials Concept</span></a></li>
  <li><a href="#topic-24"><span style="color:#2563eb;font-weight:700;">24.</span> <span style="color:#111827;">S2S Token & API Call from Postman</span></a></li>
  <li><a href="#topic-25"><span style="color:#16a34a;font-weight:700;">25.</span> <span style="color:#111827;">MSAL — Frontend to Protected API</span></a></li>
  <li><a href="#topic-26"><span style="color:#16a34a;font-weight:700;">26.</span> <span style="color:#111827;">API Management JWT Validation</span></a></li>
  <li><a href="#topic-27"><span style="color:#16a34a;font-weight:700;">27.</span> <span style="color:#111827;">Graph API — Tenant & App Registration</span></a></li>
  <li><a href="#topic-28"><span style="color:#7c3aed;font-weight:700;">28.</span> <span style="color:#111827;">Graph API — Client Secret & Project</span></a></li>
  <li><a href="#topic-29"><span style="color:#7c3aed;font-weight:700;">29.</span> <span style="color:#111827;">Graph API — Read Users</span></a></li>
  <li><a href="#topic-30"><span style="color:#7c3aed;font-weight:700;">30.</span> <span style="color:#111827;">Graph API — Select Specific Fields</span></a></li>
  <li><a href="#topic-31"><span style="color:#dc2626;font-weight:700;">31.</span> <span style="color:#111827;">Graph API — Invite Guest User</span></a></li>
  <li><a href="#topic-32"><span style="color:#dc2626;font-weight:700;">32.</span> <span style="color:#111827;">Graph API — Best Practices</span></a></li>
</ul>

---

<a id="topic-1"></a>

## 1. Series Roadmap

**Playlist — Part-1**

*Video: Azure AD Authentication (OAuth2) | What We Will Cover In This Series | Part-1*

| Block | Parts | Outcome |
| --- | --- | --- |
| Foundations | 1–6 | Identity, OAuth2, JWT, tenant |
| Web app sign-in | 7–11 | Login, claims, optional claims |
| Authorization | 12–14 | App roles |
| Web API | 15–19 | Protect API, get token, call it |
| Service-to-service | 20–24 | Client credentials |
| Frontend & gateway | 25–26 | MSAL, APIM |
| Microsoft Graph | 27–32 | Manage users from code |

**One-liner:** "Entra ID is Microsoft's cloud identity provider; apps delegate sign-in to it and trust the signed tokens it issues."

---

<a id="topic-2"></a>

## 2. Identity Service vs Identity Provider

**Playlist — Part-2**

*Video: Why We Should Use Azure AD Authentication | What Is Identity Service Vs Identity Provider | Part-2*

| | Custom identity service | Identity provider (IdP) |
| --- | --- | --- |
| Who stores passwords | Your database | Entra ID, Google, Okta, etc. |
| MFA, lockout, reset | You build it | Built in (licence-dependent) |
| Single sign-on | Hard | Standard (OIDC / SAML) |
| Breach responsibility | Mostly yours | Shared; no passwords in your app |

**Why Azure AD:**
- SSO across Microsoft 365 and your own apps
- MFA and Conditional Access without code changes
- Central onboarding and offboarding
- Standard protocols: OAuth 2.0, OpenID Connect, SAML

**One-liner:** "Don't build login yourself; delegate it so your app never handles passwords."

---

<a id="topic-3"></a>

## 3. What Is OAuth2?

**Playlist — Part-3**

*Video: What Is OAuth2 | OAuth2 Explained In Simple Words | Azure AD Authentication | Part-3*

**OAuth 2.0** is an **authorization** framework: it lets an app get limited access to a resource without knowing the user's password. **OpenID Connect (OIDC)** adds **authentication** on top and issues an **ID token**.

| Role | Meaning | Example |
| --- | --- | --- |
| Resource owner | User who grants access | Employee |
| Client | App requesting access | React app, web app |
| Authorization server | Issues tokens | Entra ID |
| Resource server | Holds protected data | Your Web API, Graph |

| Flow | Use for |
| --- | --- |
| Authorization code + PKCE | Web, SPA, mobile with a user |
| Client credentials | Service-to-service, no user |
| On-behalf-of | API calls another API as the user |
| Device code | CLI / devices without a browser |
| Implicit, password (ROPC) | Legacy; avoid |

| Token | Purpose | Consumer |
| --- | --- | --- |
| ID token | Who signed in | Client app |
| Access token | What can be accessed | API |
| Refresh token | Get new access tokens | Client ↔ Entra ID |

**One-liner:** "OAuth2 is about access; OIDC is about identity."

---

<a id="topic-4"></a>

## 4. JWT Token Explained

**Playlist — Part-4**

*Video: What Is JWT Token In OAuth2 | JWT Explained In Detail | Azure AD Authentication Tutorial | Part-4*

A **JSON Web Token** has three Base64Url parts: `header.payload.signature`.

```json
{ "alg": "RS256", "typ": "JWT", "kid": "abc123" }
```

```json
{
  "iss": "https://login.microsoftonline.com/{tenantId}/v2.0",
  "aud": "{api-client-id}",
  "tid": "{tenantId}",
  "oid": "{user-object-id}",
  "scp": "access_as_user",
  "roles": ["Admin"],
  "nbf": 1700000000,
  "exp": 1700003600
}
```

| Claim | Check |
| --- | --- |
| `iss` | Trusted tenant issued it |
| `aud` | Token is meant for this API |
| `exp` / `nbf` | Within validity window |
| `scp` | Delegated permissions (user present) |
| `roles` | App roles |

- **Signed, not encrypted:** anyone holding it can read the payload, so put no secrets in it.
- The API verifies the signature with Entra ID's **public keys** (found via OIDC metadata, matched by `kid`).
- Decode for debugging at `https://jwt.ms`.

**One-liner:** "Decoding is not validating; always verify signature, issuer, audience, and expiry."

---

<a id="topic-5"></a>

## 5. What Is a Tenant?

**Playlist — Part-5**

*Video: What Is Tenant In Azure | Explained In Simple Words |  Part-5*

A **tenant** is a dedicated, isolated instance of Entra ID for one organisation. It holds users, groups, and app registrations.

| Term | Meaning |
| --- | --- |
| Tenant ID | GUID of the directory |
| Primary domain | `contoso.onmicrosoft.com` |
| Subscription | Billing boundary; **trusts one tenant** |
| Single-tenant app | Only your organisation signs in |
| Multi-tenant app | Users from other organisations can sign in |

**Analogy:** the tenant is an office building's security desk; subscriptions are cost centres that rely on that desk.

**One-liner:** "One tenant can back many subscriptions, but a subscription trusts only one tenant."

---

<a id="topic-6"></a>

## 6. Tenant Demo — User, App, Group

**Playlist — Part-6**

*Video: Azure AD Tenant Demo | Let's Add User, App And Group In Tenant | Azure AD OAuth2 Tutorial | Part-6*

Portal: **Microsoft Entra ID** → Users / Groups / App registrations.

```bash
az ad user create --display-name "Test User" \
  --user-principal-name test@contoso.onmicrosoft.com --password "<temp-password>"
az ad group create --display-name "Developers" --mail-nickname developers
az ad group member add --group Developers --member-id <userObjectId>
az ad app register --help   # see also: az ad app create --display-name "DemoApp"
```

| Object | What it is |
| --- | --- |
| **App registration** | Global definition of the app (client ID, redirect URIs, secrets) |
| **Enterprise application** | Service principal: the app's local identity in a tenant (user assignment, consent) |
| **Security group** | Bundle of users for access management |

**Interview:** *App registration vs service principal?* The registration is the blueprint; the service principal is its instance in each tenant.

---

<a id="topic-7"></a>

## 7. ASP.NET Core Web App with Azure AD

**Playlist — Part-7**

*Video: Let's Create ASP.NET Core Web App In Visual Studio And Enable Azure AD Authentication | Part-7*

Visual Studio → **ASP.NET Core Web App** → Authentication type: **Microsoft identity platform**. Or use the CLI:

```bash
dotnet new webapp --auth SingleOrg -o DemoWebApp \
  --client-id <clientId> --tenant-id <tenantId> --domain contoso.onmicrosoft.com
```

| Package | Role |
| --- | --- |
| `Microsoft.Identity.Web` | Entra ID integration for ASP.NET Core |
| `Microsoft.Identity.Web.UI` | Sign-in / sign-out endpoints |

**Under the hood:** OpenID Connect performs the sign-in, then a **cookie** keeps the browser session.

---

<a id="topic-8"></a>

## 8. Configure Authentication for Web App

**Playlist — Part-8**

*Video: Configure Azure AD Authentication For ASP.NET Core Web App | Azure AD OAuth2 Tutorial | Part-8*

**App registration:** add a **Web** platform with redirect URI `https://localhost:<port>/signin-oidc`. For a sign-in-only app using the default ID token response, enable **ID tokens** under Authentication.

```json
"AzureAd": {
  "Instance": "https://login.microsoftonline.com/",
  "Domain": "contoso.onmicrosoft.com",
  "TenantId": "<tenantId>",
  "ClientId": "<clientId>",
  "CallbackPath": "/signin-oidc"
}
```

```csharp
builder.Services.AddAuthentication(OpenIdConnectDefaults.AuthenticationScheme)
    .AddMicrosoftIdentityWebApp(builder.Configuration.GetSection("AzureAd"));

builder.Services.AddRazorPages().AddMicrosoftIdentityUI();

var app = builder.Build();
app.UseAuthentication();   // must come before UseAuthorization
app.UseAuthorization();
app.MapRazorPages();
app.MapControllers();
```

| Error | Usual cause |
| --- | --- |
| `AADSTS50011` | Redirect URI mismatch |
| `AADSTS700016` | Wrong client ID or tenant |
| `AADSTS700054` | ID token issuance not enabled |

---

<a id="topic-9"></a>

## 9. Debug Login Request & JWT

**Playlist — Part-9**

*Video: Let's Debug Azure AD Authentication Login Request  | Let's Find & Debug JWT Token | Part-9*

Browser DevTools → Network → **Preserve log**, then sign in.

```text
GET https://login.microsoftonline.com/{tenant}/oauth2/v2.0/authorize
  ?client_id=...
  &redirect_uri=https://localhost:7001/signin-oidc
  &response_type=id_token
  &response_mode=form_post
  &scope=openid profile
  &nonce=...&state=...
```

| Parameter | Purpose |
| --- | --- |
| `state` | CSRF protection, restores context |
| `nonce` | Stops ID token replay |
| `scope` | `openid` is required for OIDC |
| `response_mode=form_post` | Token is POSTed to `/signin-oidc` |

Copy `id_token` from the form data into `jwt.ms`. Never paste **production** tokens into third-party sites or logs.

---

<a id="topic-10"></a>

## 10. Read User Claims in C#

**Playlist — Part-10**

*Video: Let's Debug Azure AD Authentication Login Request In C# And Find User Claims | OAuth2  | Part-10*

```csharp
[Authorize]
public class ProfileController : Controller
{
    public IActionResult Index()
    {
        var name  = User.Identity?.Name;
        var oid   = User.GetObjectId();          // Microsoft.Identity.Web
        var tid   = User.GetTenantId();
        var email = User.FindFirst("preferred_username")?.Value;

        var all = User.Claims.Select(c => new { c.Type, c.Value });
        return Json(new { name, oid, tid, email, all });
    }
}
```

| Claim | Use it for |
| --- | --- |
| `oid` + `tid` | Stable user key in your database |
| `preferred_username` | Display only; can change |
| `name` | Display name |

**Tip:** hook `OpenIdConnectEvents.OnTokenValidated` to set a breakpoint or enrich claims.

---

<a id="topic-11"></a>

## 11. Optional Claims

**Playlist — Part-11**

*Video: Let's Configure Optional Claim In JWT Token | Azure AD Authentication (OAuth2) Tutorial | Part-11*

App registration → **Token configuration** → **Add optional claim** → choose ID, Access, or SAML → pick `email`, `family_name`, `given_name`, `upn`, etc.

Manifest equivalent:

```json
"optionalClaims": {
  "idToken":     [ { "name": "email" }, { "name": "family_name" } ],
  "accessToken": [ { "name": "email" } ]
}
```

- Access token claims are configured on the **API's** registration, not the client's.
- Sign out and in again (or get a new token) to see changes.
- **Groups claim overage:** above 200 groups in a JWT, Entra ID omits the list; query Microsoft Graph instead.

**One-liner:** "Ask only for claims you need; bigger tokens mean bigger headers."

---

<a id="topic-12"></a>

## 12. Authentication vs Authorization

**Playlist — Part-12**

*Video: Authentication Vs Authorization Explained With Example | Azure AD OAuth2 Tutorial | Part-12*

| | Authentication (AuthN) | Authorization (AuthZ) |
| --- | --- | --- |
| Question | Who are you? | What may you do? |
| Failure | **401 Unauthorized** | **403 Forbidden** |
| Protocol | OpenID Connect | OAuth 2.0, roles, policies |
| Example | Employee badge verified | Badge opens the server room or not |

```csharp
[Authorize]                      // any signed-in user
[Authorize(Roles = "Admin")]     // signed in AND has role
[AllowAnonymous]                 // no sign-in needed
```

**One-liner:** "401 means I don't know you; 403 means I know you, but no."

---

<a id="topic-13"></a>

## 13. Role-Based Authorization — Steps

**Playlist — Part-13**

*Video: Steps To Configure Role Based Authorization In Azure AD Authentication | Part-13*

1. App registration → **App roles** → Create (`Admin`, `Reader`); allowed member type **Users/Groups**.
2. **Enterprise applications** → your app → **Users and groups** → assign user to role.
3. Optionally set **Assignment required = Yes**.
4. Sign in again; token now contains `roles`.
5. Apply `[Authorize(Roles = "...")]` or a policy.

```json
"appRoles": [{
  "id": "<new-guid>",
  "displayName": "Admin",
  "value": "Admin",
  "description": "Full access",
  "allowedMemberTypes": ["User"],
  "isEnabled": true
}]
```

| App roles | Groups |
| --- | --- |
| Defined per application | Tenant-wide |
| Readable names in `roles` | Object IDs in `groups` |
| No overage concern in typical use | Overage possible |

Assigning **groups** to app roles needs Entra ID P1 or higher.

---

<a id="topic-14"></a>

## 14. Role-Based Authorization — Implement

**Playlist — Part-14**

*Video: Let's Implement Role Based Authorization In Azure AD Authentication | Azure AD OAuth2 | Part-14*

```csharp
builder.Services.Configure<OpenIdConnectOptions>(
    OpenIdConnectDefaults.AuthenticationScheme,
    o => o.TokenValidationParameters.RoleClaimType = "roles");

builder.Services.AddAuthorization(o =>
    o.AddPolicy("AdminOnly", p => p.RequireRole("Admin")));
```

```csharp
[Authorize(Roles = "Admin,Reader")]      // Admin OR Reader
public IActionResult List() => View();

[Authorize(Policy = "AdminOnly")]
public IActionResult Delete(int id) => View();
```

```cshtml
@if (User.IsInRole("Admin"))
{
    <a asp-action="Delete">Delete</a>
}
```

**Interview:** hiding a button is UX only; the server-side `[Authorize]` is the actual security.

---

<a id="topic-15"></a>

## 15. How API Authentication Works

**Playlist — Part-15**

*Video: Azure AD Web API Authentication |  How API Authentication (OAuth2) Works Explained | Part-15*

```text
Client ──(1) sign in / request scope──▶ Entra ID
Client ◀─(2) access token──────────────  Entra ID
Client ──(3) Authorization: Bearer <token>──▶ Web API
                                         Web API validates locally ──▶ 200 / 401 / 403
```

| Web app | Web API |
| --- | --- |
| OIDC + cookie | Bearer token on every request |
| Redirects to login | Returns **401** |
| Needs redirect URI | Needs **Application ID URI** and scopes |

The API does not call Entra ID for each request; it caches the signing keys and validates the token itself.

**Register two apps:** one for the API (resource) and one for the client.

---

<a id="topic-16"></a>

## 16. Create ASP.NET Core Web API

**Playlist — Part-16**

*Video: Let's Create ASP.NET Core Web API Project In Visual Studio | Azure AD OAuth2 Tutorial | Part-16*

```bash
dotnet new webapi --use-controllers -o DemoApi
dotnet add DemoApi package Microsoft.Identity.Web
```

```csharp
[ApiController]
[Route("api/[controller]")]
public class OrdersController : ControllerBase
{
    [HttpGet]
    public IActionResult Get() => Ok(new[] { "Order-1", "Order-2" });
}
```

**API registration:**
- **Expose an API** → Application ID URI `api://<apiClientId>`
- Add scope `access_as_user` (admin/user consent text)
- Set the requested access token version to `2` in the manifest if you expect v2.0 tokens

Test the endpoint anonymously first, then add security.

---

<a id="topic-17"></a>

## 17. Secure Web API with Azure AD

**Playlist — Part-17**

*Video: Let's Implement Azure AD Authentication For Web APIs | Azure AD OAuth2 Tutorial | Part-17*

```json
"AzureAd": {
  "Instance": "https://login.microsoftonline.com/",
  "TenantId": "<tenantId>",
  "ClientId": "<apiClientId>"
}
```

```csharp
builder.Services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme)
    .AddMicrosoftIdentityWebApi(builder.Configuration.GetSection("AzureAd"));

app.UseAuthentication();
app.UseAuthorization();
```

```csharp
[Authorize]
[RequiredScope("access_as_user")]
[HttpGet]
public IActionResult Get() => Ok();
```

| Symptom | Check |
| --- | --- |
| 401 invalid audience | `aud` matches API client ID / App ID URI |
| 401 invalid issuer | v1 (`sts.windows.net`) vs v2 token, wrong tenant |
| 403 | Missing scope or role |

---

<a id="topic-18"></a>

## 18. Getting a Token for the API — Concept

**Playlist — Part-18**

*Video: How To Generate JWT Token For Azure AD Authenticated API | Concept Explained | OAuth2 | Part-18*

Delegated (user present) access uses **authorization code + PKCE**.

1. Register the **client** app.
2. **API permissions** → My APIs → add `access_as_user`; grant consent.
3. `/authorize` returns a one-time **code**.
4. `/token` exchanges code (+ `code_verifier`, and secret for confidential clients) for tokens.

```text
authorize: https://login.microsoftonline.com/{tenant}/oauth2/v2.0/authorize
token:     https://login.microsoftonline.com/{tenant}/oauth2/v2.0/token
scope:     api://{apiClientId}/access_as_user offline_access
```

| PKCE value | Sent to |
| --- | --- |
| `code_challenge` (hash) | `/authorize` |
| `code_verifier` (original) | `/token` |

**One-liner:** "PKCE makes a stolen authorization code useless without the verifier."

---

<a id="topic-19"></a>

## 19. Token & API Call from Postman

**Playlist — Part-19**

*Video: Let's Generate JWT Token For Azure AD Authenticated API And Call API From Postman | Part-19*

Client registration → **Web** redirect URI `https://oauth.pstmn.io/v1/callback` → create a secret.

| Postman field (OAuth 2.0) | Value |
| --- | --- |
| Grant type | Authorization Code (With PKCE) |
| Auth URL | `.../{tenant}/oauth2/v2.0/authorize` |
| Access Token URL | `.../{tenant}/oauth2/v2.0/token` |
| Client ID / Secret | Client app values |
| Scope | `api://{apiClientId}/access_as_user` |
| Callback URL | `https://oauth.pstmn.io/v1/callback` |

```bash
curl https://localhost:7001/api/orders -H "Authorization: Bearer <access_token>"
```

Before calling, verify `aud` and `scp` in `jwt.ms`. Send the **access token**, not the ID token.

---

<a id="topic-20"></a>

## 20. Service-to-Service (M2M) Calls

**Playlist — Part-20**

*Video: What Are Service To Service API Calls (Machine To Machine API Call) | Azure AD OAuth2 | Part-20*

A background service or API calls another API with **no signed-in user**, using its **own identity**.

| | Delegated | Application (M2M) |
| --- | --- | --- |
| User present | Yes | No |
| Flow | Auth code | Client credentials |
| Token claim | `scp` | `roles` |
| Consent | User or admin | **Admin only** |

**Examples:** nightly batch job, order service → inventory service, scheduled Azure Function.

| Credential | Preference |
| --- | --- |
| Managed identity (Azure-hosted) | Best: no secret |
| Federated credential (CI/CD) | Very good |
| Certificate | Good |
| Client secret | Last choice; rotate and store in Key Vault |

---

<a id="topic-21"></a>

## 21. Web API Project for S2S Auth

**Playlist — Part-21**

*Video: Let's Create Web API Project In Visual Studio For Service To Service API Authentication | Part-21*

Two parties: **downstream API** (protected) and **caller** (daemon or API).

```bash
dotnet new webapi --use-controllers -o InventoryApi
dotnet new worker -o OrderWorker
```

| Registration | Configure |
| --- | --- |
| `InventoryApi` | App ID URI, app role `Inventory.Read.All` (member type **Applications**) |
| `OrderWorker` | Credential, API permission for that role, admin consent |

```json
"appRoles": [{
  "id": "<new-guid>",
  "displayName": "Read inventory",
  "value": "Inventory.Read.All",
  "description": "Read all inventory",
  "allowedMemberTypes": ["Application"],
  "isEnabled": true
}]
```

---

<a id="topic-22"></a>

## 22. Implement S2S Authentication

**Playlist — Part-22**

*Video: Let's Implement Azure AD Authentication For 'Service To Service API'  | Azure AD OAuth2 | Part-22*

**API side:**

```csharp
builder.Services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme)
    .AddMicrosoftIdentityWebApi(builder.Configuration.GetSection("AzureAd"));

[Authorize(Roles = "Inventory.Read.All")]
[HttpGet]
public IActionResult Get() => Ok();
```

**Caller side (MSAL.NET):**

```csharp
var app = ConfidentialClientApplicationBuilder.Create(clientId)
    .WithClientSecret(secret)
    .WithAuthority($"https://login.microsoftonline.com/{tenantId}")
    .Build();

var result = await app.AcquireTokenForClient(
    new[] { $"api://{apiClientId}/.default" }).ExecuteAsync();

http.DefaultRequestHeaders.Authorization =
    new AuthenticationHeaderValue("Bearer", result.AccessToken);
```

- Reuse one `app` instance so MSAL's **token cache** works.
- Always require a role; a valid tenant token alone should not grant access.

---

<a id="topic-23"></a>

## 23. S2S Token — Client Credentials Concept

**Playlist — Part-23**

*Video: How To Generate JWT Token For Service To Service API | Concept Explained | Azure AD OAuth2 | Part-23*

```text
Service ──client_id + credential + scope──▶ /token
Service ◀──access token (roles)──────────── Entra ID
Service ──Bearer token──▶ API
```

| Parameter | Value |
| --- | --- |
| `grant_type` | `client_credentials` |
| `client_id` | Caller app ID |
| `client_secret` / `client_assertion` | Secret or certificate proof |
| `scope` | `api://{apiClientId}/.default` |

- `.default` means "all application permissions already consented for this resource".
- No refresh token: request a new access token when it expires.
- No user claims such as `preferred_username` or `scp`.

---

<a id="topic-24"></a>

## 24. S2S Token & API Call from Postman

**Playlist — Part-24**

*Video: Let's Generate JWT Token For Service To Service Authenticated API & Call API From Postman | Part-24*

```bash
curl -X POST "https://login.microsoftonline.com/<tenantId>/oauth2/v2.0/token" \
  -d "grant_type=client_credentials" \
  -d "client_id=<callerClientId>" \
  -d "client_secret=<secret>" \
  -d "scope=api://<apiClientId>/.default"
```

```json
{ "token_type": "Bearer", "expires_in": 3599, "access_token": "eyJ0..." }
```

Postman: Grant type **Client Credentials**, same token URL and scope.

| Error | Meaning |
| --- | --- |
| `AADSTS7000215` | Invalid secret (often the secret **ID** used instead of the value) |
| `AADSTS1002012` | Scope must end in `/.default` |
| `roles` missing | App permission not added or admin consent not granted |

---

<a id="topic-25"></a>

## 25. MSAL — Frontend to Protected API

**Playlist — Part-25**

*Video: MSAL Authentication Demo | Frontend App Accessing Azure AD Protected API Of Backend App*

**MSAL** (Microsoft Authentication Library) handles sign-in, token caching, and renewal. A SPA is a **public client**: register the **SPA** platform, use auth code + PKCE, and store **no secret**.

```javascript
import { PublicClientApplication, InteractionRequiredAuthError } from "@azure/msal-browser";

const msal = new PublicClientApplication({
  auth: {
    clientId: "<spaClientId>",
    authority: "https://login.microsoftonline.com/<tenantId>",
    redirectUri: "http://localhost:3000",
  },
});
await msal.initialize();
await msal.handleRedirectPromise();

const request = { scopes: ["api://<apiClientId>/access_as_user"] };
const account = msal.getAllAccounts()[0];
if (!account) await msal.loginRedirect(request);

let token;
try {
  token = (await msal.acquireTokenSilent({ ...request, account })).accessToken;
} catch (e) {
  if (e instanceof InteractionRequiredAuthError) await msal.acquireTokenRedirect(request);
  else throw e;
}

await fetch("https://localhost:7001/api/orders", {
  headers: { Authorization: `Bearer ${token}` },
});
```

The backend must allow the SPA origin through **CORS**:

```csharp
builder.Services.AddCors(o => o.AddDefaultPolicy(p =>
    p.WithOrigins("http://localhost:3000").AllowAnyHeader().AllowAnyMethod()));
app.UseCors();   // before UseAuthentication
```

**One-liner:** "Try silent first, fall back to interactive."

---

<a id="topic-26"></a>

## 26. API Management JWT Validation

**Playlist — Part-26**

*Video: Azure API Management JWT Authentication | Practical Demo | Azure APIM Tutorial | Part-12*

(Part-12 of the APIM series; position 26 in this playlist.)

**APIM** rejects bad tokens at the gateway before they reach the backend.

```xml
<inbound>
  <base />
  <validate-jwt header-name="Authorization" require-scheme="Bearer"
                failed-validation-httpcode="401">
    <openid-config url="https://login.microsoftonline.com/{tenantId}/v2.0/.well-known/openid-configuration" />
    <audiences>
      <audience>{apiClientId}</audience>
    </audiences>
    <required-claims>
      <claim name="roles" match="any">
        <value>Inventory.Read.All</value>
      </claim>
    </required-claims>
  </validate-jwt>
</inbound>
```

| Layer | Responsibility |
| --- | --- |
| APIM | Token validation, rate limits, subscriptions |
| Backend API | Still validates; enforces business authorization |

- `validate-azure-ad-token` is the Entra-specific alternative policy.
- A **subscription key** identifies a consumer of the API; it is not user authentication.

---

<a id="topic-27"></a>

## 27. Graph API — Tenant & App Registration

**Playlist — Part-27**

*Video: Part 1: What Is Tenant And App Registration In Azure | Azure AD Graph API Tutorial*

**Microsoft Graph** (`https://graph.microsoft.com/v1.0`) is the single REST API for Entra ID and Microsoft 365 data.

| API | Status |
| --- | --- |
| Azure AD Graph (`graph.windows.net`) | Legacy, retired |
| **Microsoft Graph** (`graph.microsoft.com`) | Use this |

The video title says "Azure AD Graph API"; in interviews, say **Microsoft Graph**.

| Recap | Meaning |
| --- | --- |
| Tenant | Directory holding the users |
| App registration | Identity your code uses to call Graph |
| Permissions | What that identity may do |

---

<a id="topic-28"></a>

## 28. Graph API — Client Secret & Project

**Playlist — Part-28**

*Video: Part 2. Create App Registration And Client Secret In Azure Tenant & Visual Studio Project*

1. App registrations → **New registration**.
2. **Certificates & secrets** → New client secret (copy the **Value** immediately).
3. **API permissions** → Microsoft Graph → **Application** → `User.Read.All` → **Grant admin consent**.

```bash
dotnet new console -o GraphDemo
dotnet add GraphDemo package Microsoft.Graph
dotnet add GraphDemo package Azure.Identity
dotnet user-secrets init --project GraphDemo
dotnet user-secrets set "AzureAd:ClientSecret" "<value>" --project GraphDemo
```

```csharp
var credential = new ClientSecretCredential(tenantId, clientId, clientSecret);
var graph = new GraphServiceClient(
    credential, new[] { "https://graph.microsoft.com/.default" });
```

Never commit secrets; use user-secrets locally and Key Vault or managed identity in Azure.

---

<a id="topic-29"></a>

## 29. Graph API — Read Users

**Playlist — Part-29**

*Video: Part 3. Read Users From Azure Tenant Using Graph API | Azure AD Graph API Tutorial*

```csharp
var page = await graph.Users.GetAsync();

foreach (var u in page?.Value ?? [])
    Console.WriteLine($"{u.DisplayName} - {u.UserPrincipalName}");
```

```http
GET https://graph.microsoft.com/v1.0/users
Authorization: Bearer <token>
```

- Results are **paged** (100 users by default); follow `@odata.nextLink`.

```csharp
var iterator = PageIterator<User, UserCollectionResponse>.CreatePageIterator(
    graph, page!, u => { Console.WriteLine(u.DisplayName); return true; });
await iterator.IterateAsync();
```

---

<a id="topic-30"></a>

## 30. Graph API — Select Specific Fields

**Playlist — Part-30**

*Video: Part 4. Read Specific Fields Of Azure Tenant Users Using Graph API | Azure AD Graph API Tutorial*

```csharp
var result = await graph.Users.GetAsync(r =>
{
    r.QueryParameters.Select = ["id", "displayName", "mail", "department"];
    r.QueryParameters.Filter = "startswith(displayName,'A')";
    r.QueryParameters.Top = 50;
});
```

| OData option | Purpose |
| --- | --- |
| `$select` | Return only needed properties |
| `$filter` | Server-side filtering |
| `$top` | Page size (max 999 for users) |
| `$orderby` | Sorting |
| `$expand` | Include related object, e.g. `manager` |

Properties such as `department` are **null unless selected**. Some advanced filters need header `ConsistencyLevel: eventual` plus `$count=true`.

---

<a id="topic-31"></a>

## 31. Graph API — Invite Guest User

**Playlist — Part-31**

*Video: Part 5. Invite Guest User In Azure Tenant Using Graph API | Azure AD Graph API Tutorial*

**B2B collaboration:** an external user signs in with their own identity and appears in your tenant with `userType = Guest`.

Permission: `User.Invite.All` (application) with admin consent.

```csharp
var invitation = await graph.Invitations.PostAsync(new Invitation
{
    InvitedUserEmailAddress = "partner@example.com",
    InviteRedirectUrl = "https://myapp.contoso.com",
    SendInvitationMessage = true
});

Console.WriteLine(invitation?.InviteRedeemUrl);
```

| Member | Guest |
| --- | --- |
| Internal employee | External partner / vendor |
| Broader default directory access | Restricted by default |

Tenant **external collaboration settings** can block or limit invitations. Review and remove stale guests regularly.

---

<a id="topic-32"></a>

## 32. Graph API — Best Practices

**Playlist — Part-32**

*Video: Part 6. Azure AD Graph API Best Practices | Azure AD Graph API Tutorial*

| Practice | Why |
| --- | --- |
| Least-privilege permissions | Smaller blast radius |
| `$select` and `$filter` | Smaller, faster responses |
| Follow `@odata.nextLink` | Don't miss data |
| Honour `429` + `Retry-After` | Throttling; SDK has retry handlers |
| `$batch` | Up to 20 requests per call |
| Delta query / change notifications | Avoid full re-reads and polling |
| Reuse `GraphServiceClient` | Token and connection reuse |
| Managed identity or certificate | Avoid long-lived secrets |
| Log `request-id` | Faster support and debugging |

```csharp
try
{
    await graph.Users[userId].GetAsync();
}
catch (ODataError ex) when (ex.ResponseStatusCode == 404)
{
    Console.WriteLine(ex.Error?.Message);
}
```

**One-liner:** "Ask for the minimum permission and the minimum data, and expect throttling."

---

## Playlist Summary

| Part | Topic |
| --- | --- |
| 1 | Series Roadmap |
| 2 | Identity Service vs Identity Provider |
| 3 | What Is OAuth2? |
| 4 | JWT Token Explained |
| 5 | What Is a Tenant? |
| 6 | Tenant Demo — User, App, Group |
| 7 | ASP.NET Core Web App with Azure AD |
| 8 | Configure Authentication for Web App |
| 9 | Debug Login Request & JWT |
| 10 | Read User Claims in C# |
| 11 | Optional Claims |
| 12 | Authentication vs Authorization |
| 13 | Role-Based Authorization — Steps |
| 14 | Role-Based Authorization — Implement |
| 15 | How API Authentication Works |
| 16 | Create ASP.NET Core Web API |
| 17 | Secure Web API with Azure AD |
| 18 | Getting a Token for the API — Concept |
| 19 | Token & API Call from Postman |
| 20 | Service-to-Service (M2M) Calls |
| 21 | Web API Project for S2S Auth |
| 22 | Implement S2S Authentication |
| 23 | S2S Token — Client Credentials Concept |
| 24 | S2S Token & API Call from Postman |
| 25 | MSAL — Frontend to Protected API |
| 26 | API Management JWT Validation |
| 27 | Graph API — Tenant & App Registration |
| 28 | Graph API — Client Secret & Project |
| 29 | Graph API — Read Users |
| 30 | Graph API — Select Specific Fields |
| 31 | Graph API — Invite Guest User |
| 32 | Graph API — Best Practices |

**Source:** [Harshalkumar Jain](https://www.youtube.com/playlist?list=PLU1w_BFZFd2qNjGLJYBAQR0vbjPe76K3m)
