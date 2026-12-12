import { Link } from 'react-router-dom';
import { MapPin } from 'lucide-react';
import { Seo } from '@/components/Seo';
import { CosmicBackground } from '@/components/decor';

const locations = [
  'London',
  'Birmingham',
  'Liverpool',
  'Leeds',
  'Bristol',
  'Nottingham',
  'Leicester',
  'Brighton',
  'Manchester',
  'Central London',
  'Ilford',
  'Wembley',
  'Stratford',
  'Croydon',
  'Hounslow',
  'Harrow',
  'Ealing',
  'Southall',
  'Uxbridge',
  'Romford',
  'Barking',
  'East Ham',
  'Wembley Park',
  'Canary Wharf',
];

export function LocationsPage() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-midnight-950 py-32">
      <CosmicBackground />

      <Seo
        title="Our Locations | Psychic Veera"
        description="Explore Psychic Veera's services across the UK. Find a location near you including London, Birmingham, Manchester, and more."
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4">
        <div className="mb-16 text-center">
          <h1 className="font-serif text-4xl font-bold text-white sm:text-5xl md:text-6xl">
            Our Locations
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-midnight-200">
            Serving clients across the UK. Find a location near you.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {locations.map((location) => (
            <Link
              key={location}
              to={`/locations/${location.toLowerCase().replace(/\s+/g, '-')}`}
              className="group flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm transition-all hover:border-purple-400/50 hover:bg-white/10"
            >
              <MapPin className="h-5 w-5 shrink-0 text-purple-400 transition-colors group-hover:text-purple-300" />
              <span className="font-medium text-white">{location}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}