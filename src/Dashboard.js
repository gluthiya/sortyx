import React, { useState } from 'react';

function Dashboard() {
  const [tab, setTab] = useState('overview');
  // Example data, replace with real user data as needed
  const points = 0;
  const level = 1;
  const nextLevel = 100;
  const co2 = 0;
  const plastic = 0;
  const water = 0;

  return (
    <div style={{ background: '#fafbfc', minHeight: '100vh' }}>
      {/* Header */}
      <div style={{
        background: 'linear-gradient(90deg, #2ecc71 0%, #16a085 100%)',
        color: '#fff',
        padding: '32px 40px 24px 40px',
        borderRadius: '0 0 24px 24px',
        position: 'relative'
      }}>
        <div style={{ fontSize: 28, fontWeight: 700 }}>Sortyx Dashboard</div>
        <div style={{ marginTop: 8, fontSize: 16 }}>Level {level} Eco Warrior</div>
        <div style={{ display: 'flex', alignItems: 'center', marginTop: 18 }}>
          <div style={{
            width: 56, height: 56, borderRadius: '50%',
            background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', marginRight: 18
          }}>
            <span role="img" aria-label="earth" style={{ fontSize: 32 }}>🌍</span>
          </div>
          <div>
            <div style={{ fontSize: 32, fontWeight: 700 }}>{points} Points</div>
            <div style={{ fontSize: 14, marginTop: 2 }}>
              <div style={{
                background: '#fff', borderRadius: 8, height: 8, width: 180, marginBottom: 4, overflow: 'hidden'
              }}>
                <div style={{
                  background: '#27ae60',
                  width: `${Math.min(points / nextLevel * 100, 100)}%`,
                  height: '100%'
                }} />
              </div>
              <span style={{ color: '#e0f7ef' }}>{points} / {nextLevel} to Level {level + 1}</span>
            </div>
          </div>
        </div>
        {/* Close button (optional) */}
        <button style={{
          position: 'absolute', top: 24, right: 32, background: 'none', border: 'none', color: '#fff', fontSize: 28, cursor: 'pointer'
        }} title="Close">&times;</button>
      </div>
      {/* Tabs */}
      <div style={{
        display: 'flex',
        borderBottom: '1px solid #e0e0e0',
        background: '#fff',
        marginTop: 0,
        paddingLeft: 40
      }}>
        {['overview', 'environmental', 'rewards'].map(t => (
          <div
            key={t}
            onClick={() => setTab(t)}
            style={{
              padding: '16px 28px',
              cursor: 'pointer',
              borderBottom: tab === t ? '3px solid #27ae60' : 'none',
              color: tab === t ? '#27ae60' : '#333',
              fontWeight: tab === t ? 600 : 400,
              fontSize: 16
            }}
          >
            {t === 'overview' && 'Overview'}
            {t === 'environmental' && 'Environmental Impact'}
            {t === 'rewards' && 'Rewards'}
          </div>
        ))}
      </div>
      {/* Content */}
      <div style={{ padding: '32px 40px' }}>
        {tab === 'overview' && (
          <div style={{ display: 'flex', gap: 32 }}>
            {/* Points Summary */}
            <div style={{
              background: '#fff',
              borderRadius: 16,
              padding: 24,
              flex: 1,
              boxShadow: '0 2px 8px #0001'
            }}>
              <div style={{ fontWeight: 700, fontSize: 20, marginBottom: 16 }}>Points Summary</div>
              <div style={{ fontSize: 16, marginBottom: 10 }}>Current Points <span style={{ float: 'right', fontWeight: 600 }}>{points}</span></div>
              <div style={{ fontSize: 16, marginBottom: 10 }}>Current Level <span style={{ float: 'right', fontWeight: 600 }}>{level}</span></div>
              <div style={{ fontSize: 16 }}>Next Level <span style={{ float: 'right', fontWeight: 600 }}>{nextLevel} points</span></div>
            </div>
            {/* Environmental Highlights */}
            <div style={{
              background: '#fff',
              borderRadius: 16,
              padding: 24,
              flex: 1,
              boxShadow: '0 2px 8px #0001'
            }}>
              <div style={{ fontWeight: 700, fontSize: 20, marginBottom: 16 }}>Environmental Highlights</div>
              <div style={{ display: 'flex', alignItems: 'center', marginBottom: 16 }}>
                <span style={{
                  background: '#eafaf1', borderRadius: '50%', width: 40, height: 40, display: 'flex', alignItems: 'center', justifyContent: 'center', marginRight: 14
                }}>
                  <span role="img" aria-label="tree" style={{ fontSize: 22 }}>🌲</span>
                </span>
                <div>
                  <div style={{ fontSize: 15 }}>CO₂ Saved</div>
                  <div style={{ fontWeight: 600 }}>{co2} kg</div>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', marginBottom: 16 }}>
                <span style={{
                  background: '#eafaf1', borderRadius: '50%', width: 40, height: 40, display: 'flex', alignItems: 'center', justifyContent: 'center', marginRight: 14
                }}>
                  <span role="img" aria-label="plastic" style={{ fontSize: 22 }}>🧴</span>
                </span>
                <div>
                  <div style={{ fontSize: 15 }}>Plastic Saved</div>
                  <div style={{ fontWeight: 600 }}>{plastic} kg</div>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center' }}>
                <span style={{
                  background: '#eafaf1', borderRadius: '50%', width: 40, height: 40, display: 'flex', alignItems: 'center', justifyContent: 'center', marginRight: 14
                }}>
                  <span role="img" aria-label="water" style={{ fontSize: 22 }}>💧</span>
                </span>
                <div>
                  <div style={{ fontSize: 15 }}>Water Saved</div>
                  <div style={{ fontWeight: 600 }}>{water} L</div>
                </div>
              </div>
            </div>
          </div>
        )}
        {tab === 'environmental' && (
          <div>
            {/* Environmental Impact tab content */}
            <div style={{ fontSize: 18, color: '#888' }}>Environmental impact details coming soon...</div>
          </div>
        )}
        {tab === 'rewards' && (
          <div>
            {/* Rewards tab content */}
            <div style={{ fontSize: 18, color: '#888' }}>Rewards details coming soon...</div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Dashboard;
