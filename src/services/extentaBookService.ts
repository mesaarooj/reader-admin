import { bulkUpdateExtentaBookStatusUrl, deleteExtentaBookUrl, extentaBookUrl, extentaBooksUrl, storeExtentaBookUrl, updateExtentaBookStatusUrl, updateExtentaBookUrl } from "@/utils/apiUrls";

export async function getExtentaBooks(filterParams: string) {
    const token = localStorage.getItem("access_token");
    console.log('url==',extentaBooksUrl(filterParams));
    const response = await fetch(extentaBooksUrl(filterParams), {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    });
  
    return response;
  }

  export async function storeExtentaBook(data: any) {
    const token = localStorage.getItem("access_token");
    const response = await fetch(storeExtentaBookUrl, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: data,
    });
  
    return response;
  }

  export async function getExtentaBook(id: number) {
    const token = localStorage.getItem("access_token");
    const response = await fetch(extentaBookUrl(id), {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  
    return response;
  }

  export async function updateExtentaBook(data: any, id: number) {
    const token = localStorage.getItem("access_token");
    const response = await fetch(updateExtentaBookUrl(id), {
      method: "PATCH",
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: data,
    });
  
    return response;
  }

  export async function deleteExtentaBook(id: number) {
    const token = localStorage.getItem("access_token");
    const response = await fetch(deleteExtentaBookUrl(id), {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    });
  
    return response;
  }

  export async function bulkUpdateExtentaBookStatus(data:any){
    const token=localStorage.getItem('access_token');
      const response = await fetch(bulkUpdateExtentaBookStatusUrl, {
          method: 'PATCH',
          headers: { 
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify(data)
        });
    
      return response;
  }

  export async function updateExtentaBookStatus(id:number,status:boolean){
    const token=localStorage.getItem('access_token');
    const response = await fetch(updateExtentaBookStatusUrl(id), {
        method: 'PATCH',
        headers: { 
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({status:status})
      });
  
    return response;
  }
  