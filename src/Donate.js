import React, { useState } from 'react';

// Example charities (replace with backend data in production)
const CHARITIES = [
  { id: 1, name: 'Red Cross', logo: 'https://upload.wikimedia.org/wikipedia/commons/6/6b/Red_Cross_logo.png' },
  { id: 2, name: 'UNICEF', logo: 'https://upload.wikimedia.org/wikipedia/commons/7/7d/UNICEF_Logo.png' },
  { id: 3, name: 'Feeding America', logo: 'https://upload.wikimedia.org/wikipedia/commons/2/2b/Feeding_America_logo.png' }
];

const POINTS_PER_DOLLAR = 100; // Example conversion rate

function Donate({ userPoints = 0, onDonation }) {
  const [selectedCharity, setSelectedCharity] = useState(CHARITIES[0].id);
  const [points, setPoints] = useState('');
  const [confirmMsg, setConfirmMsg] = useState('');
  const [loading, setLoading] = useState(false);

  const handleDonate = async () => {
    setLoading(true);
    setConfirmMsg('');
    // Simulate backend/payment processing
    setTimeout(() => {
      setLoading(false);
      setConfirmMsg(`Thank you! You donated $${(points / POINTS_PER_DOLLAR).toFixed(2)} to ${CHARITIES.find(c => c.id === selectedCharity).name}.`);
      if (onDonation) onDonation(points);
    }, 1200);
  };

  return (
    <div style={{ maxWidth: 500, margin: '40px auto', background: '#fff', borderRadius: 12, padding: 32, boxShadow: '0 2px 12px #0001' }}>
      <h2 style={{ marginBottom: 18 }}>Donate Points</h2>
      <div style={{ marginBottom: 16 }}>
        <strong>Your Balance:</strong> <span style={{ color: '#a259ff' }}>★ {userPoints} points</span>
      </div>
      <div style={{ marginBottom: 18 }}>
        <strong>Select Charity:</strong>
        <div style={{ display: 'flex', gap: 18, margin: '14px 0' }}>
          {CHARITIES.map(charity => (
            <label key={charity.id} style={{ textAlign: 'center', cursor: 'pointer' }}>
              <input
                type="radio"
                name="charity"
                checked={selectedCharity === charity.id}
                onChange={() => setSelectedCharity(charity.id)}
                style={{ marginBottom: 6 }}
              />
              <img src={charity.logo} alt={charity.name} style={{ width: 44, height: 44, borderRadius: 8, display: 'block', margin: '0 auto 4px' }} />
              <div style={{ fontSize: 13 }}>{charity.name}</div>
            </label>
          ))}
        </div>
      </div>
      <div style={{ marginBottom: 18 }}>
        <strong>Points to Donate:</strong>
        <input
          type="number"
          min={POINTS_PER_DOLLAR}
          max={userPoints}
          step={POINTS_PER_DOLLAR}
          value={points}
          onChange={e => setPoints(Number(e.target.value))}
          style={{ marginLeft: 10, width: 120, padding: 6, borderRadius: 6, border: '1px solid #ccc' }}
        />
        <div style={{ fontSize: 13, color: '#888', marginTop: 4 }}>
          {POINTS_PER_DOLLAR} points = $1.00
        </div>
      </div>
      <button
        disabled={!points || points > userPoints || points < POINTS_PER_DOLLAR || loading}
        onClick={handleDonate}
        style={{
          padding: '12px 36px',
          borderRadius: 22,
          background: '#a259ff',
          color: '#fff',
          border: 'none',
          fontWeight: 600,
          fontSize: 16,
          cursor: loading ? 'not-allowed' : 'pointer'
        }}
      >
        {loading ? 'Processing...' : 'Donate'}
      </button>
      {confirmMsg && <div style={{ marginTop: 22, color: 'green', fontWeight: 500 }}>{confirmMsg}</div>}
    </div>
  );
}

export default Donate;
