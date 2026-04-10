import React, { useState } from 'react';
import './Upload.css';

const UploadPage = () => {
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [generatedQuestions, setGeneratedQuestions] = useState([]);
  const [fileName, setFileName] = useState('');

  const uploadAndGenerate = async (file) => {
    setIsUploading(true);
    setFileName(file.name);
    setProgress(0);

    const interval = setInterval(() => {
      setProgress((p) => (p < 85 ? p + Math.random() * 12 : p));
    }, 400);

    const formData = new FormData();
    formData.append('file', file);

    try {
      const response = await fetch('http://localhost:5000/api/upload', {
        method: 'POST',
        body: formData,
      });
      if (!response.ok) throw new Error('Upload failed');
      const data = await response.json();
      setProgress(100);
      setTimeout(() => {
        setGeneratedQuestions(Array.isArray(data) ? data : [data]);
        setIsUploading(false);
      }, 400);
    } catch (error) {
      console.error('Connection Error:', error);
      alert('Backend not responding. Check your terminal!');
      setIsUploading(false);
    } finally {
      clearInterval(interval);
    }
  };

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) uploadAndGenerate(file);
  };

  const reset = () => {
    setGeneratedQuestions([]);
    setFileName('');
    setProgress(0);
  };

  return (
    <div className="upload-page">
     

      <main className="upload-main">
        <div className="upload-header">
          <h1>Upload a document</h1>
          <p>We'll extract key concepts and generate flashcards automatically</p>
        </div>

        {!isUploading && generatedQuestions.length === 0 && (
          <div
            className={`drop-zone${isDragging ? ' dragging' : ''}`}
            onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={(e) => {
              e.preventDefault();
              setIsDragging(false);
              const file = e.dataTransfer.files[0];
              if (file) uploadAndGenerate(file);
            }}
          >
            <div className="drop-icon-wrap">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12" />
              </svg>
            </div>
            <p className="drop-title">Drag and drop your file here</p>
            <p className="drop-sub">PDF or Word documents, up to 20 MB</p>
            <div className="drop-divider">
              <span className="drop-divider-line" />
              <span className="drop-divider-text">or</span>
              <span className="drop-divider-line" />
            </div>
            <label className="browse-btn">
              Browse files
              <input
                type="file"
                className="file-input-hidden"
                onChange={handleFileUpload}
                accept=".pdf,.docx"
              />
            </label>
            <div className="file-badges">
              <span className="badge">.pdf</span>
              <span className="badge">.docx</span>
              <span className="badge">max 20 MB</span>
            </div>
          </div>
        )}

        {isUploading && (
          <div className="loading-card">
            <div className="spinner-ring" />
            <p className="loading-title">Analyzing {fileName}…</p>
            <p className="loading-sub">Extracting key concepts and building flashcards</p>
            <div className="progress-track">
              <div className="progress-fill" style={{ width: `${Math.round(progress)}%` }} />
            </div>
          </div>
        )}

        {generatedQuestions.length > 0 && (
          <div className="results-section">
            <div className="results-header">
              <div>
                <p className="results-title">Generated cards</p>
                <p className="results-meta">
                  {fileName} — {generatedQuestions.length} card{generatedQuestions.length !== 1 ? 's' : ''}
                </p>
              </div>
              <button className="reset-btn" onClick={reset}>Upload new</button>
            </div>
            <div className="gen-list">
              {generatedQuestions.map((item, index) => (
                <div key={item.id || index} className="gen-card">
                  <span className="gen-label q-label">Question</span>
                  <p className="gen-q">{item.question || item.q}</p>
                  <span className="gen-label a-label">Answer</span>
                  <p className="gen-a">{item.answer || item.a}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default UploadPage;
