import { Currency } from "../currency/currency";

export interface Book {
  sn:number;
  id: number;
  title: string;
  thumbnail: string;
  thumbnail_path: string;
  isbn: string;
  publishedDate: string;
  authors: string[];
  publishers: string[];
  categories: string[];
  file_type: string;
  file_types?: string[];
  sources?: string[];
  pages: number;
  imprint: string;
  price: number;
  currency: Currency;
  list_price: string,
  digital_price: string,
  margin: string,
  margin_percent: string,
  status?: boolean;
  currencyId: number;
  created_at?: string;
}
