# JAPAN 프로젝트 Git 설정

저장소: **https://github.com/yoonyh16/JAPAN.git**

## 처음 한 번만 (로컬에 Git이 아직 없을 때)

1. **Git Bash** 또는 **명령 프롬프트**를 열고, 이 프로젝트 폴더로 이동합니다.

   ```bash
   cd "C:\Users\yyeoh\OneDrive\Desktop\AI 부트캠프\JAPAN"
   ```

2. Git이 설치되어 있지 않다면 [git-scm.com](https://git-scm.com)에서 설치 후 다시 시도합니다.

3. 저장소를 이미 GitHub에서 만들어 두었다면, 로컬을 연결합니다.

   ```bash
   git init
   git remote add origin https://github.com/yoonyh16/JAPAN.git
   git add -A
   git commit -m "일본어 퀴즈 + 연락하기 기능"
   git branch -M main
   git push -u origin main
   ```

4. GitHub 로그인/토큰 요청이 나오면 본인 계정으로 인증합니다.

## 이후에 파일 수정할 때

이 프로젝트에서 파일을 수정할 때마다 아래를 실행하면 GitHub에 바로 반영됩니다.

```bash
cd "C:\Users\yyeoh\OneDrive\Desktop\AI 부트캠프\JAPAN"
git add -A
git commit -m "변경 내용 요약"
git push origin main
```

Cursor에서 이 폴더를 열어 두었으면, 수정 후 위 명령을 실행하라고 안내받을 수 있습니다.
