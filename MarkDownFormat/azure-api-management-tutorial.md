<h1 style="color:#2563eb;">Azure API Management Tutorial</h1>

## Goal

<p style="color:#374151;">
Notes aligned with <strong>Harshalkumar Jain</strong> — <strong>Azure API Management Tutorial</strong> (15 videos). Concepts, demos, and interview-ready explanations for .NET developers.
</p>

<p><strong>Playlist:</strong> <a href="https://www.youtube.com/playlist?list=PLU1w_BFZFd2oSHrHLdy0uhmqsYsUvgvby">YouTube — Azure API Management Tutorial</a></p>

---

## Topic Index

<ul style="line-height:1.8;">
  <li><a href="#topic-1"><span style="color:#2563eb;font-weight:700;">1.</span> <span style="color:#111827;">What Is Azure API Management?</span></a></li>
  <li><a href="#topic-2"><span style="color:#2563eb;font-weight:700;">2.</span> <span style="color:#111827;">APIM Basic Components</span></a></li>
  <li><a href="#topic-3"><span style="color:#2563eb;font-weight:700;">3.</span> <span style="color:#111827;">Create APIM and Add API — Test</span></a></li>
  <li><a href="#topic-4"><span style="color:#16a34a;font-weight:700;">4.</span> <span style="color:#111827;">App Service API in APIM</span></a></li>
  <li><a href="#topic-5"><span style="color:#16a34a;font-weight:700;">5.</span> <span style="color:#111827;">Azure Function in APIM</span></a></li>
  <li><a href="#topic-6"><span style="color:#16a34a;font-weight:700;">6.</span> <span style="color:#111827;">Mock Response Policy</span></a></li>
  <li><a href="#topic-7"><span style="color:#7c3aed;font-weight:700;">7.</span> <span style="color:#111827;">Developer Portal — Publish & Sign-In</span></a></li>
  <li><a href="#topic-8"><span style="color:#7c3aed;font-weight:700;">8.</span> <span style="color:#111827;">Products and Subscriptions</span></a></li>
  <li><a href="#topic-9"><span style="color:#7c3aed;font-weight:700;">9.</span> <span style="color:#111827;">Policies — Why Use Them?</span></a></li>
  <li><a href="#topic-10"><span style="color:#dc2626;font-weight:700;">10.</span> <span style="color:#111827;">Rate Limit & Access Restriction</span></a></li>
  <li><a href="#topic-11"><span style="color:#dc2626;font-weight:700;">11.</span> <span style="color:#111827;">Set Header Transformation</span></a></li>
  <li><a href="#topic-12"><span style="color:#dc2626;font-weight:700;">12.</span> <span style="color:#111827;">JWT Authentication</span></a></li>
  <li><a href="#topic-13"><span style="color:#ea580c;font-weight:700;">13.</span> <span style="color:#111827;">VNet Integration — Internal & External</span></a></li>
  <li><a href="#topic-14"><span style="color:#ea580c;font-weight:700;">14.</span> <span style="color:#111827;">VNet Internal Mode</span></a></li>
  <li><a href="#topic-15"><span style="color:#ea580c;font-weight:700;">15.</span> <span style="color:#111827;">VNet External Mode</span></a></li>
</ul>

---

<a id="topic-1"></a>

## 1. What Is Azure API Management?

**Playlist — Part-1**

### What to Learn
- APIM role as managed API gateway
- Why clients should not call backends directly

### What Is APIM?
**Azure API Management (APIM)** is a **managed API gateway** — policies, products, developer portal, and analytics in front of your real APIs.

```text
Clients → API Management → App Service / Functions / AKS / on-prem
```

| Benefit | Why |
| --- | --- |
| Central security | Keys, JWT, IP rules at gateway |
| Throttling | Protect backends |
| Abstraction | Change backend without breaking clients |

> **One-liner:** APIM = front door that publishes, secures, and monitors APIs.
---

<a id="topic-2"></a>

## 2. APIM Basic Components

**Playlist — Part-2**

| Component | Role |
| --- | --- |
| **API** | Exposed surface (operations) |
| **Operation** | HTTP method + URL template |
| **Backend** | Target service URL |
| **Product** | Bundle of APIs for consumers |
| **Subscription** | Access key + quota to a product |
| **Policy** | Request/response rules (XML) |

```text
Product → Subscription → API → Operation → Backend
```
---

<a id="topic-3"></a>

## 3. Create APIM and Add API — Test

**Playlist — Part-3**

1. Create APIM instance (Developer / Basic / Standard / Premium)
2. Add API (OpenAPI, HTTP, or from Azure resource)
3. Define operations + backend
4. Test with `Ocp-Apim-Subscription-Key` header

**Tip:** Developer tier is for learning; use Standard+ for production SLA.
---

<a id="topic-4"></a>

## 4. App Service API in APIM

**Playlist — Part-4**

Import ASP.NET Core Web API hosted on **App Service** into APIM.

```text
https://mycompany.azure-api.net/orders → https://myapi.azurewebsites.net/api/orders
```

Central place for auth, rate limits, and versioning before traffic hits Kestrel.
---

<a id="topic-5"></a>

## 5. Azure Function in APIM

**Playlist — Part-5**

Import **HTTP-triggered Function App** as APIM backend.

| Backend | Best for |
| --- | --- |
| App Service | Always-on REST APIs |
| Functions | Lightweight HTTP, event-driven |

Wizard maps function routes to APIM operations.
---

<a id="topic-6"></a>

## 6. Mock Response Policy

**Playlist — Part-6**

**Mock** policy returns canned response **without** calling backend.

| Use | Why |
| --- | --- |
| Frontend dev | UI against stable contract |
| Demos | No live DB |

Apply on **inbound** pipeline before `forward-request`.
---

<a id="topic-7"></a>

## 7. Developer Portal — Publish & Sign-In

**Playlist — Part-7**

Self-service portal: browse APIs, **subscribe** to products, view docs, get keys.

- APIM → Developer portal → **Publish**
- Customize branding and pages
- Optional Entra ID for sign-in
---

<a id="topic-8"></a>

## 8. Products and Subscriptions

**Playlist — Part-8**

**Product** groups APIs (e.g. Partner, Internal).

**Subscription** issues **primary/secondary keys** used in `Ocp-Apim-Subscription-Key`.

| Question | Answer |
| --- | --- |
| Product vs API? | Product = business bundle; API = technical definition |
---

<a id="topic-9"></a>

## 9. Policies — Why Use Them?

**Playlist — Part-9**

Policy sections: **inbound → backend → outbound → on-error**.

| Policy examples | Purpose |
| --- | --- |
| `rate-limit-by-key` | Throttle per subscription |
| `validate-jwt` | OAuth/OIDC |
| `set-header` | Transform |
| `rewrite-uri` | Route variants |

Scopes: global, API, operation.
---

<a id="topic-10"></a>

## 10. Rate Limit & Access Restriction

**Playlist — Part-10**

### rate-limit-by-key
Limit calls per time window per subscription key.

### ip-filter
Allow/deny source IP ranges — corporate egress only.

Combine both for **partner APIs** exposed on internet.
---

<a id="topic-11"></a>

## 11. Set Header Transformation

**Playlist — Part-11**

Use `set-header` / `set-query-parameter` to add or override values.

Examples: inject `X-Correlation-Id`, strip internal headers, normalize API version header.
---

<a id="topic-12"></a>

## 12. JWT Authentication

**Playlist — Part-12**

`validate-jwt` checks **Bearer token** (issuer, audience, signature).

```text
Client (Entra token) → APIM validates JWT → Backend
```

Backend may trust APIM network + optional second validation.
---

<a id="topic-13"></a>

## 13. VNet Integration — Internal & External

**Playlist — Part-13**

| Mode | Gateway |
| --- | --- |
| **External** | Public + optional private |
| **Internal** | Private IP only in VNet |

Premium tier for production VNet injection; Developer for labs.
---

<a id="topic-14"></a>

## 14. VNet Internal Mode

**Playlist — Part-14**

Gateway reachable only inside VNet — no public APIM endpoint.

```text
Corp users/VNet → private APIM → private backends (PE, internal apps)
```
---

<a id="topic-15"></a>

## 15. VNet External Mode

**Playlist — Part-15**

Public gateway; backends in VNet via **private endpoints** or VNet integration.

**Interview line:** Public API face, private .NET services and SQL behind the gateway.


---

## Playlist Summary

| Part | Topic |
| --- | --- |
| 1 | What Is Azure API Management? |
| 2 | APIM Basic Components |
| 3 | Create APIM and Add API — Test |
| 4 | App Service API in APIM |
| 5 | Azure Function in APIM |
| 6 | Mock Response Policy |
| 7 | Developer Portal — Publish & Sign-In |
| 8 | Products and Subscriptions |
| 9 | Policies — Why Use Them? |
| 10 | Rate Limit & Access Restriction |
| 11 | Set Header Transformation |
| 12 | JWT Authentication |
| 13 | VNet Integration — Internal & External |
| 14 | VNet Internal Mode |
| 15 | VNet External Mode |

**Source:** [Harshalkumar Jain](https://www.youtube.com/playlist?list=PLU1w_BFZFd2oSHrHLdy0uhmqsYsUvgvby)
