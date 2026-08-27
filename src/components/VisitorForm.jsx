import { useState } from 'react';

const EMPTY_FORM = {
  name: '',
  mobile: '',
  email: '',
  company: '',
  purpose: '',
  personToMeet: '',
  department: '',
  idProofType: '',
  idProofNumber: '',
  numberOfVisitors: 1,
  vehicleNumber: '',
  photo: null,
  remarks: '',
};

const DEPARTMENTS = ['Admin', 'HR', 'Finance', 'Sales', 'Engineering', 'Operations', 'Security', 'Other'];
const ID_PROOF_TYPES = ['Aadhaar', 'PAN Card', 'Passport', 'Driving License', 'Voter ID', 'Company ID', 'Other'];

function readPhotoAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export default function VisitorForm({ initialValues, submitLabel = 'Register Visitor', onSubmit, onCancel }) {
  const [form, setForm] = useState({ ...EMPTY_FORM, ...initialValues });
  const [errors, setErrors] = useState({});

  function update(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  async function handlePhotoChange(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    const dataUrl = await readPhotoAsDataUrl(file);
    update('photo', dataUrl);
  }

  function validate() {
    const next = {};
    if (!form.name.trim()) next.name = 'Visitor name is required';
    if (!form.mobile.trim()) next.mobile = 'Mobile number is required';
    else if (!/^\+?[0-9\s-]{7,15}$/.test(form.mobile.trim())) next.mobile = 'Enter a valid mobile number';
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = 'Enter a valid email';
    if (!form.purpose.trim()) next.purpose = 'Purpose of visit is required';
    if (!form.personToMeet.trim()) next.personToMeet = 'Person to meet is required';
    if (!form.department) next.department = 'Select a department';
    if (!form.idProofType) next.idProofType = 'Select an ID proof type';
    if (!form.idProofNumber.trim()) next.idProofNumber = 'ID proof number is required';
    if (!form.numberOfVisitors || Number(form.numberOfVisitors) < 1) next.numberOfVisitors = 'Must be at least 1';
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!validate()) return;
    onSubmit(form);
    if (!initialValues) {
      setForm(EMPTY_FORM);
      setErrors({});
    }
  }

  function handleReset() {
    setForm({ ...EMPTY_FORM, ...initialValues });
    setErrors({});
  }

  return (
    <form className="visitor-form" onSubmit={handleSubmit} noValidate>
      <div className="visitor-form__grid">
        <Field label="Visitor Name" required error={errors.name}>
          <input value={form.name} onChange={(e) => update('name', e.target.value)} placeholder="e.g. Priya Raman" />
        </Field>

        <Field label="Mobile Number" required error={errors.mobile}>
          <input value={form.mobile} onChange={(e) => update('mobile', e.target.value)} placeholder="e.g. 98765 43210" />
        </Field>

        <Field label="Email" error={errors.email}>
          <input
            type="email"
            value={form.email}
            onChange={(e) => update('email', e.target.value)}
            placeholder="optional"
          />
        </Field>

        <Field label="Company Name">
          <input value={form.company} onChange={(e) => update('company', e.target.value)} placeholder="e.g. Acme Corp" />
        </Field>

        <Field label="Purpose of Visit" required error={errors.purpose}>
          <input
            value={form.purpose}
            onChange={(e) => update('purpose', e.target.value)}
            placeholder="e.g. Client meeting"
          />
        </Field>

        <Field label="Person to Meet" required error={errors.personToMeet}>
          <input
            value={form.personToMeet}
            onChange={(e) => update('personToMeet', e.target.value)}
            placeholder="e.g. Arjun Mehta"
          />
        </Field>

        <Field label="Department" required error={errors.department}>
          <select value={form.department} onChange={(e) => update('department', e.target.value)}>
            <option value="">Select department</option>
            {DEPARTMENTS.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
        </Field>

        <Field label="ID Proof Type" required error={errors.idProofType}>
          <select value={form.idProofType} onChange={(e) => update('idProofType', e.target.value)}>
            <option value="">Select ID type</option>
            {ID_PROOF_TYPES.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
        </Field>

        <Field label="ID Proof Number" required error={errors.idProofNumber}>
          <input
            value={form.idProofNumber}
            onChange={(e) => update('idProofNumber', e.target.value)}
            placeholder="e.g. XXXX-XXXX-1234"
          />
        </Field>

        <Field label="Number of Visitors" required error={errors.numberOfVisitors}>
          <input
            type="number"
            min="1"
            value={form.numberOfVisitors}
            onChange={(e) => update('numberOfVisitors', e.target.value)}
          />
        </Field>

        <Field label="Vehicle Number">
          <input
            value={form.vehicleNumber}
            onChange={(e) => update('vehicleNumber', e.target.value)}
            placeholder="optional"
          />
        </Field>

        <Field label="Photo">
          <input type="file" accept="image/*" onChange={handlePhotoChange} />
        </Field>

        <Field label="Remarks" full>
          <textarea
            rows={3}
            value={form.remarks}
            onChange={(e) => update('remarks', e.target.value)}
            placeholder="Any additional notes"
          />
        </Field>
      </div>

      {form.photo && (
        <div className="visitor-form__photo-preview">
          <img src={form.photo} alt="Visitor preview" />
          <button type="button" className="link-btn" onClick={() => update('photo', null)}>
            Remove photo
          </button>
        </div>
      )}

      <div className="visitor-form__actions">
        <button type="submit" className="btn btn--primary">
          {submitLabel}
        </button>
        <button type="button" className="btn btn--ghost" onClick={handleReset}>
          Reset Form
        </button>
        {onCancel && (
          <button type="button" className="btn btn--ghost" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}

function Field({ label, required, error, full, children }) {
  return (
    <label className={`field ${full ? 'field--full' : ''}`}>
      <span className="field__label">
        {label}
        {required && <span className="field__required">*</span>}
      </span>
      {children}
      {error && <span className="field__error">{error}</span>}
    </label>
  );
}
