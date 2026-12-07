

// ponytail: single role, so the data lives here instead of a data/ module.
const roles = [
  {
    title: 'Information Technology Technician',
    org: 'Ameri-tide',
    type: 'Part-time · Hybrid',
    period: 'Aug 2026 to Present',
    location: 'Bellevue, WA',
    summary:
      'Advise on and implement network solutions that deliver reliable connectivity while keeping private financial information secure.',
    points: [
      'Segmented the network with VLANs and dedicated SSIDs so guests and unauthorized users cannot reach or intercept client financial data, and secured wireless access with WPA3-Enterprise authentication backed by RADIUS.',
      'Built Zapier workflows for AI email triage, consolidating multiple email providers into one centralized dashboard, plus a loan pipeline workflow tracking the assigned employee, last update, and current stage of every loan.',
      'Brought a commercial unit online end to end: worked up in the roof space to connect the building\'s existing coax from the unit to the electrical room, installed the ISP modem and router, and patched electrical-room Ethernet ports through to a switch serving the wired clients in a second room.',
      'Built an Ethernet link-tester utility to trace unlabeled wall outlets to their electrical-room ports, mapping every outlet to its port one by one.',
      'Built and launched the company website, ameri-tide.com (Astro on Vercel), with per-service Microsoft Bookings links, a Sanity CMS blog staff publish to, and a test gate that blocks failing deploys; moved the domain\'s DNS off the old host.',
      'Administer Microsoft Entra ID: users, licenses, groups and admin roles, with MFA enforced on staff sign-ins.',
      'Set up Microsoft Bookings with each staff member\'s calendar and availability so clients book meetings online.',
      'Administer Microsoft 365 for the firm, including a SharePoint site with a Loans list and Loan Files library for tracking loans.',
    ],
    tools: ['VLANs', 'WPA3-Enterprise', 'RADIUS', 'Structured cabling', 'Microsoft 365', 'Entra ID', 'MFA', 'Microsoft Bookings', 'SharePoint', 'Zapier', 'Astro', 'Vercel', 'Sanity CMS', 'DNS', 'Node.js'],
  },
]

export default function Experience() {
  return (
    <section id="experience" className="experience-band section">
      <div className="section-header">
        <h2 className="section-title">
          Experience

        </h2>
        <div className="rule" />
      </div>

      {roles.map((role) => (
        <div key={role.org}>
          <article className="xp-card">
            <div className="xp-head">
              <h3 className="xp-title">{role.title}</h3>
              <span className="xp-period">{role.period}</span>
            </div>
            <p className="xp-meta">
              {role.org} · {role.type} · {role.location}
            </p>
            <p className="xp-summary">{role.summary}</p>
            <ul className="xp-points">
              {role.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
            <ul className="xp-tools" aria-label="Tools used">
              {role.tools.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </article>
        </div>
      ))}
    </section>
  )
}
