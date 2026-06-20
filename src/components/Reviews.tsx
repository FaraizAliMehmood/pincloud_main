import { useState, useEffect } from 'react';
import { Sparkles } from 'lucide-react';
import { collection, getDocs, query, where, orderBy } from 'firebase/firestore';
import { db } from '@/lib/firebase';

interface Review {
  id: string;
  name: string;
  email: string;
  comment: string;
  rating: number;
  profilePicture?: string;
  createdAt: string;
}

const toTimestampString = (raw: unknown): string => {
  if (typeof raw === 'string') return raw;
  if (raw && typeof raw === 'object') {
    if ('toDate' in raw && typeof (raw as { toDate: () => Date }).toDate === 'function')
      return (raw as { toDate: () => Date }).toDate().toISOString();
    if ('seconds' in raw && typeof (raw as { seconds: number }).seconds === 'number')
      return new Date((raw as { seconds: number; nanoseconds?: number }).seconds * 1000).toISOString();
  }
  return new Date().toISOString();
};

export const Testimonials = () => {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        setLoading(true);
        const reviewsRef = collection(db, 'reviews');
        const q = query(
          reviewsRef,
          where('approved', '==', true),
          orderBy('createdAt', 'desc')
        );
        const snapshot = await getDocs(q);
        const docs: Review[] = snapshot.docs.map((docSnap) => {
          const data = docSnap.data();
          return {
            id: docSnap.id,
            name: data.name || '',
            email: data.email || '',
            comment: (data.comment || data.review || '').toString(),
            rating: typeof data.rating === 'number' ? data.rating : (data.ratings ?? 0),
            profilePicture: data.profilePicture,
            createdAt: toTimestampString(data.createdAt ?? new Date().toISOString()),
          };
        });
        setReviews(docs);
      } catch (err) {
        console.error('Error fetching reviews:', err);
        setError('Error loading reviews');
      } finally {
        setLoading(false);
      }
    };

    fetchReviews();
  }, []);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  const CreateCard = ({ review }: { review: Review }) => {
    const [imgError, setImgError] = useState(false);
    const initials = getInitials(review.name);
    const formattedDate = formatDate(review.createdAt);
    const profilePicture = review.profilePicture;

    return (
      <div className="p-4 rounded-lg mx-4 shadow hover:shadow-lg transition-all duration-200 w-72 shrink-0">
        <div className="flex gap-2">
          <div className="size-11 rounded-full shrink-0 overflow-hidden flex items-center justify-center hero-gradient">
            {profilePicture && !imgError ? (
              <img
                src={profilePicture}
                alt={review.name}
                className="w-full h-full object-cover"
                onError={() => setImgError(true)}
              />
            ) : (
              <span className="text-white font-semibold text-sm">{initials}</span>
            )}
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-1">
              <p>{review.name}</p>
              <svg className="mt-0.5" width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path fillRule="evenodd" clipRule="evenodd" d="M4.555.72a4 4 0 0 1-.297.24c-.179.12-.38.202-.59.244a4 4 0 0 1-.38.041c-.48.039-.721.058-.922.129a1.63 1.63 0 0 0-.992.992c-.071.2-.09.441-.129.922a4 4 0 0 1-.041.38 1.6 1.6 0 0 1-.245.59 3 3 0 0 1-.239.297c-.313.368-.47.551-.56.743-.213.444-.213.96 0 1.404.09.192.247.375.56.743.125.146.187.219.24.297.12.179.202.38.244.59.018.093.026.189.041.38.039.48.058.721.129.922.163.464.528.829.992.992.2.071.441.09.922.129.191.015.287.023.38.041.21.042.411.125.59.245.078.052.151.114.297.239.368.313.551.47.743.56.444.213.96.213 1.404 0 .192-.09.375-.247.743-.56.146-.125.219-.187.297-.24.179-.12.38-.202.59-.244a4 4 0 0 1 .38-.041c.48-.039.721-.058.922-.129.464-.163.829-.528.992-.992.071-.2.09-.441.129-.922a4 4 0 0 1 .041-.38c.042-.21.125-.411.245-.59.052-.078.114-.151.239-.297.313-.368.47-.551.56-.743.213-.444.213-.96 0-1.404-.09-.192-.247-.375-.56-.743a4 4 0 0 1-.24-.297 1.6 1.6 0 0 1-.244-.59 3 3 0 0 1-.041-.38c-.039-.48-.058-.721-.129-.922a1.63 1.63 0 0 0-.992-.992c-.2-.071-.441-.09-.922-.129a4 4 0 0 1-.38-.041 1.6 1.6 0 0 1-.59-.245A3 3 0 0 1 7.445.72C7.077.407 6.894.25 6.702.16a1.63 1.63 0 0 0-1.404 0c-.192.09-.375.247-.743.56m4.07 3.998a.488.488 0 0 0-.691-.69l-2.91 2.91-.958-.957a.488.488 0 0 0-.69.69l1.302 1.302c.19.191.5.191.69 0z" fill="#2196F3" />
              </svg>
            </div>
            <span className="text-xs text-slate-500">{review.email}</span>
          </div>
        </div>
        <div className="flex items-center gap-1 my-2">
          {[...Array(5)].map((_, i) => (
            <svg
              key={i}
              className={`w-4 h-4 ${i < review.rating ? 'text-yellow-400' : 'text-gray-300'}`}
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
          ))}
        </div>
        <p className="text-sm py-4 text-gray-800">{review.comment}</p>
        <div className="flex items-center justify-between text-slate-500 text-xs">
          <div className="flex items-center gap-1">
            <span>Posted on</span>
          </div>
          <p>{formattedDate}</p>
        </div>
      </div>
    );
  };

  const TestimonialsHeader = () => (
    <div className="text-center mb-12">
      <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full hero-gradient text-white text-sm font-medium shadow-md mb-6">
        <Sparkles className="w-4 h-4" />
        <span>Testimonials</span>
        <Sparkles className="w-4 h-4" />
      </div>
      <h2 className="text-3xl md:text-4xl font-bold text-gradient mb-4">What Our Users Say</h2>
    </div>
  );

  if (loading) {
    return (
      <div className="py-20 bg-gradient-to-br from-gray-50 to-purple-50">
        <TestimonialsHeader />
        <div className="flex items-center justify-center">
          <p className="text-gray-600">Loading reviews...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="py-20 bg-gradient-to-br from-gray-50 to-purple-50">
        <TestimonialsHeader />
        <div className="flex items-center justify-center">
          <p className="text-red-600">{error}</p>
        </div>
      </div>
    );
  }

  if (reviews.length === 0) {
    return (
      <div className="py-20 bg-gradient-to-br from-gray-50 to-purple-50">
        <TestimonialsHeader />
        <div className="flex items-center justify-center">
          <p className="text-gray-600">No reviews available</p>
        </div>
      </div>
    );
  }

  const duplicatedReviews = [...reviews, ...reviews];

  return (
    <div className="py-20 bg-gradient-to-br from-gray-50 to-purple-50">
      <TestimonialsHeader />
      <style>{`
        @keyframes marqueeScroll {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .marquee-inner {
          animation: marqueeScroll 25s linear infinite;
        }
      `}</style>
      <div className="marquee-row w-full mx-auto max-w-5xl overflow-hidden relative">
        <div className="absolute left-0 top-0 h-full w-20 z-10 pointer-events-none bg-gradient-to-r from-gray-50 to-transparent"></div>
        <div className="marquee-inner flex transform-gpu min-w-[200%] pt-10 pb-5">
          {duplicatedReviews.map((review, index) => (
            <CreateCard key={`${review.id}-${index}`} review={review} />
          ))}
        </div>
        <div className="absolute right-0 top-0 h-full w-20 md:w-40 z-10 pointer-events-none bg-gradient-to-l from-gray-50 to-transparent"></div>
      </div>
    </div>
  );
};

export default Testimonials;
