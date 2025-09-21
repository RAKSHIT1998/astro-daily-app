import { HoroscopeDisplay } from "@/components/horoscope-display";

export default function HoroscopePage() {
    return (
        <div className="min-h-screen w-full flex flex-col items-center justify-start p-4 md:p-8">
            <HoroscopeDisplay />
        </div>
    );
}
