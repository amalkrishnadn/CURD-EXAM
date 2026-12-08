import axiosConfig from "./axiosConfig";
import { BASEURL } from "./BaseURL";

export const getUsers = async () => {
  return await axiosConfig("GET", `${BASEURL}/users`, "");
};

export const addUsers = async (reqBody) => {
  return await axiosConfig("POST", `${BASEURL}/users`, reqBody);
};

export const deleteUser = async (id) => {
  return await axiosConfig("DELETE", `${BASEURL}/users/${id}`, "");
};

export const updateUser = async (id, reqBody) => {
  return await axiosConfig("PATCH", `${BASEURL}/users/${id}`, reqBody);
};
