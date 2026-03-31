import { Source } from "@/types/interfaces/source/source";
import { deleteSourceUrl, sourceUrl, sourceWithPaginationUrl, sourcesUrl, storeSourceUrl, updateSourceStatusUrl, updateSourceUrl } from "@/utils/apiUrls";

export async function getSourceList(value:string){
    const token=localStorage.getItem('access_token');
      const response = await fetch(sourcesUrl('?name='+value), {
          method: 'GET',
          headers: { 
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          }
        });
    
      return response;
  }

  export async function getSources(page:number,limit:number,query:string){
    const token=localStorage.getItem('access_token');
      const response = await fetch(sourceWithPaginationUrl(page,limit,query), {
          method: 'GET',
          headers: { 
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          }
        });
    
      return response;
  }

  export async function storeSource(data:Source){
    const token=localStorage.getItem('access_token');
      const response = await fetch(storeSourceUrl, {
          method: 'POST',
          headers: { 
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify(data)
        });
    
      return response;
}

export async function getSource(id:number){
  const token=localStorage.getItem('access_token');
    const response = await fetch(sourceUrl(id), {
        method: 'GET',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        }
      });
  
    return response;
}

export async function updateSource(data:Source,id:number){
  const token=localStorage.getItem('access_token');
  const response = await fetch(updateSourceUrl(id), {
      method: 'PATCH',
      headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(data)
    });

  return response;
}

export async function updateSourceStatus(id:number,status:boolean){
  const token=localStorage.getItem('access_token');
  const response = await fetch(updateSourceStatusUrl(id), {
      method: 'PATCH',
      headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({status:status})
    });

  return response;
}

export async function deleteSource(id:number){
  const token=localStorage.getItem('access_token');
  const response = await fetch(deleteSourceUrl(id), {
      method: 'DELETE',
      headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({id:id})
    });

  return response;
}