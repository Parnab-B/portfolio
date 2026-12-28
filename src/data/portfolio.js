export const profile = {
  name: "Parnab Bhattacharya",
  initials: "PB",
  role: "Cybersecurity Analyst",
  headline: "Security-minded. Systems-focused.",
  summary:
    "A cybersecurity-focused Computer Science student interested in threat detection, network security, vulnerability assessment and building practical security solutions.",
  email: "parnabb750@gmail.com",
  formsubmitId: "32b19714d446ff82041dd23197b0b0fb",
  web3formsKey: "",
  phone: "+91-7501642864",
  linkedin: "https://www.linkedin.com/in/bhattacharyaparnab",
  github: "https://github.com/Parnab-B",
  cv: "/Parnab-Bhattacharya-CV.pdf",
  availability: "Available for opportunities",
  education: "B.Tech, Computer Science & Engineering",
  university: "Swami Vivekananda University",
  graduation: "2027",
};

export const skills = [
  { group: "SIEM & Monitoring", items: ["Splunk", "Wazuh", "Log Analysis", "Alert Triage", "Malicious IP Detection", "Incident Documentation"] },
  { group: "Network Security", items: ["Nmap", "Wireshark", "ARP Scan", "Port Scanning", "OS Fingerprinting", "Service Enumeration"] },
  { group: "Penetration Testing", items: ["Network Testing", "Web Application Testing", "Wireless Testing", "Vulnerability Assessment", "Static Source Review"] },
  { group: "Security Tools", items: ["Burp Suite", "Metasploit", "OWASP ZAP", "WAF Configuration"] },
  { group: "Web Security", items: ["SQL Injection", "XSS", "CSRF", "IDOR", "Authentication Testing", "Parameter Tampering"] },
  { group: "Programming & Platforms", items: ["Python", "C", "Bash", "Kali Linux", "Ubuntu", "Windows", "AWS EC2"] },
];

export const experiences = [
  {
    period: "Feb 2026 — Mar 2026",
    title: "Security Analyst Intern",
    organization: "LearningHub",
    kind: "Internship",
    description: [
      "Performed penetration testing and vulnerability scanning to identify security weaknesses.",
      "Assessed production systems and supported remediation activities to reduce the attack surface.",
    ],
    tags: ["Penetration Testing", "Vulnerability Scanning", "Security Assessment"],
    certificate: "",
    offerLetter: "/certification/Learning_Hub_Internship_Offer_Letter_Parnab_Bhattacharya.pdf",
    linkedin: "",
  },
  {
    period: "Apr 2026",
    title: "Cyber Security Virtual Experience Program",
    organization: "Deloitte · Forage",
    kind: "Virtual internship",
    description: [
      "Completed cyber threat analysis and security problem-solving simulations.",
      "Analyzed logs to identify malicious IP addresses based on activity patterns.",
    ],
    tags: ["Threat Analysis", "Log Analysis", "Malicious IP Detection"],
    certificate: "/certification/deloit_certification.pdf",
    linkedin: "https://lnkd.in/p/dkEhA8JS",
  },
  {
    period: "Feb 2024 — Mar 2024",
    title: "Penetration Tester",
    organization: "WsCubeTech",
    kind: "Training / internship",
    description: [
      "Conducted penetration testing and vulnerability scanning on tutorialsfreak.com using Nmap, Burp Suite and OSINT.",
      "Tested parameter handling, authentication and session management in web applications.",
    ],
    tags: ["Nmap", "Burp Suite", "OSINT", "Web Security"],
    certificate: "/certification/Parnab Bhattacharya  WsCube Tech - Internship_Certificates.pdf",
    linkedin: "https://lnkd.in/p/dUMWWA5i",
  },
];

export const projects = [
  {
    number: "01",
    title: "PhishGuard AI",
    category: "Cybersecurity · AI",
    description: "An AI-assisted phishing URL detection and malicious file analysis platform.",
    details: "A final-year project concept combining URL reputation checks and file inspection into a unified security workflow.",
    stack: ["React", "FastAPI", "Python", "PostgreSQL", "YARA", "ClamAV"],
    status: "Final-year project",
    href: "",
    docs: "/documentation/PhishGuard_AI.pdf",
    image: "/thumbnail/phishguard.png",
  },
  {
    number: "02",
    title: "Splunk Home Lab",
    category: "SIEM · Security Monitoring",
    description: "A SIEM lab for collecting and analysing security logs across Ubuntu and Windows 11.",
    details: "Configured Ubuntu as the Splunk manager and Windows 11 as a forwarder to collect and analyse endpoint logs.",
    stack: ["Splunk", "Ubuntu", "Windows 11", "Log Analysis"],
    status: "Hands-on lab",
    href: "",
    codeLabel: "View Picture",
    codeHref: "https://lnkd.in/p/du7khffe",
    docs: "/documentation/Splunk_SOC_Home_Lab.pdf",
    image: "/thumbnail/splunkhomelab.png",
  },
  {
    number: "03",
    title: "Advanced Network Scanning Tool",
    category: "Network Security · Automation",
    description: "A Bash and Nmap-based tool to identify open ports, service versions and running services.",
    details: "Automates repeatable network reconnaissance tasks and organises scan output for further assessment.",
    stack: ["Bash", "Nmap", "Reconnaissance", "Automation"],
    status: "Personal project",
    href: "https://github.com/Parnab-B/network_Scaning",
    docs: "/documentation/Nmap_Network_Scanner.pdf",
    image: "/thumbnail/Network Scanning Tool.png",
  },
  {
    number: "04",
    title: "Web Parameter Analysis Tool",
    category: "Web Security · Python",
    description: "A Python tool to extract GET/POST parameters and inspect reflection and validation behaviour.",
    details: "Produces structured output to support web application testing and penetration-test reporting.",
    stack: ["Python", "HTTP", "Web Testing", "Reporting"],
    status: "Personal project",
    href: "https://github.com/Parnab-B/parameter_tampering",
    docs: "/documentation/Web_Parameter_Analyzer.pdf",
    image: "/thumbnail/parameter analyzer.png",
  },
  {
    number: "05",
    title: "WASPA Pro",
    category: "Web Security · Cybersecurity",
    description: "A modular, evidence-driven web application security parameter analyzer and assessment platform.",
    details: "Supports authorized HTTP/HTTPS targets with SSRF-safe scope controls, multi-source discovery, differential probing, CVSS v4.0 scoring, and multi-format reporting.",
    stack: ["Python", "FastAPI", "React", "TypeScript", "Playwright"],
    status: "Personal project",
    href: "https://github.com/Parnab-B/WASPA-Pro",
    liveHref: "https://parnab-b.github.io/WASPA-Pro/",
    docs: "/documentation/WASPA_Pro.pdf",
    image: "/thumbnail/waspapro.png",
  },
];

export const education = [
  { period: "2023 — Present", qualification: "B.Tech · Computer Science & Engineering", institute: "Swami Vivekananda University", result: "" },
  { period: "2023", qualification: "Higher Secondary · WBCHSE", institute: "Pratappore High School", result: "" },
  { period: "2021", qualification: "Secondary · WBSE", institute: "Champadali High School", result: "" },
];

export const certifications = [
  {
    title: "Penetration Testing Course",
    issuer: "WsCubeTech",
    file: "/certification/Pentest_wscubetech.pdf",
    linkedin: "https://lnkd.in/p/dvZYCd5J",
  },
  {
    title: "Ethical Hacking Course",
    issuer: "Technophilia",
    file: "/certification/Parnab-Ethical-Hacking-Course-Course-Certificate-Technophilia-Skill-Development.pdf",
    linkedin: "https://www.linkedin.com/posts/bhattacharyaparnab_ethicalhacking-share-7255546544253280256-WMsl/?utm_source=share&utm_medium=member_desktop&rcm=ACoAAEN5QgsBb_Yyz_itfmZoUi8WNcpMSy2GL38",
  },
  {
    title: "Ethical Hacking Workshop",
    issuer: "Business Club of IIT Kharagpur",
    file: "/certification/Parnab-Ethical-Hacking-Workshop-Workshop-Certificate-Technophilia-Skill-Development.pdf",
    linkedin: "https://lnkd.in/p/dBvTCaAt",
  },
  {
    title: "IoT Workshop",
    issuer: "Business Club of IIT Kharagpur",
    file: "/certification/Parnab-Internet-of-Things-Workshop-Workshop-Certificate-Technophilia-Skill-Development.pdf",
    linkedin: "",
  },
  {
    title: "Python Programming Workshop",
    issuer: "Business Club of IIT Kharagpur",
    file: "/certification/Parnab-Python-Programming-Workshop-Workshop-Certificate-Technophilia-Skill-Development.pdf",
    linkedin: "https://lnkd.in/p/d9QQrFuU",
  },
  {
    title: "Python Programming",
    issuer: "Academy of Skill Development",
    file: "/certification/certificate of python.pdf",
    linkedin: "https://lnkd.in/p/dXE5wuMZ",
  },
];

export const momentAlbums = [
  {
    title: "Cloud Computing Presentation Day",
    location: "Swami Vivekananda University",
    linkedin: "https://lnkd.in/p/dRtVmaMa",
    photos: [
      {
        title: "Cloud Computing Presentation — 01",
        image: "/moment/image.png",
      },
      {
        title: "Cloud Computing Presentation — 02",
        image: "/moment/image copy.png",
      },
    ],
  },
  {
    title: "A Memorable Teaching Experience",
    location: "Cybersecurity Trainer at a College",
    linkedin: "https://lnkd.in/p/du-r_F8A",
    photos: [
      {
        title: "Cybersecurity Training Session — 01",
        image: "/moment/image copy 3.png",
      },
      {
        title: "Cybersecurity Training Session — 02",
        image: "/moment/image copy 2.png",
      },
    ],
  },
];

export const tryhackmeBadges = [
  {
    title: "Guided Pentest: Web",
    platform: "TryHackMe",
    href: "https://lnkd.in/p/dBjrDcKd",
  },
  {
    title: "Webbed Badge",
    platform: "TryHackMe",
    href: "https://tryhackme.com/dashboard?badge=parnab.hack:web-fund",
  },
  {
    title: "Competent in Linux",
    platform: "TryHackMe",
    href: "https://tryhackme.com/dashboard?badge=parnab.hack:terminaled",
  },
  {
    title: "Nmap Live Host Discovery",
    platform: "TryHackMe",
    href: "https://lnkd.in/p/d4HehPMA",
  },
  {
    title: "OWASP Top 10 2025: IAAA Failures",
    platform: "TryHackMe",
    href: "https://lnkd.in/p/dCKByQkF",
  },
  {
    title: "OWASP Top 10 2025: Insecure Data Handling",
    platform: "TryHackMe",
    href: "https://lnkd.in/p/dFKEcpEy",
  },
  {
    title: "SOC Simulator",
    platform: "TryHackMe",
    href: "https://tryhackme.com/soc-sim/public-summary/474b141b6d4dd4d0121d58e361b89c53d550d2132211c4cb312639ac6d2b14ed938376a4c4e174b627b9a740cf8a8893?utm_campaign=social_share&utm_medium=social&utm_content=soc-sim-run-share&utm_source=linkedin",
  },
];
