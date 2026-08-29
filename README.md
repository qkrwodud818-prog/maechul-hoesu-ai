# 매출회수 AI — 0원 검증 MVP

실제 결제를 받지 않고, 무료 진단 → 7일 베타 체험 신청 → 월 29만 원 이용 의향을 측정하는 정적 웹사이트입니다.

## 출시 전 꼭 할 한 가지

`index.html`에서 다음 문구를 자신의 이메일로 바꾸세요.

`YOUR_EMAIL@example.com`

이후 체험 신청이 FormSubmit을 통해 해당 이메일로 전송됩니다. 첫 신청 때 FormSubmit이 보내는 활성화 이메일에서 링크를 한 번 눌러야 합니다.

## 무료 배포 (GitHub Pages)

1. GitHub에서 새 저장소를 만들고 이 폴더의 파일 4개를 업로드합니다.
2. 저장소 상단 **Settings** → 왼쪽 **Pages**를 누릅니다.
3. **Build and deployment**의 Source를 **Deploy from a branch**로 둡니다.
4. Branch를 **main**, folder를 **/(root)**로 선택하고 **Save**를 누릅니다.
5. 잠시 후 표시되는 URL을 광고와 공유 링크에 사용합니다.

## 업종별 광고 링크

- 학원: `주소/?industry=academy`
- 미용·피부: `주소/?industry=beauty`
- 부동산: `주소/?industry=realestate`
- 자동차 정비: `주소/?industry=repair`

## 무엇을 기록할지

받은 신청 이메일에서 “월 29만원 이용 의향”을 확인합니다. 이 단계의 목표는 결제가 아니라 `신청 수`와 `의향 있음 비율`을 확인하는 것입니다.
