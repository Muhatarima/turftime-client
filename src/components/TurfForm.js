'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { sendData } from '@/lib/api';
import { cities } from '@/lib/turf';

// The add page gives no turf. The edit page gives the old turf.
export default function TurfForm({ turf }) {
  const [error, setError] = useState('');
  const router = useRouter();

  async function handleSubmit(e) {
    e.preventDefault();
    const form = e.target;
    const newTurf = {
      name: form.name.value,
      city: form.city.value,
      address: form.address.value,
      price: Number(form.price.value),
      open_hour: Number(form.open_hour.value),
      close_hour: Number(form.close_hour.value),
    };

    let res;
    if (turf) {
      res = await sendData(`/turfs/${turf.id}`, 'PUT', newTurf);
    } else {
      res = await sendData('/turfs', 'POST', newTurf);
    }

    if (res.ok) {
      router.push('/dashboard/owner/turfs');
    } else {
      const data = await res.json();
      setError(data.message);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex max-w-md flex-col gap-4">
      <label>
        Name
        <input name="name" defaultValue={turf?.name} required className="w-full rounded border p-2" />
      </label>
      <label>
        City
        <select name="city" defaultValue={turf?.city} className="w-full rounded border p-2">
          {cities.map((city) => <option key={city}>{city}</option>)}
        </select>
      </label>
      <label>
        Address
        <input name="address" defaultValue={turf?.address} required className="w-full rounded border p-2" />
      </label>
      <label>
        Price for one hour (taka)
        <input name="price" type="number" min="100" max="50000" defaultValue={turf?.price} required className="w-full rounded border p-2" />
      </label>
      <label>
        Opening hour (6 means 6 AM)
        <input name="open_hour" type="number" min="0" max="23" defaultValue={turf?.open_hour} required className="w-full rounded border p-2" />
      </label>
      <label>
        Closing hour (22 means 10 PM)
        <input name="close_hour" type="number" min="1" max="24" defaultValue={turf?.close_hour} required className="w-full rounded border p-2" />
      </label>
      {error && <p className="text-red-600">{error}</p>}
      <button className="rounded bg-green-700 p-2 text-white">Save</button>
    </form>
  );
}
