import api from "../api/axios";

export interface Client {
  id: number;
  name: string;
  birthDate?: string;
  cpf?: string;
  rg?: string;
  phone?: string;
}

export interface Address {
  id: number;
  street: string;
  number: string;
  city: string;
  state: string;
  zipCode: string;
}

export interface PaginatedClients {
  data: Client[];
  meta: {
    total: number;
    page: number;
    limit: number;
  };
}

export async function listClients(page = 1, limit = 10, q?: string) {
  const response = await api.get("/clients", {
    params: { page, limit, q },
  });
  return response.data as PaginatedClients;
}

export async function getClient(id: number) {
  const response = await api.get(`/clients/${id}`);
  return response.data as Client;
}

export async function createClient(data: ClientFormData) {
  const res = await api.post("/clients", data);
  return res.data;
}

export async function updateClient(id: number, data: ClientFormData) {
  const res = await api.put(`/clients/${id}`, data);
  return res.data;
}

export async function deleteClient(id: number) {
  const response = await api.delete(`/clients/${id}`);
  return response.data;
}

export async function listAddresses(clientId: number) {
  const response = await api.get(`/clients/${clientId}/addresses`);
  return response.data as Address[];
}

export async function addAddress(clientId: number, payload: any) {
  const response = await api.post(`/clients/${clientId}/addresses`, payload);
  return response.data;
}

export async function updateAddress(
  clientId: number,
  addressId: number,
  payload: any
) {
  const response = await api.put(
    `/clients/${clientId}/addresses/${addressId}`,
    payload
  );
  return response.data;
}

export async function deleteAddress(clientId: number, addressId: number) {
  const response = await api.delete(
    `/clients/${clientId}/addresses/${addressId}`
  );
  return response.data;
}
