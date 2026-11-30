import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchBills } from '../slices/billsSlice';
import { fetchPayments } from '../slices/paymentsSlice';

export default function Billing() {
  const dispatch = useDispatch();
  const bills = useSelector((s) => s.bills.items);
  const payments = useSelector((s) => s.payments.items);

  useEffect(() => { dispatch(fetchBills()); dispatch(fetchPayments()); }, [dispatch]);

  return (
    <>
      <div className="row between"><h2>Billing</h2><Link className="btn" to="/billing/new">Create bill</Link></div>
      <div className="card tw">
        <table>
          <thead><tr><th>Bill</th><th>Patient</th><th>Description</th><th>Amount</th><th>Status</th><th></th></tr></thead>
          <tbody>
            {bills.map((b) => (
              <tr key={b.id}>
                <td>#{b.id}</td><td>{b.patient?.name}</td><td>{b.description}</td><td>₹{b.amount}</td>
                <td><span className={`badge ${b.status}`}>{b.status}</span></td>
                <td><Link className="btn ghost sm" to={`/billing/${b.id}`}>{b.status === 'pending' ? 'View / Pay' : 'View'}</Link></td>
              </tr>
            ))}
            {!bills.length && <tr><td colSpan="6" className="muted">No bills yet.</td></tr>}
          </tbody>
        </table>
      </div>

      <h3>Payment history</h3>
      <div className="card tw">
        <table>
          <thead><tr><th>Date</th><th>Bill</th><th>Order ID</th><th>Payment ID</th><th>Amount</th><th>Status</th></tr></thead>
          <tbody>
            {payments.map((p) => (
              <tr key={p.id}>
                <td>{new Date(p.createdAt).toLocaleString('en-IN')}</td><td>#{p.bill?.id}</td><td>{p.razorpayOrderId}</td>
                <td>{p.razorpayPaymentId || '-'}</td><td>₹{p.amount}</td><td><span className={`badge ${p.status}`}>{p.status}</span></td>
              </tr>
            ))}
            {!payments.length && <tr><td colSpan="6" className="muted">No payments yet.</td></tr>}
          </tbody>
        </table>
      </div>
    </>
  );
}
