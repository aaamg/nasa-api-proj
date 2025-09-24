import { useState, useEffect } from 'react'
import './App.css'
import type { NeoObject } from './types/neo';

function App() {
  const [objects, setObjects] = useState<NeoObject[]>([]);
  const [loading, setLoading] = useState(false);
  const [selectedDate, setSelectedDate] = useState('2024-01-01');
  const [sortBy, setSortBy] = useState('closeness');

  const fetchData = async () => {
    setLoading(true);
    try {
      const response = await fetch(
        `http://localhost:8888/api/neo?start_date=${selectedDate}&end_date=${selectedDate}&sort_by=${sortBy}`
      );
      const data = await response.json();
      setObjects(data.objects);
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [selectedDate, sortBy]);

  const getThreatLevel = (index: number) => {
    if (index === 0) return { level: 'CRITICAL', icon: '🚨', color: 'critical' };
    if (index === 1) return { level: 'HIGH RISK', icon: '⚠️', color: 'high' };
    if (index === 2) return { level: 'ELEVATED', icon: '🟡', color: 'elevated' };
    return { level: 'STANDARD', icon: '🟢', color: 'standard' };
  };

  return (
    <div className="app">
      {/* Stars CSS */}
      <div className="stars-bg"></div>
      <div className="container">
        {/* Header */}
        <header className="header">
          <div className="mission-badge">
            <span>NASA DEFENSE GRID</span>
          </div>
          <h1 className="main-title">
            <span className="title-blue">ASTEROID</span>
            <span className="title-red">IMPACT</span>
            <span className="title-green">MONITOR</span>
          </h1>
          <p className="subtitle">Real-time Near Earth Object Threat Assessment</p>
          <div className="status">
            <div className="status-dot"></div>
            <span>SYSTEM OPERATIONAL</span>
          </div>
        </header>
        {/* Controls */}
        <section className="control-panel">
          <div className="date-control">
            <label>📡 TARGET DATE</label>
            <input 
              type="date" 
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="date-input"
            />
          </div>
          <div className="sort-control">
            <label>🎯 THREAT PRIORITY</label>
            <div className="sort-buttons">
              {[
                { key: 'closeness', label: 'PROXIMITY', icon: '🔥' },
                { key: 'size', label: 'MASS', icon: '💥' },
                { key: 'velocity', label: 'SPEED', icon: '⚡' }
              ].map(({ key, label, icon }) => (
                <button
                  key={key}
                  className={`sort-btn ${sortBy === key ? 'active' : ''}`}
                  onClick={() => setSortBy(key)}
                >
                  <span>{icon}</span>
                  <span>{label}</span>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Loading state */}
        {loading && (
          <div className="loading">
            <div className="radar">
              <div className="radar-sweep"></div>
              <div className="radar-center"></div>
            </div>
            <h3>SCANNING DEEP SPACE</h3>
            <p>Analyzing orbital trajectories...</p>
          </div>
        )}

        {/* Threat Grid */}
        {!loading && (
          <section className="threat-section">
            <div className="section-header">
              <h2>THREAT ASSESSMENT MATRIX</h2>
              <div className="object-count">
                <span className="count">{objects.length}</span>
                <span>OBJECTS DETECTED</span>
              </div>
            </div>
            <div className="threat-grid">
              {/* Mapping through API obj data */}
              {objects.map((obj, index) => {
                const threat = getThreatLevel(index);
                return (
                  <div 
                    key={obj.id}
                    className={`threat-card ${threat.color}`}
                  >
                    <div className="card-header">
                      <div className="object-info">
                        <h3>{obj.name}</h3>
                        <div className="object-id">NEO-{obj.id.slice(-6).toUpperCase()}</div>
                      </div>
                      <div className="threat-badge">
                        <span className="badge-icon">{threat.icon}</span>
                        <div className="badge-text">
                          <div>#{index + 1}</div>
                          <div>{threat.level}</div>
                        </div>
                      </div>
                    </div>
                    {/* Top 3 Alert */}
                    {index < 3 && (
                      <div className={`alert alert-${threat.color}`}>
                        <span>🚨</span>
                        <span>HIGH PRIORITY MONITORING</span>
                      </div>
                    )}
                    {/* Data */}
                    <div className="data-grid">
                      <div className="data-item">
                        <span className="data-icon">📏</span>
                        <div>
                          <div className="data-label">DIAMETER</div>
                          <div className="data-value">{obj.size.toFixed(3)} KM</div>
                        </div>
                      </div>
                      <div className="data-item">
                        <span className="data-icon">🎯</span>
                        <div>
                          <div className="data-label">DISTANCE</div>
                          <div className="data-value">{(obj.closeness / 1000000).toFixed(2)}M KM</div>
                        </div>
                      </div>
                      <div className="data-item">
                        <span className="data-icon">🚀</span>
                        <div>
                          <div className="data-label">VELOCITY</div>
                          <div className="data-value">{obj.velocity.toFixed(0)} KM/H</div>
                        </div>
                      </div>
                    </div>
                    <div className="card-footer">
                      <span>📅 APPROACH: {obj.date}</span>
                      <div className="status-indicator">
                        <div className="status-dot"></div>
                        <span>TRACKED</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* No Objects */}
        {!loading && objects.length === 0 && (
          <div className="no-objects">
            <div className="no-objects-icon">🌌</div>
            <h3>ALL CLEAR</h3>
            <p>No significant threats detected</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;