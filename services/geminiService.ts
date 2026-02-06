
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || "" });

export const analyzeReceipt = async (base64Data: string, mimeType: string) => {
  const model = "gemini-3-flash-preview";
  
  const prompt = `
    이 파일을 분석하여 교사용 행정 처리 양식에 맞게 다음 정보를 JSON 형식으로 추출해주세요.
    파일은 영수증 이미지이거나 PDF 문서일 수 있습니다. 언어는 한국어입니다.
    - merchantName: 상호명
    - date: 날짜 (YYYY-MM-DD 형식)
    - totalAmount: 총 합계 금액 (숫자만)
    - mainCategory: 대항목 (다음 4개 중 하나를 반드시 선택: 운영비, 강사비, 교통비, 협의회비)
    - subCategory: 소항목 (예: 사무용품, 소모품, 도서, 간식비, 외부 강사 수당, 시내 출장비 등 구체적인 용도)
    - calculationDetails: 산출내역 (예: "A4용지 5,000원 * 2개 = 10,000원" 처럼 품목과 단가, 수량이 포함된 상세 문자열)
    - items: 각 품목의 이름, 가격, 수량 객체 배열
  `;

  const response = await ai.models.generateContent({
    model: model,
    contents: [
      {
        parts: [
          { text: prompt },
          {
            inlineData: {
              mimeType: mimeType,
              data: base64Data,
            },
          },
        ],
      },
    ],
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          merchantName: { type: Type.STRING },
          date: { type: Type.STRING },
          totalAmount: { type: Type.NUMBER },
          mainCategory: { type: Type.STRING },
          subCategory: { type: Type.STRING },
          calculationDetails: { type: Type.STRING },
          items: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING },
                price: { type: Type.NUMBER },
                quantity: { type: Type.NUMBER },
              },
            },
          },
        },
        required: ["merchantName", "date", "totalAmount", "mainCategory", "subCategory", "calculationDetails"],
      },
    },
  });

  return JSON.parse(response.text);
};
