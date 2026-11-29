# Security

Report suspected vulnerabilities privately through GitHub's private vulnerability reporting feature if enabled. Otherwise request a private contact channel via the maintainer contact in package.json. Do not include secrets, production logs or exploit details in public issues.

The package writes caller-supplied diagnostic messages to the terminal. Control characters are escaped, but the package cannot identify every secret or personal detail. Provide only sanitized messages suitable for the destination. Do not use output as an HTTP error response.
