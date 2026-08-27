import { createContext, useContext, useEffect, useMemo, useState, useCallback } from 'react';
import { loadVisitors, saveVisitors } from '../services/localStorage';
import { isToday } from '../utils/calculateDuration';

const VisitorContext = createContext(null);

function makeId() {
  return (crypto.randomUUID && crypto.randomUUID()) || `v_${Date.now()}_${Math.random().toString(16).slice(2)}`;
}

export function VisitorProvider({ children }) {
  const [visitors, setVisitors] = useState(() => loadVisitors());

  // Persist to localStorage on every change.
  useEffect(() => {
    saveVisitors(visitors);
  }, [visitors]);

  const addVisitor = useCallback((data) => {
    const newVisitor = {
      id: makeId(),
      name: data.name?.trim() || '',
      mobile: data.mobile?.trim() || '',
      email: data.email?.trim() || '',
      company: data.company?.trim() || '',
      purpose: data.purpose?.trim() || '',
      personToMeet: data.personToMeet?.trim() || '',
      department: data.department?.trim() || '',
      idProofType: data.idProofType || '',
      idProofNumber: data.idProofNumber?.trim() || '',
      numberOfVisitors: data.numberOfVisitors ? Number(data.numberOfVisitors) : 1,
      vehicleNumber: data.vehicleNumber?.trim() || '',
      photo: data.photo || null,
      remarks: data.remarks?.trim() || '',
      checkInTime: new Date().toISOString(),
      checkOutTime: null,
      status: 'Inside',
    };
    setVisitors((prev) => [newVisitor, ...prev]);
    return newVisitor;
  }, []);

  const updateVisitor = useCallback((id, updates) => {
    setVisitors((prev) => prev.map((v) => (v.id === id ? { ...v, ...updates } : v)));
  }, []);

  const checkOutVisitor = useCallback((id) => {
    setVisitors((prev) =>
      prev.map((v) =>
        v.id === id
          ? { ...v, checkOutTime: new Date().toISOString(), status: 'Completed' }
          : v
      )
    );
  }, []);

  const deleteVisitor = useCallback((id) => {
    setVisitors((prev) => prev.filter((v) => v.id !== id));
  }, []);

  const getVisitor = useCallback((id) => visitors.find((v) => v.id === id) || null, [visitors]);

  const stats = useMemo(() => {
    const todayVisitors = visitors.filter((v) => isToday(v.checkInTime));
    const inside = visitors.filter((v) => v.status === 'Inside');
    const completed = visitors.filter((v) => v.status === 'Completed');
    return {
      todayCount: todayVisitors.length,
      insideCount: inside.length,
      completedCount: completed.length,
      totalCount: visitors.length,
    };
  }, [visitors]);

  const value = {
    visitors,
    addVisitor,
    updateVisitor,
    checkOutVisitor,
    deleteVisitor,
    getVisitor,
    stats,
  };

  return <VisitorContext.Provider value={value}>{children}</VisitorContext.Provider>;
}

export function useVisitors() {
  const ctx = useContext(VisitorContext);
  if (!ctx) throw new Error('useVisitors must be used within a VisitorProvider');
  return ctx;
}
