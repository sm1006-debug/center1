import Link from 'next/link';
import { signupUser, fetchUsers } from '@/lib/api';
import { redirect } from 'next/navigation';

export default function SignupPage() {
  async function handleSignup(formData: FormData) {
    'use server';
    const name = formData.get('name') as string;
    const email = formData.get('email') as string;
    const password = formData.get('password') as string;
    
    // 이메일 중복 체크
    const users = await fetchUsers();
    const isDuplicate = users.some((row: any[]) => row[1] === email);
    if (isDuplicate) {
      // 에러 처리는 간략하게 redirect로 구현 (실무에서는 상태 관리 권장)
      redirect('/signup?error=duplicate');
    }

    const id = crypto.randomUUID();
    await signupUser({ id, email, password, name });
    
    redirect('/login?success=registered');
  }

  return (
    <main className="min-h-screen bg-slate-950 flex items-center justify-center p-6 relative">
      <div className="w-full max-w-sm z-10 flex flex-col items-center">
        <h1 className="text-3xl font-bold text-white mb-2">회원가입</h1>
        <p className="text-slate-400 mb-8 text-sm">새로운 계정을 생성하세요</p>
        
        <form action={handleSignup} className="w-full flex flex-col gap-4">
          <input
            type="text"
            name="name"
            placeholder="이름"
            className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-800 text-slate-200 focus:outline-none focus:border-indigo-500 transition-colors"
            required
          />
          <input
            type="email"
            name="email"
            placeholder="이메일"
            className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-800 text-slate-200 focus:outline-none focus:border-indigo-500 transition-colors"
            required
          />
          <input
            type="password"
            name="password"
            placeholder="비밀번호"
            className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-800 text-slate-200 focus:outline-none focus:border-indigo-500 transition-colors"
            required
          />
          <button
            type="submit"
            className="w-full py-3.5 mt-2 text-center font-semibold text-slate-950 bg-indigo-500 hover:bg-indigo-400 active:scale-[0.98] transition-all rounded-xl"
          >
            회원가입 완료
          </button>
        </form>
        
        <div className="mt-6 text-sm text-slate-400">
          이미 계정이 있으신가요?{' '}
          <Link href="/login" className="text-indigo-400 hover:underline">
            로그인
          </Link>
        </div>
      </div>
    </main>
  );
}
