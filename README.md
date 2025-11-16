# QPP 검사

Big Five 성격검사를 위한 단일 페이지 웹앱입니다.

## 기능

- 50개 문항에 대한 1~5 Likert 척도 응답
- Big Five 요인 및 하위요인 점수 계산
- 0~100점 환산 점수 표시
- 페어별 비교 그래프

## GitHub Pages 배포 방법

1. GitHub에서 새 저장소를 생성합니다.
   - 저장소 이름: `qpp-test` (원하는 이름으로 변경 가능)
   - Public으로 설정

2. 로컬 저장소를 GitHub에 연결합니다:
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/qpp-test.git
   git branch -M main
   git push -u origin main
   ```

3. GitHub 저장소 설정에서 Pages 활성화:
   - Settings → Pages
   - Source: `main` 브랜치 선택
   - Save 클릭

4. 몇 분 후 다음 URL에서 접속 가능:
   `https://YOUR_USERNAME.github.io/qpp-test/`

## 파일 구조

- `index.html` - 메인 HTML 파일
- `styles.css` - 스타일시트
- `main.js` - 검사 로직 및 결과 계산

