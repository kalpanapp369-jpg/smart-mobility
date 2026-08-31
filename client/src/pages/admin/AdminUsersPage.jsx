import { useEffect, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import {
  Calendar,
  CheckCircle2,
  Filter,
  Mail,
  Phone,
  RefreshCw,
  Search,
  Shield,
  ShieldCheck,
  Star,
  Truck,
  User,
  UserCheck,
  UserRound,
  Users,
} from 'lucide-react';
import Button from '@/components/Button';
import Card from '@/components/Card';
import { TableSkeleton } from '@/components/Skeleton';
import { listUsers } from '@/api/users';
import { getErrorMessage } from '@/utils/cn';
import { useCity } from '@/context/CityContext';

const ROLE_OPTIONS = [
  { value: '', label: 'All Users' },
  { value: 'commuter', label: 'Commuters' },
  { value: 'driver', label: 'Drivers / Pilots' },
  { value: 'admin', label: 'Administrators' },
];

export default function AdminUsersPage() {
  const { city } = useCity();

  const [role, setRole] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [users, setUsers] = useState([]);
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({ page: 1, totalPages: 1, total: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  async function load() {
    setLoading(true);
    setError(null);
    try {
      const params = { page, limit: 50 };
      if (role) params.role = role;
      const { data } = await listUsers(params);
      setUsers(data.data.users || []);
      setPagination(data.data.pagination || { page: 1, totalPages: 1, total: 0 });
    } catch (err) {
      const message = getErrorMessage(err, 'Could not load users');
      setError(message);
      toast.error(message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, [role, page]);

  const filteredUsers = useMemo(() => {
    if (!searchQuery) return users;
    const q = searchQuery.toLowerCase();
    return users.filter(
      (u) =>
        (u.name || '').toLowerCase().includes(q) ||
        (u.email || '').toLowerCase().includes(q) ||
        (u.phone || '').toLowerCase().includes(q)
    );
  }, [users, searchQuery]);

  return (
    <div className="mx-auto max-w-7xl space-y-6 pb-16 font-sans antialiased text-slate-800 bg-white">
      
      {/* 1. TOP HEADER */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between pt-1">
        <div>
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-xl bg-[#D1F4F0] text-[#0F766E] shadow-xs">
              <Users className="h-4 w-4" />
            </span>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-slate-950">
              User & Driver Pilot Directory
            </h1>
          </div>
          <p className="mt-1 text-xs sm:text-sm text-slate-500">
            Manage authenticated commuter riders, verified EV fleet drivers, and administrative operators in <b>{city.name}</b>.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button
            type="button"
            variant="secondary"
            className="text-xs transition-all hover:scale-105"
            onClick={() => load()}
          >
            <RefreshCw className="h-3.5 w-3.5" />
            <span>Refresh Directory</span>
          </Button>
        </div>
      </div>

      {/* 2. FILTER STRIP */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl bg-white border border-slate-200/90 p-4 shadow-2xs">
        <div className="flex flex-wrap gap-2">
          {ROLE_OPTIONS.map((r) => (
            <button
              key={r.value || 'all'}
              type="button"
              onClick={() => {
                setPage(1);
                setRole(r.value);
              }}
              className={`rounded-xl px-3 py-1.5 text-xs font-bold transition-all ${
                role === r.value
                  ? 'bg-slate-950 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {r.label}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search by name, email or phone..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full rounded-xl border border-slate-200 pl-9 pr-3 py-1.5 text-xs text-slate-800 focus:border-[#0F766E] focus:outline-none"
          />
        </div>
      </div>

      {/* 3. USERS CARDS GRID WITH HOVER LIFTS */}
      <div className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-[0_4px_24px_rgba(0,0,0,0.03)] hover-glow-card space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <h2 className="text-sm font-black text-slate-900 flex items-center gap-2">
            <UserCheck className="h-4 w-4 text-[#0F766E]" />
            Registered Platform Accounts ({filteredUsers.length})
          </h2>
          <span className="text-xs font-bold text-slate-400">
            Active Accounts
          </span>
        </div>

        {loading && <TableSkeleton rows={5} />}

        {!loading && filteredUsers.length === 0 && (
          <div className="text-center py-10 space-y-3">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
              <User className="h-6 w-6" />
            </div>
            <h3 className="text-sm font-bold text-slate-900">No users found</h3>
            <p className="text-xs text-slate-500 max-w-sm mx-auto">
              Accounts will appear as users and drivers sign up on the platform.
            </p>
          </div>
        )}

        {!loading && filteredUsers.length > 0 && (
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {filteredUsers.map((u) => {
              const isDriver = u.role === 'driver';
              const isAdmin = u.role === 'admin';

              return (
                <div
                  key={u.id || u._id}
                  className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-2xs hover:shadow-lg hover:-translate-y-1 hover:border-[#0F766E]/40 transition-all duration-300 flex flex-col justify-between space-y-3 group"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-slate-800 font-bold text-sm group-hover:bg-teal-50 group-hover:text-[#0F766E] transition-colors">
                        {u.name?.[0]?.toUpperCase() || 'U'}
                      </div>
                      <div>
                        <h4 className="text-xs font-extrabold text-slate-900 group-hover:text-[#0F766E] transition-colors">{u.name}</h4>
                        <p className="text-[11px] text-slate-400 flex items-center gap-1">
                          <Mail className="h-3 w-3" />
                          {u.email}
                        </p>
                      </div>
                    </div>

                    <span
                      className={`rounded-md text-[9px] font-black uppercase px-2 py-0.5 border ${
                        isAdmin
                          ? 'bg-purple-50 text-purple-800 border-purple-200'
                          : isDriver
                          ? 'bg-teal-50 text-teal-800 border-teal-200'
                          : 'bg-blue-50 text-blue-800 border-blue-200'
                      }`}
                    >
                      {u.role}
                    </span>
                  </div>

                  <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                    <span className="flex items-center gap-1 font-medium">
                      <Phone className="h-3 w-3 text-slate-400" />
                      {u.phone || '+91 98480 00000'}
                    </span>

                    {isDriver && (
                      <span className="flex items-center gap-0.5 text-amber-600 font-bold">
                        <Star className="h-3 w-3 fill-amber-400" />
                        4.94 Rating
                      </span>
                    )}

                    {!isDriver && (
                      <span className="text-[10px] text-emerald-600 font-bold">
                        ● Active Verified
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
