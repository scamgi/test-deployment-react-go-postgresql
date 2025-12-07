import { useEffect, useState } from 'react'

function App() {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // In production, Nginx routes /api to the Go container
    fetch('/api/hello')
      .then(res => res.json())
      .then(data => {
        setData(data)
        setLoading(false)
      })
      .catch(err => console.error(err))
  }, [])

  return (
    <div style={{ fontFamily: 'sans-serif', textAlign: 'center', marginTop: '50px' }}>
      <h1>Fullstack App Deployment</h1>
      <div style={{ border: '1px solid #ccc', padding: '20px', display: 'inline-block' }}>
        <h3>Status: {loading ? 'Loading API...' : 'Connected ✅'}</h3>
        {data && (
          <>
            <p><strong>Message:</strong> {data.text}</p>
            <p><strong>Server Time:</strong> {data.time}</p>
          </>
        )}
      </div>
    </div>
  )
}

export default App
