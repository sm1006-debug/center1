import Link from 'next/link';

export default function HomePage() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-between items-center p-6 relative overflow-hidden">
      {/* 배경 트렌디 그래픽 효과 */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] bg-indigo-600/20 blur-[130px] rounded-full pointer-events-none" />

      {/* 상단 브랜딩 영역 */}
      <header className="w-full max-w-md pt-16 text-center z-10 flex flex-col items-center">
        <span className="px-3 py-1 text-xs font-semibold tracking-wider text-indigo-400 bg-indigo-500/10 border border-indigo-500/20 rounded-full mb-4">
          (현장실습센터)
        </span>
        <h1 className="text-4xl font-extrabold tracking-tight bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
          스케줄 플랫폼
        </h1>
        <p className="text-sm text-slate-400 mt-3 leading-relaxed max-w-xs">
          팀의 일정을 구글 시트 백오피스로 쉽고 트렌디하게 공유하세요.
        </p>
      </header>

      {/* 하단 버튼 영역 (요구사항: 중앙 하단 로그인, 그 아래 회원가입) */}
      <footer className="w-full max-w-sm pb-12 z-10 flex flex-col gap-3">
        <Link
          href="/login"
          className="w-full py-4 text-center font-semibold text-slate-950 bg-white hover:bg-slate-100 active:scale-[0.98] transition-all rounded-2xl shadow-lg shadow-white/5"
        >
          로그인
        </Link>
        <Link
          href="/signup"
          className="w-full py-3.5 text-center font-medium text-slate-300 hover:text-white hover:bg-slate-900/60 active:scale-[0.98] transition-all border border-slate-800 rounded-2xl"
        >
          회원가입
        </Link>
      </footer>
    </main>
  );
}
