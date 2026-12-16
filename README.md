# 등대 수신함

공고감시 봇이 모은 공고를 [등대 수신함](https://deungdae-app.vercel.app/)에서 보고 노션에 추가하거나 버릴 수 있습니다. 이 프로젝트에 접근할 수 있는 Vercel 계정으로 로그인하면 됩니다.

Vercel 프로젝트의 Deployment Protection은 Vercel Authentication의 All Deployments로 유지합니다. 서버는 비공개 `notice-watcher` 저장소에만 설치된 GitHub App으로 데이터와 실행 요청을 처리합니다. 앱에는 저장소 Contents 읽기·쓰기 권한이 필요합니다.

Production의 민감한 환경 변수 `GH_APP_CREDENTIALS`에 앱의 숫자 ID와 PEM을 `{"appId":123,"privateKey":"…"}` 형태로 등록하고 재배포합니다. 서버는 설치 토큰을 발급하고 만료 전에 갱신합니다.
