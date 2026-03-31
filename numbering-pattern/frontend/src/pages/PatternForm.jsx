import { useEffect, useState } from 'react'
import { useNavigate, useParams, Link } from 'react-router-dom'
import toast from 'react-hot-toast'
import { api } from '../api'

const EMPTY = {
  num_pat_id:   '',
  pattern_name: '',
  seq_start:    1,
  seq_end:      99999,
  seq_step:     1,
  reset_policy: 'FY',
  remarks:      '',
}

export default function PatternForm({ institutionId }) {
  const { id }      = useParams()
  const isEdit      = Boolean(id)
  const navigate    = useNavigate()
  const [form, setForm] = useState(EMPTY)
  const [loading, setLoading] = useState(false)
  const [saving,  setSaving]  = useState(false)

  useEffect(() => {
    if (isEdit) {
      setLoading(true)
      api.getPattern(id)
        .then(p => setForm({
          num_pat_id:   p.num_pat_id,
          pattern_name: p.pattern_name,
          seq_start:    p.seq_start,
          seq_end:      p.seq_end,
          seq_step:     p.seq_step,
          reset_policy: p.reset_policy,
          remarks:      p.remarks || '',
        }))
        .catch(e => toast.error(e.message))
        .finally(() => setLoading(false))
    }
  }, [id])

  function handle(e) {
    const { name, value, type } = e.target
    setForm(f => ({ ...f, [name]: type === 'number' ? Number(value) : value }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setSaving(true)
    try {
      if (isEdit) {
        await api.updatePattern(id, {
          pattern_name: form.pattern_name,
          seq_start:    form.seq_start,
          seq_end:      form.seq_end,
          seq_step:     form.seq_step,
          reset_policy: form.reset_policy,
          remarks:      form.remarks,
        })
        toast.success('Pattern updated!')
        navigate(`/patterns/${id}`)
      } else {
        await api.createPattern({ ...form, institution_id: institutionId })
        toast.success('Pattern created!')
        navigate(`/patterns/${form.num_pat_id}`)
      }
    } catch (e) {
      toast.error(e.message)
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return (
      <div className="loading-center">
        <span className="spinner" /> Loading pattern…
      </div>
    )
  }

  return (
    <>
      <div className="page-header">
        <div>
          <div className="page-title">{isEdit ? 'Edit Pattern' : 'New Pattern'}</div>
          <div className="page-subtitle">
            {isEdit
              ? `Editing pattern `
              : 'Configure a new numbering pattern '}
            {isEdit && <span className="mono">{id}</span>}
          </div>
        </div>
      </div>

      <div className="page-body">
        <Link to="/" className="back-link">
          ← Back to patterns
        </Link>

        <form onSubmit={handleSubmit}>
          <div className="card">
            <div className="card-header">
              <div className="card-title">Pattern Details</div>
            </div>
            <div className="card-body">
              <div className="form-grid">

                {/* Pattern ID — only on create */}
                {!isEdit && (
                  <div className="form-group">
                    <label className="form-label">Pattern ID *</label>
                    <input
                      className="form-input"
                      name="num_pat_id"
                      value={form.num_pat_id}
                      onChange={handle}
                      required
                      placeholder="e.g. INV001"
                      style={{ fontFamily: 'var(--mono)' }}
                    />
                    <div className="form-hint">Unique ID, cannot be changed later</div>
                  </div>
                )}

                {/* Pattern Name */}
                <div className="form-group">
                  <label className="form-label">Pattern Name *</label>
                  <input
                    className="form-input"
                    name="pattern_name"
                    value={form.pattern_name}
                    onChange={handle}
                    required
                    placeholder="e.g. Invoice Pattern"
                  />
                </div>

                {/* Reset Policy */}
                <div className="form-group">
                  <label className="form-label">Reset Policy *</label>
                  <select
                    className="form-select"
                    name="reset_policy"
                    value={form.reset_policy}
                    onChange={handle}
                  >
                    <option value="FY">FY — Financial Year (e.g. 25-26)</option>
                    <option value="YEAR">YEAR — Calendar Year (e.g. 2026)</option>
                    <option value="MONTH">MONTH — Monthly (e.g. 202603)</option>
                    <option value="DAY">DAY — Daily</option>
                    <option value="NEVER">NEVER — Never resets</option>
                  </select>
                  <div className="form-hint">When the sequence counter resets to start</div>
                </div>
              </div>

              <div className="divider" />

              {/* Sequence range */}
              <div className="form-grid-3">
                <div className="form-group">
                  <label className="form-label">Sequence Start *</label>
                  <input
                    className="form-input"
                    type="number"
                    name="seq_start"
                    value={form.seq_start}
                    onChange={handle}
                    required
                    min={0}
                    style={{ fontFamily: 'var(--mono)' }}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Sequence End *</label>
                  <input
                    className="form-input"
                    type="number"
                    name="seq_end"
                    value={form.seq_end}
                    onChange={handle}
                    required
                    min={1}
                    style={{ fontFamily: 'var(--mono)' }}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Step *</label>
                  <input
                    className="form-input"
                    type="number"
                    name="seq_step"
                    value={form.seq_step}
                    onChange={handle}
                    required
                    min={1}
                    style={{ fontFamily: 'var(--mono)' }}
                  />
                </div>
              </div>

              <div className="divider" />

              {/* Remarks */}
              <div className="form-group">
                <label className="form-label">Remarks</label>
                <textarea
                  className="form-textarea"
                  name="remarks"
                  value={form.remarks}
                  onChange={handle}
                  placeholder="Optional notes about this pattern…"
                />
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, marginTop: 20 }}>
            <Link to="/" className="btn btn-ghost btn-lg">Cancel</Link>
            <button type="submit" className="btn btn-primary btn-lg" disabled={saving}>
              {saving ? <><span className="spinner" style={{ width: 14, height: 14 }} /> Saving…</> : isEdit ? 'Save Changes' : 'Create Pattern'}
            </button>
          </div>
        </form>
      </div>
    </>
  )
}
