export default function AgentPanel() {
  return (
    <div className="container">
      <div className="card">
        <h2>Agent Panel</h2>
        <p style={{ marginTop: '8px', color: '#475569' }}>
          Status updates placeholder: delivery agents can advance parcel statuses
          (booked → in-transit → out-for-delivery → delivered) and toggle hub
          operational status from here.
        </p>
      </div>
    </div>
  );
}
