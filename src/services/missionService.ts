import {
  deleteMissionUrl,
  missionUrl,
  missionsWithPaginationUrl,
  storeMissionUrl,
  updateMissionStatusUrl,
  updateMissionUrl,
} from "@/utils/apiUrls";

export async function getMissions(filterParams: string) {
  const token = localStorage.getItem("access_token");
  const response = await fetch(missionsWithPaginationUrl(filterParams), {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });

  return response;
}

export async function getMission(key: string) {
  const token = localStorage.getItem("access_token");
  const response = await fetch(missionUrl(key), {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });

  return response;
}

export async function storeMission(data: any) {
  const token = localStorage.getItem("access_token");
  const response = await fetch(storeMissionUrl, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
    },
    body: data,
  });

  return response;
}

export async function updateMission(data: any, key: string) {
  const token = localStorage.getItem("access_token");
  const response = await fetch(updateMissionUrl(key), {
    method: "PUT",
    headers: {
      Authorization: `Bearer ${token}`,
    },
    body: data,
  });

  return response;
}

export async function deleteMission(key: string) {
  const token = localStorage.getItem("access_token");
  const response = await fetch(deleteMissionUrl(key), {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ id: key }),
  });

  return response;
}

export async function updateMissionStatus(key: string, status: boolean) {
  const token = localStorage.getItem("access_token");
  const response = await fetch(updateMissionStatusUrl(key), {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ status: status }),
  });

  return response;
}
