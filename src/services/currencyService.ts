import { currenciesUrl } from "@/utils/apiUrls";

export async function getCurrencyList(value:string){
    const token=localStorage.getItem('access_token');
      const response = await fetch(currenciesUrl('?name='+value), {
          method: 'GET',
          headers: { 
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          }
        });
    
      return response;
  }