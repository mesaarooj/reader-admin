export interface EmailTemplate{
    id?:number;
    name:string
    slug: string
    subject: string
    content?: string
    status?: boolean,
    uniqueKey?: string,
    languageId: number,
    language?:string
  }