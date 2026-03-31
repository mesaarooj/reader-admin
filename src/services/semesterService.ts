import { Semester } from "@/types/interfaces/semester/semester";
import { deleteSemesterUrl, semesterUrl, semestersUrl, semestersWithPaginationUrl, storeSemesterUrl, updateSemesterStatusUrl, updateSemesterUrl } from "@/utils/apiUrls";

export async function getSemesterList(query:string){
    const token=localStorage.getItem('access_token');
      const response = await fetch(semestersUrl(query), {
          method: 'GET',
          headers: { 
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          }
        });
    
      return response;
  }

  export async function getSemesters(page:number,limit:number,query:string){
    const token=localStorage.getItem('access_token');
      const response = await fetch(semestersWithPaginationUrl(page,limit,query), {
          method: 'GET',
          headers: { 
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          }
        });
    
      return response;
  }
  
  export async function getSemester(id:number){
    const token=localStorage.getItem('access_token');
      const response = await fetch(semesterUrl(id), {
          method: 'GET',
          headers: { 
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          }
        });
    
      return response;
  }

  export async function storeSemester(data:Semester){
    const token=localStorage.getItem('access_token');
      const response = await fetch(storeSemesterUrl, {
          method: 'POST',
          headers: { 
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify(data)
        });
    
      return response;
  }

  export async function updateSemester(data:Semester,id:number){
    const token=localStorage.getItem('access_token');
    const response = await fetch(updateSemesterUrl(id), {
        method: 'PATCH',
        headers: { 
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(data)
      });
  
    return response;
  }

  export async function deleteSemester(id:number){
    const token=localStorage.getItem('access_token');
    const response = await fetch(deleteSemesterUrl(id), {
        method: 'DELETE',
        headers: { 
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({id:id})
      });
  
    return response;
  }

  export async function updateSemesterStatus(id:number,status:boolean){
    const token=localStorage.getItem('access_token');
    const response = await fetch(updateSemesterStatusUrl(id), {
        method: 'PATCH',
        headers: { 
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({status:status})
      });
  
    return response;
  }
