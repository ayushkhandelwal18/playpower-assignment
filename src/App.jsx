import { useState } from "react";
import { Header } from "@/components/listing/Header";
import { SectionNav } from "@/components/listing/SectionNav";
import { Gallery } from "@/components/listing/Gallery";
import { ReserveCard } from "@/components/listing/ReserveCard";
import { AmenitiesModal } from "@/components/listing/AmenitiesModal";
import { PhotoTour } from "@/components/listing/PhotoTour";
import {
  AmenitiesSection,
  CalendarSection,
  HostSection,
  LocationSection,
  NearbyStays,
  Overview,
  ReviewsSection,
  SleepSection,
  ThingsToKnow,
} from "@/components/listing/Sections";

export default function App() {
  const [tourOpen, setTourOpen] = useState(false);
  const [amenitiesOpen, setAmenitiesOpen] = useState(false);
  const [saved, setSaved] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      <SectionNav />
      <Header />

      <main className="mx-auto max-w-[1120px] px-5 pb-10 lg:px-0">
        <Gallery
          onOpenTour={() => setTourOpen(true)}
          saved={saved}
          onToggleSave={() => setSaved((value) => !value)}
        />

        <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_376px] lg:gap-20">
          <div>
            <Overview />
            <SleepSection />
            <AmenitiesSection onShowAll={() => setAmenitiesOpen(true)} />
            <CalendarSection />
          </div>
          <aside className="self-start pt-6 lg:sticky lg:top-[86px] lg:pt-8">
            <ReserveCard />
          </aside>
        </div>

        <hr className="mt-14 border-t border-ab-line" />
        <ReviewsSection />
        <hr className="mt-14 border-t border-ab-line" />
        <LocationSection />
        <hr className="mt-14 border-t border-ab-line" />
        <HostSection />
        <hr className="mt-14 border-t border-ab-line" />
        <ThingsToKnow />
        <hr className="mt-14 border-t border-ab-line" />
        <NearbyStays />
      </main>

      {tourOpen && <PhotoTour onClose={() => setTourOpen(false)} />}
      {amenitiesOpen && <AmenitiesModal onClose={() => setAmenitiesOpen(false)} />}
    </div>
  );
}
