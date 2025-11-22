import request, { handleAxiosError } from "@/utils/baseRequest";

export async function getAllTpModul({ params }) {
  try {
    const response = await request({
      method: "get",
      url: "/tp-modul",
      params,
    });
    return response.data;
  } catch (error) {
    return handleAxiosError(error);
  }
}

export async function getTpModulById({ id }) {
  try {
    const response = await request.get(`/tp-modul/${id}`);
    return response.data;
  } catch (error) {
    return handleAxiosError(error);
  }
}

export async function createTpModul({ body }) {
  try {
    const response = await request.post("/tp-modul", body);
    return response.data;
  } catch (error) {
    return handleAxiosError(error);
  }
}

export async function updateTpModul({ id, body }) {
  try {
    const response = await request.patch(`/tp-modul/${id}`, body);
    return response.data;
  } catch (error) {
    return handleAxiosError(error);
  }
}

export async function deleteTpModul({ id }) {
  try {
    const response = await request.delete(`/tp-modul/${id}`);
    return response.data;
  } catch (error) {
    return handleAxiosError(error);
  }
}
