"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function IntroPage() {
  const router = useRouter();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Trigger fade-in animation after component mounts
    setTimeout(() => setIsVisible(true), 100);
  }, []);

  const handleEnter = () => {
    router.push("/");
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Slow-moving glowing orbs */}
        <div className="absolute -top-40 -left-40 h-96 w-96 animate-pulse rounded-full bg-amber-500/10 blur-3xl" />
        <div className="absolute -bottom-40 -right-40 h-96 w-96 animate-pulse rounded-full bg-blue-500/10 blur-3xl" style={{ animationDelay: "2s", animationDuration: "8s" }} />
        <div className="absolute top-1/2 left-1/4 h-64 w-64 animate-pulse rounded-full bg-emerald-500/5 blur-3xl" style={{ animationDelay: "4s", animationDuration: "10s" }} />
        
        {/* Subtle grid pattern overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:50px_50px]" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex min-h-screen items-center justify-center px-4 py-12">
        <div
          className={`w-full max-w-4xl text-center transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          {/* Bismillah */}
          <div className="mb-8">
            <p className="quranic-text arabic-text text-3xl font-light text-slate-300 sm:text-4xl md:text-5xl" dir="rtl">
              بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ
            </p>
          </div>

          {/* Dedication Message */}
          <div className="arabic-text mb-8 space-y-6 text-lg leading-relaxed text-slate-200 sm:text-xl md:text-2xl" dir="rtl">
            <p className="font-light">
              هذا العمل خالص لوجه الله تعالى، وصدقة جارية على روح
            </p>
            
            {/* Prominent Name with Animation */}
            <div className="my-8">
              <p className="mb-2 font-light">المرحومة بإذن الله تعالى /</p>
              <span className="name-highlight inline-block text-4xl font-medium text-amber-400 sm:text-5xl md:text-6xl">
                فايزة
              </span>
            </div>

            <p className="font-light">
              نسأل الله أن يتقبلها قبولاً حسناً، ويجعل القرآن نوراً لها في قبرها وشفيعاً لها يوم القيامة.
            </p>

            <p className="font-light">
              اللهم اغفر لها وارحمها، وعافها واعف عنها، وأكرم نزلها ووسع مدخلها.
            </p>

            <p className="font-light">
              اللهم اجعل قبرها روضة من رياض الجنة ولا تجعله حفرة من حفر النار.
            </p>

            <p className="mt-8 text-2xl font-medium text-amber-400 sm:text-3xl md:text-4xl">
              آمـــــــــين
            </p>

            <p className="mt-8 text-base text-slate-300 sm:text-lg">
              فضلاً، لا تنسوها من صالح دعواتكم وإهدائها الفاتحة.
            </p>
          </div>

          {/* Enter Button */}
          <div className="mt-12">
            <button
              onClick={handleEnter}
              className="group relative overflow-hidden rounded-full bg-gradient-to-r from-amber-600 via-amber-500 to-amber-600 px-12 py-4 text-xl font-semibold text-white shadow-lg shadow-amber-500/25 transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-amber-500/40 active:scale-95"
            >
              {/* Shimmer effect */}
              <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-1000 group-hover:translate-x-full" />
              
              {/* Button text */}
              <span className="arabic-text relative z-10" dir="rtl">
                الدخول للموقع
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

