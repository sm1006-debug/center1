import Link from 'next/link';
import { fetchUsers } from '@/lib/api';
import { login } from '@/lib/auth';
import { redirect } from 'next/navigation';

export default function LoginPage() {
  async function handleLogin(formData: FormData) {
    'use server';
    const email = formData.get('email') as string;
    const password = formData.get('password') as string;
    
    const users = await fetchUsers();
    // Apps Script 리턴값은 2차원 배열 (id, email, password, name, createdAt)
    const userRow = users.find((row: any[]) => row[1] === email && row[2] === password);
    
    if (!userRow) {
      redirect('/login?error=invalid');
    }

    const userData = {
      id: userRow[0],
      email: userRow[1],
      name: userRow[3]
    };

    await login(userData);
    redirect('/dashboard');
  }

  return (
    <main className="min-h-screen bg-slate-950 flex items-center justify-center p-6 relative">
      <div className="w-full max-w-sm z-10 flex flex-col items-center">
        <h1 className="text-3xl font-bold text-white mb-2">로그인</h1>
        <p className="text-slate-400 mb-8 text-sm">계정에 로그인하여 일정을 확인하세요</p>
        
        <form action={handleLogin} className="w-full flex flex-col gap-4">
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
            로그인
          </button>
        </form>
        
        <div className="mt-6 text-sm text-slate-400">
          계정이 없으신가요?{' '}
          <Link href="/signup" className="text-indigo-400 hover:underline">
            회원가입
          </Link>
        </div>
      </div>
    </main>
  );
}
