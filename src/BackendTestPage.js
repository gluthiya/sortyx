import React, { useEffect, useState } from 'react';

function BackendTestPage() {
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetch('http://localhost:5000/')
      .then(res => res.text())
      .then(setMessage);
  }, []);

  return (
    <div>
      <h1>Backend Connection Test</h1>
      <p>Backend says: {message}</p>
    </div>
  );
}

export default BackendTestPage;
