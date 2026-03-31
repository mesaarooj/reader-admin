export interface BookAdd {
    id?: number;
    title: string;
    file: File | null;
    thumbnail: File | null;
    thumbnail_path?: string | null;
    isbn?: string;
    publishedDate: string;
    authorIds: number[] | [];
    publisherIds: number[] | [];
    categoryIds: number[] | [];
    fileType:string;
    sourceIds?: number[] | [];
    price: string | null;
    list_price: string | null;
    digital_price: string | null;
    margin: string | null;
    margin_percent: string | null;
    currency: string | '';
    pages: number | null;
    imprint: string | '';
    status?: boolean;
}