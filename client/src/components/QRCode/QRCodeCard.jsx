export default function QRCodeCard({ code }) {
  return <div className="card"><h3>Machine QR</h3><p>{code || 'SUP-EMB-001'}</p></div>;
}
