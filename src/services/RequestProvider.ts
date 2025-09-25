import axios from "axios";

const BASE_URL = "https://jsonplaceholder.typicode.com";

export const axiosApiInstance = axios.create({
  baseURL: BASE_URL,
  headers: { "Content-Type": "application/json" },
});
//
axiosApiInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    if (!error.response) {
      error.message = "Network error, please try again";
    } else {
      switch (error.response.status) {
        case 400:
          error.message = "Invalid request";
          break;
        case 401:
          error.message = "Unauthorized";
          break;
        case 404:
          error.message = "Not found";
          break;
        case 500:
          error.message = "Server error";
          break;
        default:
          error.message = "Unexpected error";
      }
    }
    return Promise.reject(error);
  }
);
//
export const get = async <T>(url: string, params?: object): Promise<T> => {
  const { data } = await axiosApiInstance.get(url, { params });
  return data;
};

export const post = async <T>(
  url: string,
  body: object,
  params?: object
): Promise<T> => {
  const { data } = await axiosApiInstance.post(url, body, { params });
  return data;
};

export const put = async <T>(url: string, body: object): Promise<T> => {
  const { data } = await axiosApiInstance.put(url, body);
  return data;
};

export const del = async <T>(url: string): Promise<T> => {
  const { data } = await axiosApiInstance.delete(url);
  return data;
};
