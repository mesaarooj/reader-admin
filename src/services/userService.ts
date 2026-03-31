import { User } from "@/types/interfaces/user/user";
import { UserProfile } from "@/types/interfaces/user/userProfile";
import { UserProfilePwd } from "@/types/interfaces/user/userProfilePwd";
import { updateUserUrl,usersUrl,storeUserUrl, deleteUserUrl, updateUserStatusUrl, updateUserPwdUrl } from "@/utils/apiUrls";

export async function userList(page:number,limit:number,query:string){
  const token=localStorage.getItem('access_token');
    const response = await fetch(usersUrl(page,limit,query), {
        method: 'GET',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        }
      });
  
    return response;
}

export async function storeUser(data:User){
  const token=localStorage.getItem('access_token');
    const response = await fetch(storeUserUrl, {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({name:data.name,email:data.email,password:data.password})
      });
  
    return response;
}

export async function updateUser(data:UserProfile,id:number){
    const token=localStorage.getItem('access_token');
    const response = await fetch(updateUserUrl(id), {
        method: 'PATCH',
        headers: { 
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(data)
      });
  
    return response;
  }

  export async function updateUserPwd(data:UserProfilePwd,id:number){
    const token=localStorage.getItem('access_token');
    const response = await fetch(updateUserPwdUrl(id), {
        method: 'PATCH',
        headers: { 
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(data)
      });
  
    return response;
  }


  export async function deleteUser(id:number){
    const token=localStorage.getItem('access_token');
    const response = await fetch(deleteUserUrl(id), {
        method: 'DELETE',
        headers: { 
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({id:id})
      });
  
    return response;
  }

  export async function updateUserStatus(id:number,status:boolean){
    const token=localStorage.getItem('access_token');
    const response = await fetch(updateUserStatusUrl(id), {
        method: 'PATCH',
        headers: { 
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({status:status})
      });
  
    return response;
  }

  export async function getUser(id:number){
    const token=localStorage.getItem('access_token');
    const response = await fetch(updateUserUrl(id), {
        method: 'GET',
        headers: { 
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
        }
      });
  
    return response;
  }