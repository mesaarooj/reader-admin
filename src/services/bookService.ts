import { booksUrl, storeBookUrl, updateBookStatusUrl, updateBookUrl } from "@/utils/apiUrls";

export async function bookList(filterParams:string=''){
  const token=localStorage.getItem('access_token');
    const response = await fetch(booksUrl(filterParams), {
        method: 'GET',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        }
      });
  
    return response;
}


export async function storeBook(data:any){
  const token=localStorage.getItem('access_token');
    const response = await fetch(storeBookUrl, {
        method: 'POST',
        headers: { 
          'Authorization': `Bearer ${token}`
        },
        body: data
      });
  
    return response;
}

export async function updateBook(data:any,id:number){
  const token=localStorage.getItem('access_token');
    const response = await fetch(updateBookUrl(id), {
        method: 'PATCH',
        headers: { 
          'Authorization': `Bearer ${token}`
        },
        body: data
      });
  
    return response;
}

export async function deleteBook(id:number){
  const token=localStorage.getItem('access_token');
    const response = await fetch(updateBookUrl(id), {
        method: 'DELETE',
        headers: { 
          'Authorization': `Bearer ${token}`
        }
      });
  
    return response;
}

export async function getBook(id:number){
  const token=localStorage.getItem('access_token');
    const response = await fetch(updateBookUrl(id), {
        method: 'GET',
        headers: { 
          'Authorization': `Bearer ${token}`
        }
      });
  
    return response;
}

export async function statusUpdateBook(data:any){
  const token=localStorage.getItem('access_token');
    const response = await fetch(updateBookStatusUrl, {
        method: 'PATCH',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(data)
      });
  
    return response;
}

