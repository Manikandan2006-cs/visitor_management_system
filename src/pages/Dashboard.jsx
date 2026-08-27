import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useVisitors } from '../context/VisitorContext';
import DashboardCards from '../components/DashboardCards';
import SearchBar from '../components/SearchBar';
import VisitorTable from '../components/VisitorTable';
import Modal from '../components/Modal';
import VisitorDetails from '../components/VisitorDetails';
import VisitorForm from '../components/VisitorForm';
import { isToday } from '../utils/calculateDuration';

export default function Dashboard() {
  const { visitors, stats, checkOutVisitor, deleteVisitor, updateVisitor } = useVisitors();
  const [query, setQuery] = useState('');
  const [activeVisitor, setActiveVisitor] = useState(null);
  const [mode, setMode] = useState(null); // 'view' | 'edit'
  const [pendingDelete, setPendingDelete] = useState(null);

  const todayVisitors = useMemo(() => visitors.filter((v) => isToday(v.checkInTime)), [visitors]);

  const filtered = useMemo(() => {
    if (!query.trim()) return todayVisitors;
    const q = query.trim().toLowerCase();
    return todayVisitors.filter(
      (v) =>
        v.name.toLowerCase().includes(q) ||
        v.mobile.toLowerCase().includes(q) ||
        v.company.toLowerCase().includes(q) ||
        v.personToMeet.toLowerCase().includes(q)
    );
  }, [todayVisitors, query]);

  function closeModal() {
    setActiveVisitor(null);
    setMode(null);
  }

  return (
    <div className="page">
      <div className="page__header">
        <div>
          <h1>Dashboard</h1>
          <p className="page__subtitle">Today's front-desk activity at a glance</p>
        </div>
        <Link to="/add-visitor" className="btn btn--primary">
          + Register Visitor
        </Link>
      </div>

      <DashboardCards stats={stats} />

      <div className="panel">
        <div className="panel__header">
          <h2>Today's Visitors</h2>
        </div>
        <SearchBar query={query} onQueryChange={setQuery} filter="all" onFilterChange={() => {}} />
        <VisitorTable
          visitors={filtered}
          onView={(v) => {
            setActiveVisitor(v);
            setMode('view');
          }}
          onEdit={(v) => {
            setActiveVisitor(v);
            setMode('edit');
          }}
          onCheckOut={(v) => checkOutVisitor(v.id)}
          onDelete={(v) => setPendingDelete(v)}
        />
      </div>

      {activeVisitor && mode === 'view' && (
        <Modal title="Visitor Details" onClose={closeModal}>
          <VisitorDetails visitor={activeVisitor} />
        </Modal>
      )}

      {activeVisitor && mode === 'edit' && (
        <Modal title="Edit Visitor" onClose={closeModal} wide>
          <VisitorForm
            initialValues={activeVisitor}
            submitLabel="Save Changes"
            onCancel={closeModal}
            onSubmit={(data) => {
              updateVisitor(activeVisitor.id, data);
              closeModal();
            }}
          />
        </Modal>
      )}

      {pendingDelete && (
        <Modal title="Delete Visitor" onClose={() => setPendingDelete(null)}>
          <p>
            Remove <strong>{pendingDelete.name}</strong> from the visitor log? This can't be undone.
          </p>
          <div className="visitor-form__actions">
            <button
              className="btn btn--danger"
              onClick={() => {
                deleteVisitor(pendingDelete.id);
                setPendingDelete(null);
              }}
            >
              Delete
            </button>
            <button className="btn btn--ghost" onClick={() => setPendingDelete(null)}>
              Cancel
            </button>
          </div>
        </Modal>
      )}
    </div>
  );
}
