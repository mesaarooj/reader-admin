import { loginUrl,sendPwdResetLinkUrl,updatePwdUrl } from "@/utils/apiUrls";
import Cookies from 'js-cookie';
export async function authenticate(data){
    const response = await fetch(loginUrl, {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(data)
      });

    return response;
}

export async function getUser(){
    const user=localStorage.getItem('user');
    const authToken=localStorage.getItem("access_token");
    return { user:user,authToken:authToken};
}

export function getCookieUser(req,cookie){
    const { cookies } = req.headers;
  const parsedCookies = cookie.parse(req.cookies.get("authToken")?.value || ''); // safely parse cookies
  const authData = parsedCookies.authData;
  let user = null;
  if (authData) {
    const matches = authData.match(/user=([^;]*)/); // regex to find the user data part
    if (matches) {
      user = JSON.parse(decodeURIComponent(matches[1]));
    }
  }
  return user
}

export async function logout(){
  const response = await fetch('/api/logout', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
  });
  return response;

}

export async function sendPwdResetLink(data){
  const response = await fetch(sendPwdResetLinkUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });

  return response;
}

export async function updatePwd(data){
  const response = await fetch(updatePwdUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });

  return response;
}

export function removeCredential(){
  localStorage.removeItem('user');
  localStorage.removeItem('access_token');
  Cookies.remove('authToken');
  return true;
}