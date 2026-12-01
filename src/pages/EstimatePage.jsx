import { useRef, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  ImagePlus,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { BUSINESS_INFO } from '../data/siteData';

const PROJECT_SCOPE_OPTIONS = [
  'Full House Interior Repaint',
  'Specific Rooms Only',
  'Exterior House Painting',
  'Cabinet Refinishing',
  'Drywall Repair Only',
];

const CEILING_HEIGHT_OPTIONS = ['8 Feet', '9–10 Feet', 'Vaulted / 2-Story'];

const SURFACE_OPTIONS = ['Walls', 'Ceilings', 'Trim & Baseboards', 'Doors'];

const TIMELINE_OPTIONS = ['Immediate', 'Within 30 Days', 'Flexible / General Planning'];

const INITIAL_FORM = {
  fullName: '',
  phone: '',
  email: '',
  address: '',
  projectScopes: [],
  roomsToPaint: '',
  ceilingHeights: [],
  surfaces: [],
  startWindow: '',
};

export default function EstimatePage() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [photos, setPhotos] = useState([]);
  const [errors, setErrors] = useState({});
  const [isDragOver, setIsDragOver] = useState(false);
  const [submittedData, setSubmittedData] = useState(null);
  const fileInputRef = useRef(null);

  const toggleArrayValue = (field, value) => {
    setForm((prev) => {
      const current = prev[field];
      const next = current.includes(value)
        ? current.filter((item) => item !== value)
        : [...current, value];
      return { ...prev, [field]: next };
    });
  };

  const handleFiles = (fileList) => {
    const incoming = Array.from(fileList).filter((file) => file.type.startsWith('image/'));
    if (incoming.length === 0) return;

    const mapped = incoming.map((file) => ({
      id: `${file.name}-${file.size}-${Date.now()}-${Math.random()}`,
      name: file.name,
      previewUrl: URL.createObjectURL(file),
    }));

    setPhotos((prev) => [...prev, ...mapped].slice(0, 8));
  };

  const removePhoto = (id) => {
    setPhotos((prev) => {
      const target = prev.find((p) => p.id === id);
      if (target) URL.revokeObjectURL(target.previewUrl);
      return prev.filter((p) => p.id !== id);
    });
  };

  const validate = () => {
    const nextErrors = {};
    if (!form.fullName.trim()) nextErrors.fullName = 'Please enter your full name.';
    if (!form.phone.trim()) nextErrors.phone = 'Please enter a valid phone number.';
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.address.trim()) nextErrors.address = 'Please enter your property address or city.';
    if (form.projectScopes.length === 0) {
      nextErrors.projectScopes = 'Please select at least one project scope.';
    }
    return nextErrors;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmittedData({
      ...form,
      photoCount: photos.length,
      submittedAt: new Date().toLocaleString(),
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReset = () => {
    photos.forEach((p) => URL.revokeObjectURL(p.previewUrl));
    setForm(INITIAL_FORM);
    setPhotos([]);
    setErrors({});
    setSubmittedData(null);
  };

  return (
    <>
      {/* PAGE HERO */}
      <section className="page-hero">
        <div className="container page-hero-content">
          <div className="eyebrow" style={{ color: '#E0AA5B' }}>
            Virtual Paint Estimate
          </div>
          <h1 className="page-hero-title">Get a Virtual Paint Estimate</h1>
          <p className="page-hero-subtitle">
            Skip the early home sales visit. Tell us about your project below to receive a
            transparent, professional preliminary quote.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container estimate-layout">
          {/* FORM OR CONFIRMATION */}
          <div>
            {submittedData ? (
              <div className="estimate-form-card" role="status" aria-live="polite">
                <div className="icon-box" style={{ backgroundColor: '#E6F4EA', color: '#2D5A4C' }}>
                  <CheckCircle2 size={28} aria-hidden="true" />
                </div>
                <h2 style={{ fontSize: '1.85rem', marginBottom: '0.75rem' }}>
                  Preliminary Estimate Request Received
                </h2>
                <p className="card-text" style={{ marginBottom: '1.5rem' }}>
                  Thank you, <strong>{submittedData.fullName}</strong>! We have logged your project
                  details for <strong>{submittedData.address}</strong>. Our estimating team will
                  review your scope and follow up promptly at{' '}
                  <strong>{submittedData.phone}</strong> or <strong>{submittedData.email}</strong>.
                </p>

                <div
                  style={{
                    backgroundColor: 'var(--bg-canvas)',
                    border: '1px solid var(--border-stone)',
                    borderRadius: 'var(--radius-md)',
                    padding: '1.25rem 1.5rem',
                    marginBottom: '1.75rem',
                    display: 'grid',
                    gap: '0.6rem',
                    fontSize: '0.92rem',
                  }}
                >
                  <div>
                    <strong>Project Scope:</strong> {submittedData.projectScopes.join(', ')}
                  </div>
                  {submittedData.roomsToPaint && (
                    <div>
                      <strong>Rooms Listed:</strong> {submittedData.roomsToPaint}
                    </div>
                  )}
                  {submittedData.ceilingHeights.length > 0 && (
                    <div>
                      <strong>Ceiling Heights:</strong> {submittedData.ceilingHeights.join(', ')}
                    </div>
                  )}
                  {submittedData.surfaces.length > 0 && (
                    <div>
                      <strong>Surfaces Included:</strong> {submittedData.surfaces.join(', ')}
                    </div>
                  )}
                  {submittedData.startWindow && (
                    <div>
                      <strong>Desired Start Window:</strong> {submittedData.startWindow}
                    </div>
                  )}
                  <div>
                    <strong>Photos Attached:</strong> {submittedData.photoCount}
                  </div>
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem' }}>
                  <a href={BUSINESS_INFO.phoneHref} className="btn btn--primary">
                    <Phone size={16} aria-hidden="true" />
                    <span>Call Now: {BUSINESS_INFO.phoneDisplay}</span>
                  </a>
                  <button type="button" className="btn btn--outline-dark" onClick={handleReset}>
                    Submit Another Project
                  </button>
                </div>
              </div>
            ) : (
              <form className="estimate-form-card" onSubmit={handleSubmit} noValidate>
                {/* 1. CONTACT INFORMATION */}
                <div className="form-section">
                  <h2 className="form-section-title">Contact Information</h2>
                  <p className="form-section-desc">
                    Where should we send your transparent preliminary estimate?
                  </p>

                  <div className="form-grid-2">
                    <div className="field-group">
                      <label htmlFor="fullName" className="field-label">
                        Full Name *
                      </label>
                      <input
                        id="fullName"
                        type="text"
                        className={`field-input ${errors.fullName ? 'is-error' : ''}`}
                        placeholder="Jane Doe"
                        value={form.fullName}
                        onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                      />
                      {errors.fullName && <span className="field-error">{errors.fullName}</span>}
                    </div>

                    <div className="field-group">
                      <label htmlFor="phone" className="field-label">
                        Phone Number *
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        className={`field-input ${errors.phone ? 'is-error' : ''}`}
                        placeholder="(919) 555-0142"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      />
                      {errors.phone && <span className="field-error">{errors.phone}</span>}
                    </div>

                    <div className="field-group">
                      <label htmlFor="email" className="field-label">
                        Email Address *
                      </label>
                      <input
                        id="email"
                        type="email"
                        className={`field-input ${errors.email ? 'is-error' : ''}`}
                        placeholder="you@example.com"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                      />
                      {errors.email && <span className="field-error">{errors.email}</span>}
                    </div>

                    <div className="field-group">
                      <label htmlFor="address" className="field-label">
                        Property Address / City *
                      </label>
                      <input
                        id="address"
                        type="text"
                        className={`field-input ${errors.address ? 'is-error' : ''}`}
                        placeholder="Knightdale or Raleigh, NC"
                        value={form.address}
                        onChange={(e) => setForm({ ...form, address: e.target.value })}
                      />
                      {errors.address && <span className="field-error">{errors.address}</span>}
                    </div>
                  </div>
                </div>

                {/* 2. PROJECT SCOPE */}
                <div className="form-section">
                  <h2 className="form-section-title">Project Scope *</h2>
                  <p className="form-section-desc">Select all painting or prep services needed.</p>

                  <div className="checkbox-grid">
                    {PROJECT_SCOPE_OPTIONS.map((scope) => {
                      const checked = form.projectScopes.includes(scope);
                      return (
                        <label
                          key={scope}
                          className={`check-tile ${checked ? 'is-checked' : ''}`}
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleArrayValue('projectScopes', scope)}
                          />
                          <span>{scope}</span>
                        </label>
                      );
                    })}
                  </div>
                  {errors.projectScopes && (
                    <span className="field-error" style={{ display: 'block', marginTop: '0.6rem' }}>
                      {errors.projectScopes}
                    </span>
                  )}
                </div>

                {/* 3. INTERIOR ROOM DETAILS */}
                <div className="form-section">
                  <h2 className="form-section-title">Interior Room Details (If applicable)</h2>
                  <p className="form-section-desc">
                    Help us size your interior spaces, ceiling heights, and included surfaces.
                  </p>

                  <div className="field-group" style={{ marginBottom: '1.25rem' }}>
                    <label htmlFor="roomsToPaint" className="field-label">
                      List Rooms to Paint (e.g., Foyer, Master Suite, Kitchen)
                    </label>
                    <textarea
                      id="roomsToPaint"
                      rows={3}
                      className="field-textarea"
                      placeholder="Example: Two-story foyer, open kitchen & living room, master bedroom, plus hallway trim..."
                      value={form.roomsToPaint}
                      onChange={(e) => setForm({ ...form, roomsToPaint: e.target.value })}
                    />
                  </div>

                  <div style={{ marginBottom: '1.25rem' }}>
                    <div className="field-label" style={{ marginBottom: '0.55rem' }}>
                      Estimated Ceiling Heights
                    </div>
                    <div className="checkbox-grid">
                      {CEILING_HEIGHT_OPTIONS.map((height) => {
                        const checked = form.ceilingHeights.includes(height);
                        return (
                          <label
                            key={height}
                            className={`check-tile ${checked ? 'is-checked' : ''}`}
                          >
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() => toggleArrayValue('ceilingHeights', height)}
                            />
                            <span>{height}</span>
                          </label>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <div className="field-label" style={{ marginBottom: '0.55rem' }}>
                      Surfaces to Include
                    </div>
                    <div className="checkbox-grid">
                      {SURFACE_OPTIONS.map((surface) => {
                        const checked = form.surfaces.includes(surface);
                        return (
                          <label
                            key={surface}
                            className={`check-tile ${checked ? 'is-checked' : ''}`}
                          >
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() => toggleArrayValue('surfaces', surface)}
                            />
                            <span>{surface}</span>
                          </label>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* 4. PROJECT TIMELINE */}
                <div className="form-section">
                  <h2 className="form-section-title">Project Timeline</h2>
                  <p className="form-section-desc">When are you hoping to start your project?</p>

                  <div className="field-label" style={{ marginBottom: '0.55rem' }}>
                    Desired Start Window
                  </div>
                  <div className="checkbox-grid">
                    {TIMELINE_OPTIONS.map((windowOption) => {
                      const selected = form.startWindow === windowOption;
                      return (
                        <label
                          key={windowOption}
                          className={`check-tile ${selected ? 'is-checked' : ''}`}
                        >
                          <input
                            type="radio"
                            name="startWindow"
                            checked={selected}
                            onChange={() => setForm({ ...form, startWindow: windowOption })}
                          />
                          <span>{windowOption}</span>
                        </label>
                      );
                    })}
                  </div>
                </div>

                {/* 5. VISUAL UPLOAD */}
                <div className="form-section">
                  <h2 className="form-section-title">Visual Upload</h2>
                  <p className="form-section-desc">
                    Upload Photos of Rooms/Surfaces (Helps provide a highly accurate virtual
                    estimate)
                  </p>

                  <div
                    className={`upload-dropzone ${isDragOver ? 'is-dragover' : ''}`}
                    onClick={() => fileInputRef.current?.click()}
                    onDragOver={(e) => {
                      e.preventDefault();
                      setIsDragOver(true);
                    }}
                    onDragLeave={() => setIsDragOver(false)}
                    onDrop={(e) => {
                      e.preventDefault();
                      setIsDragOver(false);
                      handleFiles(e.dataTransfer.files);
                    }}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        fileInputRef.current?.click();
                      }
                    }}
                  >
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      multiple
                      hidden
                      onChange={(e) => handleFiles(e.target.files)}
                    />
                    <ImagePlus
                      size={32}
                      color="#C2883A"
                      style={{ marginInline: 'auto', marginBottom: '0.65rem' }}
                      aria-hidden="true"
                    />
                    <div style={{ fontWeight: 700, color: 'var(--text-primary)' }}>
                      Click to upload room or exterior photos, or drag &amp; drop
                    </div>
                    <div style={{ fontSize: '0.84rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
                      Up to 8 images (JPG, PNG, HEIC, WEBP)
                    </div>
                  </div>

                  {photos.length > 0 && (
                    <div className="upload-previews">
                      {photos.map((photo) => (
                        <div key={photo.id} className="upload-thumb">
                          <img src={photo.previewUrl} alt={photo.name} />
                          <button
                            type="button"
                            className="upload-remove"
                            aria-label={`Remove ${photo.name}`}
                            onClick={() => removePhoto(photo.id)}
                          >
                            <Trash2 size={13} />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <button type="submit" className="btn btn--primary btn--lg" style={{ width: '100%' }}>
                  Request My Preliminary Estimate
                </button>
              </form>
            )}
          </div>

          {/* SIDEBAR */}
          <aside className="estimate-sidebar">
            <div className="card">
              <div className="icon-box">
                <Sparkles size={24} aria-hidden="true" />
              </div>
              <h3 className="card-title">Why Start Virtually?</h3>
              <p className="card-text">
                Upload a few quick photos and room details to get clear ballpark pricing before
                scheduling an in-home walkthrough. No pushy sales tactics—just honest Triangle
                craftsmanship.
              </p>
            </div>

            <div className="card" style={{ backgroundColor: 'var(--bg-navy)', color: '#FFFFFF' }}>
              <h3 className="card-title" style={{ color: '#FFFFFF' }}>
                Prefer to Speak Directly?
              </h3>
              <p style={{ color: '#CBD5E1', fontSize: '0.94rem', marginBottom: '1.25rem' }}>
                Call us directly to discuss your interior, exterior, or cabinet refinishing project.
              </p>
              <a
                href={BUSINESS_INFO.phoneHref}
                className="btn btn--primary"
                style={{ width: '100%', marginBottom: '1.25rem' }}
              >
                <Phone size={16} aria-hidden="true" />
                <span>Call Now: {BUSINESS_INFO.phoneDisplay}</span>
              </a>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem', fontSize: '0.88rem', color: '#DBE4F0' }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.55rem' }}>
                  <MapPin size={16} color="#E0AA5B" style={{ flexShrink: 0, marginTop: '2px' }} />
                  <span>{BUSINESS_INFO.serviceAreas}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.55rem' }}>
                  <Clock size={16} color="#E0AA5B" style={{ flexShrink: 0, marginTop: '2px' }} />
                  <span>{BUSINESS_INFO.hours}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.55rem' }}>
                  <ShieldCheck size={16} color="#E0AA5B" style={{ flexShrink: 0, marginTop: '2px' }} />
                  <span>Licensed, Insured &amp; Sherwin-Williams Warrantied</span>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
