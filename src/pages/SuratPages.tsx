import { useEffect, useState } from "react"
import type { Surat } from "../types/SuratType"
import { fetchSurat } from "../apis/SuratApi";
import SuratCard from "../components/SuratCard";
import { Link } from "react-router-dom";
import FireflyBackground from "../components/FireflyBackground";

const SuratPages = () => {
    const [surats, setSurats] = useState<Surat[]>([]);
    const [loading, setLoading] = useState<boolean>(true);

    useEffect(() => {
        const getSurats = async () => {
            try {
                const result = await fetchSurat();
                setSurats(result.data);
            } catch (error) {
                console.error(error)
            } finally {
                setLoading(false);
            }
        }
        getSurats();
    }, []);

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

    console.log(surats);
    return (
        <div className="flex justify-center">
            <div className="min-h-screen flex mt-5 sm:mt-7 flex-col w-full sm:w-11/12 items-center px-3 sm:px-0">
                {/* Header */}
                <div className="flex flex-col sm:flex-row justify-between w-full sm:w-11/12 h-auto sm:h-36 items-start sm:items-center gap-1 sm:gap-0 mb-2 sm:mb-0">
                    <h1 className="text-purple-600 text-4xl sm:text-6xl font-semibold font-fredoka mb-1 sm:mb-3 sm:ml-13">Al-Quran</h1>
                    <p className="text-sm sm:text-lg text-gray-500 font-fredoka">Assalamualaikum Mari Kita Membaca Alquran</p>
                </div>

                {/* List surat */}
                <div className="flex flex-col items-center w-full sm:w-11/12 mt-3 sm:mt-6">
                    <ul className="w-full flex flex-col items-center">
                        {surats.map(surat => (
                            <Link key={surat.nomor} to={`/surat/${surat.nomor}`} className="w-full max-w-2xl">
                                <SuratCard surat={surat} />
                            </Link>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    )
}

export default SuratPages