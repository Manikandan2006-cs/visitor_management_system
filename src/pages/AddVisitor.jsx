import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useVisitors } from '../context/VisitorContext';
import VisitorForm from '../components/VisitorForm';

export default function AddVisitor() {
  const { addVisitor } = useVisitors();
  const navigate = useNavigate();
  const [justAdded, setJustAdded] = useState(null);

  function handleSubmit(data) {
    const visitor = addVisitor(data);
    setJustAdded(visitor);
  }

  return (
    <div className="page">
      <div className="page__header">
        <div>
          <h1>Register Visitor</h1>
          <p className="page__subtitle">Check-in time is stamped automatically on submit</p>
        </div>
      </div>

      {justAdded && (
        <div className="alert alert--success">
          <strong>{justAdded.name}</strong> checked in at{' '}
          {new Date(justAdded.checkInTime).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}.{' '}
          <button className="link-btn" onClick={() => navigate('/visitors')}>
            View visitor list →
          </button>
        </div>
      )}

      <div className="panel">
        <VisitorForm onSubmit={handleSubmit} submitLabel="Register Visitor" />
      </div>
    </div>
  );
}
