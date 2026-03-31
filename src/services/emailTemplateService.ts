import { EmailTemplate } from "@/types/interfaces/emailTemplate/emailTemplate";
import { emailTemplateUrl, emailTemplatesUrl, storeEmailTemplateUrl, updateEmailTemplateStatusUrl, updateEmailTemplateUrl } from "@/utils/apiUrls";

export async function emailTemplateList(page:number,limit:number,query:string){
    const token=localStorage.getItem('access_token');
      const response = await fetch(emailTemplatesUrl(page,limit,query), {
          method: 'GET',
          headers: { 
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          }
        });
    
      return response;
  }

  export async function storeEmailTemplate(data:any){
    const token=localStorage.getItem('access_token');
      const response = await fetch(storeEmailTemplateUrl, {
          method: 'POST',
          headers: { 
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify(data)
        });
    
      return response;
  }

  export async function updateEmailTemplate(data:any,id:string){
    const token=localStorage.getItem('access_token');
      const response = await fetch(updateEmailTemplateUrl(id), {
          method: 'PATCH',
          headers: { 
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify(data)
        });
    
      return response;
  }

  export async function statusUpdateEmailTemplate(id:string,status:boolean){
    const token=localStorage.getItem('access_token');
      const response = await fetch(updateEmailTemplateStatusUrl(id), {
          method: 'PATCH',
          headers: { 
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify({status:status})
        });
    
      return response;
  }

  export async function getEmailTemplate(id:string){
    const token=localStorage.getItem('access_token');
    const response = await fetch(emailTemplateUrl(id), {
        method: 'GET',
        headers: { 
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
        }
      });
  
    return response;
  }
  