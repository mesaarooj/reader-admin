import { Publisher } from "@/types/interfaces/publisher/publisher";
import { deletePublisherUrl, publisherByNameUrl, publisherUrl, publishersUrl, publishersWithPaginationUrl, storePublisherUrl, updatePublisherStatusUrl, updatePublisherUrl } from "@/utils/apiUrls";

export async function getPublisherList(value:string){
  const token=localStorage.getItem('access_token');
    const response = await fetch(publishersUrl('?name='+value), {
        method: 'GET',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        }
      });
  
    return response;
}

export async function getPublishers(page:number,limit:number,query:string){
  const token=localStorage.getItem('access_token');
    const response = await fetch(publishersWithPaginationUrl(page,limit,query), {
        method: 'GET',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        }
      });
  
    return response;
}


export async function storePublisher(data:Publisher){
    const token=localStorage.getItem('access_token');
      const response = await fetch(storePublisherUrl, {
          method: 'POST',
          headers: { 
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify(data)
        });
    
      return response;
}

export async function getPublisher(id:number){
  const token=localStorage.getItem('access_token');
    const response = await fetch(publisherUrl(id), {
        method: 'GET',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        }
      });
  
    return response;
}

export async function getPublisherByName(name:string){
  const token=localStorage.getItem('access_token');
    const response = await fetch(publisherByNameUrl(name), {
        method: 'GET',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        }
      });
  
    return response;
}

export async function updatePublisher(data:Publisher,id:number){
  const token=localStorage.getItem('access_token');
  const response = await fetch(updatePublisherUrl(id), {
      method: 'PATCH',
      headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(data)
    });

  return response;
}

export async function updatePublisherStatus(id:number,status:boolean){
  const token=localStorage.getItem('access_token');
  const response = await fetch(updatePublisherStatusUrl(id), {
      method: 'PATCH',
      headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({status:status})
    });

  return response;
}

export async function deletePublisher(id:number){
  const token=localStorage.getItem('access_token');
  const response = await fetch(deletePublisherUrl(id), {
      method: 'DELETE',
      headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({id:id})
    });

  return response;
}


