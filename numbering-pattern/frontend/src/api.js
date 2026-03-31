const BASE = '/api'

async function request(method, path, body = null) {
  const opts = {
    method,
    headers: { 'Content-Type': 'application/json' },
  }
  if (body) opts.body = JSON.stringify(body)

  const res = await fetch(`${BASE}${path}`, opts)
  const data = await res.json()

  if (!res.ok) {
    const msg = data?.detail || `Error ${res.status}`
    throw new Error(typeof msg === 'string' ? msg : JSON.stringify(msg))
  }
  return data
}

// ── Pattern Master ────────────────────────────────────────────────
export const api = {
  // List all patterns for an institution
  listPatterns: (institution_id) =>
    request('GET', `/patterns/?institution_id=${institution_id}`),

  // Get one pattern
  getPattern: (num_pat_id) =>
    request('GET', `/patterns/${num_pat_id}/`),

  // Create pattern
  createPattern: (data) =>
    request('POST', `/patterns/`, data),

  // Update pattern
  updatePattern: (num_pat_id, data) =>
    request('PUT', `/patterns/${num_pat_id}/`, data),

  // Delete pattern
  deletePattern: (num_pat_id) =>
    request('DELETE', `/patterns/${num_pat_id}/`),

  // ── Tokens ───────────────────────────────────────────────────────
  // List tokens of a pattern
  listTokens: (num_pat_id) =>
    request('GET', `/patterns/${num_pat_id}/tokens/`),

  // Add a token
  addToken: (num_pat_id, data) =>
    request('POST', `/patterns/${num_pat_id}/tokens/`, data),

  // Edit a token
  updateToken: (token_id, data) =>
    request('PUT', `/tokens/${token_id}`, data),

  // Delete a token
  deleteToken: (token_id) =>
    request('DELETE', `/tokens/${token_id}`),

  // ── Number Engine ─────────────────────────────────────────────────
  // Generate next number — passes user email for audit log
  generateNumber: (institution_id, pattern_id, branch = null, product = null, generated_by = null) => {
    let url = `/numbering/next/?institution_id=${institution_id}&pattern_id=${pattern_id}`
    if (branch)       url += `&branch=${encodeURIComponent(branch)}`
    if (product)      url += `&product=${encodeURIComponent(product)}`
    if (generated_by) url += `&generated_by=${encodeURIComponent(generated_by)}`
    return request('GET', url)
  },

  // ── Generation Log ────────────────────────────────────────────────
  // Get all generated numbers for an institution (optionally filter by pattern)
  getGenerationLog: (institution_id, pattern_id = null, limit = 50) => {
    let url = `/numbering/log/?institution_id=${institution_id}&limit=${limit}`
    if (pattern_id) url += `&pattern_id=${pattern_id}`
    return request('GET', url)
  },
}