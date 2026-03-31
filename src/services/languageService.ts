import { Language } from "@/types/interfaces/language/language";
import { activeLanguagesUrl, deleteLanguageUrl, languageUrl, languagesUrl, storeLanguageUrl, updateLanguageStatusUrl, updateLanguageUrl } from "@/utils/apiUrls";

export async function languageList(page:number,limit:number,query:string){
    const token=localStorage.getItem('access_token');
      const response = await fetch(languagesUrl(page,limit,query), {
          method: 'GET',
          headers: { 
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          }
        });
    
      return response;
  }

  export async function activeLanguageList(){
    const token=localStorage.getItem('access_token');
      const response = await fetch(activeLanguagesUrl, {
          method: 'GET',
          headers: { 
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          }
        });
    
      return response;
  }

  export async function getLanguage(id:number){
    const token=localStorage.getItem('access_token');
      const response = await fetch(languageUrl(id), {
          method: 'GET',
          headers: { 
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          }
        });
    
      return response;
  }

  export async function storeLanguage(data:Language){
    const token=localStorage.getItem('access_token');
      const response = await fetch(storeLanguageUrl, {
          method: 'POST',
          headers: { 
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify(data)
        });
    
      return response;
  }

  export async function updateLanguage(data:Language,id:number){
    const token=localStorage.getItem('access_token');
    const response = await fetch(updateLanguageUrl(id), {
        method: 'PATCH',
        headers: { 
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(data)
      });
  
    return response;
  }

  export async function deleteLanguage(id:number){
    const token=localStorage.getItem('access_token');
    const response = await fetch(deleteLanguageUrl(id), {
        method: 'DELETE',
        headers: { 
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({id:id})
      });
  
    return response;
  }

  export async function updateLanguageStatus(id:number,status:boolean){
    const token=localStorage.getItem('access_token');
    const response = await fetch(updateLanguageStatusUrl(id), {
        method: 'PATCH',
        headers: { 
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({status:status})
      });
  
    return response;
  }

  