export interface User{
    id?:number;
    name:string | null;
    email:string | null;
    password?:string | null;
    password_confirmation?:string | null;
    role_id?:number;
    status?:boolean | null;
    created_at?: string;
    updated_at?: string;
    deleted_at?: string;
  }