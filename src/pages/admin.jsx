import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
<<<<<<< HEAD
  FolderTree,
=======
>>>>>>> 2cb193be606776a8ba198d57d5cad65645a5b9ae
  Globe2,
  Inbox,
  LayoutDashboard,
  ReceiptText,
  Settings2,
  ShieldAlert,
  Ship,
} from 'lucide-react';
import { base44 } from '@/api/base44Client';
import WorkspaceShell from '@/components/dashboard/WorkspaceShell';
<<<<<<< HEAD
import AdminOverview from '@/components/admin/AdminOverview';
import AdminRequests from '@/components/admin/AdminRequests';
import AdminQuotations from '@/components/admin/AdminQuotations';
import AdminShipments from '@/components/admin/AdminShipments';
import AdminDestinations from '@/components/admin/AdminDestinations';
import AdminContent from '@/components/admin/AdminContent';
=======
import AdminOverview from '@/components/admins/adminoverview';
import AdminRequests from '@/components/admins/adminrequest';
import AdminQuotations from '@/components/admins/adminquatation';
import AdminShipments from '@/components/admins/adminshipment';
import AdminDestinations from '@/components/admins/admindestination';
import AdminContent from '@/components/admins/admincontext';
>>>>>>> 2cb193be606776a8ba198d57d5cad65645a5b9ae

const NAV = [
  { key: 'overview', label: 'Overview', icon: LayoutDashboard, group: 'Administration' },
  { key: 'requests', label: 'Requests', icon: Inbox, group: 'Operations' },
  { key: 'quotations', label: 'Quotations', icon: ReceiptText, group: 'Operations' },
  { key: 'shipments', label: 'Shipments', icon: Ship, group: 'Operations' },
  { key: 'destinations', label: 'Destinations', icon: Globe2, group: 'Configuration' },
  { key: 'content', label: 'Website content', icon: Settings2, group: 'Configuration' },
];

const TITLES = {
  overview: 'Operations overview',
  requests: 'Request queue',
  quotations: 'Quotations',
  shipments: 'Shipments & tracking events',
  destinations: 'Destination management',
  content: 'Website content & settings',
};

const SUBTITLES = {
  requests: 'Review every enquiry across shopping, sourcing, freight and contact.',
  quotations: 'Issue, monitor and update customer quotations.',
  shipments: 'Record genuine milestones — customers see exactly what is saved here.',
  destinations: 'Confirmed routes appear publicly; proposed routes are labelled.',
  content: 'Contact details, verified highlights and approved client feedback.',
};

export default function Admin() {
  const [user, setUser] = useState(null);
  const [checking, setChecking] = useState(true);
  const [active, setActive] = useState('overview');

  useEffect(() => {
    base44.auth
      .me()
      .then((me) => setUser(me))
      .catch(() => setUser(null))
      .finally(() => setChecking(false));
  }, []);

  if (checking) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-brand-grey">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-brand-navy/15 border-t-brand-navy" />
      </div>
    );
  }

  if (!user || user.role !== 'admin') {
    return (
      <div className="flex min-h-screen items-center justify-center bg-brand-grey px-5">
        <div className="max-w-md rounded-2xl border border-brand-navy/10 bg-white p-8 text-center">
          <ShieldAlert className="mx-auto h-8 w-8 text-brand-orange" />
          <h1 className="mt-4 font-heading text-xl font-semibold text-brand-navy">
            Administration access required
          </h1>
          <p className="mt-2 text-[13px] leading-relaxed text-brand-ink/60">
            This area is restricted to Bodh Logistics administrators. If you need operations access, ask a
            workspace admin to update your role.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link to="/dashboard" className="rounded-full bg-brand-navy px-5 py-2.5 font-body text-[12.5px] font-bold text-white">
              Go to dashboard
            </Link>
            <Link to="/" className="rounded-full border border-brand-navy/15 px-5 py-2.5 font-body text-[12.5px] font-semibold text-brand-navy">
              Back to website
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <WorkspaceShell
      user={user}
      nav={NAV}
      active={active}
      onNavigate={setActive}
      title={TITLES[active]}
      subtitle={SUBTITLES[active] || 'Signed in with administrator access'}
    >
      {active === 'overview' ? <AdminOverview /> : null}
      {active === 'requests' ? <AdminRequests /> : null}
      {active === 'quotations' ? <AdminQuotations /> : null}
      {active === 'shipments' ? <AdminShipments /> : null}
      {active === 'destinations' ? <AdminDestinations /> : null}
      {active === 'content' ? <AdminContent /> : null}
    </WorkspaceShell>
  );
}