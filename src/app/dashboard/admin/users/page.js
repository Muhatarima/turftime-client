'use client';
import { useEffect, useState } from 'react';
import { getData, sendChange } from '@/lib/api';

export default function UsersPage() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    getData('/users').then((data) => setUsers(data.users));
  }, []);

  async function changeUser(path, body) {
    await sendChange(path, 'PATCH', body);

    // Load the list again to show the change
    const data = await getData('/users');
    setUsers(data.users);
  }

  return (
    <div>
      <h1 className="mb-4 text-2xl font-bold">Users</h1>
      {users.map((user) => (
        <div key={user.id} className="mb-3 flex flex-wrap items-center gap-3 rounded border p-3">
          <p className="flex-1">{user.name}<br />{user.email}</p>
          <select
            value={user.role}
            onChange={(e) => changeUser(`/users/${user.id}/role`, { role: e.target.value })}
            className="rounded border p-2"
          >
            <option value="player">Player</option>
            <option value="owner">Owner</option>
            <option value="admin">Admin</option>
          </select>
          <button onClick={() => changeUser(`/users/${user.id}/block`)} className="rounded border p-2">
            {user.is_blocked ? 'Unblock' : 'Block'}
          </button>
        </div>
      ))}
    </div>
  );
}
