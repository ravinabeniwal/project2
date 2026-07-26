import { useState, useEffect, useCallback } from 'react';
import { fetchLeads, updateLeadStatus as updateStatusRequest } from '../services/api.js';

// Centralizes all admin data-fetching: the leads list, aggregate stats,
// and search state, plus an optimistic status-change flow with rollback
// on failure. Keeps Admin.jsx a thin layout component.
export default function useLeads() {
  const [leads, setLeads] = useState([]);
  const [stats, setStats] = useState({ total: 0, new: 0, contacted: 0, closed: 0 });
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const load = useCallback(async (searchTerm) => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetchLeads({ search: searchTerm || undefined });
      setLeads(res.data.data);
      setStats(res.data.stats);
    } catch (err) {
      setError(err.response?.data?.message || 'Could not load leads. Check your connection and try again.');
    } finally {
      setLoading(false);
    }
  }, []);

  // Debounced so every keystroke in the search bar doesn't fire a request.
  useEffect(() => {
    const timeout = setTimeout(() => load(search), 300);
    return () => clearTimeout(timeout);
  }, [search, load]);

  const changeStatus = useCallback(
    async (id, status) => {
      const previous = leads;
      // Update instantly, then reconcile with the server.
      setLeads((prev) => prev.map((l) => (l._id === id ? { ...l, status } : l)));
      try {
        await updateStatusRequest(id, status);
        load(search); // refresh stats now that a status count changed
      } catch (err) {
        setLeads(previous); // roll back on failure
        throw err;
      }
    },
    [leads, load, search]
  );

  return { leads, stats, search, setSearch, loading, error, reload: load, changeStatus };
}
