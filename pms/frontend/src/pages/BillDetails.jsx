import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchBill } from '../slices/billsSlice';
import { createOrder, verifyPayment } from '../slices/paymentsSlice';

const loadRazorpay = () => new Promise((resolve) => {
  if (window.Razorpay) return resolve(true);
  const s = document.createElement('script');
  s.src = 'https://checkout.razorpay.com/v1/checkout.js';
  s.onload = () => resolve(true);
  s.onerror = () => resolve(false);
  document.body.appendChild(s);
});

export default function BillDetails() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const bill = useSelector((s) => s.bills.current);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState({ text: '', ok: false });

  const reload = () => dispatch(fetchBill(id));
  useEffect(() => { reload(); /* eslint-disable-next-line */ }, [id]);

  const pay = async () => {
    setBusy(true); setMsg({ text: '', ok: false });
    try {
      if (!(await loadRazorpay())) throw new Error('Could not load Razorpay. Check your internet connection.');
      const order = await dispatch(createOrder(bill.id)).unwrap();
      const rzp = new window.Razorpay({
        key: order.key, amount: order.amount, currency: order.currency, order_id: order.orderId,
        name: 'Patient Management System', description: `Bill #${bill.id} - ${bill.description}`,
        handler: async (resp) => {
          try { await dispatch(verifyPayment(resp)).unwrap(); setMsg({ text: 'Payment successful and verified.', ok: true }); }
          catch (e) { setMsg({ text: e || 'Payment verification failed.', ok: false }); }
          await reload(); setBusy(false);
        },
        modal: { ondismiss: () => { setBusy(false); reload(); } },
      });
      rzp.on('payment.failed', (r) => setMsg({ text: r.error?.description || 'Payment failed.', ok: false }));
      rzp.open();
    } catch (e) { setMsg({ text: typeof e === 'string' ? e : e.message, ok: false }); setBusy(false); }
  };

  if (!bill || String(bill.id) !== id) return <p className="muted">Loading...</p>;

  const rows = [['Bill ID', `#${bill.id}`], ['Patient', bill.patient?.name], ['Description', bill.description], ['Amount', `₹${bill.amount}`], ['Created', new Date(bill.createdAt).toLocaleString('en-IN')]];
  return (
    <>
      <div className="row between"><h2>Bill details</h2><Link className="btn ghost" to="/billing">Back</Link></div>
      <div className="card">
        <table><tbody>
          {rows.map(([k, v]) => <tr key={k}><th>{k}</th><td>{v}</td></tr>)}
          <tr><th>Payment status</th><td><span className={`badge ${bill.status}`}>{bill.status}</span></td></tr>
        </tbody></table>
        {msg.text && <p className={msg.ok ? 'ok' : 'err'}>{msg.text}</p>}
        {bill.status !== 'paid' && <div className="row" style={{ marginTop: 12 }}><button disabled={busy} onClick={pay}>{busy ? 'Processing...' : `Pay ₹${bill.amount} with Razorpay`}</button></div>}
      </div>

      <h3>Payment history</h3>
      <div className="card tw"><table>
        <thead><tr><th>Date</th><th>Order ID</th><th>Payment ID</th><th>Amount</th><th>Status</th></tr></thead>
        <tbody>
          {bill.payments.map((p) => (
            <tr key={p.id}><td>{new Date(p.createdAt).toLocaleString('en-IN')}</td><td>{p.razorpayOrderId}</td><td>{p.razorpayPaymentId || '-'}</td><td>₹{p.amount}</td><td><span className={`badge ${p.status}`}>{p.status}</span></td></tr>
          ))}
          {!bill.payments.length && <tr><td colSpan="5" className="muted">No payment attempts yet.</td></tr>}
        </tbody>
      </table></div>
    </>
  );
}
