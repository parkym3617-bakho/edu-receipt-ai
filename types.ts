
export interface ReceiptItem {
  name: string;
  price: number;
  quantity: number;
}

export interface ReceiptData {
  id: string;
  merchantName: string;
  date: string;
  totalAmount: number;
  items: ReceiptItem[];
  mainCategory: string; // 대항목
  subCategory: string;  // 소항목
  calculationDetails: string; // 산출내역
  imageUrl: string;
  processedAt: string;
}

export enum ViewType {
  DASHBOARD = 'dashboard',
  SCAN = 'scan',
  HISTORY = 'history',
  SETTINGS = 'settings'
}

export const MAIN_CATEGORIES = [
  '운영비',
  '강사비',
  '교통비',
  '협의회비'
];
