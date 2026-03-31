import { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import { api } from '../api'

export default function GenerateNumber({ institutionId }) {
  const [patterns,    setPatterns]    = useState([])
  const [patternId,   setPatternId]   = useState('')
  const [branch,      setBranch]      = useState('')
  const [product,     setProduct]     = useState('')
  const [result,      setResult]      = useState(null)
  const [history,     setHistory]     = useState([])
  const [generating,  setGenerating]  = useState(false)
  const [loading,     setLoading]     = useState(true)
  const [histLoading, setHistLoading] = useState(false)

  useEffect(() => {
    api.listPatterns(institutionId)
      .then(data => {
        const active = data.filter(p => p.status === 'ACTIVE')
        setPatterns(active)
        if (active.length > 0) setPatternId(active[0].num_pat_id)
      })
      .catch(e => toast.error(e.message))
      .finally(() => setLoading(false))
  }, [institutionId])

  useEffect(() => {
    if (institutionId) loadHistory()
  }, [institutionId])

  async function loadHistory() {
    setHistLoading(true)
    try {
      const data = await api.getGenerationLog(institutionId, null, null, null, 50)
      setHistory(data)
    } catch (e) {
      console.error('History load failed:', e.message)
    } finally {
      setHistLoading(false)
    }
  }

  async function handleGenerate(e) {
    e.preventDefault()
    if (!patternId) return toast.error('Select a pattern first')
    setGenerating(true)
    setResult(null)
    try {
      const data = await api.generateNumber(
        institutionId,
        patternId,
        branch  || null,
        product || null,
        'system'
      )
      setResult(data.generated_number)
      await loadHistory()
      toast.success('Number generated!')
    } catch (e) {
      toast.error(e.message)
    } finally {
      setGenerating(false)
    }
  }

  function copyToClipboard(text) {
    navigator.clipboard.writeText(text)
    toast.success('Copied!')
  }

  function clearHistory() {
    if (!confirm('Clear history view? This does not delete records from the database.')) return
    setHistory([])
  }

  const selectedPattern = patterns.find(p => p.num_pat_id === patternId)

  return (
    <>
      <div className="page-header">
        <div>
          <div className="page-title">Generate Number</div>
          <div className="page-subtitle">Pick a pattern and generate your next number</div>
        </div>
      </div>

      <div className="page-body" style={{ maxWidth: 760 }}>

        {/* Config */}
        <div className="card" style={{ marginBottom: 20 }}>
          <div className="card-header">
            <div className="card-title">Configuration</div>
            <span style={{ fontSize: 11, color: 'var(--text3)' }}>
              Institution: <span className="mono">{institutionId}</span>
            </span>
          </div>
          <div className="card-body">
            <form onSubmit={handleGenerate}>

              <div className="form-group" style={{ marginBottom: 14 }}>
                <label className="form-label">Pattern *</label>
                {loading ? (
                  <div className="loading-center" style={{ padding: 12 }}>
                    <span className="spinner" /> Loading patterns…
                  </div>
                ) : patterns.length === 0 ? (
                  <div style={{
                    color: 'var(--red)', fontSize: 13, padding: '10px 14px',
                    background: 'var(--red-dim)', borderRadius: 8,
                    border: '1px solid rgba(239,68,68,0.2)',
                  }}>
                    No active patterns found. Create one first.
                  </div>
                ) : (
                  <select
                    className="form-select"
                    value={patternId}
                    onChange={e => setPatternId(e.target.value)}
                  >
                    {patterns.map(p => (
                      <option key={p.num_pat_id} value={p.num_pat_id}>
                        {p.num_pat_id} — {p.pattern_name}
                      </option>
                    ))}
                  </select>
                )}
              </div>

              <div className="form-grid" style={{ marginBottom: 14 }}>
                <div className="form-group">
                  <label className="form-label">
                    Branch{' '}
                    <span style={{ color: 'var(--text3)', textTransform: 'none', letterSpacing: 0 }}>
                      (optional)
                    </span>
                  </label>
                  <input
                    className="form-input"
                    value={branch}
                    onChange={e => setBranch(e.target.value.toUpperCase())}
                    placeholder="e.g. BLR"
                    style={{ fontFamily: 'var(--mono)' }}
                  />
                  <div className="form-hint">Required only if pattern uses BRANCH token</div>
                </div>

                <div className="form-group">
                  <label className="form-label">
                    Product{' '}
                    <span style={{ color: 'var(--text3)', textTransform: 'none', letterSpacing: 0 }}>
                      (optional)
                    </span>
                  </label>
                  <input
                    className="form-input"
                    value={product}
                    onChange={e => setProduct(e.target.value.toUpperCase())}
                    placeholder="e.g. PL"
                    style={{ fontFamily: 'var(--mono)' }}
                  />
                  <div className="form-hint">Required only if pattern uses PRODUCT token</div>
                </div>
              </div>

              {selectedPattern && (
                <div style={{
                  background: 'var(--bg)', border: '1px solid var(--border)',
                  borderRadius: 8, padding: '10px 14px', display: 'flex',
                  gap: 20, flexWrap: 'wrap', marginBottom: 14,
                  fontSize: 12, alignItems: 'center',
                }}>
                  <div>
                    <span style={{ color: 'var(--text3)' }}>Pattern: </span>
                    <span className="mono">{selectedPattern.num_pat_id}</span>
                  </div>
                  <div>
                    <span style={{ color: 'var(--text3)' }}>Reset: </span>
                    <span className="badge badge-blue" style={{ fontSize: 10 }}>
                      {selectedPattern.reset_policy}
                    </span>
                  </div>
                  <div>
                    <span style={{ color: 'var(--text3)' }}>Range: </span>
                    <span className="mono">{selectedPattern.seq_start} → {selectedPattern.seq_end}</span>
                  </div>
                  <div>
                    <span style={{ color: 'var(--text3)' }}>Step: </span>
                    <span className="mono">{selectedPattern.seq_step}</span>
                  </div>
                </div>
              )}

              <button
                type="submit"
                className="btn btn-primary btn-lg"
                style={{ width: '100%', justifyContent: 'center' }}
                disabled={generating || !patternId || loading}
              >
                {generating
                  ? <><span className="spinner" style={{ width: 16, height: 16 }} /> Generating…</>
                  : '⚡ Generate Number'
                }
              </button>
            </form>
          </div>
        </div>

        {/* Result */}
        {result && (
          <div className="generated-output" style={{ marginBottom: 20 }}>
            <div className="generated-label">Generated Number</div>
            <div className="generated-number">{result}</div>
            <div style={{ marginTop: 14, display: 'flex', gap: 10, justifyContent: 'center' }}>
              <button className="btn btn-ghost btn-sm" onClick={() => copyToClipboard(result)}>
                📋 Copy
              </button>
              <button className="btn btn-ghost btn-sm" onClick={() => setResult(null)}>
                ✕ Dismiss
              </button>
            </div>
          </div>
        )}

        {/* Log */}
        <div className="card">
          <div className="card-header">
            <div>
              <span className="card-title">Generation Log</span>
              <span style={{ fontSize: 11, color: 'var(--text3)', marginLeft: 8, fontWeight: 400 }}>
                — saved in database
              </span>
            </div>
            <div className="actions">
              <button className="btn btn-ghost btn-sm" onClick={loadHistory} disabled={histLoading}>
                {histLoading
                  ? <span className="spinner" style={{ width: 12, height: 12 }} />
                  : '↻ Refresh'
                }
              </button>
              <button className="btn btn-ghost btn-sm" onClick={clearHistory}>
                Clear view
              </button>
            </div>
          </div>

          {histLoading ? (
            <div className="loading-center"><span className="spinner" /> Loading log…</div>
          ) : history.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">📋</div>
              <h3>No records yet</h3>
              <p>Generate your first number above — it will appear here.</p>
            </div>
          ) : (
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Generated Number</th>
                    <th>Pattern</th>
                    <th>Period</th>
                    <th>Sequence</th>
                    <th>Date &amp; Time</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {history.map(h => (
                    <tr key={h.id}>
                      <td style={{ color: 'var(--text3)', fontSize: 12 }}>{h.id}</td>
                      <td>
                        <span className="mono" style={{ fontSize: 14, color: 'var(--green)' }}>
                          {h.generated_number}
                        </span>
                      </td>
                      <td><span className="mono">{h.num_pat_id}</span></td>
                      <td><span className="badge badge-blue">{h.period_key}</span></td>
                      <td>
                        <span className="mono" style={{ color: 'var(--accent)' }}>
                          #{h.sequence_number}
                        </span>
                      </td>
                      <td style={{ color: 'var(--text3)', fontSize: 12 }}>{h.generated_at}</td>
                      <td>
                        <button
                          className="btn-icon"
                          title="Copy"
                          onClick={() => copyToClipboard(h.generated_number)}
                        >
                          📋
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

      </div>
    </>
  )
}