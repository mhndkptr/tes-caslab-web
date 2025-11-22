import request, { handleAxiosError } from "@/utils/baseRequest";

export async function getAllCategories({ params }) {
  try {
    const response = await request({
      method: "get",
      url: "/category",
      params,
    });
    return response.data;
  } catch (error) {
    return handleAxiosError(error);
  }
}

export async function getCategoryById({ id }) {
  try {
    const response = await request.get(`/category/${id}`);
    return response.data;
  } catch (error) {
    return handleAxiosError(error);
  }
}

export async function createCategory({ body }) {
  try {
    const response = await request.post("/category", body);
    return response.data;
  } catch (error) {
    return handleAxiosError(error);
  }
}

export async function updateCategory({ id, body }) {
  try {
    const response = await request.patch(`/category/${id}`, body);
    return response.data;
  } catch (error) {
    return handleAxiosError(error);
  }
}

export async function deleteCategory({ id }) {
  try {
    const response = await request.delete(`/category/${id}`);
    return response.data;
  } catch (error) {
    return handleAxiosError(error);
  }
}
