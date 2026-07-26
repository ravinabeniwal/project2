import { Link } from 'react-router-dom';
import Footer from '../components/layout/Footer.jsx';
import StatsCards from '../components/admin/StatsCards.jsx';
import SearchBar from '../components/admin/SearchBar.jsx';
import LeadsTable from '../components/admin/LeadsTable.jsx';
import Toast from '../components/ui/Toast.jsx';
import useLeads from '../hooks/useLeads.js';
import useToast from '../hooks/useToast.js';

export default function Admin() {
  const { leads, stats, search, setSearch, loading, error, changeStatus } = useLeads();
  const { toasts, showToast, dismiss } = useToast();

  const handleStatusChange = async (id, status) => {
    try {
      await changeStatus(id, status);
      showToast(`Marked as ${status}.`, 'success', 2200);
    } catch {
      showToast('Could not update status. Try again.', 'error');
    }
  };

  return (
    <div className="admin">
      <header className="admin__header">
        <div className="container admin__header-inner">
          <Link to="/" className="navbar__brand">
            <span className="navbar__mark">LD</span>
            LeadDesk <span className="navbar__mini">Mini</span>
          </Link>
          <span className="admin__badge">Admin desk</span>
        </div>
      </header>

      <main className="container admin__main">
        <div className="admin__title-row">
          <div>
            <h1>Lead desk</h1>
            <p>Every submission from the landing page, in one searchable list.</p>
          </div>
        </div>

        <StatsCards stats={stats} />

        <div className="admin__toolbar">
          <SearchBar value={search} onChange={setSearch} />
        </div>

        <LeadsTable
          leads={leads}
          loading={loading}
          error={error}
          onStatusChange={handleStatusChange}
          searchActive={!!search}
        />
      </main>

      <Footer />
      <Toast toasts={toasts} dismiss={dismiss} />
    </div>
  );
}
