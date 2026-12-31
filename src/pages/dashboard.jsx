
import { useCallback, useEffect, useState } from 'react';
import {
  FileText,
  LayoutDashboard,
  ReceiptText,
  Ship,
  UserRound,
} from 'lucide-react';
import { base44 } from '@/api/base44client';

import WorkspaceShell from '@/components/dashboard/workspaceshell';
import StatGrid from '@/components/dashboard/statgrid';
import RequestList from '@/components/dashboard/requestlist';
import QuotationList from '@/components/dashboard/quatationlist';
import ShipmentList from '@/components/dashboard/shipmentlist';
import ProfilePanel from '@/components/dashboard/profilepanel';

const NAV = [
  {
    key: 'overview',
    label: 'Overview',
    icon: LayoutDashboard,
    group: 'Customer portal',
  },
  {
    key: 'requests',
    label: 'My Requests',
    icon: FileText,
    group: 'Customer portal',
  },
  {
    key: 'quotations',
    label: 'My Quotations',
    icon: ReceiptText,
    group: 'Customer portal',
  },
  {
    key: 'shipments',
    label: 'My Shipments',
    icon: Ship,
    group: 'Customer portal',
  },
  {
    key: 'profile',
    label: 'My Profile',
    icon: UserRound,
    group: 'Customer portal',
  },
];

const TITLES = {
  overview: 'Your operations at a glance',
  requests: 'Shopping, sourcing and freight requests',
  quotations: 'Quotations awaiting your decision',
  shipments: 'Booked shipments and milestones',
  profile: 'Account and contact details',
};

export default function Dashboard() {
  const [active, setActive] = useState('overview');
  const [user, setUser] = useState(null);
  const [requests, setRequests] = useState([]);
  const [quotations, setQuotations] = useState([]);
  const [shipments, setShipments] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    try {
      const me = await base44.auth.me();
      setUser(me);

      const [requestPage, quotationPage, shipmentPage] =
        await Promise.all([
          base44.entities.Request.filter(
            {},
            { sort: '-created_date', limit: 60 }
          ),
          base44.entities.Quotation.filter(
            { customer_email: me.email },
            { sort: '-created_date', limit: 60 }
          ),
          base44.entities.Shipment.filter(
            { customer_email: me.email },
            { sort: '-created_date', limit: 60 }
          ),
        ]);

      setRequests(requestPage.items ?? requestPage ?? []);
      setQuotations(quotationPage.items ?? quotationPage ?? []);
      setShipments(shipmentPage.items ?? shipmentPage ?? []);
    } catch (error) {
      console.error('Dashboard loading failed:', error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const openRequests = requests.filter(
    (request) =>
      !['completed', 'cancelled'].includes(request.status)
  );

  const pendingQuotations = quotations.filter(
    (quotation) => quotation.status === 'sent'
  );

  const activeShipments = shipments.filter(
    (shipment) => shipment.status !== 'delivered'
  );

  return (
    <WorkspaceShell
      user={user}
      nav={NAV}
      active={active}
      onNavigate={setActive}
      title={TITLES[active]}
      subtitle={
        user?.full_name
          ? `Signed in as ${user.full_name}`
          : user?.email
      }
    >
      {loading ? (
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {[0, 1, 2, 3].map((index) => (
            <div
              key={index}
              className="h-[116px] animate-pulse rounded-2xl border border-brand-navy/10 bg-white"
            />
          ))}
        </div>
      ) : null}

      {!loading && active === 'overview' ? (
        <div className="space-y-5">
          <StatGrid
            items={[
              {
                label: 'Total requests',
                value: requests.length,
                icon: FileText,
                hint: 'All services in one account',
              },
              {
                label: 'Open requests',
                value: openRequests.length,
                icon: LayoutDashboard,
                hint: 'In review or in progress',
              },
              {
                label: 'Quotations to approve',
                value: pendingQuotations.length,
                icon: ReceiptText,
                hint: 'Awaiting your decision',
              },
              {
                label: 'Active shipments',
                value: activeShipments.length,
                icon: Ship,
                hint: 'Booked and not yet delivered',
              },
            ]}
          />

          <div className="grid gap-4 xl:grid-cols-[1.4fr_1fr]">
            <RequestList
              requests={requests.slice(0, 6)}
              showTitle
            />

            <div className="rounded-2xl border border-brand-navy/10 bg-brand-navy p-6 text-white">
              <p className="label-mono text-brand-orange">
                Recent updates
              </p>

              <ul className="mt-4 space-y-3 text-[12.5px]">
                {[...pendingQuotations, ...activeShipments]
                  .slice(0, 4)
                  .map((item) => (
                    <li
                      key={item.id}
                      className="flex items-start gap-2.5 border-b border-white/10 pb-3 last:border-0"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-orange" />

                      <span className="text-white/70">
                        <span className="font-mono text-white">
                          {item.reference}
                        </span>
                        {' · '}
                        {item.status.replace(/_/g, ' ')}
                      </span>
                    </li>
                  ))}

                {pendingQuotations.length === 0 &&
                activeShipments.length === 0 ? (
                  <li className="text-white/50">
                    Nothing needs your attention right now. New
                    quotations and shipment milestones appear here.
                  </li>
                ) : null}
              </ul>
            </div>
          </div>
        </div>
      ) : null}

      {!loading && active === 'requests' ? (
        <RequestList
          requests={requests}
          showTitle={false}
        />
      ) : null}

      {!loading && active === 'quotations' ? (
        <QuotationList
          quotations={quotations}
          onChanged={load}
        />
      ) : null}

      {!loading && active === 'shipments' ? (
        <ShipmentList shipments={shipments} />
      ) : null}

      {!loading && active === 'profile' ? (
        <ProfilePanel user={user} />
      ) : null}
    </WorkspaceShell>
  );
}
