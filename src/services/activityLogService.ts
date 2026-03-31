import { activityLogUrl } from "@/utils/apiUrls";

export async function activityLogList(page:number,limit:number,query:string){
    const token=localStorage.getItem('access_token');
      const response = await fetch(activityLogUrl(page,limit,query), {
          method: 'GET',
          headers: { 
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          }
        });
    
      return response;
  }