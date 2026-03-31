import { University } from "../university/university";

export interface Course{
    id?:number;
    name:string;
    courseCode:string;
    universities:University[];
    universityIds?:number[];
    status:boolean;
}