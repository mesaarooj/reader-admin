import { Language } from "../language/language";

export interface Mission {
    id?: number;
    title: string;
    uniqueKey: string;
    slug?: string;
    description: string;
    image:string | null;
    image_path?:string;
    language:Language
    status: boolean;
}