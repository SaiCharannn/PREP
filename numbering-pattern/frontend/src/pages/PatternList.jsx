import { useEffect, useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import toast from 'react-hot-toast'
import { api } from '../api'

export default function PatternList({ institutionId }) {
  const [patterns, setPatterns] = useState([])
  const [loading, setLoading]   = useState(true)
  const navigate = useNavigate()

  useEffect(() => { load() }, [institutionId])

  async function load() {
    setLoading(true)
    try {
      const data = await api.listPatterns(institutionId)
      setPatterns(data)
    } catch (e) {
      toast.error(e.message)
    } finally {
      setLoading(false)
    }
  }

  async function handleDelete(id) {
    if (!confirm(`Delete pattern "${id}"?`)) return
    try {
      await api.deletePattern(id)
      toast.success('Pattern deleted')
      load()
    } catch (e) {
      toast.error(e.message)
    }
  }

  const active   = patterns.filter(p => p.status === 'ACTIVE').length
  const inactive = patterns.filter(p => p.status !== 'ACTIVE').length

  return (
    <>
      <div className="page-header">
        <div>
          <div className="page-title">Numbering Patterns</div>
          <div className="page-subtitle">
            Manage patterns for institution{' '}
            <span className="mono">{institutionId}</span>
          </div>
        </div>
        <Link to="/patterns/new" className="btn btn-primary">
          <svg width="14" height="14" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd"/>
          </svg>
          New Pattern
        </Link>
      </div>

      <div className="page-body">
        {/* Stats */}
        <div className="stats-row">
          <div className="stat-card">
            <div className="stat-label">Total Patterns</div>
            <div className="stat-value">{patterns.length}</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Active</div>
            <div className="stat-value" style={{ color: 'var(--green)' }}>{active}</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Inactive</div>
            <div className="stat-value" style={{ color: 'var(--text3)' }}>{inactive}</div>
          </div>
        </div>

        {/* Table */}
        <div className="card">
          <div className="card-header">
            <div className="card-title">All Patterns</div>
          </div>

          {loading ? (
            <div className="loading-center">
              <span className="spinner" />
              Loading patterns…
            </div>
          ) : patterns.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">⬡</div>
              <h3>No patterns yet</h3>
              <p>Create your first numbering pattern to get started.</p>
              <br />
              <Link to="/patterns/new" className="btn btn-primary">Create Pattern</Link>
            </div>
          ) : (
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Pattern ID</th>
                    <th>Name</th>
                    <th>Range</th>
                    <th>Step</th>
                    <th>Reset</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {patterns.map(p => (
                    <tr key={p.num_pat_id}>
                      <td><span className="mono">{p.num_pat_id}</span></td>
                      <td style={{ fontWeight: 500 }}>{p.pattern_name}</td>
                      <td>
                        <span className="mono" style={{ fontSize: 12, color: 'var(--text2)' }}>
                          {p.seq_start} → {p.seq_end}
                        </span>
                      </td>
                      <td><span className="mono">{p.seq_step}</span></td>
                      <td>
                        <span className="badge badge-blue">{p.reset_policy}</span>
                      </td>
                      <td>
                        {p.status === 'ACTIVE'
                          ? <span className="badge badge-green"><span className="badge-dot" />Active</span>
                          : <span className="badge badge-red"><span className="badge-dot" />Inactive</span>
                        }
                      </td>
                      <td>
                        <div className="actions">
                          <button
                            className="btn btn-ghost btn-sm"
                            onClick={() => navigate(`/patterns/${p.num_pat_id}`)}
                          >
                            Tokens
                          </button>
                          <button
                            className="btn btn-ghost btn-sm"
                            onClick={() => navigate(`/patterns/${p.num_pat_id}/edit`)}
                          >
                            Edit
                          </button>
                          <button
                            className="btn btn-danger btn-sm"
                            onClick={() => handleDelete(p.num_pat_id)}
                          >
                            Delete
                          </button>
                        </div>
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
