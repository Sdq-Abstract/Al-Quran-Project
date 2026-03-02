import { useEffect, useRef, useState } from "react";
import type { Surat, SuratNavigasi } from "../types/SuratType";
import { useNavigate, useParams, Link } from "react-router-dom";
import { getSuratById } from "../apis/SuratApi";
import FireflyBackground from "../components/FireflyBackground";

const SuratDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [suratDetail, setSuratDetail] = useState<Surat | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [playingAyat, setPlayingAyat] = useState<number | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const getSurat = async () => {
      try {
        setLoading(true);
        if (id) {
          const result = await getSuratById(id);
          setSuratDetail(result);
        }
      } catch (error) {
        navigate("/");
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    getSurat();
  }, [id, navigate]);

  useEffect(() => {
    return () => {
      audioRef.current?.pause();
      audioRef.current = null;
      setPlayingAyat(null);
    };
  }, [id]);

  const handlePlayAudio = (nomorAyat: number, audioUrl: string) => {
    if (playingAyat === nomorAyat) {
      audioRef.current?.pause();
      setPlayingAyat(null);
      return;
    }
    if (audioRef.current) audioRef.current.pause();
    const audio = new Audio(audioUrl);
    audioRef.current = audio;
    setPlayingAyat(nomorAyat);
    audio.play().catch((err) => {
      console.error("Audio gagal diputar:", err);
      setPlayingAyat(null);
    });
    audio.onended = () => setPlayingAyat(null);
  };

  const isValidNav = (nav: SuratNavigasi | false | undefined): nav is SuratNavigasi => {
    return !!nav && typeof nav === "object";
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <FireflyBackground />
        <div className="text-center z-10 relative">
          <div className="w-16 h-16 border-4 border-purple-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-purple-600 font-semibold font-fredoka text-xl">Memuat surat...</p>
        </div>
      </div>
    );
  }

  if (!suratDetail) return null;

  return (
    <div className="min-h-screen text-gray-800">
      <FireflyBackground />

      {/* Header */}
      <div className="sticky top-0 z-20 bg-white/70 backdrop-blur-md shadow-sm border-b border-purple-100">
        <div className="max-w-3xl mx-auto px-3 sm:px-4 py-3 flex items-center gap-4">
          <button
            onClick={() => navigate("/")}
            className="flex items-center gap-2 text-purple-500 hover:text-purple-700 transition-colors cursor-pointer"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span className="text-sm font-fredoka font-semibold">Kembali</span>
          </button>
          <div className="flex-1 text-center">
            <span className="text-purple-400 text-xs font-fredoka font-semibold uppercase tracking-widest">
              Surat ke-{suratDetail.nomor}
            </span>
          </div>
        </div>
      </div>

      {/* Hero Card */}
      <div className="max-w-3xl mx-auto px-3 sm:px-4 pt-6 sm:pt-8 pb-4 relative z-10">
        <div
          className="rounded-2xl p-5 sm:p-8 text-center relative overflow-hidden shadow-xl"
          style={{ background: "linear-gradient(135deg, #7c3aed 0%, #9333ea 50%, #6d28d9 100%)" }}
        >
          <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-white/10"></div>
          <div className="absolute -bottom-8 -left-8 w-32 h-32 rounded-full bg-white/10"></div>

          <p
            className="text-4xl sm:text-5xl font-bold mb-2 text-purple-100"
            style={{ fontFamily: "'Playpen Sans Arabic', cursive", direction: "rtl" }}
          >
            {suratDetail.nama}
          </p>

          <h1 className="text-2xl sm:text-3xl font-bold font-fredoka text-white mt-2">{suratDetail.namaLatin}</h1>
          <p className="text-purple-200 mt-1 text-base sm:text-lg font-fredoka italic">{suratDetail.arti}</p>

          <div className="flex justify-center gap-2 sm:gap-3 mt-4 sm:mt-5 flex-wrap">
            <span className="bg-white/20 backdrop-blur px-3 sm:px-4 py-1 sm:py-1.5 rounded-full text-xs sm:text-sm font-fredoka text-white">
              📍 {suratDetail.tempatTurun}
            </span>
            <span className="bg-white/20 backdrop-blur px-3 sm:px-4 py-1 sm:py-1.5 rounded-full text-xs sm:text-sm font-fredoka text-white">
              📖 {suratDetail.jumlahAyat} Ayat
            </span>
          </div>

          {suratDetail.nomor !== 9 && (
            <p
              className="mt-5 sm:mt-6 text-xl sm:text-2xl text-purple-100 leading-loose"
              style={{ fontFamily: "'Playpen Sans Arabic', cursive", direction: "rtl" }}
            >
              بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ
            </p>
          )}
        </div>

        {/* Deskripsi */}
        {suratDetail.deskripsi && (
          <div className="mt-4 bg-white/70 backdrop-blur rounded-xl p-4 sm:p-5 border border-purple-100 shadow-sm">
            <p
              className="text-gray-600 text-sm font-fredoka leading-relaxed"
              dangerouslySetInnerHTML={{ __html: suratDetail.deskripsi }}
            />
          </div>
        )}
      </div>

      {/* List Ayat */}
      <div className="max-w-3xl mx-auto px-3 sm:px-4 pb-16 space-y-4 mt-4 relative z-10">
        {suratDetail.ayat && suratDetail.ayat.length > 0 ? (
          suratDetail.ayat.map((ayat) => (
            <div
              key={ayat.nomorAyat}
              className="bg-white/70 backdrop-blur border border-purple-100 rounded-2xl p-4 sm:p-6 shadow-sm hover:shadow-md hover:border-purple-300 transition-all"
            >
              {/* Nomor + Tombol Audio */}
              <div className="flex items-center justify-between mb-3 sm:mb-4">
                <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-purple-600 flex items-center justify-center text-xs sm:text-sm font-bold text-white font-fredoka shrink-0">
                  {ayat.nomorAyat}
                </div>
                <button
                  onClick={() => handlePlayAudio(ayat.nomorAyat, ayat.audio["02"])}
                  className={`flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-fredoka font-semibold transition-all cursor-pointer ${
                    playingAyat === ayat.nomorAyat
                      ? "bg-purple-600 text-white shadow-md"
                      : "bg-purple-100 text-purple-600 hover:bg-purple-200"
                  }`}
                >
                  {playingAyat === ayat.nomorAyat ? (
                    <>
                      <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5 sm:w-4 sm:h-4" fill="currentColor" viewBox="0 0 24 24">
                        <rect x="6" y="4" width="4" height="16" rx="1" />
                        <rect x="14" y="4" width="4" height="16" rx="1" />
                      </svg>
                      Pause
                    </>
                  ) : (
                    <>
                      <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5 sm:w-4 sm:h-4" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                      Dengarkan
                    </>
                  )}
                </button>
              </div>

              <p
                className="text-right text-2xl sm:text-3xl text-gray-800 mb-3 sm:mb-4"
                style={{
                  fontFamily: "'Playpen Sans Arabic', cursive",
                  direction: "rtl",
                  lineHeight: "2.8",
                }}
              >
                {ayat.teksArab}
              </p>

              <hr className="border-purple-100 mb-3 sm:mb-4" />

              <p className="text-purple-400 text-xs sm:text-sm italic mb-2 leading-relaxed font-fredoka">
                {ayat.teksLatin}
              </p>

              <p className="text-gray-700 text-sm sm:text-base leading-relaxed font-fredoka">
                {ayat.teksIndonesia}
              </p>
            </div>
          ))
        ) : (
          <div className="text-center py-10 text-gray-400 font-fredoka">
            Ayat tidak tersedia.
          </div>
        )}
      </div>

      {/* Navigasi Surat */}
      <div className="max-w-3xl mx-auto px-3 sm:px-4 pb-12 flex justify-between gap-3 sm:gap-4 relative z-10">
        {isValidNav(suratDetail.suratSebelumnya) && (
          <Link
            to={`/surat/${suratDetail.suratSebelumnya.nomor}`}
            className="flex-1 bg-white/70 backdrop-blur hover:bg-purple-50 border border-purple-100 hover:border-purple-300 rounded-xl p-3 sm:p-4 text-left transition-all shadow-sm"
          >
            <p className="text-purple-400 text-xs font-fredoka mb-1">← Sebelumnya</p>
            <p className="text-gray-800 font-fredoka font-semibold text-sm sm:text-base">{suratDetail.suratSebelumnya.namaLatin}</p>
            <p className="text-purple-400 text-xs font-fredoka">{suratDetail.suratSebelumnya.jumlahAyat} ayat</p>
          </Link>
        )}

        {isValidNav(suratDetail.suratSelanjutnya) && (
          <Link
            to={`/surat/${suratDetail.suratSelanjutnya.nomor}`}
            className="flex-1 bg-white/70 backdrop-blur hover:bg-purple-50 border border-purple-100 hover:border-purple-300 rounded-xl p-3 sm:p-4 text-right transition-all shadow-sm"
          >
            <p className="text-purple-400 text-xs font-fredoka mb-1">Selanjutnya →</p>
            <p className="text-gray-800 font-fredoka font-semibold text-sm sm:text-base">{suratDetail.suratSelanjutnya.namaLatin}</p>
            <p className="text-purple-400 text-xs font-fredoka">{suratDetail.suratSelanjutnya.jumlahAyat} ayat</p>
          </Link>
        )}
      </div>
    </div>
  );
};

export default SuratDetailPage;