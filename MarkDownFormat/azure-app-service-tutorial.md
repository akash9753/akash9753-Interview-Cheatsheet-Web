<h1 style="color:#2563eb;">Azure App Service Tutorial</h1>

## Goal

<p style="color:#374151;">
Notes aligned with <strong>Harshalkumar Jain</strong> — <strong>Azure App Service Tutorial</strong> (21 videos). Concepts, demos, and interview-ready explanations for .NET developers.
</p>

<p><strong>Playlist:</strong> <a href="https://www.youtube.com/playlist?list=PLU1w_BFZFd2qeZ1ezTyN7RmUIjc9uAr3M">YouTube — Azure App Service Tutorial</a></p>

---

## Topic Index

<ul style="line-height:1.8;">
  <li><a href="#topic-1"><span style="color:#2563eb;font-weight:700;">1.</span> <span style="color:#111827;">What Is Azure App Service?</span></a></li>
  <li><a href="#topic-2"><span style="color:#2563eb;font-weight:700;">2.</span> <span style="color:#111827;">Create App Service in Portal</span></a></li>
  <li><a href="#topic-3"><span style="color:#2563eb;font-weight:700;">3.</span> <span style="color:#111827;">ASP.NET Core in Visual Studio — Deploy</span></a></li>
  <li><a href="#topic-4"><span style="color:#16a34a;font-weight:700;">4.</span> <span style="color:#111827;">App Service Plan Explained — Scale Up</span></a></li>
  <li><a href="#topic-5"><span style="color:#16a34a;font-weight:700;">5.</span> <span style="color:#111827;">Deployment Slots Explained</span></a></li>
  <li><a href="#topic-6"><span style="color:#16a34a;font-weight:700;">6.</span> <span style="color:#111827;">Blue-Green Deployment</span></a></li>
  <li><a href="#topic-7"><span style="color:#7c3aed;font-weight:700;">7.</span> <span style="color:#111827;">Deployment Slots Demo — Swap</span></a></li>
  <li><a href="#topic-8"><span style="color:#7c3aed;font-weight:700;">8.</span> <span style="color:#111827;">Deployment Slot Settings (Sticky)</span></a></li>
  <li><a href="#topic-9"><span style="color:#7c3aed;font-weight:700;">9.</span> <span style="color:#111827;">Configuration & Environment Variables</span></a></li>
  <li><a href="#topic-10"><span style="color:#dc2626;font-weight:700;">10.</span> <span style="color:#111827;">Swagger in ASP.NET Core Web APIs</span></a></li>
  <li><a href="#topic-11"><span style="color:#dc2626;font-weight:700;">11.</span> <span style="color:#111827;">Deploy Web API to App Service</span></a></li>
  <li><a href="#topic-12"><span style="color:#dc2626;font-weight:700;">12.</span> <span style="color:#111827;">VM vs App Service for Web Hosting</span></a></li>
  <li><a href="#topic-13"><span style="color:#ea580c;font-weight:700;">13.</span> <span style="color:#111827;">Service Endpoint vs Private Endpoint</span></a></li>
  <li><a href="#topic-14"><span style="color:#ea580c;font-weight:700;">14.</span> <span style="color:#111827;">Service Endpoints — Restrict App Service Access</span></a></li>
  <li><a href="#topic-15"><span style="color:#ea580c;font-weight:700;">15.</span> <span style="color:#111827;">Private Endpoint — Secure App Service</span></a></li>
  <li><a href="#topic-16"><span style="color:#0891b2;font-weight:700;">16.</span> <span style="color:#111827;">Functions vs ASP.NET Web API</span></a></li>
  <li><a href="#topic-17"><span style="color:#0891b2;font-weight:700;">17.</span> <span style="color:#111827;">Docker Container to App Service (ACR)</span></a></li>
  <li><a href="#topic-18"><span style="color:#0891b2;font-weight:700;">18.</span> <span style="color:#111827;">App Settings for Dockerized .NET App</span></a></li>
  <li><a href="#topic-19"><span style="color:#9333ea;font-weight:700;">19.</span> <span style="color:#111827;">Full-Stack Dockerized .NET (UI + API + SQL)</span></a></li>
  <li><a href="#topic-20"><span style="color:#9333ea;font-weight:700;">20.</span> <span style="color:#111827;">Logging & Monitoring (App Insights)</span></a></li>
  <li><a href="#topic-21"><span style="color:#9333ea;font-weight:700;">21.</span> <span style="color:#111827;">CI/CD Pipelines for .NET</span></a></li>
</ul>

---

<a id="topic-1"></a>

## 1. What Is Azure App Service?

**Playlist — Part-1**

### Overview
**Azure App Service** is **managed PaaS** for web apps, REST APIs, and WebJobs — no IIS/OS patching by you.

This playlist covers: create app, deploy .NET, plans, slots, config, Docker, monitoring, CI/CD.

| You manage | Azure manages |
| --- | --- |
| Code, settings | OS, runtime host, scale infrastructure |
---

<a id="topic-2"></a>

## 2. Create App Service in Portal

**Playlist — Part-2**

Create **App Service Plan** + **Web App** in same flow.

- Pick runtime stack (.NET 8)
- Region + resource group
- Plan SKU (F1 dev, B/S/P prod)

Default URL: `https://<appname>.azurewebsites.net`
---

<a id="topic-3"></a>

## 3. ASP.NET Core in Visual Studio — Deploy

**Playlist — Part-3**

Publish profile → **Azure App Service** → deploy DLL + `web.config` / Kestrel module.

| Method | Use |
| --- | --- |
| Visual Studio Publish | Quick demos |
| `az webapp deploy` / GitHub Actions | Production CI/CD |
---

<a id="topic-4"></a>

## 4. App Service Plan Explained — Scale Up

**Playlist — Part-4**

**App Service Plan** = compute boundary (CPU/RAM/instances).

| Action | Effect |
| --- | --- |
| **Scale up** | Bigger SKU (more CPU/RAM) |
| **Scale out** | More instances |

All apps on same plan share resources — isolate prod vs dev with separate plans.
---

<a id="topic-5"></a>

## 5. Deployment Slots Explained

**Playlist — Part-5**

Slots = separate instances (`staging`, etc.) under same app — **swap** for zero-downtime deploy.

Requires **Standard** tier or higher.

See also: Azure by Harshit Online Paid Course — Day 7 (deep dive).
---

<a id="topic-6"></a>

## 6. Blue-Green Deployment

**Playlist — Part-6**

**Blue** = production slot, **Green** = staging with new build.

Deploy green → test → **swap** → old prod becomes rollback slot.
---

<a id="topic-7"></a>

## 7. Deployment Slots Demo — Swap

**Playlist — Part-7**

Portal: Deployment slots → Add slot `staging` → deploy → **Swap**.

URLs stay same; apps behind URLs exchange.
---

<a id="topic-8"></a>

## 8. Deployment Slot Settings (Sticky)

**Playlist — Part-8**

Mark app settings as **deployment slot setting** so DB connection strings **do not swap** with code.

| Setting | Slot-specific? |
| --- | --- |
| `ConnectionStrings__Default` (staging DB) | Yes |
| `FeatureFlag` (swaps with build) | No |
---

<a id="topic-9"></a>

## 9. Configuration & Environment Variables

**Playlist — Part-9**

App Service **Configuration** overrides `appsettings.json` via `__` nesting (`Section__Key`).

- Connection strings tab
- Key Vault references
- Always On for WebJobs / avoid cold timeout
---

<a id="topic-10"></a>

## 10. Swagger in ASP.NET Core Web APIs

**Playlist — Part-10**

**Swagger / OpenAPI** documents API for devs and APIM import.

```csharp
builder.Services.AddSwaggerGen();
app.UseSwaggerUI();
```

Expose only in dev/staging or protect in production.
---

<a id="topic-11"></a>

## 11. Deploy Web API to App Service

**Playlist — Part-11**

Deploy API project separately from UI.

- CORS settings in App Service if browser calls API
- Health endpoint for probes / slots
---

<a id="topic-12"></a>

## 12. VM vs App Service for Web Hosting

**Playlist — Part-12**

| VM + IIS | App Service |
| --- | --- |
| Full control | Faster deploy |
| You patch OS | Managed platform |
| Good lift-and-shift | Good cloud-native APIs |

Also covered in **Azure Networking** playlist Part 14.
---

<a id="topic-13"></a>

## 13. Service Endpoint vs Private Endpoint

**Playlist — Part-13**

| | Service Endpoint | Private Endpoint |
| --- | --- | --- |
| Private IP in VNet | No | Yes |
| Lock PaaS to VNet | Firewall rules | Private Link + DNS |

Networking playlist Part 15 has more detail.
---

<a id="topic-14"></a>

## 14. Service Endpoints — Restrict App Service Access

**Playlist — Part-14**

**Access restrictions** on App Service: allow only App Gateway subnet or corporate IP.

Combine with VNet integration for outbound to SQL on backbone.
---

<a id="topic-15"></a>

## 15. Private Endpoint — Secure App Service

**Playlist — Part-15**

Private Endpoint + private DNS → `myapp.azurewebsites.net` resolves to **10.x** inside VNet.

Disable public network access when ready.
---

<a id="topic-16"></a>

## 16. Functions vs ASP.NET Web API

**Playlist — Part-16**

| Functions | Web API on App Service |
| --- | --- |
| Event/short HTTP | Long-running REST |
| Consumption billing | Always-on plan |

**Together:** Functions for async jobs; App Service for main API; both behind APIM.
---

<a id="topic-17"></a>

## 17. Docker Container to App Service (ACR)

**Playlist — Part-17**

**Web App for Containers** pulls image from **Azure Container Registry**.

```text
docker build → push ACR → App Service uses :latest or tagged image
```
---

<a id="topic-18"></a>

## 18. App Settings for Dockerized .NET App

**Playlist — Part-18**

Same Configuration blade — env vars for connection strings, ASPNETCORE_ENVIRONMENT.

Use **Managed Identity** to pull from ACR without admin user.
---

<a id="topic-19"></a>

## 19. Full-Stack Dockerized .NET (UI + API + SQL)

**Playlist — Part-19**

Deploy UI and API as separate App Services or multi-container (advanced).

SQL: Azure SQL with firewall or private endpoint; connection string in app settings.
---

<a id="topic-20"></a>

## 20. Logging & Monitoring (App Insights)

**Playlist — Part-20**

Enable **Application Insights** on App Service.

| Signal | Tool |
| --- | --- |
| Requests, failures | App Insights |
| Platform metrics | Azure Monitor |
| Alerts | Metric alerts + action groups |

See **App Insight** course in this site for deep revision.
---

<a id="topic-21"></a>

## 21. CI/CD Pipelines for .NET

**Playlist — Part-21**

Pipeline stages: build → test → deploy to **staging slot** → swap → prod.

| Tool | Notes |
| --- | --- |
| Azure DevOps YAML | `AzureWebApp@1`, slot swap task |
| GitHub Actions | `azure/webapps-deploy` |

Align with slot settings and Key Vault secrets.


---

## Playlist Summary

| Part | Topic |
| --- | --- |
| 1 | What Is Azure App Service? |
| 2 | Create App Service in Portal |
| 3 | ASP.NET Core in Visual Studio — Deploy |
| 4 | App Service Plan Explained — Scale Up |
| 5 | Deployment Slots Explained |
| 6 | Blue-Green Deployment |
| 7 | Deployment Slots Demo — Swap |
| 8 | Deployment Slot Settings (Sticky) |
| 9 | Configuration & Environment Variables |
| 10 | Swagger in ASP.NET Core Web APIs |
| 11 | Deploy Web API to App Service |
| 12 | VM vs App Service for Web Hosting |
| 13 | Service Endpoint vs Private Endpoint |
| 14 | Service Endpoints — Restrict App Service Access |
| 15 | Private Endpoint — Secure App Service |
| 16 | Functions vs ASP.NET Web API |
| 17 | Docker Container to App Service (ACR) |
| 18 | App Settings for Dockerized .NET App |
| 19 | Full-Stack Dockerized .NET (UI + API + SQL) |
| 20 | Logging & Monitoring (App Insights) |
| 21 | CI/CD Pipelines for .NET |

**Source:** [Harshalkumar Jain](https://www.youtube.com/playlist?list=PLU1w_BFZFd2qeZ1ezTyN7RmUIjc9uAr3M)
