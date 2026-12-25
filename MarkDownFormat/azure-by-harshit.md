<h1 style="color:#2563eb;">Azure by Harshit Online Paid Course</h1>

## Goal

<p style="color:#374151;">
This roadmap is focused on <strong style="color:#16a34a;">Azure interview preparation</strong> — notes and topics from Harshit.
</p>

---

## Topic Index

<ul style="line-height:1.8;">
  <li><a href="#topic-1"><span style="color:#2563eb;font-weight:700;">1.</span> <span style="color:#111827;">Day 1</span></a></li>
  <li><a href="#topic-2"><span style="color:#2563eb;font-weight:700;">2.</span> <span style="color:#111827;">Day 2</span></a></li>
  <li><a href="#topic-3"><span style="color:#2563eb;font-weight:700;">3.</span> <span style="color:#111827;">Day 3</span></a></li>
  <li><a href="#topic-4"><span style="color:#16a34a;font-weight:700;">4.</span> <span style="color:#111827;">Day 4</span></a></li>
  <li><a href="#topic-5"><span style="color:#16a34a;font-weight:700;">5.</span> <span style="color:#111827;">Day 5</span></a></li>
  <li><a href="#topic-6"><span style="color:#16a34a;font-weight:700;">6.</span> <span style="color:#111827;">Day 6</span></a></li>
  <li><a href="#topic-7"><span style="color:#7c3aed;font-weight:700;">7.</span> <span style="color:#111827;">Deployment Slots</span></a></li>
  <li><a href="#topic-8"><span style="color:#7c3aed;font-weight:700;">8.</span> <span style="color:#111827;">Day 8</span></a></li>
  <li><a href="#topic-9"><span style="color:#7c3aed;font-weight:700;">9.</span> <span style="color:#111827;">Day 9</span></a></li>
  <li><a href="#topic-10"><span style="color:#dc2626;font-weight:700;">10.</span> <span style="color:#111827;">Day 10</span></a></li>
  <li><a href="#topic-11"><span style="color:#dc2626;font-weight:700;">11.</span> <span style="color:#111827;">Day 11</span></a></li>
  <li><a href="#topic-12"><span style="color:#dc2626;font-weight:700;">12.</span> <span style="color:#111827;">Day 12</span></a></li>
  <li><a href="#topic-13"><span style="color:#ea580c;font-weight:700;">13.</span> <span style="color:#111827;">Day 13</span></a></li>
  <li><a href="#topic-14"><span style="color:#ea580c;font-weight:700;">14.</span> <span style="color:#111827;">Day 14</span></a></li>
  <li><a href="#topic-15"><span style="color:#ea580c;font-weight:700;">15.</span> <span style="color:#111827;">Day 15</span></a></li>
  <li><a href="#topic-16"><span style="color:#0891b2;font-weight:700;">16.</span> <span style="color:#111827;">Day 16</span></a></li>
  <li><a href="#topic-17"><span style="color:#0891b2;font-weight:700;">17.</span> <span style="color:#111827;">Day 17</span></a></li>
  <li><a href="#topic-18"><span style="color:#0891b2;font-weight:700;">18.</span> <span style="color:#111827;">Day 18</span></a></li>
</ul>

---

<a id="topic-1"></a>

## 1. Day 1

---

<a id="topic-2"></a>

## 2. Day 2

---

<a id="topic-3"></a>

## 3. Day 3

---

<a id="topic-4"></a>

## 4. Day 4

---

<a id="topic-5"></a>

## 5. Day 5

---

<a id="topic-6"></a>

## 6. Day 6

---

<a id="topic-7"></a>

## 7. Day 7 — Deployment Slots

### What to Learn

- What deployment slots are and why they exist
- Production slot vs staging (non-production) slots
- Slot swap — zero-downtime deployment
- Slot-specific vs shared app settings
- Auto-swap and swap with preview
- Traffic routing to slots (testing before full swap)
- Which Azure services support slots and plan limits
- CI/CD pipeline pattern with slots
- Rollback strategy using swap

### What Is a Deployment Slot?

A **deployment slot** is a **separate running instance** of your app under the **same App Service (or Function App) resource**, with its **own hostname** but sharing the **same App Service plan** (compute).

```text
App Service: my-webapp
├── Production slot   → https://my-webapp.azurewebsites.net
├── staging slot      → https://my-webapp-staging.azurewebsites.net
└── dev slot          → https://my-webapp-dev.azurewebsites.net
```

Think of slots as **parallel environments** on the same server farm — not a separate App Service resource.

> **One-liner:** Deployment slot = separate deployable instance of the same app with its own URL, used for staging/testing before going live.

---

### Why Use Deployment Slots?

| Problem without slots | How slots solve it |
| --- | --- |
| Deploy directly to production → risk of bugs | Deploy to **staging slot**, test, then swap |
| Downtime during deployment | **Swap** exchanges production and staging with **no downtime** |
| Hard to test in real production config | Staging slot runs on **same plan, same region**, nearly identical environment |
| Slow rollback after bad deploy | **Swap back** — instant rollback to previous version |

**Common use cases:**
- **Blue-green deployment** — new version in staging, swap when ready
- **UAT / QA** — QA team tests on staging URL before release
- **A/B testing** — route % of traffic to a slot (Premium tier)
- **Warm-up** — new build runs in staging; swap only after health checks pass

---

### Production Slot vs Staging Slots

| Slot | Default? | Public URL | Typical role |
| --- | --- | --- | --- |
| **Production** | Yes — always exists | `myapp.azurewebsites.net` | Live users |
| **staging** (or custom name) | Created by you | `myapp-staging.azurewebsites.net` | Pre-production testing |
| **dev**, **uat**, etc. | Created by you | `myapp-dev.azurewebsites.net` | Dev/QA environments |

- You **cannot delete** the production slot.
- You **can create multiple** non-production slots (limits depend on pricing tier).
- All slots on one App Service **share the same App Service plan** — they compete for the same CPU/memory unless you scale the plan.

---

### Slot Limits by App Service Plan

| Plan | Deployment slots (approx.) |
| --- | --- |
| Free / Shared | **Not supported** |
| Basic | **Not supported** |
| Standard | **5** slots (including production) |
| Premium v2/v3 | **20** slots |
| Isolated | **20** slots |

> Slots require **Standard tier or higher**. Interview answer: *"Deployment slots are available on Standard and above App Service plans."*

---

### How Slot Swap Works

**Swap** = exchange the **running app + configuration** between two slots. URLs stay fixed — only the **content behind each URL** changes.

```text
BEFORE SWAP:
  Production URL  →  App v1.0 (live)
  Staging URL     →  App v2.0 (new build)

AFTER SWAP:
  Production URL  →  App v2.0 (now live)   ✅ zero downtime
  Staging URL     →  App v1.0 (old version — ready for rollback)
```

**What happens during swap (simplified):**

1. Azure applies **slot-specific settings** to the target slot (see sticky settings below).
2. Worker processes **warm up** the incoming app.
3. Azure **switches** which deployment is bound to which hostname.
4. Old production becomes staging — you can **swap back** if something breaks.

> **Key interview point:** Swap is **not a file copy** — it is an **exchange** of what runs in each slot. After swap, staging holds the **previous production** version.

---

### App Settings — Slot Settings (Sticky Settings)

App settings and connection strings can be marked as **slot settings** (deployment slot setting = **sticky**).

| Setting type | Behavior on swap |
| --- | --- |
| **Not slot-specific** (default) | **Swaps with the code** — moves to the other slot |
| **Slot-specific** (sticky) | **Stays with the slot** — does not move |

**Example:**

| Setting | Slot-specific? | Production value | Staging value |
| --- | --- | --- | --- |
| `API_URL` | No | (swaps) | (swaps) |
| `DATABASE_CONNECTION` | **Yes** | Prod DB | Staging DB |
| `APPINSIGHTS_INSTRUMENTATIONKEY` | **Yes** | Prod key | Staging key |

**Why sticky settings matter:**
- Staging should hit a **staging database**, production hits **prod database** — even after swap, each slot keeps its own connection string.
- Without sticky settings, after swap staging might accidentally point to production DB.

**Mark as slot setting in Portal:** App Service → Configuration → check **Deployment slot setting**.

**In ARM/Bicep:** `"slotSetting": true` on the app setting.

---

### Auto-Swap

**Auto-swap** = after a successful deploy to a slot, Azure **automatically swaps** it into production (after warm-up).

```text
CI/CD deploys to staging
  → Azure warms up staging
    → Auto-swap triggers
      → New version live in production
```

| When to use | When to avoid |
| --- | --- |
| Trusted CI/CD with good tests | First production release — test manually first |
| Frequent small releases | Major schema migrations needing manual validation |

Configure: App Service → Deployment slots → select slot → **Auto swap** → choose target production.

---

### Swap with Preview

**Swap with preview** lets you **route production traffic to staging gradually** before completing the full swap.

```text
1. Start "swap with preview"
2. Production hostname now shows staging code (preview)
3. Validate with real production URL
4. Complete swap OR cancel
```

Useful when you want to verify the new build using the **actual production URL** before committing the full exchange.

---

### Traffic Routing (Testing % of Users)

On **Premium** plans you can route a **percentage of traffic** to a non-production slot without a full swap.

```text
Production slot:  90% traffic
staging slot:     10% traffic  → canary / A-B test
```

This is **not** a full swap — both versions run simultaneously for a subset of users.

---

### CI/CD Pattern with Slots

Standard pipeline for zero-downtime App Service deploy:

```text
Trigger (push to main)
  → Build + unit tests
    → Deploy artifact to STAGING slot
      → Run smoke / integration tests against staging URL
        → Swap staging ↔ production
          → (optional) Run health check on production URL
```

**Azure DevOps YAML (conceptual):**

```yaml
- task: AzureWebApp@1
  inputs:
    azureSubscription: 'my-subscription'
    appName: 'my-webapp'
    deployToSlotOrASE: true
    resourceGroupName: 'rg-myapp'
    slotName: 'staging'

- task: AzureAppServiceManage@0
  inputs:
    azureSubscription: 'my-subscription'
    WebAppName: 'my-webapp'
    ResourceGroupName: 'rg-myapp'
    SourceSlot: 'staging'
    SwapWithProduction: true
```

**GitHub Actions:** use `azure/webapps-deploy` with `slot-name: staging`, then `azure/cli` to run `az webapp deployment slot swap`.

---

### Rollback with Slots

Because swap **exchanges** slots, rollback is fast:

```text
Bad deploy swapped to production
  → Swap again (production ↔ staging)
    → Previous good version is back live in seconds
```

No redeploy needed — the old bits are still sitting in the staging slot after the first swap.

> **Interview tip:** Slots give you **instant rollback** if you swap before deleting or overwriting the old staging build.

---

### What Swaps and What Does Not

| Swaps on slot exchange | Typically does NOT swap |
| --- | --- |
| Application code / binaries | Custom domain bindings (stay on production) |
| Non-sticky app settings | SSL certificates bound to hostname |
| Non-sticky connection strings | Always On / ARR affinity settings (plan-level) |
| Content in `wwwroot` (wwwroot swap) | Linked source control config (per slot) |

**wwwroot swap:** By default content under `site/wwwroot` is swapped. You can disable **WEBSITE_SWAP_WWWROOT** if you need different behavior (advanced scenario).

---

### Deployment Slots for Azure Functions

Function Apps on **Consumption plan** — **no slots**.

| Functions hosting | Slots supported? |
| --- | --- |
| Consumption | No |
| Premium | Yes |
| Dedicated (App Service plan) | Yes (Standard+ plan) |

Same swap and sticky-setting concepts apply as App Service.

---

### Interview Q&A

| Question | Answer |
| --- | --- |
| What is a deployment slot? | Separate instance of the same App Service app with its own URL, sharing the plan — used for staging before production |
| Why use slots instead of a second App Service? | Same plan = lower cost; swap gives zero-downtime deploy and instant rollback without extra resources |
| What is slot swap? | Exchanges running apps between two slots; production URL starts serving the staging build with no downtime |
| What are sticky (slot) settings? | App settings marked as slot-specific that **do not swap** — e.g. staging DB connection stays on staging slot |
| Minimum plan for slots? | **Standard** or higher |
| How do you rollback after a bad swap? | **Swap again** — old version is still in the other slot |
| Auto-swap vs manual swap? | Auto-swap triggers after deploy + warm-up; manual swap gives control for testing first |
| Slots on Azure Functions Consumption? | **Not supported** — need Premium or Dedicated plan |
| Blue-green on App Service? | Deploy green to staging slot → test → swap → blue is now in staging for rollback |
| Deploy to slot in CI/CD? | Deploy to `staging` slot → test → `az webapp deployment slot swap` or pipeline swap task |

**Must-know points:**
- Production slot always exists; you add staging/dev/uat slots as needed
- **Standard = 5 slots**, **Premium = 20 slots** (including production)
- Mark **database connection strings** and **environment-specific keys** as slot settings
- Swap is the foundation of **zero-downtime** and **fast rollback** on App Service
- Test on staging URL (`myapp-staging.azurewebsites.net`) before swapping to production
- For canary releases, use **traffic routing** on Premium instead of immediate full swap

---

<a id="topic-8"></a>

## 8. Day 8

---

<a id="topic-9"></a>

## 9. Day 9

---

<a id="topic-10"></a>

## 10. Day 10

---

<a id="topic-11"></a>

## 11. Day 11

---

<a id="topic-12"></a>

## 12. Day 12

---

<a id="topic-13"></a>

## 13. Day 13

---

<a id="topic-14"></a>

## 14. Day 14

---

<a id="topic-15"></a>

## 15. Day 15

---

<a id="topic-16"></a>

## 16. Day 16

---

<a id="topic-17"></a>

## 17. Day 17

---

<a id="topic-18"></a>

## 18. Day 18
