import React, { useState } from "react";

export default function App() {
  const [name, setName] = useState("");
  const [count, setCount] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="snap-vertical">
      {/* 1. Sayfa */}
      <section className="page page-hero">
        <div className="center-card">
          <h1 className="couple">Tuğçe <span className="amp">&</span> Tayfur</h1>
          <p className="lead">Düğün törenimizde sizlerle birlikte olmaktan mutluluk duyacağız.</p>
          <div className="scroll-hint">Detaylar için aşağı kaydırınız ↓</div>
        </div>
      </section>

      {/* 2. Sayfa */}
      <section className="page page-info">
        <div className="info-card">
          <h2>Düğün Bilgileri</h2>
          <div className="info-list">
            <p><strong>Adres:</strong><br/>Ezo Davet<br/>33, Denizköşkler, Dr. Sadık Ahmet Cd., 34315 Avcılar/İstanbul</p>
            <p><strong>Tarih:</strong> 4 Ekim 2025 — Cumartesi</p>
            <p><strong>Saat:</strong> 19:00 &nbsp; | &nbsp; <strong>Nikah:</strong> 19:15</p>
          </div>
          <a className="btn map-btn" href="https://maps.app.goo.gl/fFxvU4qZqUzEAGYA6" target="_blank" rel="noreferrer">Yol Tarifi</a>
        </div>
      </section>

      {/* 3. Sayfa */}
      <section className="page page-form">
        <div className="form-wrap">
          <div className="form-card">
            {!submitted ? (
              <>
                <h2>Katılım Bildirimi</h2>
                <form onSubmit={handleSubmit} className="form">
                  <input
                    type="text"
                    placeholder="Adınız Soyadınız"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                  <input
                    type="number"
                    placeholder="Katılımcı Sayısı"
                    value={count}
                    onChange={(e) => setCount(e.target.value)}
                    min="1"
                    required
                  />
                  <button className="btn submit-btn" type="submit">Gönder</button>
                </form>
              </>
            ) : (
              <div className="thank-you">
                <h2>Teşekkürler!</h2>
                <p>Cevabınızı aldık. Sizi aramızda görmekten mutluluk duyarız 💖</p>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}