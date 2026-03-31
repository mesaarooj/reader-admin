import { Category } from "@/types/interfaces/category/category";
import { categoriesUrl, categoriesWithPaginationUrl, categoryUrl, deleteCategoryUrl, parentCategoriesUrl, storeCategoryUrl, updateCategoryStatusUrl, updateCategoryUrl } from "@/utils/apiUrls";

export async function getCategoryList(value:string){
  const token=localStorage.getItem('access_token');
    const response = await fetch(categoriesUrl('?name='+value), {
        method: 'GET',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        }
      });
  
    return response;
}

export async function getParentCategoryList(value:string){
  const token=localStorage.getItem('access_token');
    const response = await fetch(parentCategoriesUrl(value), {
        method: 'GET',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        }
      });
  
    return response;
}


export async function getCategories(page:number,limit:number,query:string){
  const token=localStorage.getItem('access_token');
    const response = await fetch(categoriesWithPaginationUrl(page,limit,query), {
        method: 'GET',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        }
      });
  
    return response;
}

export async function storeCategory(data:Category){
    const token=localStorage.getItem('access_token');
      const response = await fetch(storeCategoryUrl, {
          method: 'POST',
          headers: { 
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify(data)
        });
    
      return response;
}

export async function getCategory(id:number){
  const token=localStorage.getItem('access_token');
    const response = await fetch(categoryUrl(id), {
        method: 'GET',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        }
      });
  
    return response;
}

export async function updateCategory(data:Category,id:number){
  const token=localStorage.getItem('access_token');
  const response = await fetch(updateCategoryUrl(id), {
      method: 'PATCH',
      headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(data)
    });

  return response;
}

export async function updateCategoryStatus(id:number,status:boolean){
  const token=localStorage.getItem('access_token');
  const response = await fetch(updateCategoryStatusUrl(id), {
      method: 'PATCH',
      headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({status:status})
    });

  return response;
}

export async function deleteCategory(id:number){
  const token=localStorage.getItem('access_token');
  const response = await fetch(deleteCategoryUrl(id), {
      method: 'DELETE',
      headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({id:id})
    });

  return response;
}


