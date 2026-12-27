import { useEffect, useState, type FormEvent } from 'react';
import { onAuthStateChanged, signInWithPopup, signOut, type User } from 'firebase/auth';
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  limit,
  onSnapshot,
  query,
  serverTimestamp,
  where,
  type Timestamp,
} from 'firebase/firestore';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  LogOut,
  MessageSquareQuote,
  PenLine,
  Star,
  Trash2,
} from 'lucide-react';
import { businessConfig } from '../config/businessConfig';
import {
  ADMIN_EMAIL,
  auth,
  db,
  googleProvider,
  handleFirestoreError,
  OperationType,
} from '../lib/firebase';

const ALLOWED_SERVICES = [
  'Wash & Fold',
  'Dry Cleaning',
  'Steam Ironing',
  'Household Laundry',
  'Wash & Iron',
  'Premium Garment Care',
  'Stain Treatment',
  'Laundry Pickup & Delivery',
  'General Service',
] as const;

const NAME_MIN = 2;
const NAME_MAX = 80;
const REVIEW_MIN = 5;
const REVIEW_MAX = 800;

interface LiveReview {
  id: string;
  customerName: string;
  serviceUsed: string;
  rating: number;
  review: string;
  status: string;
  authorUid: string;
  createdAt?: Timestamp | null;
  dateLabel?: string;
  googleReviewUrl?: string;
  isGoogleSource?: boolean;
}

function getInitials(name: string): string {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || '')
    .join('');
}

function formatReviewDate(ts?: Timestamp | null): string | undefined {
  if (!ts || typeof ts.toDate !== 'function') return undefined;
  try {
    return ts.toDate().toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  } catch {
    return undefined;
  }
}

export default function Testimonials() {
  const hasGoogleReviewsUrl = businessConfig.googleReviewsUrl.trim().length > 0;

  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);

  const [reviews, setReviews] = useState<LiveReview[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  // Review form state (open by default so visitors immediately see how to leave a review)
  const [isFormOpen, setIsFormOpen] = useState(true);
  const [customerName, setCustomerName] = useState('');
  const [serviceUsed, setServiceUsed] = useState<string>(ALLOWED_SERVICES[0]);
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [reviewText, setReviewText] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSigningIn, setIsSigningIn] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  useEffect(() => {
    const unsubscribeAuth = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setAuthReady(true);
      if (currentUser?.displayName) {
        const displayName = currentUser.displayName.slice(0, NAME_MAX);
        setCustomerName((prev) => prev || displayName);
      }
    });
    return unsubscribeAuth;
  }, []);

  // Public live reviews listener (strictly filtered by status == 'published' & bounded)
  useEffect(() => {
    const path = 'reviews';
    const q = query(
      collection(db, path),
      where('status', '==', 'published'),
      limit(50)
    );

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const items: LiveReview[] = snapshot.docs.map((snap) => {
          const data = snap.data();
          const createdAt = (data.createdAt as Timestamp | null) || null;
          return {
            id: snap.id,
            customerName: String(data.customerName || ''),
            serviceUsed: String(data.serviceUsed || 'General Service'),
            rating: Number(data.rating || 5),
            review: String(data.review || ''),
            status: String(data.status || 'published'),
            authorUid: String(data.authorUid || ''),
            createdAt,
            dateLabel: formatReviewDate(createdAt),
          };
        });

        items.sort((a, b) => {
          const aTime = a.createdAt?.toMillis?.() ?? Date.now();
          const bTime = b.createdAt?.toMillis?.() ?? Date.now();
          return bTime - aTime;
        });

        setReviews(items);
        setLoading(false);
        setLoadError(null);
        setActiveIndex((prev) => (items.length === 0 ? 0 : prev % items.length));
      },
      (error) => {
        setLoading(false);
        setLoadError('Unable to load customer reviews right now.');
        try {
          handleFirestoreError(error, OperationType.LIST, path);
        } catch {
          // Handled gracefully in UI state without crashing the public landing page
        }
      }
    );

    return unsubscribe;
  }, []);

  const staticGoogleReviews: LiveReview[] = businessConfig.customerReviews.map((item) => ({
    id: `google-${item.id}`,
    customerName: item.customerName,
    serviceUsed: 'Google Review',
    rating: item.rating,
    review: item.review,
    status: 'published',
    authorUid: '',
    dateLabel: item.date,
    googleReviewUrl: item.googleReviewUrl || businessConfig.googleReviewsUrl || undefined,
    isGoogleSource: true,
  }));

  const combinedReviews = [...reviews, ...staticGoogleReviews];

  const isAdmin =
    Boolean(user?.emailVerified) &&
    user?.email?.toLowerCase() === ADMIN_EMAIL.toLowerCase();

  const googleRating = businessConfig.googleRating;
  const googleReviewCount = businessConfig.googleReviewCount;
  const averageRating =
    googleRating !== undefined
      ? googleRating.toFixed(1)
      : combinedReviews.length > 0
      ? (
          combinedReviews.reduce((sum, item) => sum + item.rating, 0) /
          combinedReviews.length
        ).toFixed(1)
      : null;

  const canNavigate = combinedReviews.length > 3;
  const visibleReviews =
    combinedReviews.length <= 3
      ? combinedReviews
      : [0, 1, 2].map(
          (offset) => combinedReviews[(activeIndex + offset) % combinedReviews.length]
        );

  const handleSignIn = async () => {
    setFormError(null);
    setIsSigningIn(true);
    try {
      const result = await signInWithPopup(auth, googleProvider);
      if (result.user.displayName) {
        setCustomerName(result.user.displayName.slice(0, NAME_MAX));
      }
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'Unable to sign in right now.';
      if (!message.includes('popup-closed-by-user')) {
        setFormError('Google sign-in was cancelled or blocked. Please try again.');
      }
    } finally {
      setIsSigningIn(false);
    }
  };

  const handleSignOut = async () => {
    try {
      await signOut(auth);
    } catch {
      // Ignore silent sign-out errors
    }
  };

  const handleSubmitReview = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormError(null);
    setSubmitSuccess(false);

    if (!user || !user.emailVerified) {
      setFormError('Please sign in with a verified Google account to post a review.');
      return;
    }

    const trimmedName = customerName.trim();
    const trimmedReview = reviewText.trim();

    if (trimmedName.length < NAME_MIN || trimmedName.length > NAME_MAX) {
      setFormError(`Please enter a name between ${NAME_MIN} and ${NAME_MAX} characters.`);
      return;
    }
    if (rating < 1 || rating > 5 || !Number.isInteger(rating)) {
      setFormError('Please select a star rating between 1 and 5.');
      return;
    }
    if (trimmedReview.length < REVIEW_MIN || trimmedReview.length > REVIEW_MAX) {
      setFormError(
        `Please write a review between ${REVIEW_MIN} and ${REVIEW_MAX} characters.`
      );
      return;
    }
    if (!ALLOWED_SERVICES.includes(serviceUsed as (typeof ALLOWED_SERVICES)[number])) {
      setFormError('Please select a valid service.');
      return;
    }

    setIsSubmitting(true);
    const path = 'reviews';
    try {
      await addDoc(collection(db, path), {
        customerName: trimmedName,
        serviceUsed,
        rating,
        review: trimmedReview,
        status: 'published',
        authorUid: user.uid,
        createdAt: serverTimestamp(),
      });
      setReviewText('');
      setRating(5);
      setSubmitSuccess(true);
      setIsFormOpen(false);
    } catch (error) {
      const raw = error instanceof Error ? error.message : String(error);
      if (raw.includes('Quota exceeded')) {
        setFormError('Daily database quota reached. Please try again tomorrow.');
      } else {
        setFormError('Could not publish your review. Please try again.');
      }
      try {
        handleFirestoreError(error, OperationType.CREATE, path);
      } catch {
        // Error surfaced cleanly via formError
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteReview = async (reviewId: string) => {
    setDeletingId(reviewId);
    const path = `reviews/${reviewId}`;
    try {
      await deleteDoc(doc(db, 'reviews', reviewId));
    } catch (error) {
      setLoadError('Could not remove the review. Please try again.');
      try {
        handleFirestoreError(error, OperationType.DELETE, path);
      } catch {
        // Error surfaced cleanly via UI
      }
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <section
      id="reviews"
      className="border-t border-[#12355B]/8 bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header Row */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <p className="text-sm font-medium text-[#12355B]">
              Customer Reviews
            </p>
            <h2 className="text-balance mt-2.5 font-display text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-tight tracking-tight text-[#12355B]">
              What Our Customers Say
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#526475] sm:text-base">
              {averageRating ? (
                <span className="inline-flex flex-wrap items-center gap-x-2 gap-y-1">
                  <span className="inline-flex items-center gap-1 font-semibold tabular-nums text-[#12355B]">
                    <Star
                      className="h-4 w-4 fill-[#EAB308] text-[#EAB308]"
                      aria-hidden="true"
                    />
                    {averageRating} / 5
                  </span>
                  <span className="text-[#65BDE3]" aria-hidden="true">
                    ·
                  </span>
                  <span className="tabular-nums font-medium text-[#243342]">
                    {googleReviewCount
                      ? `${googleReviewCount} Google reviews`
                      : `${combinedReviews.length} ${
                          combinedReviews.length === 1 ? 'review' : 'reviews'
                        }`}
                  </span>
                  {googleReviewCount && reviews.length > 0 && (
                    <>
                      <span className="text-[#65BDE3]" aria-hidden="true">
                        ·
                      </span>
                      <span className="tabular-nums">
                        {reviews.length}{' '}
                        {reviews.length === 1 ? 'website review' : 'website reviews'}
                      </span>
                    </>
                  )}
                </span>
              ) : (
                'Your satisfaction and trust are important to us.'
              )}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {canNavigate && (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex(
                      (prev) =>
                        (prev - 1 + combinedReviews.length) % combinedReviews.length
                    )
                  }
                  aria-label="Previous reviews"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#12355B]/15 text-[#12355B] transition-colors hover:bg-[#EBF6FC]"
                >
                  <ChevronLeft className="h-4.5 w-4.5" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex((prev) => (prev + 1) % combinedReviews.length)
                  }
                  aria-label="Next reviews"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#12355B]/15 text-[#12355B] transition-colors hover:bg-[#EBF6FC]"
                >
                  <ChevronRight className="h-4.5 w-4.5" />
                </button>
              </div>
            )}

            <button
              type="button"
              onClick={() => {
                setSubmitSuccess(false);
                setFormError(null);
                setIsFormOpen((prev) => !prev);
              }}
              className="inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap rounded-xl bg-[#12355B] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0D2744] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#12355B]"
            >
              <PenLine className="h-4 w-4" aria-hidden="true" />
              <span>{isFormOpen ? 'Close Form' : 'Write a Review'}</span>
            </button>

            {hasGoogleReviewsUrl && (
              <a
                href={businessConfig.googleReviewsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap rounded-xl border border-[#12355B]/15 bg-white px-5 py-2.5 text-sm font-semibold text-[#12355B] transition-colors hover:bg-[#EBF6FC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#12355B]"
              >
                <span>View Google Reviews</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>

        {/* Success confirmation */}
        {submitSuccess && (
          <div
            role="status"
            className="mt-6 flex items-center gap-2.5 rounded-xl bg-[#EFF9F6] px-4 py-3 text-sm font-medium text-[#12355B]"
          >
            <CheckCircle2 className="h-4.5 w-4.5 shrink-0 text-[#178A45]" aria-hidden="true" />
            <span>Thank you! Your review is now live on the website.</span>
          </div>
        )}

        {/* Inline Review Submission Form */}
        {isFormOpen && (
          <div className="mt-8 rounded-2xl border border-[#12355B]/12 bg-[#F8FBFD] p-6 sm:p-8">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h3 className="font-display text-lg font-bold text-[#12355B]">
                  Share Your Experience
                </h3>
                <p className="mt-1 text-sm text-[#526475]">
                  Posted reviews appear right here for all visitors to see.
                </p>
              </div>
              {user && (
                <div className="flex items-center gap-3 text-xs text-[#526475]">
                  <span className="truncate font-medium text-[#243342]">
                    Signed in as {user.displayName || user.email}
                  </span>
                  <button
                    type="button"
                    onClick={handleSignOut}
                    className="inline-flex items-center gap-1 whitespace-nowrap font-semibold text-[#12355B] hover:underline"
                  >
                    <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Sign out</span>
                  </button>
                </div>
              )}
            </div>

            {!authReady ? (
              <p className="mt-6 text-sm text-[#526475]">Checking account status...</p>
            ) : !user ? (
              <div className="mt-6 flex flex-col items-start gap-4 border-t border-[#12355B]/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
                <p className="max-w-md text-sm text-[#526475]">
                  Sign in with your Google account so your review is verified and
                  spam-free. Your email address is never shown publicly.
                </p>
                <button
                  type="button"
                  onClick={handleSignIn}
                  disabled={isSigningIn}
                  className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-[#12355B]/15 bg-white px-5 py-2.5 text-sm font-semibold text-[#12355B] transition-colors hover:bg-[#EBF6FC] disabled:opacity-60"
                >
                  <span>{isSigningIn ? 'Signing in...' : 'Sign in with Google'}</span>
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmitReview}
                noValidate
                className="mt-6 space-y-5 border-t border-[#12355B]/10 pt-6"
              >
                {/* Star rating selector */}
                <div>
                  <span className="block text-sm font-medium text-[#243342]">
                    Your Rating
                  </span>
                  <div
                    className="mt-2 flex items-center gap-1.5"
                    role="radiogroup"
                    aria-label="Star rating"
                    onMouseLeave={() => setHoverRating(0)}
                  >
                    {[1, 2, 3, 4, 5].map((value) => {
                      const active = value <= (hoverRating || rating);
                      return (
                        <button
                          key={value}
                          type="button"
                          role="radio"
                          aria-checked={rating === value}
                          aria-label={`${value} ${value === 1 ? 'star' : 'stars'}`}
                          onClick={() => setRating(value)}
                          onMouseEnter={() => setHoverRating(value)}
                          className="rounded-md p-1 transition-transform duration-100 hover:scale-110 focus-visible:outline-2 focus-visible:outline-[#12355B]"
                        >
                          <Star
                            className={`h-6 w-6 ${
                              active
                                ? 'fill-[#EAB308] text-[#EAB308]'
                                : 'text-[#12355B]/20'
                            }`}
                          />
                        </button>
                      );
                    })}
                    <span className="ml-2 text-sm font-medium tabular-nums text-[#526475]">
                      {rating} / 5
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="review-customer-name"
                      className="block text-sm font-medium text-[#243342]"
                    >
                      Your Name
                    </label>
                    <input
                      id="review-customer-name"
                      type="text"
                      maxLength={NAME_MAX}
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Name shown with your review"
                      className="mt-2 block min-h-[46px] w-full rounded-xl border border-[#12355B]/15 bg-white px-4 py-2.5 text-sm text-[#243342] placeholder:text-[#526475]/60 focus:border-[#12355B] focus:outline-none focus:ring-2 focus:ring-[#65BDE3]/30"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="review-service-used"
                      className="block text-sm font-medium text-[#243342]"
                    >
                      Service Used
                    </label>
                    <select
                      id="review-service-used"
                      value={serviceUsed}
                      onChange={(e) => setServiceUsed(e.target.value)}
                      className="mt-2 block min-h-[46px] w-full rounded-xl border border-[#12355B]/15 bg-white px-4 py-2.5 text-sm text-[#243342] focus:border-[#12355B] focus:outline-none focus:ring-2 focus:ring-[#65BDE3]/30"
                    >
                      {ALLOWED_SERVICES.map((svc) => (
                        <option key={svc} value={svc}>
                          {svc}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between gap-2">
                    <label
                      htmlFor="review-text"
                      className="block text-sm font-medium text-[#243342]"
                    >
                      Your Comment
                    </label>
                    <span className="text-xs tabular-nums text-[#526475]">
                      {reviewText.length} / {REVIEW_MAX}
                    </span>
                  </div>
                  <textarea
                    id="review-text"
                    rows={4}
                    maxLength={REVIEW_MAX}
                    value={reviewText}
                    onChange={(e) => setReviewText(e.target.value)}
                    placeholder="Write your comment about our laundry and dry-cleaning service..."
                    className="mt-2 block w-full resize-y rounded-xl border border-[#12355B]/15 bg-white px-4 py-3 text-sm text-[#243342] placeholder:text-[#526475]/60 focus:border-[#12355B] focus:outline-none focus:ring-2 focus:ring-[#65BDE3]/30"
                  />
                </div>

                {formError && (
                  <p role="alert" className="text-sm font-medium text-red-600">
                    {formError}
                  </p>
                )}

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex min-h-[46px] items-center justify-center rounded-xl bg-[#12355B] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0D2744] disabled:opacity-60"
                  >
                    {isSubmitting ? 'Publishing...' : 'Publish Review'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsFormOpen(false)}
                    className="inline-flex min-h-[46px] items-center justify-center rounded-xl px-4 py-2.5 text-sm font-medium text-[#526475] transition-colors hover:text-[#12355B]"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}

            {!user && formError && (
              <p role="alert" className="mt-3 text-sm font-medium text-red-600">
                {formError}
              </p>
            )}
          </div>
        )}

        {loadError && (
          <p role="status" className="mt-6 text-sm text-[#526475]">
            {loadError}
          </p>
        )}

        {/* Reviews Grid / Empty State */}
        {loading && combinedReviews.length === 0 ? (
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[0, 1, 2].map((idx) => (
              <div
                key={idx}
                className="h-52 animate-pulse rounded-2xl border border-[#12355B]/8 bg-[#F8FBFD]"
              />
            ))}
          </div>
        ) : combinedReviews.length === 0 ? (
          <div className="mt-12 rounded-2xl border border-dashed border-[#12355B]/20 bg-[#F8FBFD] px-6 py-14 text-center sm:px-10 sm:py-16">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EBF6FC] text-[#12355B]">
              <MessageSquareQuote className="h-6 w-6" strokeWidth={1.75} aria-hidden="true" />
            </div>
            <h3 className="mt-5 font-display text-xl font-bold text-[#12355B]">
              Customer reviews will be updated soon.
            </h3>
            <p className="mx-auto mt-2.5 max-w-md text-sm leading-relaxed text-[#526475]">
              Have you tried {businessConfig.name}? Be the first to share your
              experience directly on our website or leave a review on Google.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={() => setIsFormOpen(true)}
                className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-xl bg-[#12355B] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0D2744]"
              >
                <PenLine className="h-4 w-4" aria-hidden="true" />
                <span>Write the First Review</span>
              </button>
              {hasGoogleReviewsUrl && (
                <a
                  href={businessConfig.googleReviewsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-xl border border-[#12355B]/15 bg-white px-5 py-2.5 text-sm font-semibold text-[#12355B] transition-colors hover:bg-[#EBF6FC]"
                >
                  <span>Read &amp; Leave a Review on Google</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        ) : (
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {visibleReviews.map((item) => {
              const canDelete =
                !item.isGoogleSource &&
                Boolean(user?.emailVerified) &&
                (user?.uid === item.authorUid || isAdmin);

              return (
                <article
                  key={item.id}
                  className="flex h-full flex-col rounded-2xl border border-[#12355B]/10 bg-[#F8FBFD] p-6 sm:p-7"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div
                      className="flex items-center gap-1"
                      aria-label={`Rated ${item.rating} out of 5 stars`}
                    >
                      {Array.from({ length: 5 }).map((_, idx) => (
                        <Star
                          key={idx}
                          className={`h-4 w-4 ${
                            idx < item.rating
                              ? 'fill-[#EAB308] text-[#EAB308]'
                              : 'text-[#12355B]/20'
                          }`}
                          aria-hidden="true"
                        />
                      ))}
                      <span className="ml-1.5 text-xs font-semibold tabular-nums text-[#526475]">
                        {item.rating} / 5
                      </span>
                    </div>

                    {canDelete && (
                      <button
                        type="button"
                        onClick={() => handleDeleteReview(item.id)}
                        disabled={deletingId === item.id}
                        aria-label="Delete review"
                        className="rounded-lg p-1.5 text-[#526475] transition-colors hover:bg-red-50 hover:text-red-600 disabled:opacity-50"
                      >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                    )}

                    {item.isGoogleSource && item.googleReviewUrl && (
                      <a
                        href={item.googleReviewUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-semibold text-[#12355B] hover:underline"
                      >
                        Google
                      </a>
                    )}
                  </div>

                  <p className="mt-4 flex-1 text-[15px] leading-relaxed text-[#243342]">
                    “{item.review}”
                  </p>

                  <div className="mt-6 flex items-center gap-3 border-t border-[#12355B]/10 pt-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#12355B] font-display text-xs font-bold text-white">
                      {getInitials(item.customerName)}
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-[#12355B]">
                        {item.customerName}
                      </p>
                      <p className="truncate text-xs text-[#526475]">
                        {item.serviceUsed}
                        {!item.isGoogleSource && item.dateLabel && (
                          <>
                            <span className="mx-1.5" aria-hidden="true">
                              ·
                            </span>
                            <span>{item.dateLabel}</span>
                          </>
                        )}
                      </p>
                    </div>
                  </div>
                </article>
              );
            })}

            {/* When there are only 1–2 reviews, show a clean companion card linking to all 73 Google reviews */}
            {combinedReviews.length < 3 && googleReviewCount && hasGoogleReviewsUrl && (
              <div className="flex h-full flex-col items-start justify-between rounded-2xl border border-dashed border-[#12355B]/20 bg-white p-6 sm:p-7">
                <div>
                  <div className="flex items-center gap-1.5 text-[#12355B]">
                    <Star className="h-5 w-5 fill-[#EAB308] text-[#EAB308]" aria-hidden="true" />
                    <span className="font-display text-2xl font-extrabold tabular-nums">
                      {averageRating}
                    </span>
                    <span className="text-sm text-[#526475]">/ 5</span>
                  </div>
                  <h3 className="mt-3 font-display text-lg font-bold text-[#12355B]">
                    Rated 5.0 across {googleReviewCount} Google reviews
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#526475]">
                    Explore all {googleReviewCount} verified customer reviews on
                    our Google Business Profile, or share yours using the form above.
                  </p>
                </div>

                <a
                  href={businessConfig.googleReviewsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-xl border border-[#12355B]/15 bg-[#F8FBFD] px-5 py-2.5 text-sm font-semibold text-[#12355B] transition-colors hover:bg-[#EBF6FC]"
                >
                  <span>Read all {googleReviewCount} on Google</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
