# Security

Please report vulnerabilities privately through **Security → Report a vulnerability** on this repository, not in a public issue or pull request. 취약점은 공개 이슈 대신 이 저장소의 **Security → Report a vulnerability**로 알려 주세요.

Include what the problem is and what harm it could do, how to reproduce it, and your OS, Spotify, Spicetify and Spicy Lyrics versions. Leave out API keys and account tokens. API 키나 계정 토큰은 넣지 마세요.

Problems in Spicy Lyrics itself or its services go to [Spicy Lyrics](https://github.com/Spikerko/spicy-lyrics/security).

## Known limits of the design

- API keys are stored unencrypted in Spotify's storage. Other extensions running in the same Spotify can read them.
- The automatic update loader runs the code on the `release` branch without checking a signature.
