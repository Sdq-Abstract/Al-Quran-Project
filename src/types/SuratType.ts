export type AudioMap = {
  "01": string;
  "02": string;
  "03": string;
  "04": string;
  "05": string;
  "06": string;
};

export type Ayat = {
  nomorAyat: number;
  teksArab: string;
  teksLatin: string;
  teksIndonesia: string;
  audio: AudioMap;
};

// API mengembalikan false jika tidak ada surat sebelumnya/selanjutnya
export type SuratNavigasi = {
  nomor: number;
  nama: string;
  namaLatin: string;
  jumlahAyat: number;
};

export type Surat = {
  nama: string;
  nomor: number;
  namaLatin: string;
  jumlahAyat: number;
  tempatTurun: string;
  arti: string;
  deskripsi: string;
  audioFull?: AudioMap;
  // hanya ada saat fetch detail (by id)
  ayat?: Ayat[];
  suratSelanjutnya?: SuratNavigasi | false;
  suratSebelumnya?: SuratNavigasi | false;
};