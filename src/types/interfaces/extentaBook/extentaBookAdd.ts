export interface ExtentaBookAdd {
    title: string;
    reference: string;
    code: string;
    file: File | null;
    thumbnail: File | null;
    thumbnail_path?: string | null;
    year: string;
    isbn?: string;
    description: string;
    extenta: number;
    university: number;
    course: number;
    semester: number;
    status: number;
    created_at?: string;
    updated_at?: string;
}