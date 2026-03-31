import { useEffect, useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { api } from '../api'

const TOKEN_TYPES = ['PREFIX', 'SEQ', 'STATIC', 'FY', 'YYYY', 'YY', 'MM', 'DD', 'SUFFIX', 'BRANCH', 'PRODUCT']

const TOKEN_HINTS = {
  PREFIX:  'Fixed text at the start — e.g. INV',
  SEQ:     'Auto-incrementing number — needs seq_length',
  STATIC:  'Any fixed character — e.g. / or -',
  FY:      'Financial year — e.g. 25-26',
  YYYY:    'Full year — e.g. 2026',
  YY:      'Short year — e.g. 26',
  MM:      'Month — e.g. 03',
  DD:      'Day — e.g. 28',
  SUFFIX:  'Fixed text at the end',
  BRANCH:  'Branch code from request context',
  PRODUCT: 'Product code from request context',
}

const EMPTY_TOKEN = {
  token_order:   1,
  token_id:      'PREFIX',
  token_value:   '',
  seq_length:    5,
  reset_policy:  '',
}

export default function PatternDetail({ institutionId }) {
  const { id }    = useParams()
  const navigate  = useNavigate()

  const [pattern,       setPattern]       = useState(null)
  const [tokens,        setTokens]        = useState([])
  const [loading,       setLoading]       = useState(true)
  const [showModal,     setShowModal]     = useState(false)
  const [editToken,     setEditToken]     = useState(null)   // null = adding new
  const [tokenForm,     setTokenForm]     = useState(EMPTY_TOKEN)
  const [saving,        setSaving]        = useState(false)

  useEffect(() => { loadAll() }, [id])

  async function loadAll() {
    setLoading(true)
    try {
      const [pat, toks] = await Promise.all([
        api.getPattern(id),
        api.listTokens(id),
      ])
      setPattern(pat)
      setTokens(toks)
    } catch (e) {
      toast.error(e.message)
    } finally {
      setLoading(false)
    }
  }

  // Open modal to add a new token
  function openAdd() {
    const nextOrder = tokens.length > 0 ? Math.max(...tokens.map(t => t.token_order)) + 1 : 1
    setTokenForm({ ...EMPTY_TOKEN, token_order: nextOrder })
    setEditToken(null)
    setShowModal(true)
  }

  // Open modal to edit existing token
  function openEdit(token) {
    setTokenForm({
      token_order:  token.token_order,
      token_id:     token.token_id,
      token_value:  token.token_value || '',
      seq_length:   token.seq_length  || 5,
      reset_policy: token.reset_policy || '',
    })
    setEditToken(token)
    setShowModal(true)
  }

  async function handleSaveToken(e) {
    e.preventDefault()
    setSaving(true)
    try {
      const payload = {
        institution_id: institutionId,
        token_order:    Number(tokenForm.token_order),
        token_id:       tokenForm.token_id,
        token_value:    tokenForm.token_value || null,
        seq_length:     tokenForm.token_id === 'SEQ' ? Number(tokenForm.seq_length) : null,
        reset_policy:   tokenForm.reset_policy || null,
      }
      if (editToken) {
        await api.updateToken(editToken.id, payload)
        toast.success('Token updated')
      } else {
        await api.addToken(id, payload)
        toast.success('Token added')
      }
      setShowModal(false)
      await loadAll()
    } catch (e) {
      toast.error(e.message)
    } finally {
      setSaving(false)
    }
  }

  async function handleDeleteToken(tokenId) {
    if (!confirm('Delete this token?')) return
    try {
      await api.deleteToken(tokenId)
      toast.success('Token deleted')
      loadAll()
    } catch (e) {
      toast.error(e.message)
    }
  }

  // Build preview string from tokens
  function buildPreview() {
    return tokens
      .slice()
      .sort((a, b) => a.token_order - b.token_order)
      .map(t => {
        switch (t.token_id) {
          case 'PREFIX':  return t.token_value || '?'
          case 'SUFFIX':  return t.token_value || '?'
          case 'STATIC':  return t.token_value || '?'
          case 'SEQ': return '0'.repeat((t.seq_length || 5) - 1) + '1'
          case 'FY':      return '25-26'
          case 'YYYY':    return '2026'
          case 'YY':      return '26'
          case 'MM':      return '03'
          case 'DD':      return '28'
          case 'BRANCH':  return '{BRANCH}'
          case 'PRODUCT': return '{PRODUCT}'
          default:        return t.token_value || t.token_id
        }
      })
      .join('')
  }

  function handleTokenFormChange(e) {
    const { name, value } = e.target
    setTokenForm(f => ({ ...f, [name]: value }))
  }

  const needsValue    = ['PREFIX', 'SUFFIX', 'STATIC'].includes(tokenForm.token_id)
  const needsSeqLen   = tokenForm.token_id === 'SEQ'

  if (loading) return <div className="loading-center"><span className="spinner" /> Loading…</div>
  if (!pattern) return <div className="page-body"><p>Pattern not found.</p></div>

  return (
    <>
      <div className="page-header">
        <div>
          <div className="page-title">{pattern.pattern_name}</div>
          <div className="page-subtitle">
            <span className="mono">{pattern.num_pat_id}</span>
            {' · '}
            {pattern.institution_id}
            {' · Reset: '}
            <span className="mono">{pattern.reset_policy}</span>
          </div>
        </div>
        <div className="actions">
          <Link to={`/patterns/${id}/edit`} className="btn btn-ghost">Edit Pattern</Link>
          <Link to="/generate" className="btn btn-primary">
            ⚡ Generate Number
          </Link>
        </div>
      </div>

      <div className="page-body">
        <Link to="/" className="back-link">← Back to patterns</Link>

        {/* Pattern info */}
        <div className="card" style={{ marginBottom: 20 }}>
          <div className="card-header">
            <div className="card-title">Pattern Info</div>
            <span className={`badge ${pattern.status === 'ACTIVE' ? 'badge-green' : 'badge-red'}`}>
              <span className="badge-dot" />{pattern.status}
            </span>
          </div>
          <div className="card-body">
            <div className="form-grid-3">
              <div>
                <div className="form-label" style={{ marginBottom: 4 }}>Sequence Range</div>
                <span className="mono">{pattern.seq_start} → {pattern.seq_end}</span>
              </div>
              <div>
                <div className="form-label" style={{ marginBottom: 4 }}>Step</div>
                <span className="mono">{pattern.seq_step}</span>
              </div>
              <div>
                <div className="form-label" style={{ marginBottom: 4 }}>Reset Policy</div>
                <span className="badge badge-blue">{pattern.reset_policy}</span>
              </div>
            </div>
            {pattern.remarks && (
              <>
                <div className="divider" />
                <div className="form-label" style={{ marginBottom: 4 }}>Remarks</div>
                <div style={{ color: 'var(--text2)', fontSize: 13 }}>{pattern.remarks}</div>
              </>
            )}
          </div>
        </div>

        {/* Token preview */}
        {tokens.length > 0 && (
          <div style={{
            background: 'var(--bg)',
            border: '1px solid var(--border)',
            borderRadius: 'var(--radius)',
            padding: '16px 20px',
            marginBottom: 20,
            display: 'flex',
            alignItems: 'center',
            gap: 16,
          }}>
            <div style={{ fontSize: 11, color: 'var(--text3)', textTransform: 'uppercase', letterSpacing: 1, flexShrink: 0 }}>
              Preview
            </div>
            <div style={{ fontFamily: 'var(--mono)', fontSize: 20, color: 'var(--amber)', letterSpacing: 1.5 }}>
              {buildPreview()}
            </div>
          </div>
        )}

        {/* Tokens table */}
        <div className="card">
          <div className="card-header">
            <div className="card-title">Token Configuration</div>
            <button className="btn btn-primary btn-sm" onClick={openAdd}>
              + Add Token
            </button>
          </div>

          {tokens.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">🧩</div>
              <h3>No tokens yet</h3>
              <p>Add tokens to define how the number is built.</p>
              <br />
              <button className="btn btn-primary" onClick={openAdd}>Add First Token</button>
            </div>
          ) : (
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Token Type</th>
                    <th>Value</th>
                    <th>Seq Length</th>
                    <th>Reset</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {tokens
                    .slice()
                    .sort((a, b) => a.token_order - b.token_order)
                    .map(t => (
                      <tr key={t.id}>
                        <td>
                          <span style={{ fontFamily: 'var(--mono)', color: 'var(--text3)' }}>{t.token_order}</span>
                        </td>
                        <td>
                          <span className={`token-pill token-${t.token_id}`}>{t.token_id}</span>
                        </td>
                        <td>
                          {t.token_value
                            ? <span className="mono">{t.token_value}</span>
                            : <span style={{ color: 'var(--text3)', fontSize: 12 }}>—</span>
                          }
                        </td>
                        <td>
                          {t.seq_length
                            ? <span className="mono">{t.seq_length}</span>
                            : <span style={{ color: 'var(--text3)', fontSize: 12 }}>—</span>
                          }
                        </td>
                        <td>
                          {t.reset_policy
                            ? <span className="badge badge-blue">{t.reset_policy}</span>
                            : <span style={{ color: 'var(--text3)', fontSize: 12 }}>—</span>
                          }
                        </td>
                        <td>
                          <div className="actions">
                            <button className="btn btn-ghost btn-sm" onClick={() => openEdit(t)}>Edit</button>
                            <button className="btn btn-danger btn-sm" onClick={() => handleDeleteToken(t.id)}>Delete</button>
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

      {/* ── Token Modal ─────────────────────────────────── */}
      {showModal && (
        <div className="modal-overlay" onClick={e => { if (e.target === e.currentTarget) setShowModal(false) }}>
          <div className="modal">
            <div className="modal-header">
              <div className="modal-title">{editToken ? 'Edit Token' : 'Add Token'}</div>
              <button className="btn-icon" onClick={() => setShowModal(false)}>✕</button>
            </div>

            <form onSubmit={handleSaveToken}>
              <div className="modal-body">
                <div className="form-grid">
                  {/* Order */}
                  <div className="form-group">
                    <label className="form-label">Order *</label>
                    <input
                      className="form-input"
                      type="number"
                      name="token_order"
                      value={tokenForm.token_order}
                      onChange={handleTokenFormChange}
                      required
                      min={1}
                      style={{ fontFamily: 'var(--mono)' }}
                    />
                    <div className="form-hint">Position in the generated number</div>
                  </div>

                  {/* Token Type */}
                  <div className="form-group">
                    <label className="form-label">Token Type *</label>
                    <select
                      className="form-select"
                      name="token_id"
                      value={tokenForm.token_id}
                      onChange={handleTokenFormChange}
                    >
                      {TOKEN_TYPES.map(t => (
                        <option key={t} value={t}>{t}</option>
                      ))}
                    </select>
                  </div>

                  {/* Hint */}
                  <div className="form-full" style={{ marginTop: -8 }}>
                    <div className="form-hint" style={{ fontSize: 12, color: 'var(--text2)' }}>
                      💡 {TOKEN_HINTS[tokenForm.token_id]}
                    </div>
                  </div>

                  {/* Value — only for static types */}
                  {needsValue && (
                    <div className="form-group form-full">
                      <label className="form-label">Token Value *</label>
                      <input
                        className="form-input"
                        name="token_value"
                        value={tokenForm.token_value}
                        onChange={handleTokenFormChange}
                        required={needsValue}
                        placeholder={
                          tokenForm.token_id === 'STATIC' ? 'e.g.  /  or  -' : 'e.g. INV'
                        }
                        style={{ fontFamily: 'var(--mono)' }}
                      />
                    </div>
                  )}

                  {/* Seq Length — only for SEQ */}
                  {needsSeqLen && (
                    <div className="form-group form-full">
                      <label className="form-label">Sequence Length *</label>
                      <input
                        className="form-input"
                        type="number"
                        name="seq_length"
                        value={tokenForm.seq_length}
                        onChange={handleTokenFormChange}
                        required={needsSeqLen}
                        min={1}
                        max={20}
                        style={{ fontFamily: 'var(--mono)' }}
                      />
                      <div className="form-hint">e.g. 5 → 00001</div>
                    </div>
                  )}
                </div>
              </div>

              <div className="modal-footer">
                <button type="button" className="btn btn-ghost" onClick={() => setShowModal(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary" disabled={saving}>
                  {saving
                    ? <><span className="spinner" style={{ width: 13, height: 13 }} /> Saving…</>
                    : editToken ? 'Save Changes' : 'Add Token'
                  }
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  )
}
