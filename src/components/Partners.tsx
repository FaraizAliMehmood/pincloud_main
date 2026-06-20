import { useState, useEffect } from 'react';
import { Sparkles } from 'lucide-react';
import { collection, getDocs, query, where } from 'firebase/firestore';
import { db } from '@/lib/firebase';

interface Partner {
  id: string;
  name: string;
  logo?: string;
  location?: string;
  isActive: boolean;
  createdAt?: string;
}

export const Partners = () => {
  const [partners, setPartners] = useState<Partner[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchPartners = async () => {
      try {
        setLoading(true);
        const partnersRef = collection(db, 'partners');
        const q = query(partnersRef, where('isActive', '==', true));
        const snapshot = await getDocs(q);
        const docs = snapshot.docs.map((docSnap) => {
          const data = docSnap.data();
          const createdAt = data.createdAt;
          const createdAtStr =
            createdAt?.toDate ? createdAt.toDate().toISOString() : typeof createdAt === 'string' ? createdAt : undefined;
          return {
            id: docSnap.id,
            name: data.name || '',
            logo: data.logo,
            location: data.location,
            isActive: data.isActive !== false,
            createdAt: createdAtStr,
          } as Partner;
        });
        setPartners(docs);
      } catch (err) {
        console.error('Error fetching partners:', err);
        setError('Error loading partners');
      } finally {
        setLoading(false);
      }
    };

    fetchPartners();
  }, []);

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  const PartnerCard = ({ partner }: { partner: Partner }) => {
    const [imgError, setImgError] = useState(false);
    const initials = getInitials(partner.name);
    const logo = partner.logo;

    return (
      <div className="p-4 rounded-lg mx-4 w-72 shrink-0 bg-white flex flex-col items-center text-center">
        <div className="size-48 md:size-56 rounded-xl shrink-0 overflow-hidden flex items-center justify-center mb-4">
          {logo && !imgError ? (
            <img
              src={logo}
              alt={partner.name}
              className="w-full h-full object-contain p-2"
              onError={() => setImgError(true)}
            />
          ) : (
            <span className="text-white font-semibold text-2xl">{initials}</span>
          )}
        </div>
        <div className="flex flex-col items-center gap-1">
          <div className="flex items-center gap-1.5 justify-center">
            <p className="font-semibold text-gray-900">{partner.name}</p>
            <svg className="shrink-0" width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path fillRule="evenodd" clipRule="evenodd" d="M4.555.72a4 4 0 0 1-.297.24c-.179.12-.38.202-.59.244a4 4 0 0 1-.38.041c-.48.039-.721.058-.922.129a1.63 1.63 0 0 0-.992.992c-.071.2-.09.441-.129.922a4 4 0 0 1-.041.38 1.6 1.6 0 0 1-.245.59 3 3 0 0 1-.239.297c-.313.368-.47.551-.56.743-.213.444-.213.96 0 1.404.09.192.247.375.56.743.125.146.187.219.24.297.12.179.202.38.244.59.018.093.026.189.041.38.039.48.058.721.129.922.163.464.528.829.992.992.2.071.441.09.922.129.191.015.287.023.38.041.21.042.411.125.59.245.078.052.151.114.297.239.368.313.551.47.743.56.444.213.96.213 1.404 0 .192-.09.375-.247.743-.56.146-.125.219-.187.297-.24.179-.12.38-.202.59-.244a4 4 0 0 1 .38-.041c.48-.039.721-.058.922-.129.464-.163.829-.528.992-.992.071-.2.09-.441.129-.922a4 4 0 0 1 .041-.38c.042-.21.125-.411.245-.59.052-.078.114-.151.239-.297.313-.368.47-.551.56-.743.213-.444.213-.96 0-1.404-.09-.192-.247-.375-.56-.743a4 4 0 0 1-.24-.297 1.6 1.6 0 0 1-.244-.59 3 3 0 0 1-.041-.38c-.039-.48-.058-.721-.129-.922a1.63 1.63 0 0 0-.992-.992c-.2-.071-.441-.09-.922-.129a4 4 0 0 1-.38-.041 1.6 1.6 0 0 1-.59-.245A3 3 0 0 1 7.445.72C7.077.407 6.894.25 6.702.16a1.63 1.63 0 0 0-1.404 0c-.192.09-.375.247-.743.56m4.07 3.998a.488.488 0 0 0-.691-.69l-2.91 2.91-.958-.957a.488.488 0 0 0-.69.69l1.302 1.302c.19.191.5.191.69 0z" fill="#2196F3" />
            </svg>
          </div>
          {partner.location && (
            <span className="text-xs text-slate-500">{partner.location}</span>
          )}
        </div>
      </div>
    );
  };

  const PartnersHeader = () => (
    <div className="text-center mb-12">
      <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full hero-gradient text-white text-sm font-medium shadow-md mb-6">
        <Sparkles className="w-4 h-4" />
        <span>Partners</span>
        <Sparkles className="w-4 h-4" />
      </div>
      <h2 className="text-3xl md:text-4xl font-bold text-gradient mb-4">Our Trusted Partners</h2>
    </div>
  );

  if (loading) {
    return (
      <div className="py-20 bg-gradient-to-br from-gray-50 to-purple-50">
        <PartnersHeader />
        <div className="flex items-center justify-center">
          <p className="text-gray-600">Loading partners...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="py-20 bg-gradient-to-br from-gray-50 to-purple-50">
        <PartnersHeader />
        <div className="flex items-center justify-center">
          <p className="text-red-600">{error}</p>
        </div>
      </div>
    );
  }

  if (partners.length === 0) {
    return (
      <div className="py-20 bg-gradient-to-br from-gray-50 to-purple-50">
        <PartnersHeader />
        <div className="flex items-center justify-center">
          <p className="text-gray-600">No partners available</p>
        </div>
      </div>
    );
  }

  const duplicatedPartners = [...partners, ...partners];

  return (
    <div className="py-20 bg-gradient-to-br from-gray-50 to-purple-50">
      <PartnersHeader />
      <style>{`
        @keyframes marqueeScroll {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .marquee-inner {
          animation: marqueeScroll 25s linear infinite;
        }
      `}</style>
      <div className="marquee-row w-full mx-auto max-w-5xl overflow-hidden">
        <div className="marquee-inner flex transform-gpu min-w-[200%] pt-10 pb-5">
          {duplicatedPartners.map((partner, index) => (
            <PartnerCard key={`${partner.id}-${index}`} partner={partner} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Partners;
