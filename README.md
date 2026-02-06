# EduReceipt AI - 교사 행정업무 간편화 시스템 🍎

**EduReceipt AI**는 교사들의 번거로운 영수증 처리 및 행정 지출 증빙 업무를 AI 기술을 통해 혁신적으로 단축해 주는 웹 애플리케이션입니다.

## ✨ 주요 기능

- **AI 영수증 분석**: Gemini 3 Flash 모델을 사용하여 영수증 사진 및 PDF 파일에서 상호명, 날짜, 금액을 자동 추출합니다.
- **행정 항목 자동 분류**: 추출된 데이터를 바탕으로 '운영비, 강사비, 교통비, 협의회비' 대항목과 소항목을 자동으로 분류합니다.
- **산출 내역 생성**: 증빙에 필요한 "품목 * 단가 = 합계" 형태의 산출 내역을 자동으로 구성합니다.
- **대시보드**: 월별 지출 현황과 카테고리별 비중을 시각화된 그래프로 제공합니다.
- **엑셀(CSV) 내보내기**: 정리된 내역을 한 번의 클릭으로 엑셀 양식으로 변환하여 보고서 작성을 돕습니다.
- **Google 연동**: 구글 아이디 로그인을 통해 개인별 데이터를 안전하게 관리합니다.

## 🛠 기술 스택

- **Frontend**: React (TypeScript), Tailwind CSS
- **AI**: Google Gemini API (Google GenAI SDK)
- **Visualization**: Recharts
- **Icons**: Font Awesome 6

## 🚀 설치 및 실행

1. **저장소 복제**:
   ```bash
   git clone https://github.com/parkym3617-bakho/edu-receipt-ai.git
   cd edu-receipt-ai
   ```

2. **환경 변수 설정**:
   - Google Gemini API 키가 필요합니다. 시스템 환경 변수나 `.env` 파일에 `API_KEY`를 설정하세요.

3. **로컬 실행**:
   ```bash
   npm install
   npm start
   ```

## 📝 관리 및 기여

- **Repository**: [https://github.com/parkym3617-bakho/edu-receipt-ai.git](https://github.com/parkym3617-bakho/edu-receipt-ai.git)
- **브랜치 전략**: `main` 브랜치는 안정 버전을 유지하며, 새로운 기능은 `feature/` 브랜치에서 개발합니다.

---
© 2024 EduReceipt AI - Better Education through Smart Administration.
