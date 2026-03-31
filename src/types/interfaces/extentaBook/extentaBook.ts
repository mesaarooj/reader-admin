import { Course } from "../course/course";
import { Exam } from "../exam/exam";
import { Semester } from "../semester/semester";
import { University } from "../university/university";

export interface ExtentaBook {
    id: number;
    title: string;
    reference: string;
    code: string;
    file: File | null;
    thumbnail: File | null;
    thumbnail_path?: string | null;
    year: string;
    university:University;
    course:Course;
    semester: Semester;
    extenta: Exam;
    exam: Exam;
    universityId: number;
    courseId: number;
    semesterId: number;
    examId: number;
    isbn?: string;
    description: string;
    status: number;
    created_at?: string;
    updated_at?: string;
}