from datetime import datetime, timedelta, timezone


SEED_THREATS = [
    {
        "title": "Ransomware operators exploit public-facing VPN appliances in education sector",
        "source_name": "Open Security Bulletin",
        "source_type": "security_report",
        "url": "https://example.com/security/vpn-ransomware",
        "published_at": datetime.now(timezone.utc) - timedelta(hours=2),
        "region": "Australia",
        "content": (
            "A wave of ransomware intrusions is targeting universities through vulnerable VPN gateways. "
            "Investigators observed credential stuffing, rapid lateral movement, and data exfiltration "
            "before encryption. Indicators include CVE-2024-21412, IP 185.44.77.19, and domain "
            "auth-reset-support.net. Analysts attribute the campaign to Storm Atlas with ties to BlackTorch."
        ),
    },
    {
        "title": "Financial institutions warned of phishing kit abusing trusted cloud file shares",
        "source_name": "ThreatWire News",
        "source_type": "news",
        "url": "https://example.com/news/phishing-cloud-shares",
        "published_at": datetime.now(timezone.utc) - timedelta(hours=6),
        "region": "Global",
        "content": (
            "Banks across APAC and Europe reported phishing emails hosting credential capture pages on "
            "trusted cloud storage links. The kit rotates domains, spoofs MFA prompts, and targets Okta "
            "sessions. Observed indicators include domain secure-docs-login.io and hash "
            "d41d8cd98f00b204e9800998ecf8427e."
        ),
    },
    {
        "title": "Social chatter flags destructive wiper malware in critical infrastructure networks",
        "source_name": "X Stream Monitor",
        "source_type": "social_media",
        "url": "https://example.com/social/wiper-infra",
        "published_at": datetime.now(timezone.utc) - timedelta(hours=10),
        "region": "North America",
        "content": (
            "Multiple researchers are discussing a wiper dubbed FrostErase impacting energy providers. "
            "Posts reference OT disruption, ICS engineering workstations, and fast privilege escalation. "
            "Suggested defensive actions include isolating domain controllers and inspecting 91.240.118.12."
        ),
    },
    {
        "title": "Zero-day browser exploit chain delivers infostealer to remote workforce",
        "source_name": "Researcher Digest",
        "source_type": "security_report",
        "url": "https://example.com/report/browser-zero-day",
        "published_at": datetime.now(timezone.utc) - timedelta(days=1, hours=3),
        "region": "Global",
        "content": (
            "An exploit chain leveraging CVE-2025-1001 was used to deliver the SilentHarvest infostealer. "
            "The activity used malicious ad networks, credential theft, browser persistence, and exfiltration "
            "to command infrastructure at sync-checker.co. Retail and healthcare organizations are affected."
        ),
    },
    {
        "title": "Weekly advisory highlights supply-chain compromise in developer package registry",
        "source_name": "CERT Partner Feed",
        "source_type": "threat_feed",
        "url": "https://example.com/feed/package-registry",
        "published_at": datetime.now(timezone.utc) - timedelta(days=1, hours=8),
        "region": "Global",
        "content": (
            "A malicious package update inserted credential harvesting logic and outbound beacons into build "
            "pipelines. Observed tactics include persistence, privilege escalation, and defense evasion. "
            "The package contacted 103.27.109.7 and dropped files matching hash "
            "44d88612fea8a8f36de82e1278abb02f."
        ),
    },
    {
        "title": "Healthcare providers see renewed botnet activity targeting exposed RDP services",
        "source_name": "Sector ISAC Forum",
        "source_type": "collaboration",
        "url": "https://example.com/isac/rdp-botnet",
        "published_at": datetime.now(timezone.utc) - timedelta(days=2),
        "region": "Europe",
        "content": (
            "Member reporting indicates brute-force attempts on RDP followed by downloader execution and "
            "C2 callbacks. Attackers are monetizing access and staging ransomware. Shared indicators include "
            "IP 77.91.78.12 and repeated mentions of the EmberWolf cluster."
        ),
    },
    {
        "title": "AI-generated deepfake voice calls used to authorize fraudulent wire transfers",
        "source_name": "FinSec Weekly",
        "source_type": "news",
        "url": "https://example.com/news/deepfake-wire-fraud",
        "published_at": datetime.now(timezone.utc) - timedelta(hours=4),
        "region": "Australia",
        "content": (
            "Australian banks are reporting a surge in social engineering attacks using AI-generated voice "
            "clones of senior executives to authorize wire transfers. Attackers scrape public earnings calls "
            "and conference recordings for training data. At least three institutions confirmed losses exceeding "
            "AUD $2.4 million. The fraud chain involves phishing for internal directory info, credential theft "
            "of executive assistants via domain exec-verify-au.com, and real-time deepfake calls to treasury "
            "departments. IP 45.95.169.31 was linked to the campaign infrastructure."
        ),
    },
    {
        "title": "Australian government contractor suffers data breach exposing citizen records",
        "source_name": "AusCERT Advisory",
        "source_type": "security_report",
        "url": "https://example.com/report/au-gov-contractor-breach",
        "published_at": datetime.now(timezone.utc) - timedelta(hours=8),
        "region": "Australia",
        "content": (
            "A third-party services provider contracted by multiple Australian federal agencies disclosed "
            "unauthorized access to databases containing citizen identity documents, Medicare numbers, and "
            "tax file records. Initial access was traced to a compromised service account with excessive "
            "privileges. The attacker exploited CVE-2025-2187 in an unpatched API gateway, performed lateral "
            "movement across segmented networks, and staged data exfiltration over DNS tunneling to "
            "ns1.resolver-cdn-au.net. The breach impacts an estimated 800,000 records. Storm Atlas TTPs "
            "were observed in the post-exploitation phase."
        ),
    },
    {
        "title": "Credential harvesting campaign targets Australian university students via fake enrolment portal",
        "source_name": "EDU-ISAC Bulletin",
        "source_type": "collaboration",
        "url": "https://example.com/isac/uni-credential-harvest",
        "published_at": datetime.now(timezone.utc) - timedelta(hours=14),
        "region": "Australia",
        "content": (
            "Multiple Australian universities reported a phishing campaign mimicking student enrolment "
            "and fee payment portals. Students receive SMS messages with links to enrol-portal-au.com, "
            "a credential capture site cloning official university login pages. Captured credentials are "
            "used to access internal research repositories, library databases, and pivot into staff email "
            "systems. The campaign spoofs MFA prompts and exfiltrates session tokens. Observed hash "
            "7b52009b64fd0a2a49e6d8a939753077792b0554 indicates a known phishing toolkit. Universities "
            "in NSW, Victoria, and Queensland have confirmed over 3,200 compromised student accounts."
        ),
    },
    {
        "title": "QR code phishing campaign bypasses email filters to steal Microsoft 365 credentials",
        "source_name": "Cloud Threat Intel",
        "source_type": "threat_feed",
        "url": "https://example.com/feed/qr-phishing-m365",
        "published_at": datetime.now(timezone.utc) - timedelta(hours=18),
        "region": "Global",
        "content": (
            "A widespread quishing campaign is using QR codes embedded in PDF attachments to bypass email "
            "security gateways. Victims scan codes leading to convincing Microsoft 365 login pages hosted "
            "on compromised SharePoint tenants. The campaign harvests credentials and MFA tokens using "
            "adversary-in-the-middle proxies. Over 15,000 attempts detected across retail and healthcare "
            "sectors in the past week. Indicators include domain m365-auth-verify.co, IP 194.36.209.44, and "
            "hash e99a18c428cb38d5f260853678922e03. The phishing kit supports real-time session hijacking "
            "to defeat time-based OTP protections."
        ),
    },
    {
        "title": "Critical file transfer appliance vulnerability exploited in mass data theft campaign",
        "source_name": "Vuln Intelligence Service",
        "source_type": "security_report",
        "url": "https://example.com/report/file-transfer-exploit",
        "published_at": datetime.now(timezone.utc) - timedelta(days=1, hours=1),
        "region": "North America",
        "content": (
            "Threat actors are mass-exploiting CVE-2025-3901, a critical SQL injection in a widely deployed "
            "managed file transfer appliance. The zero-day allows unauthenticated remote code execution, "
            "enabling attackers to download entire file repositories. At least 240 organizations across "
            "financial services and healthcare have been compromised. Stolen data is being used for double "
            "extortion — encryption plus public leak threats. The BlackTorch group claimed responsibility on "
            "dark web forums. Observed C2 infrastructure at 198.51.100.23 and exfil staging domain "
            "transfer-cdn-backup.net. Emergency patches are available but adoption remains below 30 percent."
        ),
    },
    {
        "title": "Telegram bot infrastructure used as covert C2 channel by emerging threat group",
        "source_name": "X Stream Monitor",
        "source_type": "social_media",
        "url": "https://example.com/social/telegram-c2-channel",
        "published_at": datetime.now(timezone.utc) - timedelta(days=1, hours=6),
        "region": "Asia-Pacific",
        "content": (
            "Security researchers identified an emerging threat cluster using Telegram bot APIs as command "
            "and control channels to evade traditional network detection. The malware disguises C2 traffic "
            "as legitimate Telegram API calls, making it nearly invisible to standard proxy and firewall "
            "inspection. The botnet targets small businesses and educational institutions with weak endpoint "
            "protection. Observed persistence via scheduled tasks and registry modifications. The payload "
            "downloads additional modules from 103.150.42.88 and communicates through api.telegram-cdn.org. "
            "Hash 5d41402abc4b2a76b9719d911017c592 matches the initial dropper."
        ),
    },
    {
        "title": "Fake job offer campaign targets software developers with trojanized coding assessments",
        "source_name": "Researcher Digest",
        "source_type": "threat_feed",
        "url": "https://example.com/feed/fake-job-dev-trojan",
        "published_at": datetime.now(timezone.utc) - timedelta(days=1, hours=12),
        "region": "Global",
        "content": (
            "Developers on LinkedIn and GitHub are receiving fake recruiter messages with links to coding "
            "assessments hosted on malicious package registries. The assessment projects contain trojanized "
            "npm packages that execute credential theft payloads, steal SSH keys, cloud API tokens, and "
            "browser-stored passwords. The supply-chain attack leverages typosquatted package names in build "
            "pipeline dependencies. Indicators include domain careers-dev-assessment.io, IP 172.67.182.15, "
            "and hash 098f6bcd4621d373cade4e832627b4f6. The campaign is attributed to groups previously "
            "linked to North Korean state-sponsored operations targeting the technology sector."
        ),
    },
    {
        "title": "Critical Ivanti VPN zero-day chained with privilege escalation in active exploitation",
        "source_name": "CERT Partner Feed",
        "source_type": "threat_feed",
        "url": "https://example.com/feed/ivanti-vpn-zeroday",
        "published_at": datetime.now(timezone.utc) - timedelta(days=2, hours=4),
        "region": "Global",
        "content": (
            "CISA has issued an emergency directive after confirming active exploitation of two chained "
            "zero-day vulnerabilities in Ivanti Connect Secure VPN appliances. CVE-2025-4102 allows "
            "authentication bypass, and CVE-2025-4103 enables privilege escalation to root. Attackers "
            "deploy webshells for persistent access, harvest credentials from Active Directory, and "
            "exfiltrate sensitive data. At least 1,700 appliances across government, education, and "
            "energy sectors remain unpatched. Observed indicators include IP 46.161.27.99, domain "
            "vpn-health-check.net, and hash ab56b4d92b40713acc5af89985d4b786. Organizations running "
            "Ivanti appliances should assume compromise if patches were not applied within 48 hours."
        ),
    },
]
