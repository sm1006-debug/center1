import { getSession, logout } from '@/lib/auth';
import { fetchSchedules, addSchedule } from '@/lib/api';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';

export default async function DashboardPage() {
  const session = await getSession();
  
  // 인증 체크
  if (!session) {
    redirect('/login');
  }

  // 일정 데이터 불러오기 (서버 사이드)
  const schedulesRaw = await fetchSchedules();
  // Apps Script 리턴 포맷: [id, userId, userName, title, startDate, endDate, category, createdAt]
  const schedules = schedulesRaw.map((row: any[]) => ({
    id: row[0],
    userId: row[1],
    userName: row[2],
    title: row[3],
    startDate: row[4],
    endDate: row[5],
    category: row[6],
    createdAt: row[7]
  }));

  async function handleAddSchedule(formData: FormData) {
    'use server';
    const userSession = await getSession();
    if (!userSession) return;
    
    const title = formData.get('title') as string;
    const startDate = formData.get('startDate') as string;
    const endDate = formData.get('endDate') as string;
    const category = formData.get('category') as string;
    
    const newSchedule = {
      id: crypto.randomUUID(),
      userId: userSession.user.id,
      userName: userSession.user.name,
      title,
      startDate,
      endDate,
      category
    };

    await addSchedule(newSchedule);
    revalidatePath('/dashboard');
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-8">
      <header className="flex justify-between items-center mb-10">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
            팀 스케줄 대시보드
          </h1>
          <p className="text-slate-400 mt-2">환영합니다, {session.user.name}님! 일정을 관리하세요.</p>
        </div>
        <form action={async () => {
          'use server';
          await logout();
          redirect('/');
        }}>
          <button className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-sm font-medium transition-colors">
            로그아웃
          </button>
        </form>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-2xl p-6 min-h-[400px]">
          <h2 className="text-xl font-semibold mb-4 text-white">일정 목록</h2>
          
          {schedules.length === 0 ? (
            <div className="text-slate-500 flex items-center justify-center h-48">
              등록된 일정이 없습니다.
            </div>
          ) : (
            <div className="flex flex-col gap-3">
              {schedules.map((schedule: any) => (
                <div key={schedule.id} className="p-4 bg-slate-950 border border-slate-800 rounded-xl flex flex-col gap-1">
                  <div className="flex justify-between items-start">
                    <span className="font-semibold text-slate-200">{schedule.title}</span>
                    <span className="text-xs px-2 py-1 bg-indigo-500/10 text-indigo-400 rounded-full border border-indigo-500/20">
                      {schedule.category}
                    </span>
                  </div>
                  <div className="text-sm text-slate-400 mt-1">
                    {new Date(schedule.startDate).toLocaleDateString()} ~ {new Date(schedule.endDate).toLocaleDateString()}
                  </div>
                  <div className="text-xs text-slate-500 mt-2 text-right">
                    작성자: {schedule.userName}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
        
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 h-fit">
          <h2 className="text-xl font-semibold mb-4 text-white">새 일정 등록</h2>
          <form action={handleAddSchedule} className="flex flex-col gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-400 mb-1">일정 제목</label>
              <input type="text" name="title" required className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-sm text-slate-200 focus:outline-none focus:border-indigo-500" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1">시작일</label>
                <input type="date" name="startDate" required className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-sm text-slate-200 focus:outline-none focus:border-indigo-500" />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1">종료일</label>
                <input type="date" name="endDate" required className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-sm text-slate-200 focus:outline-none focus:border-indigo-500" />
              </div>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-400 mb-1">카테고리</label>
              <select name="category" required className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-sm text-slate-200 focus:outline-none focus:border-indigo-500">
                <option value="업무">업무</option>
                <option value="개인">개인</option>
                <option value="회의">회의</option>
              </select>
            </div>
            <button type="submit" className="mt-2 w-full py-2.5 bg-indigo-500 hover:bg-indigo-400 text-slate-950 font-semibold rounded-lg transition-colors">
              등록하기
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
