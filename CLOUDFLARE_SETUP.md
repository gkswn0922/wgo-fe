# Cloudflare Tunnel 설정 가이드

## 1. cloudflared 설치

### 방법 1: winget 사용 (Windows 10/11, 권장)
```powershell
winget install --id Cloudflare.cloudflared
```

### 방법 2: 직접 다운로드
1. https://github.com/cloudflare/cloudflared/releases 접속
2. Windows용 `cloudflared-windows-amd64.exe` 다운로드
3. 다운로드한 파일을 `C:\Windows\System32` 또는 프로젝트 폴더에 복사
4. 또는 환경 변수 PATH에 추가

### 방법 3: Chocolatey 사용 (Chocolatey 설치된 경우)
```powershell
choco install cloudflared
```

## 2. Quick Tunnel 사용 (임시 URL, 도메인 불필요)

가장 간단한 방법입니다. 도메인 없이 임시 URL을 받을 수 있습니다.

```bash
# 1. Vite 개발 서버 실행 (별도 터미널)
npm run dev

# 2. Cloudflare Tunnel 실행 (별도 터미널)
cloudflared tunnel --url http://localhost:5173
```

터널 실행 후 터미널에 표시되는 `https://xxxxx.trycloudflare.com` 주소로 접근 가능합니다.

## 3. 영구 터널 설정 (도메인 필요)

### 3.1 Cloudflare 계정 및 도메인 준비
- Cloudflare 계정 생성: https://www.cloudflare.com/
- 도메인을 Cloudflare에 추가

### 3.2 터널 생성
1. Cloudflare 대시보드 → Zero Trust → Access → Tunnels
2. "Create a tunnel" 클릭
3. 터널 이름 입력 (예: `wgo-front-dev`)
4. "Cloudflared" 선택
5. 제공되는 인증 토큰 복사

### 3.3 로컬 설정
```bash
# 터널 인증
cloudflared tunnel login

# 터널 생성 (터널 이름: wgo-front-dev)
cloudflared tunnel create wgo-front-dev

# 설정 파일 생성
cloudflared tunnel route dns wgo-front-dev dev.yourdomain.com
```

### 3.4 설정 파일 생성
프로젝트 루트에 `config.yml` 파일 생성:

```yaml
tunnel: <터널-UUID>
credentials-file: C:\Users\gkswn\.cloudflared\<터널-UUID>.json

ingress:
  - hostname: dev.yourdomain.com
    service: http://localhost:5173
  - service: http_status:404
```

### 3.5 터널 실행
```bash
cloudflared tunnel run wgo-front-dev
```

## 4. 자동화 스크립트

`package.json`에 추가된 스크립트 사용:

```bash
# Quick Tunnel로 개발 서버 실행
npm run dev:tunnel

# 또는 영구 터널 사용 (설정 후)
npm run tunnel
```

## 참고사항

- **Quick Tunnel**: 무료, 임시 URL, 재시작 시 URL 변경
- **영구 터널**: 무료, 고정 도메인, Cloudflare 계정 필요

개발 환경에서는 Quick Tunnel이 가장 간단합니다!







