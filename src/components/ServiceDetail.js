// src/components/ServiceDetail.jsx
import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Shield, Cloud, Lock, Zap } from "lucide-react";

const long = {
  firewall: `
Firewalls are the sentinels of the modern network—gatekeepers that stand between your trusted systems and the turbulent, untrusted expanse of the public internet. While many organizations treat them as simple “allow/deny” devices, the reality is that next-generation firewalling is a layered discipline spanning packet inspection, identity-aware policies, application control, and threat intelligence. Our Firewall Protection program is built to transform a static box into a living, learning control plane that evolves with your business and the threat landscape.

We start by mapping your environment: internet edges, branch links, SD-WAN overlays, VPN concentrators, partner connections, and cloud ingress/egress points. This blueprint clarifies where to enforce policy and how to segment trust. From there, we define a security model grounded in least privilege: only the traffic that must communicate does, and only the ports, protocols, and identities that are necessary are allowed. Everything else is denied or challenged. For many organizations, that single shift—moving from permissive to explicit—eliminates a vast swath of attack surface.

Configuration goes far beyond port 80 and 443. We enable deep packet inspection to peer into encrypted and application-layer traffic (respecting privacy and compliance constraints), detecting behaviors such as command-and-control beacons, data exfiltration patterns, and lateral-movement signatures. Our stacks integrate intrusion detection and prevention (IDS/IPS), DNS-layer filtering, and geo-IP controls to stop commodity threats before they escalate. With application awareness, your policies speak business: “Finance to SaaS-Billing over HTTPS with SAML-backed identity” replaces brittle IP allowlists.

Micro-segmentation is critical. Flat networks are feasts for threat actors—one compromised endpoint can ripple through an enterprise. We carve the network into security zones (user, server, DMZ, management, partners, OT/ICS) and enforce tightly scoped rules between them. In tandem, we implement jump-hosts and admin networks with MFA, greatly reducing the blast radius of compromised credentials. Where workloads run in the cloud, we complement perimeter firewalls with cloud-native network security groups, web application firewalls, and container ingress policies.

Visibility is power. We instrument your firewalls with real-time dashboards that show top talkers, denied flows, new applications, and anomalous spikes. Alerts are enriched with threat intel—malicious IPs, domain reputation, and indicators of compromise—so responders can prioritize with context. Our team continuously tunes noise out of your SIEM/SOAR pipelines, building guardrails that auto-isolate infected hosts, revoke risky tokens, and push emergency deny rules in seconds.

Resilience matters as much as prevention. We architect high-availability pairs, failover paths, and automated backups. Change control is versioned and testable; rollbacks are one click. Firmware is patched on a cadence aligned to your change windows, with regression checks to ensure traffic keeps flowing. For remote employees and contractors, we design VPN and ZTNA access that couples device posture (is it healthy?) with user identity (is it really them?) and session context (is this behavior normal?).

Finally, we operationalize. Policy review is not an annual checkbox—it’s a quarterly rhythm where we prune obsolete rules, validate intents with stakeholders, and incorporate new apps and partners. When your business launches a new service, the firewall adapts without creating hidden shadow IT. If a zero-day emerges, we translate advisories into immediate, targeted mitigations. This is living firewalling: preventative, observable, resilient, and relentlessly aligned to your risk.

The outcome is measurable: fewer incidents, faster investigations, a dramatically smaller attack surface, and a network posture that keeps pace with modern adversaries. Your perimeter doesn’t vanish in the cloud era—it multiplies. We make every perimeter an opportunity to enforce trust with precision.
`,

  cloud: `
Cloud security is not a product—it’s a choreography. Identities, workloads, data stores, services, containers, queues, and serverless functions are constantly being created, scaled, and retired. Our Cloud Security practice builds a control fabric that travels with your workloads across AWS, Azure, and GCP, ensuring the same rigor you expect on-prem applies everywhere your business runs.

We begin with identity, because in the cloud identity *is* the new perimeter. We implement least-privilege IAM with role-based and attribute-based access, short-lived credentials, and mandatory multi-factor authentication. Human and machine identities are separated; production and non-production boundaries are enforced; break-glass flows are audited and rare. We layer conditional access and continuous evaluation of device posture so risky sessions can be challenged or terminated automatically.

Configuration is destiny in the cloud. A single misconfigured S3 bucket or permissive security group is all it takes to trigger a breach headline. Our Cloud Security Posture Management (CSPM) continuously scans for drift against hardened baselines (CIS, NIST, vendor best practices). Findings are prioritized by exploitability and business impact; fixes can be auto-remediated via Infrastructure-as-Code pull requests, preventing the same issue from reappearing. Every control is codified—repeatable, testable, reviewable.

Data protection spans the full lifecycle. We enforce encryption at rest with KMS-managed keys, customer-managed keys for sensitive workloads, envelope encryption for granular control, and TLS 1.2+ for data in transit. Tokenization and field-level encryption protect PII/PHI in databases, while DLP policies monitor and prevent accidental sharing. Backups are encrypted, immutable, and tested for restore integrity—because an untested backup is a liability, not a control.

For applications, we stitch together WAFs, API gateways, and bot management to defeat injection, credential stuffing, and volumetric abuse. In container and serverless ecosystems, we scan images for vulnerabilities, sign and verify artifacts in the CI/CD pipeline, and enforce runtime policies that block anomalous syscalls and privilege escalation. With service mesh, we gain mutual TLS, fine-grained service policies, and golden-signal observability across microservices.

Threat detection in the cloud is about signal quality. We centralize logs (CloudTrail, Defender, Security Command Center, flow logs, audit logs) into a SIEM where detections are built around attacker TTPs rather than mere log anomalies. We correlate identity events, network flows, and control plane activity to catch novel attacks: impossible travel, API key abuse, stealthy crypto-mining, and data exfiltration over unusual protocols. SOAR playbooks automate the first minutes: quarantine instances, rotate keys, revoke OAuth grants, and notify the right humans.

Compliance does not have to slow you down. We map your controls to frameworks like ISO 27001, SOC 2, HIPAA, PCI-DSS, and GDPR, and we provide evidence packages that auditors love: diagrams, IaC snippets, policies, and system screenshots generated from source of truth. Most importantly, we tune controls to the spirit (risk reduction), not just the letter (checkboxes), so security accelerates releases rather than blocking them.

The destination is a cloud footprint that’s resilient by design: identities tightly scoped, configurations continuously corrected, data protected by default, and detections precise enough to act on. In short, elasticity without exposure—and speed without regret.
`,

  encryption: `
Encryption is the last line of defense and, when implemented well, the quiet hero of trust. If an attacker does everything “right”—phishes a user, gets a foothold, finds a database—encryption ensures the crown jewels remain unreadable. Our Data Encryption program makes confidentiality a default, not an aspiration, across endpoints, servers, clouds, backups, and pipelines.

We start by classifying data: public, internal, confidential, restricted. This informs which controls apply where and prevents over- or under-protecting assets. For data at rest, we deploy AES-256 with hardware acceleration where available, integrating with cloud KMS/HSMs for key creation, rotation, and destruction. Keys never live with the data; access is gated by policy, role, and strong authentication. For especially sensitive datasets, we use customer-managed keys and dual-control approvals so no single admin can decrypt alone.

In transit, we standardize on modern TLS configurations, disable legacy ciphers, enable perfect forward secrecy, and enforce HSTS to thwart downgrade attacks. Service-to-service communication in microservices is protected with mutual TLS and short-lived certificates issued by an internal CA. For email and messaging, we support S/MIME and PGP where appropriate, and we layer DLP to prevent accidental leakage.

Sometimes encryption alone is not enough. We complement it with tokenization, which replaces sensitive values (like PANs or SSNs) with non-sensitive tokens that keep applications functional while removing exposure. Format-preserving encryption helps legacy apps accept protected data without breaking schemas. For analytics, we apply field-level encryption and privacy-enhancing techniques—pseudonymization, differential privacy—so teams can learn from data without seeing identities.

Key management is where programs succeed or fail. We engineer KMS policies with strict separation of duties: the team that manages keys cannot read data; the team that manages data cannot manage keys. Keys are rotated automatically, scoped per environment, and retired on schedule. Access is logged to an immutable store, enabling forensics and compliance attestation. We routinely run recovery drills to ensure keys and encrypted backups can be restored under pressure.

Developer experience matters. If encryption is hard, it will be bypassed. We provide SDKs, reference architectures, and linting rules that make the secure path the easy path. In CI/CD, secrets never touch logs; they’re injected at runtime via secret managers with audit trails. Temporary credentials replace long-lived ones, and scanners catch accidental commits before code merges.

From a business view, strong encryption reduces breach impact and reporting obligations, wins customer trust, and opens doors in regulated markets. From a technical view, it’s the bulwark that turns a successful intrusion into a contained incident. With us, encryption is not sprinkled on top; it’s baked into the dough of your systems.
`,

  hacking: `
Ethical hacking is the discipline of learning your weaknesses the honest way—by hiring professionals to think like attackers and prove what’s possible in controlled conditions. Our Ethical Hacking Services combine penetration testing, adversary emulation, and red teaming to deliver more than a list of vulnerabilities: we deliver insight, impact, and a path to resilience.

We begin with scoping that mirrors real-world risk. For external tests, we enumerate your attack surface: domains, subdomains, cloud assets, exposed APIs, third-party integrations, and shadow IT. For internal tests, we simulate a compromised endpoint and attempt lateral movement, privilege escalation, and access to sensitive data. For application tests, we align to OWASP Top 10 and API Security Top 10, probing authentication, authorization, injection flaws, logic abuses, and deserialization traps.

Our methodology blends manual expertise with tooling. Automated scanners are useful for coverage; human creativity finds the business-logic flaws bots miss. We chain small issues into meaningful exploits: a verbose error message reveals a framework version; that version has a deserialization flaw; paired with weak S3 bucket policies, it becomes a pathway to source code; from there, credentials are harvested and CI/CD is abused to implant a backdoor. This is how attackers think—and how we test.

Reporting is designed for action. Executives get a narrative: what we achieved, how we did it, and what it would have cost in the real world. Engineers get reproducible steps, PoCs, affected assets, CVSS scoring, and prioritized, opinionated fixes. Where possible, we validate remediation and re-test, closing the loop. We also deliver threat models and hardening guides so you’re not just patching—you’re preventing classes of issues.

Red team engagements go further, measuring your detection and response as much as your controls. We coordinate with a small “white cell” to keep business risk near zero while we emulate a specific adversary’s TTPs. Can your SOC spot initial access? Do playbooks isolate endpoints fast enough? Are credentials over-privileged? The outcome is a maturity map and a backlog of high-leverage improvements.

Ethical hacking is not about embarrassment; it’s about empowerment. The safest time to discover a flaw is before an attacker does. With our team, you gain a partner who will probe, teach, and strengthen—turning the unknown unknowns into known, fixed, and verified.
`,
};

const services = [
  {
    id: 1,
    title: "Firewall Protection",
    icon: <Shield className="w-12 h-12 text-indigo-400" />,
    details: long.firewall,
  },
  {
    id: 2,
    title: "Cloud Security",
    icon: <Cloud className="w-12 h-12 text-indigo-400" />,
    details: long.cloud,
  },
  {
    id: 3,
    title: "Data Encryption",
    icon: <Lock className="w-12 h-12 text-indigo-400" />,
    details: long.encryption,
  },
  {
    id: 4,
    title: "Ethical Hacking Services",
    icon: <Zap className="w-12 h-12 text-indigo-400" />,
    details: long.hacking,
  },
];

const ServiceDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const service = services.find((s) => s.id === parseInt(id));

  if (!service) {
    return (
      <div className="bg-black text-white min-h-screen flex items-center justify-center">
        <h2 className="text-red-500 text-xl">Service Not Found</h2>
      </div>
    );
  }

  return (
    <div className="bg-black text-white min-h-screen py-10 sm:py-16 px-4 sm:px-6 lg:px-8 flex flex-col items-center">
      <motion.div
        initial={{ opacity: 0, y: 36 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="w-full max-w-4xl"
      >
        {/* Back Button - now at top-left */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-6"
        >
          <button
            onClick={() => navigate("/services")}
            className="px-5 py-2 bg-indigo-500 hover:bg-indigo-600 text-white font-medium rounded-lg shadow-md hover:shadow-indigo-500/40 transition-all duration-300"
          >
            Back to Services
          </button>
        </motion.div>

        {/* Icon */}
        <div className="flex justify-center mb-6">{service.icon}</div>

        {/* Title */}
        <motion.h1
          initial={{ scale: 0.92 }}
          animate={{ scale: 1 }}
          transition={{
            delay: 0.25,
            type: "spring",
            stiffness: 140,
            damping: 14,
          }}
          className="text-3xl md:text-4xl font-extrabold mb-4 text-center"
        >
          <span className="text-white">{service.title.split(" ")[0]} </span>
          <span className="text-indigo-400">
            {service.title.split(" ").slice(1).join(" ")}
          </span>
        </motion.h1>

        {/* Details */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.35, duration: 0.9 }}
          className="text-gray-300 text-base md:text-lg leading-relaxed text-justify whitespace-pre-line"
        >
          {service.details}
        </motion.p>
      </motion.div>
    </div>
  );
};

export default ServiceDetail;
