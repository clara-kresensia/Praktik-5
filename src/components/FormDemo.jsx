import React, { useState } from 'react';

const FormDemo = () => {
  // State data form utama
  const [formData, setFormData] = useState({
    nama: '',
    email: '',
    password: '',
    usia: '',
    jurusan: '',
    semester: '1',
    newsletter: false,
    gender: ''
  });

  // State untuk error, status submit, dan touched fields
  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [touched, setTouched] = useState({});

  // Fungsi untuk memeriksa apakah field memiliki error dan sudah disentuh
  const hasError = (fieldName) => {
    return errors[fieldName] && touched[fieldName];
  };

  // Handle Input Change
  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;
    
    setFormData(prevData => ({
      ...prevData,
      [name]: type === 'checkbox' ? checked : value
    }));

    // Hapus error saat user mengetik
    if (errors[name]) {
      setErrors(prevErrors => ({
        ...prevErrors,
        [name]: ''
      }));
    }
  };

  // Handle Blur (ketika input kehilangan fokus)
  const handleBlur = (event) => {
    const { name } = event.target;
    setTouched(prevTouched => ({
      ...prevTouched,
      [name]: true
    }));
  };
  
  // Validasi Form
  const validateForm = () => {
    const newErrors = {};

    // Validasi Nama
    if (!formData.nama.trim()) {
      newErrors.nama = 'Nama lengkap harus diisi';
    } else if (formData.nama.trim().length < 2) {
      newErrors.nama = 'Nama minimal 2 karakter';
    }

    // Validasi Email
    if (!formData.email) {
      newErrors.email = 'Email harus diisi';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Format email tidak valid';
    }

    // Validasi Password
    if (!formData.password) {
      newErrors.password = 'Password harus diisi';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password minimal 6 karakter';
    }

    // Validasi Usia
    const usiaNum = parseInt(formData.usia);
    if (!formData.usia) {
      newErrors.usia = 'Usia harus diisi';
    } else if (usiaNum < 17 || usiaNum > 60) {
      newErrors.usia = 'Usia harus antara 17-60 tahun';
    }

    // Validasi Jurusan
    if (!formData.jurusan) {
      newErrors.jurusan = 'Jurusan harus dipilih';
    }

    // Validasi Gender
    if (!formData.gender) {
      newErrors.gender = 'Jenis kelamin harus dipilih';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle Form Submit
  const handleSubmit = (event) => {
    event.preventDefault();
    if (validateForm()) {
      console.log('Data form berhasil:', formData);
      setIsSubmitted(true);
      // Reset status submit setelah 3 detik
      setTimeout(() => {
        setIsSubmitted(false);
      }, 3000);
    }
  };
  
  // Reset Form
  const handleReset = () => {
    setFormData({
      nama: '', email: '', password: '', usia: '',
      jurusan: '', semester: '1', newsletter: false, gender: ''
    });
    setErrors({});
    setTouched({});
  };

  return (
    <div className="form-demo">
      <h2>Demo Form Handling</h2>

      {/* Message Sukses */}
      {isSubmitted && (
        <div className="success-message">
          Form berhasil dikirim! Data sudah tersimpan.
        </div>
      )}

      <form onSubmit={handleSubmit} onReset={handleReset} 
            className="form-container">

        {/* Nama Lengkap */}
        <div className="form-group">
          <label htmlFor="nama" className="form-label">Nama Lengkap *</label>
          <input
            type="text"
            id="nama"
            name="nama"
            value={formData.nama}
            onChange={handleChange}
            onBlur={handleBlur}
            // Penulisan className yang sangat sensitif: pastikan backtick (`) benar
            className={`form-input ${hasError('nama') ? 'error' : ''}`}
            placeholder="Masukkan nama lengkap"
          />
          {hasError('nama') && <span className="error-text">{errors.nama}</span>}
        </div>

        {/* Email */}
        <div className="form-group">
          <label htmlFor="email" className="form-label">Email *</label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            onBlur={handleBlur}
            className={`form-input ${hasError('email') ? 'error' : ''}`}
            placeholder="contoh@email.com"
          />
          {hasError('email') && <span className="error-text">{errors.email}</span>}
        </div>

        {/* Password */}
        <div className="form-group">
          <label htmlFor="password" className="form-label">Password *</label>
          <input
            type="password"
            id="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            onBlur={handleBlur}
            className={`form-input ${hasError('password') ? 'error' : ''}`}
            placeholder="Minimal 6 karakter"
          />
          {hasError('password') && <span className="error-text">{errors.password}</span>}
        </div>

        {/* Usia */}
        <div className="form-group">
          <label htmlFor="usia" className="form-label">Usia *</label>
          <input
            type="number"
            id="usia"
            name="usia"
            value={formData.usia}
            onChange={handleChange}
            onBlur={handleBlur}
            className={`form-input ${hasError('usia') ? 'error' : ''}`}
            placeholder="17 - 60"
            min="17"
            max="60"
          />
          {hasError('usia') && <span className="error-text">{errors.usia}</span>}
        </div>

        {/* Gender (Radio Button) */}
        <div className="form-group">
          <label className="form-label">Jenis Kelamin *</label>
          <div className="radio-group">
            <label className="radio-label">
              <input
                type="radio"
                name="gender"
                value="Laki-laki"
                checked={formData.gender === 'Laki-laki'}
                onChange={handleChange}
                onBlur={handleBlur}
              />
              Laki-laki
            </label>
            <label className="radio-label">
              <input
                type="radio"
                name="gender"
                value="Perempuan"
                checked={formData.gender === 'Perempuan'}
                onChange={handleChange}
                onBlur={handleBlur}
              />
              Perempuan
            </label>
          </div>
          {hasError('gender') && <span className="error-text">{errors.gender}</span>}
        </div>
        
        {/* Jurusan (Select) */}
        <div className="form-group">
          <label htmlFor="jurusan" className="form-label">Jurusan *</label>
          <select
            id="jurusan"
            name="jurusan"
            value={formData.jurusan}
            onChange={handleChange}
            onBlur={handleBlur}
            className={`form-select ${hasError('jurusan') ? 'error' : ''}`}
          >
            <option value="">Pilih Jurusan</option>
            <option value="Teknik Informatika">Teknik Informatika</option>
            <option value="Ilmu Komputer">Ilmu Komputer</option>
            <option value="Sistem Informasi">Sistem Informasi</option>
          </select>
          {hasError('jurusan') && <span className="error-text">{errors.jurusan}</span>}
        </div>
        
        {/* Semester (Select) */}
        <div className="form-group">
          <label htmlFor="semester" className="form-label">Semester</label>
          <select
            id="semester"
            name="semester"
            value={formData.semester} 
            onChange={handleChange}
            className="form-select"
          >
            <option value="1">1</option>
            <option value="2">2</option>
            <option value="3">3</option>
            <option value="4">4</option>
            <option value="5">5</option>
            <option value="6">6</option>
            <option value="7">7</option>
            <option value="8">8</option>
          </select>
        </div>

        {/* Newsletter (Checkbox) */}
        <div className="form-group checkbox-group">
          <label className="checkbox-label">
            <input
              type="checkbox"
              name="newsletter"
              checked={formData.newsletter} 
              onChange={handleChange}
            />
            Saya ingin menerima email newsletter.
          </label>
        </div>

        {/* Tombol Submit dan Reset */}
        <div className="form-actions">
          <button type="submit" className="btn btn-primary">Submit</button>
          <button type="reset" className="btn btn-secondary">Reset</button>
        </div>
      </form>
    </div>
  );
};

export default FormDemo;