import { useState, useEffect } from 'react';

export function App() {
  const [status, setStatus] = useState<string>('loading...');

  useEffect(() => {
    fetch('/api/health')
      .then(res => res.json())
      .then(data => setStatus(data.status))
      .catch(() => setStatus('error'));
  }, []);

  return (
    <div>
      <h1>App</h1>
      <p>Server: {status}</p>
    </div>
  );
}
