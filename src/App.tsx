import { AnimatePresence, motion } from 'framer-motion';
import { CityProvider, useCity } from './context/CityContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomeView } from './components/HomeView';
import { AboutHistoryView } from './components/AboutHistoryView';
import { AttractionsView } from './components/AttractionsView';
import { CityGuideView } from './components/CityGuideView';
import { DirectoryView } from './components/DirectoryView';
import { TransportView } from './components/TransportView';
import { CityMapView } from './components/CityMapView';
import { GalleryView } from './components/GalleryView';
import { EventsNewsView } from './components/EventsNewsView';
import { PlannerView } from './components/PlannerView';
import { ContactView } from './components/ContactView';
import { AdminDashboardView } from './components/AdminDashboardView';
import { AttractionModal } from './components/AttractionModal';

function AppShell() {
  const { activeView, toast } = useCity();

  const renderView = () => {
    switch (activeView) {
      case 'home':
        return <HomeView />;
      case 'about':
        return <AboutHistoryView />;
      case 'attractions':
        return <AttractionsView />;
      case 'city-guide':
        return <CityGuideView />;
      case 'directory':
        return <DirectoryView />;
      case 'transport':
        return <TransportView />;
      case 'map':
        return <CityMapView />;
      case 'gallery':
        return <GalleryView />;
      case 'events':
        return <EventsNewsView />;
      case 'planner':
        return <PlannerView />;
      case 'contact':
        return <ContactView />;
      case 'admin':
        return <AdminDashboardView />;
      default:
        return <HomeView />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F6EF] text-[#0D3529]">
      <Header />
      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeView}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
          >
            {renderView()}
          </motion.div>
        </AnimatePresence>
      </main>
      <Footer />
      <AttractionModal />

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-5 py-2.5 rounded-lg bg-[#0D3529] text-[#F8F6EF] text-sm font-medium shadow-xl border border-[#D6A84B]/40"
        >
          {toast}
        </div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <CityProvider>
      <AppShell />
    </CityProvider>
  );
}
