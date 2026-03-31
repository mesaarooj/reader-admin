export interface Currency{
    id?: number;
    name: string;
    code: string;
    symbol: string;
    exchange_rate: number;
    is_default: boolean;
    status: boolean;
    tax: number;
}