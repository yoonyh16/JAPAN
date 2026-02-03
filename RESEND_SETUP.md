# Resend 연락하기 설정

연락하기 폼 제출 시 [Resend](https://resend.com)로 **yyeohun16@gmail.com**에 메일이 전송됩니다.

## 1. Resend 가입 및 API 키 발급

1. [resend.com](https://resend.com) 에서 가입
2. **API Keys** 메뉴에서 **Create API Key** → 키 복사 (예: `re_xxxx...`)

## 2. Vercel 환경 변수 설정

[Vercel 대시보드](https://vercel.com) → 프로젝트 **JAPAN** → **Settings** → **Environment Variables** 에서 추가:

| 이름 | 값 | 설명 |
|------|-----|------|
| `RESEND_API_KEY` | `re_xxxx...` | Resend에서 발급한 API 키 (필수) |

선택 사항:

| 이름 | 값 | 설명 |
|------|-----|------|
| `CONTACT_EMAIL` | `yyeohun16@gmail.com` | 받을 이메일 (기본값이 이미 이 주소라 생략 가능) |
| `FROM_EMAIL` | `onboarding@resend.dev` | 발신 주소. 도메인 인증 후 `noreply@yourdomain.com` 등으로 변경 가능 |

- **테스트**: `FROM_EMAIL` 없이 두면 Resend 기본 발신 주소 `onboarding@resend.dev` 사용
- **운영**: Resend에서 본인 도메인 인증 후 `FROM_EMAIL`에 해당 주소 설정 권장

## 3. 배포 후 확인

Vercel에 푸시한 뒤 사이트에서 **연락하기** → 이름/전화/이메일 입력 → **제출하기** 하면 **yyeohun16@gmail.com** 메일함에 수신됩니다.
