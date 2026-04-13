const individualServices = [
  "PC provisioning and software setup",
  "Custom PC builds for home, office, and workstation use",
  "Home centralized WiFi setup",
  "CCTV setup and camera planning",
  "NAS setup for backup and file sharing",
  "Home network setup and optimization",
  "Home office and home lab guidance",
  "General IT business and technology advice for individuals",
]

const smbServices = [
  "ITSM, ITAM, and CMDB platform guidance",
  "Virtualization setup with Proxmox",
  "Kubernetes setup and hybrid infrastructure",
  "On-prem messaging and collaboration platforms",
  "VoIP and business communication systems",
  "PC provisioning and endpoint standardization",
  "Business network segmentation and centralized WiFi",
  "CCTV, NAS, storage, and backup planning",
  "IT business consulting and technology planning",
  "Suggestions for business improvement through IT",
]

const individualPricing = [
  { name: "PC Build Consultation", price: "Starts at ₱3,000" },
  { name: "Home Network Setup", price: "Starts at ₱5,000" },
  { name: "Centralized WiFi Setup", price: "Starts at ₱8,000" },
  { name: "CCTV Setup", price: "Starts at ₱8,000" },
  { name: "NAS Setup", price: "Starts at ₱10,000" },
  { name: "Home Office / Home Lab Setup", price: "Starts at ₱12,000" },
]

const smbPackages = [
  {
    name: "Basic",
    price: "₱15,000 – ₱30,000",
    desc: "Best for small businesses needing focused setup, troubleshooting, or consultation.",
    items: ["Initial assessment", "Basic implementation", "Documentation", "Remote guidance"],
  },
  {
    name: "Standard",
    price: "₱50,000 – ₱120,000",
    desc: "Ideal for SMBs that need complete setup, optimization, or migration work.",
    items: ["Full project implementation", "Security and network improvements", "Deployment support", "Post-setup validation"],
  },
  {
    name: "Enterprise",
    price: "₱150,000+",
    desc: "For complex business environments requiring advanced infrastructure, automation, and scaling.",
    items: ["Advanced architecture planning", "Hybrid infra and automation", "HA and resiliency guidance", "Operational handover"],
  },
]

const retainers = [
  {
    name: "Basic Support",
    price: "₱10,000 / month",
    items: ["Remote support", "Basic maintenance", "Health checks", "Advisory assistance"],
  },
  {
    name: "Standard Support",
    price: "₱25,000 / month",
    items: ["Monitoring review", "Patch and backup checks", "Incident assistance", "Optimization guidance"],
  },
  {
    name: "Premium Support",
    price: "₱50,000+ / month",
    items: ["Priority support", "Full environment guidance", "Incident response", "Continuous improvement planning"],
  },
]

export default function App() {
  return (
    <div>
      <nav className="navbar navbar-expand-lg navbar-dark sticky-top" style={{ backgroundColor: "rgba(11,18,32,0.95)", backdropFilter: "blur(8px)" }}>
        <div className="container py-2">
          <a className="navbar-brand fw-bold d-flex align-items-center gap-3" href="#top">
            <span className="icon-badge d-inline-flex align-items-center justify-content-center rounded-3 fw-bold">
              CAPN
            </span>
            <span>CAPN IT Consulting</span>
          </a>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mainNav">
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="mainNav">
            <ul className="navbar-nav ms-auto mb-2 mb-lg-0 align-items-lg-center gap-lg-2">
              <li className="nav-item"><a className="nav-link" href="#individual">Individuals</a></li>
              <li className="nav-item"><a className="nav-link" href="#smb">SMB / Manufacturing</a></li>
              <li className="nav-item"><a className="nav-link" href="#pricing">Pricing</a></li>
              <li className="nav-item"><a className="nav-link" href="#contact">Contact</a></li>
            </ul>
          </div>
        </div>
      </nav>

      <section id="top" className="hero-section py-5 py-lg-6">
        <div className="container py-5">
          <div className="row align-items-center g-4">
            <div className="col-lg-7">
              <span className="badge rounded-pill px-3 py-2 mb-3 brand-chip">
                CAPN IT Consulting
              </span>
              <h1 className="display-4 fw-bold mb-3">
                Reliable IT solutions for individuals, SMBs, and manufacturing businesses
              </h1>
              <p className="lead text-soft mb-4">
                Practical consulting for infrastructure, networks, business systems, home setups, and modernization projects designed to improve uptime, security, and efficiency.
              </p>
              <div className="d-flex flex-wrap gap-3">
                <a href="#individual" className="btn btn-info btn-lg fw-semibold text-dark">For Individuals</a>
                <a href="#smb" className="btn btn-outline-light btn-lg">For SMB / Manufacturing</a>
              </div>
            </div>

            <div className="col-lg-5">
              <div className="card border-0 shadow-lg text-light" style={{ backgroundColor: "rgba(17,24,39,0.92)", borderRadius: "1.5rem" }}>
                <div className="card-body p-4 p-lg-5">
                  <div className="d-flex align-items-center gap-3 mb-4">
                    <div className="logo-box rounded-4 d-flex align-items-center justify-content-center fw-bold">
                      CAPN
                    </div>
                    <div>
                      <h3 className="h4 mb-1">CAPN IT Consulting</h3>
                      <p className="mb-0 text-secondary">Infrastructure • Business IT • Home Tech</p>
                    </div>
                  </div>
                  <p className="mb-3"><strong className="text-info">Brand colors:</strong> Cyan, deep slate, and soft green accents for a clean modern technology identity.</p>
                  <p className="mb-4"><strong className="text-info">Best for:</strong> Individuals, offices, SMB operations, and small to medium manufacturing businesses.</p>
                  <div className="row g-3">
                    <div className="col-sm-6">
                      <a href="/proposal.pdf" className="btn w-100 text-light" style={{ backgroundColor: "rgba(13,202,240,0.12)", border: "1px solid rgba(13,202,240,0.35)" }}>
                        Download Proposal
                      </a>
                    </div>
                    <div className="col-sm-6">
                      <a href="/contract.pdf" className="btn w-100 text-light" style={{ backgroundColor: "rgba(25,135,84,0.12)", border: "1px solid rgba(25,135,84,0.35)" }}>
                        Download Contract
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-5">
        <div className="container">
          <div className="row g-4">
            {[
              ["Who I Serve", "Individuals, home users, startups, SMBs, and manufacturing businesses looking for practical and cost-conscious IT improvements."],
              ["What I Deliver", "Consulting, implementation guidance, setup support, modernization plans, and long-term operational improvements."],
              ["Why It Matters", "Less downtime, better security, stronger visibility, and smarter spending on technology and infrastructure."],
            ].map(([title, text]) => (
              <div className="col-md-4" key={title}>
                <div className="card h-100 border-0 shadow-sm text-light glass-card">
                  <div className="card-body p-4">
                    <h3 className="h5 fw-bold">{title}</h3>
                    <p className="mb-0 text-soft">{text}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="individual" className="py-5 section-border" style={{ backgroundColor: "#111827" }}>
        <div className="container py-lg-3">
          <div className="row g-4 align-items-start">
            <div className="col-lg-7">
              <span className="badge rounded-pill px-3 py-2 mb-3 brand-chip">Services for Individuals</span>
              <h2 className="fw-bold mb-3">Home, personal, and small office IT help</h2>
              <p className="mb-4 text-soft">
                For people who need reliable home tech, better connectivity, safer storage, cleaner setups, or practical guidance before spending on equipment.
              </p>
              <div className="row g-3">
                {individualServices.map((service) => (
                  <div className="col-md-6" key={service}>
                    <div className="card border-0 h-100 text-light soft-card">
                      <div className="card-body">{service}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="col-lg-5">
              <div className="card border-0 shadow-sm text-light glass-card">
                <div className="card-body p-4">
                  <h3 className="h4 fw-bold mb-4">Individual Pricing</h3>
                  <div className="vstack gap-3">
                    {individualPricing.map((service) => (
                      <div className="d-flex justify-content-between align-items-center rounded-4 p-3 soft-card" key={service.name}>
                        <span>{service.name}</span>
                        <strong className="text-info">{service.price}</strong>
                      </div>
                    ))}
                  </div>
                  <div className="alert mt-4 mb-0" style={{ backgroundColor: "#fff3cd", color: "#664d03", border: "none", borderRadius: "1rem" }}>
                    <strong>Important pricing note:</strong> Service fees only. Hardware, accessories, networking devices, cameras, storage devices, and software licenses are not yet included and will be quoted separately if needed.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="smb" className="py-5">
        <div className="container py-lg-3">
          <div className="row g-4 align-items-start">
            <div className="col-lg-7">
              <span className="badge rounded-pill px-3 py-2 mb-3" style={{ backgroundColor: "rgba(25,135,84,0.15)", color: "#8ee4af" }}>
                Services for SMB / Manufacturing
              </span>
              <h2 className="fw-bold mb-3">Business systems, infrastructure, and modernization support</h2>
              <p className="mb-4 text-soft">
                For growing businesses that need stronger operations, better infrastructure, modern collaboration tools, and IT planning aligned to business goals.
              </p>
              <div className="row g-3">
                {smbServices.map((service) => (
                  <div className="col-md-6" key={service}>
                    <div className="card border-0 h-100 text-light soft-card">
                      <div className="card-body">{service}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="col-lg-5">
              <div className="card border-0 shadow-sm text-light glass-card">
                <div className="card-body p-4">
                  <h3 className="h4 fw-bold mb-4">Example Architecture</h3>
                  <div className="arch-box p-4">
                    Internet<br />
                    └─ Firewall / Security Layer<br />
                    &nbsp;&nbsp;&nbsp;└─ Core Switch / VLAN Segmentation<br />
                    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;├─ Proxmox / Virtual Machines<br />
                    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;├─ NAS / Backup / Shared Storage<br />
                    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;├─ Messaging / VoIP / Business Apps<br />
                    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;├─ WiFi / CCTV / Endpoints<br />
                    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;└─ Monitoring / Reporting / Operations
                  </div>
                  <p className="mt-3 mb-0 text-soft">
                    Architecture is customized based on business size, production needs, budget, and future growth plans.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="pricing" className="py-5 section-border" style={{ backgroundColor: "#111827" }}>
        <div className="container py-lg-3">
          <div className="row mb-4">
            <div className="col-lg-8">
              <h2 className="fw-bold">Business Packages</h2>
              <p className="mb-0 text-soft">
                Flexible project pricing depending on your goals, environment complexity, and implementation scope.
              </p>
            </div>
          </div>
          <div className="row g-4">
            {smbPackages.map((pkg) => (
              <div className="col-lg-4" key={pkg.name}>
                <div className="card h-100 border-0 shadow-sm text-light glass-card">
                  <div className="card-body p-4">
                    <h3 className="h4 fw-bold">{pkg.name}</h3>
                    <div className="fs-3 fw-bold mb-3 text-info">{pkg.price}</div>
                    <p className="text-soft">{pkg.desc}</p>
                    <ul className="mb-0 ps-3">
                      {pkg.items.map((item) => (
                        <li className="mb-2" key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="alert mt-4 mb-0" style={{ backgroundColor: "#fff3cd", color: "#664d03", border: "none", borderRadius: "1rem" }}>
            <strong>Project pricing note:</strong> All listed prices are for professional services only. Hardware, software licenses, subscriptions, third-party services, and accessories are not yet included and will be quoted separately when required.
          </div>
        </div>
      </section>

      <section className="py-5">
        <div className="container py-lg-3">
          <div className="row g-4">
            <div className="col-lg-6">
              <div className="card h-100 border-0 shadow-sm text-light glass-card">
                <div className="card-body p-4">
                  <h2 className="h3 fw-bold mb-4">Monthly Support Packages</h2>
                  <div className="vstack gap-3">
                    {retainers.map((plan) => (
                      <div className="rounded-4 p-4 soft-card" key={plan.name}>
                        <div className="d-flex justify-content-between align-items-center gap-3 mb-3">
                          <h3 className="h5 fw-bold mb-0">{plan.name}</h3>
                          <span className="fw-bold" style={{ color: "#8ee4af" }}>{plan.price}</span>
                        </div>
                        <ul className="mb-0 ps-3">
                          {plan.items.map((item) => (
                            <li className="mb-2" key={item}>{item}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="card h-100 border-0 shadow-sm text-light glass-card">
                <div className="card-body p-4">
                  <h2 className="h3 fw-bold mb-4">ROI and Business Value</h2>
                  <p className="text-soft">
                    Reduce downtime, improve operational efficiency, and avoid costly outages with better planning, cleaner implementation, and stronger operational visibility.
                  </p>
                  <div className="alert" style={{ backgroundColor: "#d1e7dd", color: "#0f5132", border: "none", borderRadius: "1rem" }}>
                    <strong>Example ROI:</strong> If one hour of downtime costs ₱20,000 and improved systems help prevent 5 downtime incidents in a month, that can mean around ₱100,000 in avoided losses.
                  </div>
                  <ul className="mb-0 ps-3">
                    <li className="mb-2">Lower disruption risk</li>
                    <li className="mb-2">More efficient operations</li>
                    <li className="mb-2">Better visibility and control</li>
                    <li className="mb-2">Smarter technology investment decisions</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="py-5" style={{ backgroundColor: "#111827", borderTop: "1px solid rgba(255,255,255,0.08)" }}>
        <div className="container py-lg-3">
          <div className="row g-4 align-items-start">
            <div className="col-lg-5">
              <h2 className="fw-bold mb-3">Contact CAPN IT Consulting</h2>
              <p className="text-soft mb-4">
                Replace the sample details below with your actual business contact information before uploading to GitHub and deploying to Vercel.
              </p>
              <div className="card border-0 text-light contact-card">
                <div className="card-body p-4">
                  <div className="mb-3">
                    <small className="d-block" style={{ color: "#a5f3fc" }}>Business Name</small>
                    <strong>CAPN IT Consulting</strong>
                  </div>
                  <div className="mb-3">
                    <small className="d-block" style={{ color: "#a5f3fc" }}>Email</small>
                    <strong>yourname@capnitconsulting.com</strong>
                  </div>
                  <div className="mb-3">
                    <small className="d-block" style={{ color: "#a5f3fc" }}>Phone</small>
                    <strong>+63 9XX XXX XXXX</strong>
                  </div>
                  <div className="mb-3">
                    <small className="d-block" style={{ color: "#a5f3fc" }}>Facebook / Messenger</small>
                    <strong>facebook.com/capnitconsulting</strong>
                  </div>
                  <div>
                    <small className="d-block" style={{ color: "#a5f3fc" }}>Location</small>
                    <strong>Imus, Cavite, Philippines</strong>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-7">
              <div className="card border-0 shadow-sm text-light glass-card">
                <div className="card-body p-4 p-lg-5">
                  <h3 className="h4 fw-bold mb-3">Inquiry Form</h3>
                  <p className="text-soft mb-4">
                    This is a front-end form layout. Connect it later to Formspree, Basin, Getform, Resend, or your own backend before production use.
                  </p>
                  <form>
                    <div className="row g-3">
                      <div className="col-md-6">
                        <label className="form-label">Full Name</label>
                        <input className="form-control form-control-lg" placeholder="Your full name" />
                      </div>
                      <div className="col-md-6">
                        <label className="form-label">Email Address</label>
                        <input type="email" className="form-control form-control-lg" placeholder="you@example.com" />
                      </div>
                      <div className="col-12">
                        <label className="form-label">Client Type</label>
                        <select className="form-select form-select-lg">
                          <option>Individual</option>
                          <option>SMB</option>
                          <option>Manufacturing Business</option>
                        </select>
                      </div>
                      <div className="col-12">
                        <label className="form-label">What do you need help with?</label>
                        <textarea className="form-control" rows="6" placeholder="Tell us about your project, issue, or business requirement"></textarea>
                      </div>
                      <div className="col-12">
                        <button type="button" className="btn btn-info btn-lg w-100 fw-semibold text-dark">Send Inquiry</button>
                      </div>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
