import React, { useRef, useState } from 'react';

function Scan() {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const [streaming, setStreaming] = useState(false);
  const [imageSrc, setImageSrc] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Start camera
  const startCamera = async () => {
    setError('');
    setResult(null);
    setImageSrc('');
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      videoRef.current.srcObject = stream;
      setStreaming(true);
    } catch (err) {
      setError('Camera access denied or not available.');
    }
  };

  // Take picture and send to backend
  const handleTakePicture = () => {
    if (!videoRef.current) return;
    const video = videoRef.current;
    const canvas = canvasRef.current;
    canvas.width = video.videoWidth || 300;
    canvas.height = video.videoHeight || 300;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    const dataUrl = canvas.toDataURL('image/jpeg');
    setImageSrc(dataUrl);
    setResult(null);
    // sendToBackend(canvas); // Uncomment and implement if needed
  };

  // Stop camera when leaving
  React.useEffect(() => {
    return () => {
      if (videoRef.current && videoRef.current.srcObject) {
        videoRef.current.srcObject.getTracks().forEach(track => track.stop());
      }
    };
  }, []);

  return (
    <div style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', overflow: 'hidden' }}>
      {/* Background YouTube video in iframe, muted */}
      <iframe
        title="scanner-bg"
        src="https://www.youtube.com/embed/RzVvThhjAKw?autoplay=1&mute=1&controls=0&showinfo=0&loop=1&playlist=RzVvThhjAKw&modestbranding=1&iv_load_policy=3&disablekb=1&fs=0&rel=0"
        frameBorder="0"
        allow="autoplay; encrypted-media"
        allowFullScreen={false}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          objectFit: 'cover',
          zIndex: 0,
          pointerEvents: 'none'
        }}
      />
      {/* Scanner content */}
      <div style={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
        <h2 style={{ color: '#fff', marginTop: 32, marginBottom: 16, textShadow: '0 2px 8px #000' }}>
          Smart Bin Scanner
        </h2>
        {!streaming && (
          <button onClick={startCamera}>Start Camera</button>
        )}
        <div style={{
          margin: '16px auto',
          width: 360,
          height: 270,
          position: 'relative',
          background: '#222',
          borderRadius: 20,
          overflow: 'hidden',
          boxShadow: '0 0 12px #0006'
        }}>
          <video
            ref={videoRef}
            width={360}
            height={270}
            autoPlay
            style={{ display: streaming ? 'block' : 'none', borderRadius: 20 }}
          />
          {/* Overlay */}
          <div style={{
            position: 'absolute',
            top: 0, left: 0, right: 0, bottom: 0,
            pointerEvents: 'none'
          }}>
            <svg width="100%" height="100%">
              <rect
                x="10" y="10"
                width="340" height="250"
                rx="24" ry="24"
                fill="none"
                stroke="#4cff8f"
                strokeWidth="4"
                style={{ filter: 'drop-shadow(0 0 4px #4cff8f88)' }}
              />
            </svg>
          </div>
          {/* Central round capture button */}
          {streaming && (
            <div style={{
              position: 'absolute',
              left: '50%',
              bottom: 24,
              transform: 'translateX(-50%)',
              width: 48,
              height: 48,
              borderRadius: '50%',
              background: 'rgba(255,255,255,0.15)',
              border: '4px solid #fff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              pointerEvents: 'auto'
            }}>
              <button
                onClick={handleTakePicture}
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: '50%',
                  border: 'none',
                  background: '#fff',
                  boxShadow: '0 0 4px #0004',
                  cursor: 'pointer',
                  outline: 'none',
                  pointerEvents: 'auto'
                }}
                aria-label="Take Picture"
              />
            </div>
          )}
          <canvas ref={canvasRef} style={{ display: 'none' }} />
        </div>
        {imageSrc && (
          <div>
            <img src={imageSrc} alt="Captured" style={{ width: 200, margin: 8, border: "1px solid #ccc", borderRadius: 12 }} />
          </div>
        )}
        {loading && <div style={{ color: '#fff' }}>Classifying...</div>}
        {error && <div style={{ color: 'red' }}>{error}</div>}
        {result && (
          <div style={{ marginTop: 16 }}>
            <div>
              <strong>Object:</strong> {result.objectName}
            </div>
            <div>
              <strong>Confidence:</strong> {result.confidence}%
            </div>
            <div>
              <strong>Category:</strong> {result.classification?.name}
            </div>
            <div>
              <strong>Instruction:</strong> {result.components?.[0]?.reason}
            </div>
            <div style={{ color: (result.classification?.name || '').toLowerCase().match(/plastic|paper|metal|glass|organic/) ? 'lime' : 'red', fontWeight: 'bold' }}>
              {['plastic', 'paper', 'metal', 'glass', 'organic'].includes((result.classification?.name || '').toLowerCase())
                ? '♻️ This item is recyclable!'
                : '❌ This item is NOT recyclable.'}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Scan;
