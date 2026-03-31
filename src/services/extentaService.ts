import { ExamAdd } from "@/types/interfaces/exam/examAdd";
import {
  deleteExtentaUrl,
  extentaUrl,
  extentaWithPaginationUrl,
  extentasUrl,
  storeExtentaUrl,
  updateExtentaStatusUrl,
  updateExtentaUrl,
} from "@/utils/apiUrls";

export async function getExtentaList(value: string) {
  const token = localStorage.getItem("access_token");
  const response = await fetch(extentasUrl("?query=" + value), {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });

  return response;
}

export async function getExtentas(page: number, limit: number, query: string) {
  const token = localStorage.getItem("access_token");
  const response = await fetch(extentaWithPaginationUrl(page, limit, query), {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });

  return response;
}

export async function storeExtenta(data: ExamAdd) {
  const token = localStorage.getItem("access_token");
  const response = await fetch(storeExtentaUrl, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  });

  return response;
}

export async function getExtenta(id: number) {
  const token = localStorage.getItem("access_token");
  const response = await fetch(extentaUrl(id), {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });

  return response;
}

export async function updateExtentaStatus(id:number,status:boolean){
  const token=localStorage.getItem('access_token');
  const response = await fetch(updateExtentaStatusUrl(id), {
      method: 'PATCH',
      headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({status:status})
    });

  return response;
}


export async function updateExtenta(data: ExamAdd, id: number) {
  const token = localStorage.getItem("access_token");
  const response = await fetch(updateExtentaUrl(id), {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  });

  return response;
}

export async function deleteExtenta(id: number) {
  const token = localStorage.getItem("access_token");
  const response = await fetch(deleteExtentaUrl(id), {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });

  return response;
}
