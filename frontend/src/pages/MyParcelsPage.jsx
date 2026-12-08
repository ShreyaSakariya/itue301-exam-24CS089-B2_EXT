import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import ParcelCard from '../components/ParcelCard';

const API_URL = import.meta.env.VITE_API_URL;

export default function MyParcelsPage() {
  const { token, logout } = useAuth();
  const navigate = useNavigate();

  const [parcels, setParcels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  useEffect(() => {
    const fetchParcels = async () => {
      setLoading(true);
      setError('');

      try {
        const res = await fetch(`${API_URL}/parcels/my`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (res.status === 401) {
          logout();
          navigate('/');
          return;
        }

        if (!res.ok) {
          setError('Unable to load your parcels. Please try again.');
          return;
        }

        const data = await res.json();
        setParcels(data.parcels || []);
      } catch (err) {
        setError('Unable to load your parcels. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    fetchParcels();
  }, [token, logout, navigate]);

  // Cancel a booked parcel by finding its _id from trackingId and updating only that item
  const handleCancel = async (trackingId) => {
    const target = parcels.find((p) => p.trackingId === trackingId);
    if (!target) return;

    try {
      const res = await fetch(`${API_URL}/parcels/${target._id}/cancel`, {
        method: 'PATCH',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (res.status === 401) {
        logout();
        navigate('/');
        return;
      }

      const data = await res.json();
      if (!res.ok) {
        setError(data.message || 'Could not cancel parcel.');
        return;
      }

      const updated = data.parcel;
      setParcels((prev) =>
        prev.map((p) =>
          p._id === updated._id
            ? { ...updated, originHubId: updated.originHubId || p.originHubId }
            : p
        )
      );
    } catch (err) {
      setError('Could not cancel parcel.');
    }
  };

  // Client-side filter derived during render without extra API requests
  const filteredParcels =
    statusFilter === 'All'
      ? parcels
      : parcels.filter((p) => p.status === statusFilter);

  return (
    <div className="container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2>My Parcels</h2>
        <div>
          <label htmlFor="status-filter" style={{ marginRight: '8px', fontWeight: 600 }}>
            Filter:
          </label>
          <select
            id="status-filter"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            style={{ padding: '6px 10px', borderRadius: '6px', border: '1px solid #cbd5e1' }}
          >
            <option value="All">All</option>
            <option value="booked">booked</option>
            <option value="in-transit">in-transit</option>
            <option value="out-for-delivery">out-for-delivery</option>
            <option value="delivered">delivered</option>
            <option value="cancelled">cancelled</option>
          </select>
        </div>
      </div>

      {loading && <p style={{ marginTop: '16px' }}>Loading your parcels...</p>}
      {error && <p className="error-text">{error}</p>}

      {!loading && !error && filteredParcels.length === 0 && (
        <p style={{ marginTop: '16px' }}>No parcels found.</p>
      )}

      <div className="parcel-grid">
        {filteredParcels.map((parcel) => (
          <ParcelCard
            key={parcel._id}
            trackingId={parcel.trackingId}
            destinationCity={parcel.destinationCity}
            weightKg={parcel.weightKg}
            serviceType={parcel.serviceType}
            status={parcel.status}
            charge={parcel.charge}
            onCancel={handleCancel}
          />
        ))}
      </div>
    </div>
  );
}
