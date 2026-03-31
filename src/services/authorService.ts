import { Author } from "@/types/interfaces/author/author";
import { authorByNameUrl, authorUrl, authorsUrl, authorsWithPaginationUrl, deleteAuthorUrl, storeAuthorUrl, updateAuthorStatusUrl, updateAuthorUrl } from "@/utils/apiUrls";

export async function getAuthorList(value:string){
  const token=localStorage.getItem('access_token');
    const response = await fetch(authorsUrl('?name='+value), {
        method: 'GET',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        }
      });
  
    return response;
}

export async function getAuthors(page:number,limit:number,query:string){
  const token=localStorage.getItem('access_token');
    const response = await fetch(authorsWithPaginationUrl(page,limit,query), {
        method: 'GET',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        }
      });
  
    return response;
}

export async function storeAuthor(data:Author){
    const token=localStorage.getItem('access_token');
      const response = await fetch(storeAuthorUrl, {
          method: 'POST',
          headers: { 
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify(data)
        });
    
      return response;
}

export async function getAuthor(id:number){
  const token=localStorage.getItem('access_token');
    const response = await fetch(authorUrl(id), {
        method: 'GET',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        }
      });
  
    return response;
}

export async function getAuthorByName(name:string){
  const token=localStorage.getItem('access_token');
    const response = await fetch(authorByNameUrl(name), {
        method: 'GET',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        }
      });
  
    return response;
}

export async function updateAuthor(data:Author,id:number){
  const token=localStorage.getItem('access_token');
  const response = await fetch(updateAuthorUrl(id), {
      method: 'PATCH',
      headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(data)
    });

  return response;
}

export async function updateAuthorStatus(id:number,status:boolean){
  const token=localStorage.getItem('access_token');
  const response = await fetch(updateAuthorStatusUrl(id), {
      method: 'PATCH',
      headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({status:status})
    });

  return response;
}

export async function deleteAuthor(id:number){
  const token=localStorage.getItem('access_token');
  const response = await fetch(deleteAuthorUrl(id), {
      method: 'DELETE',
      headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({id:id})
    });

  return response;
}
