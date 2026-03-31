import { University } from "@/types/interfaces/university/university";
import { deleteUniversityUrl, storeUniversityUrl, universitiesUrl, universitiesWithPaginationUrl, universityUrl, updateUniversityStatusUrl, updateUniversityUrl } from "@/utils/apiUrls";

export async function getUniversityList(query:string){
    const token=localStorage.getItem('access_token');
      const response = await fetch(universitiesUrl(query), {
          method: 'GET',
          headers: { 
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          }
        });
    
      return response;
}

  export async function universitiesWithPagination(page:number,limit:number,query:string){
    const token=localStorage.getItem('access_token');
      const response = await fetch(universitiesWithPaginationUrl(page,limit,query), {
          method: 'GET',
          headers: { 
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          }
        });
    
      return response;
  }

  export async function getUniversity(id:number){
    const token=localStorage.getItem('access_token');
      const response = await fetch(universityUrl(id), {
          method: 'GET',
          headers: { 
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          }
        });
    
      return response;
  }

  export async function storeUniversity(data:University){
    const token=localStorage.getItem('access_token');
      const response = await fetch(storeUniversityUrl, {
          method: 'POST',
          headers: { 
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify(data)
        });
    
      return response;
  }

  export async function updateUniversity(data:University,id:number){
    const token=localStorage.getItem('access_token');
    const response = await fetch(updateUniversityUrl(id), {
        method: 'PATCH',
        headers: { 
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(data)
      });
  
    return response;
  }

  export async function deleteUniversity(id:number){
    const token=localStorage.getItem('access_token');
    const response = await fetch(deleteUniversityUrl(id), {
        method: 'DELETE',
        headers: { 
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({id:id})
      });
  
    return response;
  }

  export async function updateUniversityStatus(id:number,status:boolean){
    const token=localStorage.getItem('access_token');
    const response = await fetch(updateUniversityStatusUrl(id), {
        method: 'PATCH',
        headers: { 
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({status:status})
      });
  
    return response;
  }
