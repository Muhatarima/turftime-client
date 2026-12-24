'use client';
import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import TurfForm from '@/components/TurfForm';
import { getData } from '@/lib/api';

export default function EditTurfPage() {
  const { id } = useParams();
  const [turf, setTurf] = useState(null);

  useEffect(() => {
    getData(`/turfs/${id}`).then((data) => setTurf(data.turf));
  }, [id]);

  if (!turf) return <p>Loading...</p>;

  return (
    <div>
      <h1 className="mb-4 text-2xl font-bold">Edit turf</h1>
      <TurfForm turf={turf} />
    </div>
  );
}
