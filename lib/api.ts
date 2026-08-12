const APPS_SCRIPT_URL = process.env.NEXT_PUBLIC_APPS_SCRIPT_URL!;

export async function fetchUsers() {
  const res = await fetch(`${APPS_SCRIPT_URL}?action=getUsers`, { cache: 'no-store' });
  if (!res.ok) throw new Error('Failed to fetch users');
  return res.json();
}

export async function fetchSchedules() {
  const res = await fetch(`${APPS_SCRIPT_URL}?action=getSchedules`, { cache: 'no-store' });
  if (!res.ok) throw new Error('Failed to fetch schedules');
  return res.json();
}

export async function signupUser(data: any) {
  const res = await fetch(APPS_SCRIPT_URL, {
    method: 'POST',
    body: JSON.stringify({ action: 'signup', ...data }),
  });
  if (!res.ok) throw new Error('Failed to signup');
  return res.json();
}

export async function addSchedule(data: any) {
  const res = await fetch(APPS_SCRIPT_URL, {
    method: 'POST',
    body: JSON.stringify({ action: 'addSchedule', ...data }),
  });
  if (!res.ok) throw new Error('Failed to add schedule');
  return res.json();
}
