import { useState } from 'react'

const API_URL = 'https://localhost:7037'  // ← replace with your actual port

function App() {
  const [file, setFile]       = useState(null)
  const [result, setResult]   = useState(null)
  const [error, setError]     = useState(null)
  const [loading, setLoading] = useState(false)

  const handleUpload = async () => {
    if (!file) return

    setLoading(true)
    setResult(null)
    setError(null)

    try {
      debugger;
      const formData = new FormData()
      formData.append('file', file)

      const res  = await fetch(`${API_URL}/api/documents/upload`, {
        method: 'POST',
        body: formData,
      })

      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Upload failed')

      setResult(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>Document Processor</h1>
      <p style={styles.subtext}>Upload a .txt file to analyse it</p>

      <div style={styles.uploadRow}>
        <input
          type="file"
          accept=".txt"
          onChange={e => setFile(e.target.files[0])}
        />
        <button
          onClick={handleUpload}
          disabled={loading || !file}
          style={loading || !file ? styles.buttonDisabled : styles.button}
        >
          {loading ? 'Uploading...' : 'Upload'}
        </button>
      </div>

      {error && (
        <div style={styles.errorBox}>
          {error}
        </div>
      )}

      {result && (
        <div style={styles.resultBox}>
          <p><strong>File:</strong> {result.fileName}</p>
          <p><strong>Size:</strong> {result.sizeBytes} bytes</p>
          <p><strong>Word count:</strong> {result.wordCount}</p>
          <hr />
           {/* Summary — show this first, it's the main feature */}
          <div style={styles.summaryBox}>
            <p style={styles.summaryLabel}>✦ AI Summary</p>
            <p style={styles.summaryText}>{result.summary}</p>
          </div>

          <hr />
          <p><strong>Preview:</strong></p>
          <p style={styles.preview}>{result.preview}</p>
          <hr />
          <p style={{ fontSize: 12, color: '#888' }}>
            Stored in Azure Blob: <a href={result.blobUrl} 
              target="_blank" rel="noreferrer">{result.blobUrl}</a>
          </p>
        </div>
      )}
    </div>
  )
}

const styles = {
  container: {
    maxWidth: 600,
    margin: '60px auto',
    padding: '0 24px',
    fontFamily: 'sans-serif',
  },
  heading: {
    fontSize: 28,
    fontWeight: 600,
    marginBottom: 8,
  },
  subtext: {
    color: '#666',
    marginBottom: 24,
  },
  uploadRow: {
    display: 'flex',
    alignItems: 'center',
    gap: 12,
    marginBottom: 24,
  },
  button: {
  padding: '8px 20px',
  background: '#0066cc',
  color: '#fff',
  border: 'none',
  borderRadius: 6,
  cursor: 'pointer',
  fontSize: 14,
  transition: 'background 0.2s, opacity 0.2s',
},
buttonDisabled: {
  padding: '8px 20px',
  background: '#cccccc',
  color: '#888888',
  border: 'none',
  borderRadius: 6,
  cursor: 'not-allowed',
  fontSize: 14,
},
  errorBox: {
    padding: 12,
    background: '#fff0f0',
    border: '1px solid #ffcccc',
    borderRadius: 8,
    color: '#cc0000',
    marginBottom: 16,
  },
  resultBox: {
    padding: 20,
    background: '#f8f8f8',
    borderRadius: 8,
    lineHeight: 1.8,
  },
  preview: {
    color: '#444',
    whiteSpace: 'pre-wrap',
  },
  summaryBox: {
  background: '#f0f7ff',
  border: '1px solid #cce0ff',
  borderRadius: 8,
  padding: '16px 20px',
  margin: '12px 0',
},
summaryLabel: {
  fontSize: 13,
  fontWeight: 600,
  color: '#0066cc',
  marginBottom: 8,
},
summaryText: {
  fontSize: 15,
  lineHeight: 1.7,
  color: '#333',
  margin: 0,
},
}

export default App