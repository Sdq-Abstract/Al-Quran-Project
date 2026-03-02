import type { Surat } from "../types/SuratType";

interface ApiResponse {
  code: number;
  message: string;
  data: Surat[];
}

interface SuratDetailResponse {
  code: number;
  message: string;
  data: Surat;
}

const url = "https://equran.id/api/v2/surat";

const checkResponse = async (res: Response) => {
  if (!res.ok) {
    const errorData = await res.json();
    throw new Error(errorData.message || "Failed to fetch");
  }
  return res.json();
};

export const fetchSurat = async (): Promise<ApiResponse> => {
  try {
    const response = await fetch(`${url}`);
    return checkResponse(response);
  } catch (error: any) {
    console.error(error);
    throw new Error(error.message || "Failed to fetch");
  }
};

export const getSuratById = async (id: string): Promise<Surat> => {
  try {
    const response = await fetch(`${url}/${id}`);
    const result: SuratDetailResponse = await checkResponse(response);
    return result.data; 
  } catch (error: any) {
    console.error(error);
    throw new Error(error.message || "Failed to fetch");
  }
};