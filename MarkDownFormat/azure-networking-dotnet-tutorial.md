<h1 style="color:#2563eb;">Azure Networking Tutorial For .NET Developers</h1>

## Goal

<p style="color:#374151;">
Structured notes aligned with <strong style="color:#16a34a;">Harshalkumar Jain</strong>'s YouTube playlist
<strong>Azure Networking Tutorial For .NET Developers</strong> (25 videos) — concepts, demos, and interview-ready explanations for .NET developers hosting apps on Azure VMs and App Service.
</p>

<p style="color:#374151;">
<strong>Playlist:</strong>
<a href="https://www.youtube.com/playlist?list=PLU1w_BFZFd2qKBBX-XXdLHeka4DrJXVjH">YouTube — Azure Networking (Harshalkumar Jain)</a>
</p>

---

## Topic Index

<ul style="line-height:1.8;">
  <li><a href="#topic-1"><span style="color:#2563eb;font-weight:700;">1.</span> <span style="color:#111827;">Why Use Azure Virtual Network (VNet)</span></a></li>
  <li><a href="#topic-2"><span style="color:#2563eb;font-weight:700;">2.</span> <span style="color:#111827;">CIDR Notation &amp; IP Addressing</span></a></li>
  <li><a href="#topic-3"><span style="color:#2563eb;font-weight:700;">3.</span> <span style="color:#111827;">CIDR Notation With Examples</span></a></li>
  <li><a href="#topic-4"><span style="color:#16a34a;font-weight:700;">4.</span> <span style="color:#111827;">Azure VNet &amp; Subnet — Step-by-Step</span></a></li>
  <li><a href="#topic-5"><span style="color:#16a34a;font-weight:700;">5.</span> <span style="color:#111827;">Create Your First Azure VM (Networking &amp; Pricing)</span></a></li>
  <li><a href="#topic-6"><span style="color:#16a34a;font-weight:700;">6.</span> <span style="color:#111827;">Public IP vs Private IP</span></a></li>
  <li><a href="#topic-7"><span style="color:#16a34a;font-weight:700;">7.</span> <span style="color:#111827;">IIS &amp; .NET 8 Hosting Bundle on Azure VM</span></a></li>
  <li><a href="#topic-8"><span style="color:#16a34a;font-weight:700;">8.</span> <span style="color:#111827;">Host a Web App on Azure VM</span></a></li>
  <li><a href="#topic-9"><span style="color:#7c3aed;font-weight:700;">9.</span> <span style="color:#111827;">Security Risks — VM Web Hosting</span></a></li>
  <li><a href="#topic-10"><span style="color:#7c3aed;font-weight:700;">10.</span> <span style="color:#111827;">TCP/IP, Ports &amp; IP Addresses for Developers</span></a></li>
  <li><a href="#topic-11"><span style="color:#7c3aed;font-weight:700;">11.</span> <span style="color:#111827;">Network Security Group (NSG)</span></a></li>
  <li><a href="#topic-12"><span style="color:#7c3aed;font-weight:700;">12.</span> <span style="color:#111827;">NSG on Subnet vs NIC</span></a></li>
  <li><a href="#topic-13"><span style="color:#dc2626;font-weight:700;">13.</span> <span style="color:#111827;">Azure App Service — First Web App</span></a></li>
  <li><a href="#topic-14"><span style="color:#dc2626;font-weight:700;">14.</span> <span style="color:#111827;">Azure VM vs App Service for Web Hosting</span></a></li>
  <li><a href="#topic-15"><span style="color:#dc2626;font-weight:700;">15.</span> <span style="color:#111827;">Service Endpoint vs Private Endpoint</span></a></li>
  <li><a href="#topic-16"><span style="color:#ea580c;font-weight:700;">16.</span> <span style="color:#111827;">What Is Application Gateway &amp; Why Use It?</span></a></li>
  <li><a href="#topic-17"><span style="color:#ea580c;font-weight:700;">17.</span> <span style="color:#111827;">Configure Application Gateway</span></a></li>
  <li><a href="#topic-18"><span style="color:#ea580c;font-weight:700;">18.</span> <span style="color:#111827;">Application Gateway with App Service</span></a></li>
  <li><a href="#topic-19"><span style="color:#0891b2;font-weight:700;">19.</span> <span style="color:#111827;">Service Endpoints for App Service</span></a></li>
  <li><a href="#topic-20"><span style="color:#0891b2;font-weight:700;">20.</span> <span style="color:#111827;">Private Endpoint for App Service</span></a></li>
  <li><a href="#topic-21"><span style="color:#0891b2;font-weight:700;">21.</span> <span style="color:#111827;">Application Gateway for VM Web Apps</span></a></li>
  <li><a href="#topic-22"><span style="color:#9333ea;font-weight:700;">22.</span> <span style="color:#111827;">Application Gateway WAF</span></a></li>
  <li><a href="#topic-23"><span style="color:#9333ea;font-weight:700;">23.</span> <span style="color:#111827;">VNet Peering</span></a></li>
  <li><a href="#topic-24"><span style="color:#9333ea;font-weight:700;">24.</span> <span style="color:#111827;">Network Architecture to Secure Web Apps</span></a></li>
  <li><a href="#topic-25"><span style="color:#9333ea;font-weight:700;">25.</span> <span style="color:#111827;">Azure DDoS Protection</span></a></li>
</ul>

---

<a id="topic-1"></a>

## 1. Why Use Azure Virtual Network (VNet)?

**Playlist — Part 1:** Why Use Azure Virtual Network | Part-1

### What to Learn

- What a VNet is in Azure
- Why .NET apps need private networking on cloud
- Isolation, segmentation, and hybrid connectivity
- How VNets connect to PaaS and on-premises

### What Is Azure VNet?

An **Azure Virtual Network (VNet)** is your **private network boundary** in Azure. You define **IP address space**, **subnets**, **routing**, and **security** — similar to a datacenter LAN, but software-defined.

```text
Azure Subscription
└── Resource Group
    └── VNet (e.g. 10.0.0.0/16)
        ├── Subnet: webapp    (10.0.1.0/24)
        ├── Subnet: data      (10.0.2.0/24)
        └── Subnet: gateway   (10.0.3.0/24)
```

### Why .NET Developers Care

| Need | How VNet helps |
| --- | --- |
| VM-hosted ASP.NET app talks to SQL privately | Place VM and Private Endpoint / internal SQL in same or peered VNet |
| Restrict who can reach your app | NSGs, private IPs, no public listener |
| Corporate hybrid | VPN / ExpressRoute into VNet — on-prem AD, APIs |
| Multi-tier architecture | Web subnet + app subnet + data subnet |

### Key Benefits

- **Isolation** — your address space; traffic can stay off public internet
- **Segmentation** — subnets per tier or workload
- **Predictable IP planning** — required before VMs, App Service VNet integration, Private Endpoints
- **Integration** — App Service, AKS, Application Gateway, Firewall attach to VNets

| Question | Answer |
| --- | --- |
| VNet vs resource group? | RG = container for billing; VNet = network topology inside Azure |
| One VNet per app? | Often one VNet per environment (dev/uat/prod) with multiple subnets |
| Region? | VNet is regional — resources in different regions need separate VNets (or global peering) |

> **One-liner:** VNet = your private LAN in Azure; foundation for secure .NET app hosting.

---

<a id="topic-2"></a>

## 2. CIDR Notation & IP Addressing

**Playlist — Part 2:** CIDR Notation & IP Addressing Explained for Azure | Part-2

### What to Learn

- IPv4 basics (32-bit address)
- Network vs host portion
- What `/16`, `/24`, `/27` mean in Azure
- Azure reserved addresses in a subnet

### IPv4 Refresher

- **IPv4** = 4 octets → `10.0.1.5`
- Written as **32 bits** → split into **network prefix** + **host IDs**

### CIDR (Classless Inter-Domain Routing)

**CIDR** = `network/prefix-length`

| CIDR | Subnet mask | Usable hosts (approx.) |
| --- | --- | --- |
| /28 | 255.255.255.240 | ~11 (Azure reserves 5) |
| /27 | 255.255.255.224 | ~27 |
| /24 | 255.255.255.0 | ~251 |
| /16 | 255.255.0.0 | ~65k |

**Smaller number after `/` = bigger network** (`/16` is larger than `/24`).

### Azure VNet Address Space Rules

- Private ranges commonly used: `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`
- VNet address space **cannot overlap** with peered VNet or on-prem if you route between them
- Plan **growth** — don't make VNet too small on day one

| Question | Answer |
| --- | --- |
| What does 10.0.0.0/16 mean? | Network starts at 10.0.0.0; first 16 bits are network → subnets like 10.0.1.0/24 fit inside |
| Why learn CIDR for Azure? | Every subnet, NSG rule, and peering design starts with correct IP planning |

---

<a id="topic-3"></a>

## 3. CIDR Notation With Examples

**Playlist — Part 3:** CIDR Notation Explained With Examples | Part-3

### What to Learn

- Split a VNet into subnets using CIDR math
- Avoid overlapping subnets
- Choose subnet size for VMs, App Service integration, gateways

### Example: Split `10.0.0.0/16`

```text
VNet:     10.0.0.0/16        (65,536 addresses conceptual)
Subnet A: 10.0.1.0/24        → 10.0.1.0 – 10.0.1.255  (web tier)
Subnet B: 10.0.2.0/24        → data tier
Subnet C: 10.0.3.0/24        → integration / gateway
```

### Azure Subnet Reserved IPs (first 4 + last 1)

In each subnet Azure reserves:

| Address | Purpose |
| --- | --- |
| x.x.x.0 | Network address |
| x.x.x.1 | Default gateway |
| x.x.x.2, x.x.x.3 | Azure DNS |
| x.x.x.255 (last) | Broadcast (reserved) |

So a `/24` does **not** give you 254 usable VM IPs — plan **~251** usable.

### Practice Scenarios

| Scenario | Suggested subnet |
| --- | --- |
| Small dev VNet with 2–3 VMs | /27 or /28 per subnet (watch Azure minimums) |
| Production web + DB tiers | /24 each for headroom |
| Application Gateway dedicated subnet | `/24` or larger; **only** App Gateway allowed in that subnet |

| Question | Answer |
| --- | --- |
| Can two subnets overlap in one VNet? | **No** — must be disjoint ranges inside VNet space |
| Minimum subnet size? | Azure often requires `/29` or larger depending on service — check docs for App Gateway, AKS, etc. |

---

<a id="topic-4"></a>

## 4. Azure VNet & Subnet — Step-by-Step

**Playlist — Part 4:** Azure VNet & Subnet Tutorial: Step-by-Step Demo | Part-4

### What to Learn

- Create VNet in Portal
- Add subnets with meaningful names
- Associate region and resource group
- Prepare for VMs and NSGs

### Typical Portal Flow

```text
1. Create resource → Virtual network
2. Basics: name, region, RG
3. IP Addresses tab:
   - IPv4 address space: 10.0.0.0/16
   - Add subnet: snet-web (10.0.1.0/24)
   - Add subnet: snet-data (10.0.2.0/24)
4. Review + create
```

### Naming Conventions (Interview + Production)

| Resource | Example name |
| --- | --- |
| VNet | `vnet-ecommerce-prod-eastus` |
| Subnet | `snet-web`, `snet-api`, `snet-pe` |

### After VNet Exists

- Deploy **NIC** of VM into chosen subnet
- Attach **NSG** to subnet or NIC
- Later: **VNet integration** for App Service, **Private Endpoints** in dedicated subnet

**Must-know points:**
- Region of VNet = region where subnets' resources should live (same region for low latency)
- You can add address space and subnets later — but **shrinking** or changing overlapping peered ranges is painful

---

<a id="topic-5"></a>

## 5. Create Your First Azure VM — Setup, Networking & Pricing

**Playlist — Part 5:** Create Your First Azure VM: Setup, Networking & Pricing | Part-5

### What to Learn

- VM size (SKU), OS disk, image (Windows Server)
- NIC, subnet, public IP choices
- Cost drivers: compute, disk, public IP, bandwidth

### VM Networking Components

```text
VM
└── NIC (network interface)
    ├── Connected to subnet (e.g. snet-web)
    ├── Private IP (dynamic or static)
    └── Optional Public IP resource
```

### Public IP SKU (Important)

| SKU | Behavior |
| --- | --- |
| **Basic** | Legacy — no zone redundancy, different SLAs |
| **Standard** | Recommended — static, zone-aware options, tied to allocation method |

### Pricing Awareness

| Component | Billing note |
| --- | --- |
| VM compute | Per hour — size matters (B-series dev vs D-series prod) |
| Managed disks | Premium SSD vs Standard |
| Public IP | Charged when allocated |
| Egress | Outbound data transfer costs |

| Question | Answer |
| --- | --- |
| Best practice for prod web VM public IP? | Prefer **no direct public IP** — use Application Gateway or LB in front |
| NIC in which subnet? | Usually app/web subnet based on tier design |

---

<a id="topic-6"></a>

## 6. Public IP vs Private IP — Why Block Public Access?

**Playlist — Part 6:** Public IP vs Private IP in Azure: Why Block Public Access? | Part-6

### Private IP

- Address **inside VNet subnet** — reachable within VNet, peered VNets, or hybrid routes
- **Common:** VM default private IP — e.g. `10.0.1.4`

### Public IP

- Internet-routable address on Azure edge
- Maps to VM NIC, Load Balancer, Application Gateway, NAT Gateway, etc.

### Why Block Direct Public Access to VMs

| Risk | Explanation |
| --- | --- |
| Larger attack surface | RDP/WinRM/HTTP exposed to internet |
| No centralized WAF | Bots scan open ports constantly |
| Harder compliance | Auditors prefer private-only workloads |

### Secure Pattern

```text
Internet
  → Application Gateway (public IP)
    → Backend pool (VM **private** IPs only)
```

Or: App Service with **private endpoint** — no public `*.azurewebsites.net` needed for internal users.

| Question | Answer |
| --- | --- |
| Can VM work without public IP? | Yes — if you use Bastion, VPN, or private access path |
| Private IP static vs dynamic? | Use **static** private IP for predictable backend pools |

---

<a id="topic-7"></a>

## 7. IIS & .NET 8 Hosting Bundle on Azure VM

**Playlist — Part 7:** Install IIS and .NET 8 Hosting Bundle in Azure VM | Part-7

### What to Learn

- Enable IIS on Windows Server VM
- Install **ASP.NET Core Hosting Bundle** (.NET runtime + IIS module)
- Why hosting bundle is required for Kestrel + IIS (out-of-process / in-process)

### Steps (Conceptual)

```text
1. Server Manager → Add Roles → Web Server (IIS)
2. Download ".NET 8.0 Hosting Bundle" from Microsoft
3. Install bundle → restart IIS (iisreset)
4. Confirm AspNetCore Module V2 in IIS modules
```

### IIS + ASP.NET Core

| Mode | Description |
| --- | --- |
| **Out-of-process** (common) | IIS reverse-proxies to Kestrel on localhost port |
| **In-process** | App runs inside IIS worker process — lower latency |

### VM Checklist for .NET Web

- Open **NSG** only for ports you need (443 from App Gateway subnet, not whole internet)
- Deploy published folder to `C:\inetpub\...` or custom site path
- Set **Application Pool** — No Managed Code for ASP.NET Core

> **Interview link:** VM = you patch OS, IIS, and runtime — vs App Service managed platform.

---

<a id="topic-8"></a>

## 8. Host a Web App on Azure VM

**Playlist — Part 8:** Host a Web App in Azure VM: Step-by-Step Guide | Part-8

### What to Learn

- Publish ASP.NET Core from Visual Studio / `dotnet publish`
- Configure IIS site and bindings
- Test via private IP vs public IP

### Deploy Flow

```text
dotnet publish -c Release -o ./publish
  → Copy to VM (RDP, zip, CI/CD)
    → Create IIS website pointing to publish folder
      → Binding: HTTP/HTTPS on port 80/443
```

### Bindings

| Binding | Use |
| --- | --- |
| `http` :80 | Dev/test only |
| `https` :443 + certificate | Production — cert from Key Vault or PEM on VM |

### Health Check

- Browse `http://<private-ip>` from jump box in same VNet
- From internet only after **controlled** exposure (NSG + Gateway)

---

<a id="topic-9"></a>

## 9. Security Risks When Hosting Web Apps in Azure VM

**Playlist — Part 9:** Security Risks When Hosting Web Apps in Azure VM | Part-9

### Common Risks

| Risk | Mitigation |
| --- | --- |
| Open RDP (3389) to world | Use **Azure Bastion**, VPN, or JIT access |
| Weak NSG (allow `*` inbound) | Least privilege — source = App Gateway subnet or corporate IP |
| Unpatched OS / IIS | Automation, VMSS, or move to PaaS |
| Secrets on disk | Key Vault, managed identity |
| No WAF | Application Gateway WAF in front |
| DDoS | Azure DDoS Protection (Network Protection) |

### Defense in Depth for VM Web

```text
Perimeter: App Gateway + WAF
Network:   NSG on subnet + NSG on NIC
Host:      OS updates, antivirus, no local admin
App:       HTTPS, auth, secure cookies
Data:      Encrypt SQL connection, Private Endpoint to DB
```

| Question | Answer |
| --- | --- |
| Is VM bad for web? | Not bad — but **you** own security ops; PaaS shifts burden to Azure |
| First fix for public VM? | Remove public IP; force traffic through controlled entry |

---

<a id="topic-10"></a>

## 10. TCP/IP, Ports & IP Addresses for Developers

**Playlist — Part 10:** TCP/IP, Ports & IP Addresses Explained for Developers | Part-10

### Layers (Developer View)

| Layer | Example |
| --- | --- |
| Application | HTTP, HTTPS, SQL (1433) |
| Transport | **TCP** (reliable), **UDP** (fast, loss tolerant) |
| Network | IP addressing, routing |
| Link | Ethernet / NIC in datacenter |

### Ports You See in Azure .NET Work

| Port | Service |
| --- | --- |
| 80 / 443 | HTTP / HTTPS web |
| 1433 | SQL Server |
| 5671 / 5672 | AMQP (Service Bus) |
| 6380 | Redis SSL |

### TCP Connection Flow (Simplified)

```text
Client (browser) → SYN → Server :443
                ← SYN-ACK ←
                → ACK →
HTTP request/response...
```

### Why It Matters for NSG Rules

- NSG filters on **protocol** (TCP/UDP), **port**, **source/destination IP**
- "Allow 443 from App Gateway subnet" = allow **TCP** destination port **443**

| Question | Answer |
| --- | --- |
| Stateful NSG? | Return traffic for allowed inbound is typically permitted automatically |
| Outbound default on subnet? | Often allow — but lock down in regulated environments |

---

<a id="topic-11"></a>

## 11. Azure Network Security Group (NSG)

**Playlist — Part 11:** Azure Network Security Group (NSG) Explained with Demo | Part-11

### What Is an NSG?

An **NSG** is a **firewall rule list** for **Layer 3/Layer 4** traffic — applied to a **subnet** or **network interface (NIC)**.

### Rule Properties

| Field | Meaning |
| --- | --- |
| **Priority** | 100–4096 — **lower number wins** first |
| **Source / Destination** | IP, CIDR, service tag, ASG |
| **Port** | e.g. 443, 1433, * |
| **Protocol** | TCP, UDP, Any |
| **Action** | Allow or Deny |

### Example Rules for Web VM

| Priority | Name | Source | Dest | Port | Action |
| --- | --- | --- | --- | --- | --- |
| 100 | Allow-HTTPS-From-AppGW | AppGW subnet | Any | 443 | Allow |
| 4096 | Deny-All-Inbound | * | * | * | Deny (implicit default) |

### Service Tags (Useful)

- `Internet`, `VirtualNetwork`, `AzureLoadBalancer`, `AppService.WestEurope` (region-specific)

> **One-liner:** NSG = stateful L4 firewall rules on subnet or NIC.

---

<a id="topic-12"></a>

## 12. NSG on Subnet vs Network Interface (NIC)

**Playlist — Part 12:** Azure NSG: Subnet vs Network Interface (NIC) Explained | Part-12

### Two Attachment Points

```text
Subnet snet-web ── NSG-A (applies to ALL NICs in subnet)
    ├── VM1 NIC ── NSG-B (optional, per VM)
    └── VM2 NIC
```

### Evaluation Order

Traffic is filtered by **both**:

1. **Subnet NSG** rules
2. **NIC NSG** rules

Effective result = **most restrictive** combination (both must allow for traffic to flow).

| Attach to subnet when | Attach to NIC when |
| --- | --- |
| Same rules for all VMs in tier | One VM needs exception (e.g. admin box) |
| Simpler operations | Fine-grained per-machine policy |

### Demo Insight from Playlist

- Compare blocking port on **subnet NSG** vs **NIC NSG**
- For identical rules on both — understand **duplication** doesn't add "double security" — it's **intersection**

| Question | Answer |
| --- | --- |
| NSG vs Azure Firewall? | NSG = distributed simple rules; Firewall = central hub, FQDN, threat intel |
| Default rules? | Azure includes default allow/deny rules you can't delete — only override with higher priority custom rules |

---

<a id="topic-13"></a>

## 13. Azure App Service — Create & Deploy First Web App

**Playlist — Part 13:** Azure App Service: Create & Deploy Your First Web App | Part-13

### What to Learn

- App Service Plan + Web App resource
- Deploy ASP.NET Core (Visual Studio, ZIP, GitHub Actions)
- Default public URL `*.azurewebsites.net`

### Components

```text
App Service Plan (compute SKU: B1, P1v3, etc.)
└── Web App (myapi.azurewebsites.net)
    └── Runs your .NET app — no IIS management on your side
```

### Quick Compare to VM

| | VM + IIS | App Service |
| --- | --- | --- |
| OS patching | You | Azure |
| Scale out | Manual / VMSS | Built-in scale |
| SSH/RDP to box | Yes | No direct OS access |

### Networking Preview (Later Videos)

- Start with **public** app
- Then restrict with **access restrictions**, **service endpoints**, **private endpoints**

---

<a id="topic-14"></a>

## 14. Azure VM vs App Service for Web Hosting

**Playlist — Part 14:** Azure VM vs Azure App Service for Web Hosting: Key Differences | Part-14

### Decision Matrix

| Factor | Choose VM | Choose App Service |
| --- | --- | --- |
| Full OS / GAC / COM | Yes | No |
| Fastest time to market for standard web API | No | Yes |
| Legacy .NET Framework needing IIS tweaks | Often VM | Or App Service Windows |
| Cost at small scale | Often higher (always-on VM) | Free/Shared/B tiers for dev |
| Control of network stack | Maximum | VNet integration + PE |
| SSL / deployment slots | Manual / ARM | Built-in slots (Standard+) |

### Hybrid Real World

- **Public APIs** → App Service + Application Gateway + WAF
- **Lift-and-shift monolith** → VM until refactored
- **Internal line-of-business** → App Service + Private Endpoint only

| Question | Answer |
| --- | --- |
| Can App Service run containers? | Yes — Web App for Containers |
| Interview sound bite? | "App Service for PaaS velocity; VM when I need OS-level control or odd dependencies." |

---

<a id="topic-15"></a>

## 15. Service Endpoint vs Private Endpoint

**Playlist — Part 15:** Service Endpoint vs Private Endpoint in Azure Explained | Part-15

### Service Endpoint

- Keeps traffic to PaaS on **Azure backbone** from your **VNet subnet**
- PaaS still has **public** endpoint — you **restrict** which VNet subnets may connect
- **No private IP** on your VNet for the service

```text
VM in subnet → (service endpoint route) → Azure SQL public endpoint
Firewall: allow only my VNet subnet
```

### Private Endpoint

- Creates **private IP** in your subnet for the PaaS resource
- Traffic stays **private** — DNS resolves to `10.x.x.x` in VNet
- Often paired with **disable public network access**

```text
VM → private IP 10.0.2.5 → Azure SQL via Private Link
```

### Comparison

| | Service Endpoint | Private Endpoint |
| --- | --- | --- |
| Private IP in your VNet | No | **Yes** |
| Blocks public path entirely | No (by itself) | Yes (with setting) |
| DNS | Public FQDN | Private DNS zone integration |
| Cost | No hourly PE charge | Private Endpoint billing |
| Typical interview pick | Simpler, cheaper | **Zero trust**, strongest isolation |

---

<a id="topic-16"></a>

## 16. What Is Application Gateway & Why Use It?

**Playlist — Part 16:** What is Azure Application Gateway & Why Use It? | Part-16

### What It Is

**Azure Application Gateway** is a **Layer 7 (HTTP/HTTPS) load balancer** with optional **WAF** — terminates SSL, routes by URL/path, cookie affinity, health probes.

### Why Not Expose VMs Directly?

| Feature | Benefit |
| --- | --- |
| Single public entry | Hide backend private IPs |
| SSL termination | Cert on gateway — HTTP to backends OK inside VNet |
| Path-based routing | `/api/*` → API pool, `/*` → web pool |
| WAF | OWASP protection |
| Autoscaling | Gateway capacity units |

```text
Internet → App Gateway (public) → Backend pool (VM or App Service private IPs)
```

### vs Azure Load Balancer

| | Load Balancer | Application Gateway |
| --- | --- | --- |
| OSI layer | L4 | **L7** |
| HTTP routing | No | Yes |
| WAF | No (use separate) | Optional integrated |

---

<a id="topic-17"></a>

## 17. How to Configure Application Gateway

**Playlist — Part 17:** How to Configure Azure Application Gateway: Complete Guide | Part-17

### Core Components

```text
Application Gateway
├── Frontend IP (public and/or private)
├── Listeners (port + protocol + host name)
├── SSL certificates
├── Backend pools (VM IPs, App Service FQDN, etc.)
├── HTTP settings (port, protocol, cookie affinity, probe)
├── Routing rules (listener → backend)
└── Health probes
```

### Configuration Order

1. **Dedicated subnet** `snet-appgw` (required)
2. Create **Application Gateway** resource
3. **Backend pool** — add VM private IPs or App Service
4. **Health probe** — `/health` endpoint in your ASP.NET app
5. **HTTP settings** — HTTPS to backend or HTTP inside trusted VNet
6. **Listener** — 443 with cert
7. **Rule** — attach listener to pool via settings

### SKU Notes

- **WAF_v2** — autoscaling, zone redundancy options
- Capacity = **capacity units** or autoscale min/max

| Question | Answer |
| --- | --- |
| Dedicated subnet why? | Gateway instances inject into subnet; only App Gateway allowed |
| Backend HTTP OK? | Common inside VNet after TLS terminated at gateway |

---

<a id="topic-18"></a>

## 18. Configure Application Gateway with App Service

**Playlist — Part 18:** Configure Azure Application Gateway with App Service | Part-18

### Integration Patterns

| Pattern | Backend target |
| --- | --- |
| Public App Service | App Service FQDN in backend pool |
| Internal only | App Service with **private endpoint** + AppGW in same/peered VNet |

### App Service as Backend

- Backend pool type: **App Services** or IP/FQDN
- Enable **health probe** to App Service root or health path
- Consider **access restrictions** — allow only Application Gateway subnet / public IP

### SSL

- Client TLS ends at App Gateway
- Re-encrypt to App Service (end-to-end SSL) or HTTP to backend depending on compliance

### Typical .NET Flow

```text
User HTTPS → AppGW (cert: www.contoso.com)
           → App Service (myapp.azurewebsites.net or private IP via PE)
           → ASP.NET Core app
```

**Must-know:** Custom domain and certificate binding often on **App Gateway** for single public entry.

---

<a id="topic-19"></a>

## 19. Service Endpoints for App Service — Restrict Access

**Playlist — Part 19:** Azure Service Endpoints for App Service: Restrict Access | Part-19

### Goal

Limit who can call your App Service so it is not open to entire internet — while still using platform features.

### Tools on App Service

| Feature | Purpose |
| --- | --- |
| **Access restrictions** | Allow/deny by IP, subnet, service tag |
| **VNet integration** | Outbound from app into VNet |
| **Service endpoints** on subnet | Route to Azure services |

### Restrict to VNet / Subnet

```text
App Service access restrictions:
  Allow: subnet 10.0.1.0/24 (where App Gateway lives)
  Deny:  default internet
```

### With Service Endpoint (Storage/SQL)

- Enable service endpoint on integration subnet for **outbound** calls to SQL/Storage on backbone

| Question | Answer |
| --- | --- |
| Service endpoint on App Service ingress? | Ingress restriction is usually **access restrictions**, not classic service endpoint |
| 403 after lockdown? | Caller IP not in allow list — common when testing from home without VPN |

---

<a id="topic-20"></a>

## 20. Private Endpoint Demo — Secure Azure App Service

**Playlist — Part 20:** Azure Private Endpoint Demo: Secure Azure App Service | Part-20

### Steps (Conceptual)

1. Create **subnet** for private endpoints (e.g. `snet-pe`)
2. Create **Private Endpoint** for App Service → gets IP like `10.0.4.8`
3. **Private DNS zone** `privatelink.azurewebsites.net` linked to VNet
4. Disable **public network access** on App Service (when ready)
5. Users on VNet resolve `myapp.azurewebsites.net` → **private IP**

```text
Developer on corp VNet → DNS → 10.0.4.8 → App Service (no public internet)
```

### Why for .NET Teams

- Internal APIs consumed only by apps in same VNet
- Compliance: no public surface
- Works with **Application Gateway** private frontend + PE backends

| Question | Answer |
| --- | --- |
| Private Endpoint vs VNet integration? | **Integration** = app outbound into VNet; **PE** = inbound private access **to** the app (or PaaS) |
| DNS critical? | Yes — without private DNS zone, name still resolves to public |

---

<a id="topic-21"></a>

## 21. Application Gateway for VM Web Apps

**Playlist — Part 21:** Configure Azure Application Gateway for VM Web Apps | Part-21

### Architecture

```text
Internet
  → App Gateway (subnet snet-appgw)
    → Backend pool: VM1 10.0.1.4:443, VM2 10.0.1.5:443
      → NSG allows ONLY App Gateway subnet → VM:443
```

### Backend Pool Configuration

- Target type: **IP address or FQDN**
- Add **private IPs** of IIS VMs
- Health probe: HTTP 200 from `/` or `/health`

### NSG Coordination

| Rule on VM subnet |
| --- |
| Allow inbound 443 **from** `snet-appgw` |
| Deny inbound 443 from Internet |

### Session Affinity

- **Cookie-based affinity** on HTTP settings if sticky sessions needed (avoid if stateless APIs)

---

<a id="topic-22"></a>

## 22. Application Gateway WAF — Protect Web Apps

**Playlist — Part 22:** Azure Application Gateway WAF Demo: Protect Web Apps | Part-22

### Web Application Firewall

**WAF** inspects HTTP requests for attacks: SQL injection, XSS, file inclusion, scanners, bots.

### Modes

| Mode | Behavior |
| --- | --- |
| **Detection** | Log only — learn false positives |
| **Prevention** | Block matching requests |

### Rule Sets

- **OWASP Core Rule Set** (3.2, 3.1)
- **Microsoft Bot Manager**
- Custom rules (block IP, geo, rate limit style rules on WAF_v2)

### With ASP.NET Core

- WAF is **not** replacement for secure coding — defense in depth
- Tune exclusions for false positives (e.g. rich JSON payloads)

| Question | Answer |
| --- | --- |
| WAF on App Gateway vs Front Door? | AppGW = regional; Front Door = global edge |
| Typical rollout? | Detection → tune → Prevention |

---

<a id="topic-23"></a>

## 23. VNet Peering — Connect Virtual Networks

**Playlist — Part 23:** Azure VNet Peering Step-by-Step Demo | Connect VNets | Part-23

### What Is VNet Peering?

**Peering** connects two VNets so resources communicate over **Microsoft backbone** — low latency, no public internet.

```text
VNet-A (10.0.0.0/16)  ←→  VNet-B (10.1.0.0/16)
   VM 10.0.1.4  ──────────→  VM 10.1.1.10
```

### Types

| Type | Scope |
| --- | --- |
| **Regional** | Same region |
| **Global** | Cross-region peering |

### Requirements

- **Non-overlapping** address spaces
- Peering is **not transitive** — A↔B and B↔C does **not** let A talk to C unless you peer A↔C or use hub firewall

### Gateway Transit

- Hub VNet with VPN Gateway can allow spoke VNets to use gateway via **gateway transit** option

| Question | Answer |
| --- | --- |
| Peering vs VPN between VNets? | Peering for Azure VNet-to-VNet; VPN for hybrid on-prem |
| NSG still applies? | **Yes** — peering does not bypass NSGs |

---

<a id="topic-24"></a>

## 24. Network Architecture Design to Secure Web Apps

**Playlist — Part 24:** Azure Network Architecture Design To Secure Web Apps | Part-24

### Reference Architecture (Hub-Spoke Style)

```text
                    [ Internet ]
                         |
              +-------- App Gateway + WAF --------+
              |         (Hub or spoke VNet)        |
              +------------------+----------------+
                                 |
              +------------------v----------------+
              |  Spoke: App tier (App Service PE)  |
              +------------------+----------------+
                                 |
              +------------------v----------------+
              |  Spoke: Data (SQL Private Endpoint)  |
              +-------------------------------------+
```

### Design Principles

| Principle | Implementation |
| --- | --- |
| Zero trust | No public IPs on app/data tiers |
| Segmentation | Subnets per tier + NSGs |
| Central ingress | Single WAF entry |
| Private PaaS | Private Endpoints + private DNS |
| Observability | NSG flow logs, App Gateway logs, App Insights |

### .NET Workload Mapping

| Tier | Azure choice |
| --- | --- |
| Public API | App Service behind AppGW |
| Internal microservice | AKS or App Service + PE |
| SQL | Azure SQL + Private Endpoint |
| Secrets | Key Vault + PE |

| Question | Answer |
| --- | --- |
| Hub-spoke vs single VNet? | Hub for shared security (Firewall, VPN); spokes per team/env |
| One sentence for interview? | "Public edge at WAF, private backends, Private Link to data, NSGs deny lateral movement." |

---

<a id="topic-25"></a>

## 25. Azure DDoS Protection

**Playlist — Part 25:** Azure DDoS Protection Explained & How to Configure | Part-25

### What Is DDoS?

**Distributed Denial of Service** — flood of traffic intended to exhaust bandwidth or app capacity.

### Azure Offerings

| Tier | Scope |
| --- | --- |
| **DDoS infrastructure protection** | Basic — automatic for Azure public IPs at platform level |
| **DDoS Network Protection** | Standard — enhanced mitigation, telemetry, cost guarantee, tuned policies |

### What to Protect

- Public IPs on **Application Gateway**, **Load Balancer**, **VM** (if any public entry)
- Associate **DDoS protection plan** with VNet

### Mitigation Flow

```text
Attack traffic → Azure edge scrubbing → legitimate traffic forwarded → your public IP
```

### With Your .NET App

- DDoS protects **network** — still need WAF for HTTP layer attacks
- Combine: **DDoS Standard + WAF + rate limiting** in app/API Management

| Question | Answer |
| --- | --- |
| DDoS vs WAF? | DDoS = volume/flood; WAF = malicious HTTP payloads |
| Always enable Standard? | Recommended for production internet-facing VNets with public IPs |

---

## Playlist Summary

| Part | Video title (playlist order) |
| --- | --- |
| 1 | Why Use Azure Virtual Network |
| 2 | CIDR Notation & IP Addressing Explained for Azure |
| 3 | CIDR Notation Explained With Examples |
| 4 | Azure VNet & Subnet Tutorial: Step-by-Step Demo |
| 5 | Create Your First Azure VM: Setup, Networking & Pricing |
| 6 | Public IP vs Private IP in Azure: Why Block Public Access? |
| 7 | Install IIS and .NET 8 Hosting Bundle in Azure VM |
| 8 | Host a Web App in Azure VM: Step-by-Step Guide |
| 9 | Security Risks When Hosting Web Apps in Azure VM |
| 10 | TCP/IP, Ports & IP Addresses Explained for Developers |
| 11 | Azure Network Security Group (NSG) Explained with Demo |
| 12 | Azure NSG: Subnet vs Network Interface (NIC) Explained |
| 13 | Azure App Service: Create & Deploy Your First Web App |
| 14 | Azure VM vs Azure App Service for Web Hosting: Key Differences |
| 15 | Service Endpoint vs Private Endpoint in Azure Explained |
| 16 | What is Azure Application Gateway & Why Use It? |
| 17 | How to Configure Azure Application Gateway: Complete Guide |
| 18 | Configure Azure Application Gateway with App Service |
| 19 | Azure Service Endpoints for App Service: Restrict Access |
| 20 | Azure Private Endpoint Demo: Secure Azure App Service |
| 21 | Configure Azure Application Gateway for VM Web Apps |
| 22 | Azure Application Gateway WAF Demo: Protect Web Apps |
| 23 | Azure VNet Peering Step-by-Step Demo |
| 24 | Azure Network Architecture Design To Secure Web Apps |
| 25 | Azure DDoS Protection Explained & How to Configure |

**Source:** [Azure Networking Tutorial — Harshalkumar Jain](https://www.youtube.com/playlist?list=PLU1w_BFZFd2qKBBX-XXdLHeka4DrJXVjH)