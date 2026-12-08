// Colour map for parcel status pill badges
const STATUS_COLORS = {
  booked: '#2563eb',             // blue
  'in-transit': '#ea580c',       // orange
  'out-for-delivery': '#9333ea', // purple
  delivered: '#16a34a',          // green
  cancelled: '#6b7280',          // grey
};

export default function ParcelCard({
  trackingId,
  destinationCity,
  weightKg,
  serviceType,
  status,
  charge,
  onCancel,
}) {
  const badgeColor = STATUS_COLORS[status] || '#6b7280';

  return (
    <div className="card">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
        <strong>{trackingId}</strong>
        <span className="pill" style={{ backgroundColor: badgeColor }}>
          {status}
        </span>
      </div>

      <p>
        <strong>Destination:</strong> {destinationCity}
      </p>
      <p>
        <strong>Weight:</strong> {weightKg} kg
      </p>
      <p>
        <strong>Service:</strong> {serviceType}
        {serviceType === 'express' && <span className="express-tag">EXPRESS</span>}
      </p>
      <p>
        <strong>Charge:</strong> ₹{charge}
      </p>

      {status === 'booked' && (
        <button
          type="button"
          className="btn btn-danger"
          style={{ marginTop: '12px' }}
          onClick={() => onCancel(trackingId)}
        >
          Cancel
        </button>
      )}
    </div>
  );
}
