import { Outlet } from 'react-router-dom';
import SiteHeader from './siteheader';
import SiteFooter from './sitefooter';
import WhatsAppFloat from './whatsappfloat';

export default function PublicLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <SiteHeader />
      <main className="flex-1">
        <Outlet />
      </main>
      <SiteFooter />
      <WhatsAppFloat />
    </div>
  );
}