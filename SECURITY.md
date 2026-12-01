# Security Policy

## Supported Versions

Security updates are provided for actively maintained versions of this application.

| Version | Supported |
| ------- | --------- |
| 1.x.x   | :white_check_mark: |
| < 1.0   | :x: |

Only actively maintained releases receive security updates. Users are encouraged to upgrade to the latest stable version.

## Reporting a Vulnerability

We take the security of this application seriously and appreciate the efforts of security researchers and contributors who help identify and address security vulnerabilities.

If you discover a security vulnerability, please report it responsibly.

### How to Report

Please do not disclose security vulnerabilities through public GitHub issues, discussions, or pull requests.

Instead, use one of the following channels:

- **GitHub Security Advisories:** Submit a private vulnerability report through the repository's Security tab.
- **Email:** Contact the project maintainers through the security contact provided in the repository.

### What to Include

When submitting a vulnerability report, include:

- A clear description of the vulnerability.
- The affected application version and platform (Android or iOS).
- Steps to reproduce the issue.
- Potential security impact.
- Proof of concept, screenshots, or relevant logs, where applicable.
- Suggested remediation, if known.

### Response Timeline

We aim to follow these response timelines:

| Stage | Expected Timeline |
| ----- | ----------------- |
| Initial acknowledgment | Within 48 hours |
| Initial assessment | Within 5 business days |
| Status updates | At least once every 7 days |
| Resolution | Depending on severity and complexity |

### Scope of Security Issues

The following areas are within the scope of this security policy:

- Authentication and authorization vulnerabilities.
- Insecure storage of credentials, access tokens, or sensitive information.
- Insecure network communication and API requests.
- Exposure of API keys, secrets, or sensitive configuration.
- Improper handling of application permissions.
- Insecure local database or file storage.
- Improper certificate validation or TLS configuration.
- Dependency vulnerabilities affecting the application.
- Deep linking and intent-handling vulnerabilities.
- Sensitive information exposure through logs, crash reports, or application backups.

### What to Expect

After receiving a vulnerability report:

1. The maintainers will acknowledge receipt of the report.
2. The vulnerability will be investigated and assessed.
3. If accepted, a security fix will be developed and tested.
4. A patched application release will be published.
5. Users will be encouraged to upgrade to the patched version.
6. If the report is declined, the reporter will receive an explanation.

### Responsible Disclosure

We request that security researchers:

- Allow maintainers reasonable time to investigate and resolve reported vulnerabilities.
- Avoid publicly disclosing vulnerabilities before a fix is available.
- Do not access, modify, or extract other users' personal information.
- Do not disrupt services or infrastructure.
- Only test devices, applications, APIs, and environments they own or have explicit authorization to test.

### Security Updates

Security fixes will be communicated through GitHub release notes and relevant security advisories.

Users are encouraged to keep their applications updated to benefit from the latest security improvements.

We appreciate responsible security research and contributions that help make this application safer for everyone.
