import React, { useState } from 'react';

const EventDemo = () => {
  // State untuk melacak data event
  const [message, setMessage] = useState('');
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [keyInfo, setKeyInfo] = useState('');

  // --- Click Events ---
  const handleClick = () => {
    setMessage('Tombol diklik!');
  };

  const handleDoubleClick = () => {
    setMessage('Double click terdeteksi!');
  };

  // --- Mouse Events ---
  const handleMouseMove = (event) => {
    setPosition({
      x: event.clientX,
      y: event.clientY
    });
  };

  const handleMouseEnter = () => {
    setMessage('Mouse masuk area!');
  };

  const handleMouseLeave = () => {
    setMessage('Mouse keluar area!');
  };

  // --- Keyboard Events ---
  const handleKeyDown = (event) => {
    // Menggunakan template literal untuk menampilkan key dan code
    setKeyInfo(`Key: ${event.key}, Code: ${event.code}`);
  };

  const handleKeyUp = () => {
    // Mengosongkan keyInfo setelah jeda singkat
    // Timer 1000ms = 1 detik
    setTimeout(() => setKeyInfo(''), 1000);
  };

  // --- Context Menu ---
  const handleContextMenu = (event) => {
    event.preventDefault(); // Mencegah munculnya menu konteks bawaan browser (Right Click)
    setMessage('Context menu dicegah!');
  };

  return (
    <div className="event-demo">
      <h2>Demo Penanganan Event</h2>

      {/* Button Events */}
      <div className="button-group">
        <button onClick={handleClick} className="btn btn-primary">
          Klik Saya
        </button>
        <button onDoubleClick={handleDoubleClick} className="btn btn-secondary">
          Double Klik Saya
        </button>
        {/* Perhatikan penggunaan kurung kurawal pada onContextMenu */}
        <button onContextMenu={handleContextMenu} className="btn btn-warning">
          Right Click Saya
        </button>
      </div>

      {/* Mouse Area */}
      <div
        className="mouse-area"
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        <h3>Area Interaksi Mouse</h3>
        <p>Gerakkan mouse di area ini</p>
        <p>Posisi: X: {position.x}, Y: {position.y}</p>
      </div>

      {/* Keyboard Input */}
      <div className="keyboard-demo">
        <h3>Demo Keyboard Events</h3>
        <input
          type="text"
          placeholder="Ketik sesuatu di sini..."
          onKeyDown={handleKeyDown}
          onKeyUp={handleKeyUp}
          className="keyboard-input"
        />
        {/* Tampilkan info tombol jika ada */}
        {keyInfo && <p className="key-info">{keyInfo}</p>}
      </div>

      {/* Message Display */}
      {/* Kondisional rendering: tampilkan div jika 'message' ada isinya */}
      {message && (
        <div className="message-box">
          {message}
        </div>
      )}
    </div>
  );
};

export default EventDemo;