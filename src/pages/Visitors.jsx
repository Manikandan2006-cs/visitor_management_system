import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useVisitors } from '../context/VisitorContext';
import SearchBar from '../components/SearchBar';
import VisitorTable from '../components/VisitorTable';
import Modal from '../components/Modal';
import VisitorDetails from '../components/VisitorDetails';
import VisitorForm from '../components/VisitorForm';
import { isToday } from '../utils/calculateDuration';
import { exportVisitorsToCSV } from '../utils/exportCSV';
import { exportVisitorsToPDF } from '../utils/exportPDF';

export default function Visitors() {
  const { visitors, checkOutVisitor, deleteVisitor, updateVisitor } = useVisitors();
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('all');
  const [activeVisitor, setActiveVisitor] = useState(null);
  const [mode, setMode] = useState(null);
  const [pendingDelete, setPendingDelete] = useState(null);

  const filtered = useMemo(() => {
    let list = visitors;
    if (filter === 'today') list = list.filter((v) => isToday(v.checkInTime));
    if (filter === 'inside') list = list.filter((v) => v.status === 'Inside');
    if (filter === 'completed') list = list.filter((v) => v.status === 'Completed');

    if (query.trim()) {
      const q = query.trim().toLowerCase();
      list = list.filter(
        (v) =>
          v.name.toLowerCase().includes(q) ||
          v.mobile.toLowerCase().includes(q) ||
          v.company.toLowerCase().includes(q) ||
          v.personToMeet.toLowerCase().includes(q)
      );
    }
    return list;
  }, [visitors, filter, query]);

  function closeModal() {
    setActiveVisitor(null);
    setMode(null);
  }

  return (
    <div className="page">
      <div className="page__header">
        <div>
          <h1>Visitors</h1>
          <p className="page__subtitle">{filtered.length} of {visitors.length} visitors shown</p>
        </div>
        <div className="page__header-actions">
          <button className="btn btn--ghost" onClick={() => exportVisitorsToCSV(filtered)}>
            Export CSV
          </button>
          <button className="btn btn--ghost" onClick={() => exportVisitorsToPDF(filtered)}>
            Export PDF
          </button>
          <Link to="/add-visitor" className="btn btn--primary">
            + Register Visitor
          </Link>
        </div>
      </div>

      <div className="panel">
        <SearchBar query={query} onQueryChange={setQuery} filter={filter} onFilterChange={setFilter} />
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
