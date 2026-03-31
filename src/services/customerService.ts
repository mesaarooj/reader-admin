import { customersStatusUpdateUrl, customersUrl } from "@/utils/apiUrls";

export async function customerList(params:string){
    const token=localStorage.getItem('access_token');
      const response = await fetch(customersUrl(params), {
          method: 'GET',
          headers: { 
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          }
        });
    
      return response;
  }

  export async function customerStatusUpdate(status:boolean,id:number){
    const token=localStorage.getItem('access_token');
      const response = await fetch(customersStatusUpdateUrl(id), {
          method: 'PATCH',
          headers: { 
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify({status:status})
        });
    
      return response;
  }
  
  