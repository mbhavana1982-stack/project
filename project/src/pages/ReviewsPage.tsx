import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star } from 'lucide-react';
import { Seo } from '@/components/Seo';
import { CosmicBackground, SectionHeading } from '@/components/decor';
import { getSupabase } from '@/lib/supabase';
import { waEnquiryLink } from '@/data/site';
import { WhatsAppIcon } from '@/components/WhatsAppIcon';

interface Review {
  id: string;
  display_name: string;
  rating: number;
  content: string;
  review_date: string | null;
  is_sample: boolean;
  avatar_url: string | null;
}

function StarRow({ rating }: { rating: number }) {
  return (
    <div className="flex gap-1" aria-label={`Rated ${rating} out of 5 stars`} role="img">
      {Array.from({ length: 5 }, (_, index) => (
        <Star
          key={index}
          size={18}
          className={
            index < rating
              ? 'fill-gold-400 text-gold-400 drop-shadow-[0_0_6px_rgba(212,175,94,0.6)]'
              : 'text-ivory/20'
          }
        />
      ))}
    </div>
  );
}

export function ReviewsPage() {
  const [reviews, setReviews] = useState<Review[] | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let active = true;
    getSupabase()
      .from('site_reviews')
      .select('id, display_name, rating, content, review_date, is_sample, avatar_url')
      .eq('is_approved', true)
      .order('created_at', { ascending: false })
      .limit(15)
      .then(({ data, error }) => {
        if (!active) return;
        if (error) {
          setFailed(true);
          setReviews([]);
          return;
        }
        setReviews(data ?? []);
      });

    return () => {
      active = false;
    };
  }, []);

  const hasReviews = (reviews?.length ?? 0) > 0;
  const average = useMemo(
    () => (hasReviews ? reviews!.reduce((sum, review) => sum + review.rating, 0) / reviews!.length : 0),
    [reviews, hasReviews],
  );

  return (
    <>
      <Seo
        title="Client Reviews | Psychic Veera"
        description="Read approved experiences shared by clients of Psychic Veera."
        path="/reviews"
      />

      <section className="relative overflow-hidden pb-24 pt-36 sm:pt-44">
        <CosmicBackground />
        <div className="relative mx-auto max-w-5xl px-4 text-center sm:px-6">
          <h1 className="font-serif text-4xl font-semibold text-ivory sm:text-5xl lg:text-6xl">
            What Our Clients Say <span className="gold-text">About Us</span>
          </h1>
          <p className="mt-5 text-sm uppercase tracking-[0.3em] text-gold-400/90">
            Real Experiences. Genuine Feedback. Personal Connections.
          </p>
          <div className="mt-6 flex justify-center">
            <span className="font-serif text-2xl text-gold-400">✦</span>
          </div>
          <p className="mx-auto mt-5 w-fit rounded-full border border-gold-500/35 bg-gold-500/10 px-4 py-2 text-xs font-medium uppercase tracking-[0.18em] text-gold-300">
            Sample feedback for layout demonstration
          </p>

          {hasReviews && (
            <div className="mx-auto mt-10 flex max-w-md flex-col items-center gap-3 rounded-2xl border border-gold-600/30 bg-white/5 p-8 backdrop-blur-md">
              <div className="flex gap-1.5">
                {Array.from({ length: 5 }, (_, index) => (
                  <Star
                    key={index}
                    size={34}
                    className={
                      index < Math.round(average)
                        ? 'fill-gold-400 text-gold-400 drop-shadow-[0_0_10px_rgba(212,175,94,0.7)]'
                        : 'text-ivory/20'
                    }
                  />
                ))}
              </div>
              <p className="font-serif text-4xl font-semibold gold-text">{(average * 2).toFixed(1)} / 10</p>
              <p className="text-sm text-ivory/60">
                Based on {reviews!.length} sample client {reviews!.length === 1 ? 'review' : 'reviews'}
              </p>
            </div>
          )}

          <div className="relative mt-14 overflow-hidden">
            {failed && (
              <p className="mx-auto max-w-md rounded-xl border border-gold-600/30 bg-white/5 p-4 text-sm text-ivory/60">
                Reviews are temporarily unavailable. Please check back soon.
              </p>
            )}
            {!failed && reviews !== null && !hasReviews && (
              <div className="mx-auto max-w-md rounded-2xl border border-gold-600/30 bg-white/5 p-8 backdrop-blur-md">
                <StarRow rating={0} />
                <p className="mt-4 font-serif text-2xl text-champagne">Client reviews</p>
                <p className="mt-2 text-sm leading-relaxed text-ivory/60">
                  Approved client feedback will appear here.
                </p>
              </div>
            )}
            {hasReviews && (
              <div className="flex w-max gap-6 animate-marquee">
                {[...reviews!, ...reviews!].map((review, index) => (
                  <article
                    key={`${review.id}-${index}`}
                    className="w-[320px] rounded-2xl border border-gold-600/30 bg-white/5 p-7 text-left backdrop-blur-md transition-all duration-500 hover:-translate-y-1.5 hover:border-gold-400/60 hover:shadow-[0_0_32px_rgba(212,175,94,0.25)] sm:w-[380px]"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <StarRow rating={review.rating} />
                      {review.is_sample && (
                        <span className="rounded-full border border-gold-500/30 px-2.5 py-1 text-[10px] font-medium uppercase tracking-wider text-gold-300/80">
                          Sample
                        </span>
                      )}
                    </div>
                    <p className="mt-4 text-sm leading-relaxed text-ivory/75">&quot;{review.content}&quot;</p>
                    <div className="mt-5 flex items-center gap-3">
                      {review.avatar_url ? (
                        <img
                          src={review.avatar_url}
                          alt=""
                          aria-hidden="true"
                          loading="lazy"
                          className="h-11 w-11 shrink-0 rounded-full border border-gold-500/40 object-cover blur-[3px]"
                        />
                      ) : (
                        <span className="flex h-10 w-10 items-center justify-center rounded-full border border-gold-500/40 bg-gold-500/10 font-serif text-lg text-gold-400">
                          {review.display_name.charAt(0).toUpperCase()}
                        </span>
                      )}
                      <div>
                        <p className="text-sm font-medium text-ivory">{review.display_name}</p>
                        {review.review_date && (
                          <p className="text-xs text-ivory/45">
                            {new Date(review.review_date).toLocaleDateString('en-GB', {
                              year: 'numeric',
                              month: 'long',
                              day: 'numeric',
                            })}
                          </p>
                        )}
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="relative pb-20">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <SectionHeading kicker="Prefer to Talk First?" title="Enquire Directly" />
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href={waEnquiryLink('Hello Psychic Veera, I would like to make an enquiry.')}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold w-full sm:w-auto"
            >
              <WhatsAppIcon size={18} /> WhatsApp Us
            </a>
            <Link to="/contact" className="btn-outline-gold w-full sm:w-auto">
              Contact Us <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
