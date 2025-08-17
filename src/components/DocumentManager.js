import React, { useState, useRef } from 'react';

const DocumentManager = () => {
  const [documents, setDocuments] = useState([
    {
      id: 1,
      name: 'Property_Valuation_Report.pdf',
      size: '2.3 MB',
      uploaded: '2 hours ago',
      status: '✅ Verified',
      icon: '📋',
      type: 'pdf'
    },
    {
      id: 2,
      name: 'Authenticity_Certificate.jpg',
      size: '1.8 MB',
      uploaded: '1 day ago',
      status: '🔍 Processing',
      icon: '🏛️',
      type: 'image'
    }
  ]);

  const [isDragging, setIsDragging] = useState(false);
  const [uploadProgress, setUploadProgress] = useState({});
  const fileInputRef = useRef(null);

  const getFileIcon = (fileName) => {
    const extension = fileName.split('.').pop().toLowerCase();
    const iconMap = {
      pdf: '📋',
      doc: '📝',
      docx: '📝',
      txt: '📄',
      jpg: '🖼️',
      jpeg: '🖼️',
      png: '🖼️',
      gif: '🖼️',
      svg: '🎨',
      mp4: '🎬',
      avi: '🎬',
      mov: '🎬',
      mp3: '🎵',
      wav: '🎵',
      zip: '📦',
      rar: '📦',
      xlsx: '📊',
      xls: '📊',
      ppt: '📽️',
      pptx: '📽️'
    };
    return iconMap[extension] || '📄';
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const validateFile = (file) => {
    const maxSize = 10 * 1024 * 1024; // 10MB
    const allowedTypes = [
      'application/pdf',
      'image/jpeg',
      'image/jpg',
      'image/png',
      'image/gif',
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'text/plain'
    ];

    if (file.size > maxSize) {
      alert(`File "${file.name}" is too large. Maximum size is 10MB.`);
      return false;
    }

    if (!allowedTypes.includes(file.type)) {
      alert(`File type "${file.type}" is not supported.`);
      return false;
    }

    return true;
  };

  const simulateUpload = (fileId, fileName) => {
    let progress = 0;
    const interval = setInterval(() => {
      progress += Math.random() * 30;
      if (progress >= 100) {
        progress = 100;
        clearInterval(interval);
        
        // Update document status after upload completes
        setTimeout(() => {
          setDocuments(prev => prev.map(doc => 
            doc.id === fileId 
              ? { ...doc, status: '✅ Verified' }
              : doc
          ));
          setUploadProgress(prev => {
            const newProgress = { ...prev };
            delete newProgress[fileId];
            return newProgress;
          });
        }, 500);
      }
      
      setUploadProgress(prev => ({
        ...prev,
        [fileId]: Math.min(progress, 100)
      }));
    }, 200);
  };

  const handleFiles = (files) => {
    const fileArray = Array.from(files);
    
    fileArray.forEach(file => {
      if (validateFile(file)) {
        const newDoc = {
          id: Date.now() + Math.random(),
          name: file.name,
          size: formatFileSize(file.size),
          uploaded: 'Just now',
          status: '⏳ Uploading',
          icon: getFileIcon(file.name),
          type: file.type
        };

        setDocuments(prev => [newDoc, ...prev]);
        simulateUpload(newDoc.id, file.name);
      }
    });
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    
    // Only set dragging to false if we're leaving the drop zone entirely
    if (!e.currentTarget.contains(e.relatedTarget)) {
      setIsDragging(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    const files = e.dataTransfer.files;
    if (files.length > 0) {
      handleFiles(files);
    }
  };

  const handleFileInputChange = (e) => {
    const files = e.target.files;
    if (files.length > 0) {
      handleFiles(files);
    }
    // Reset the input value so the same file can be selected again
    e.target.value = '';
  };

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const removeDocument = (docId) => {
    setDocuments(prev => prev.filter(doc => doc.id !== docId));
    setUploadProgress(prev => {
      const newProgress = { ...prev };
      delete newProgress[docId];
      return newProgress;
    });
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      padding: '20px',
      fontFamily: 'system-ui, -apple-system, sans-serif'
    }}>
      <div style={{
        maxWidth: '800px',
        margin: '0 auto',
        background: 'rgba(255, 255, 255, 0.95)',
        borderRadius: '20px',
        padding: '30px',
        boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
        backdropFilter: 'blur(10px)'
      }}>
        {/* Header */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          marginBottom: '30px',
          paddingBottom: '20px',
          borderBottom: '1px solid #e2e8f0'
        }}>
          <div style={{
            fontSize: '48px',
            marginRight: '20px',
            background: 'linear-gradient(135deg, #667eea, #764ba2)',
            borderRadius: '16px',
            padding: '12px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>📄</div>
          <div>
            <h1 style={{
              margin: '0 0 8px 0',
              fontSize: '28px',
              color: '#2d3748',
              fontWeight: '700'
            }}>Smart Document Management</h1>
            <p style={{
              margin: 0,
              color: '#718096',
              fontSize: '16px'
            }}>AI-powered OCR and automated classification</p>
          </div>
        </div>

        {/* Upload Zone */}
        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={handleUploadClick}
          style={{
            border: isDragging ? '3px dashed #667eea' : '2px dashed #cbd5e0',
            borderRadius: '16px',
            padding: '40px 20px',
            textAlign: 'center',
            cursor: 'pointer',
            transition: 'all 0.3s ease',
            backgroundColor: isDragging ? 'rgba(102, 126, 234, 0.05)' : '#f8fafc',
            marginBottom: '30px',
            position: 'relative',
            overflow: 'hidden'
          }}
        >
          <div style={{
            fontSize: '64px',
            marginBottom: '16px',
            transition: 'transform 0.3s ease',
            transform: isDragging ? 'scale(1.1)' : 'scale(1)'
          }}>
            {isDragging ? '⬇️' : '📁'}
          </div>
          <p style={{
            fontSize: '18px',
            fontWeight: '600',
            color: '#2d3748',
            margin: '0 0 8px 0'
          }}>
            {isDragging ? 'Drop files here!' : 'Drag & drop files here'} or <span style={{ color: '#667eea' }}>click to browse</span>
          </p>
          <p style={{
            color: '#718096',
            fontSize: '14px',
            margin: 0
          }}>
            Supports PDF, JPG, PNG, DOCX • Max 10MB per file
          </p>

          {/* Hidden file input */}
          <input
            ref={fileInputRef}
            type="file"
            multiple
            accept=".pdf,.jpg,.jpeg,.png,.gif,.doc,.docx,.txt"
            onChange={handleFileInputChange}
            style={{ display: 'none' }}
          />
        </div>

        {/* Document List */}
        <div>
          <h3 style={{
            fontSize: '20px',
            fontWeight: '600',
            color: '#2d3748',
            marginBottom: '20px',
            display: 'flex',
            alignItems: 'center',
            gap: '10px'
          }}>
            📚 Your Documents ({documents.length})
          </h3>

          <div style={{ display: 'grid', gap: '12px' }}>
            {documents.map((doc) => (
              <div
                key={doc.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  padding: '16px',
                  backgroundColor: '#fff',
                  borderRadius: '12px',
                  border: '1px solid #e2e8f0',
                  transition: 'all 0.2s ease',
                  position: 'relative',
                  overflow: 'hidden'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.1)';
                  e.currentTarget.style.transform = 'translateY(-1px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.boxShadow = 'none';
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
              >
                {/* Progress bar */}
                {uploadProgress[doc.id] !== undefined && (
                  <div
                    style={{
                      position: 'absolute',
                      bottom: 0,
                      left: 0,
                      height: '3px',
                      backgroundColor: '#667eea',
                      width: `${uploadProgress[doc.id]}%`,
                      transition: 'width 0.3s ease'
                    }}
                  />
                )}

                <div style={{
                  fontSize: '32px',
                  marginRight: '16px',
                  background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
                  borderRadius: '12px',
                  padding: '8px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  minWidth: '48px',
                  height: '48px'
                }}>
                  {doc.icon}
                </div>

                <div style={{ flex: 1 }}>
                  <div style={{
                    fontSize: '16px',
                    fontWeight: '600',
                    color: '#2d3748',
                    marginBottom: '4px'
                  }}>
                    {doc.name}
                  </div>
                  <div style={{
                    fontSize: '14px',
                    color: '#718096',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    flexWrap: 'wrap'
                  }}>
                    <span>📏 {doc.size}</span>
                    <span>⏰ {doc.uploaded}</span>
                    <span>{doc.status}</span>
                    {uploadProgress[doc.id] !== undefined && (
                      <span style={{ color: '#667eea', fontWeight: '600' }}>
                        {Math.round(uploadProgress[doc.id])}%
                      </span>
                    )}
                  </div>
                </div>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    removeDocument(doc.id);
                  }}
                  style={{
                    background: 'none',
                    border: 'none',
                    fontSize: '20px',
                    cursor: 'pointer',
                    padding: '8px',
                    borderRadius: '8px',
                    color: '#a0aec0',
                    transition: 'all 0.2s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.backgroundColor = '#fed7d7';
                    e.target.style.color = '#e53e3e';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.backgroundColor = 'transparent';
                    e.target.style.color = '#a0aec0';
                  }}
                >
                  🗑️
                </button>
              </div>
            ))}

            {documents.length === 0 && (
              <div style={{
                textAlign: 'center',
                padding: '40px',
                color: '#a0aec0',
                fontSize: '16px'
              }}>
                📂 No documents uploaded yet. Drag and drop some files to get started!
              </div>
            )}
          </div>
        </div>

        {/* Stats */}
        <div style={{
          marginTop: '30px',
          padding: '20px',
          backgroundColor: '#f7fafc',
          borderRadius: '12px',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
          gap: '20px',
          textAlign: 'center'
        }}>
          <div>
            <div style={{ fontSize: '24px', fontWeight: '700', color: '#2d3748' }}>
              {documents.length}
            </div>
            <div style={{ fontSize: '14px', color: '#718096' }}>Total Files</div>
          </div>
          <div>
            <div style={{ fontSize: '24px', fontWeight: '700', color: '#48bb78' }}>
              {documents.filter(doc => doc.status.includes('✅')).length}
            </div>
            <div style={{ fontSize: '14px', color: '#718096' }}>Verified</div>
          </div>
          <div>
            <div style={{ fontSize: '24px', fontWeight: '700', color: '#ed8936' }}>
              {documents.filter(doc => doc.status.includes('🔍')).length}
            </div>
            <div style={{ fontSize: '14px', color: '#718096' }}>Processing</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DocumentManager;