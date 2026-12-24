'use client';
import { useEffect, useState } from 'react';
import { getData } from '@/lib/api';

export default function PaymentsPage() {
  const [payments, setPayments] = useState(null);

  useEffect(() => {
    getData('/payments').then((data) => setPayments(data.payments));
  }, []);

  if (!payments) return <p>Loading...</p>;

  return (
    <div>
      <h1 className="mb-4 text-2xl font-bold">Payments</h1>
      {payments.length === 0 && <p>No payments yet.</p>}
      {payments.map((payment) => (
        <div key={payment.id} className="mb-3 rounded border p-3">
          <p className="font-bold">{payment.amount} taka, {payment.status}</p>
          <p>{payment.player_name} for {payment.turf_name}</p>
          <p className="text-sm break-all">{payment.tran_id}</p>
        </div>
      ))}
    </div>
  );
}
