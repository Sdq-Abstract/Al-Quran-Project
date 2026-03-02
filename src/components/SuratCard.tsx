import type { Surat } from "../types/SuratType"

type Props = {
    surat: Surat
}

const SuratCard = ({surat} : Props) => {
  return (
    <div className="border border-gray-200 rounded-lg mt-4 shadow-xl flex justify-between w-full max-w-2xl cursor-pointer bg-white items-center hover:scale-105">

      <div className="flex gap-2 sm:gap-3 h-14 sm:h-18 items-center ml-2">
        <h1 className="text-base sm:text-xl font-semibold">{surat.nomor}.</h1>
        <h1 className="text-black font-fredoka text-base sm:text-xl font-semibold">{surat.namaLatin}</h1>
      </div>

      <div className="flex flex-col mx-1 sm:mx-2 my-2 justify-center items-center">
        <h1 className="font-fredoka text-gray-500 text-xs sm:text-base">{surat.jumlahAyat} Ayat</h1>
        <h1 className="font-fredoka text-gray-500 text-xs sm:text-base">{surat.tempatTurun}</h1>
      </div>

      <div className="mx-2 sm:mx-4">
        <h1 className="font-arab text-xl sm:text-2xl text-purple-600">{surat.nama}</h1>
      </div>

    </div>
  )
}

export default SuratCard