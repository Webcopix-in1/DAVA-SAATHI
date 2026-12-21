import { useApp } from '../context/AppContext';
import { Header } from '../components/Header';
import { Icon } from '../components/Icon';
import { DemoBadge } from '../components/Pills';
import { Stars } from '../components/StarRating';
import { averageRating } from '../data/reviews';
import { formatDate } from '../data/hours';

export function ReviewsPage() {
  const { t, navigate, reviews, locale } = useApp();
  const rating = averageRating(reviews);

  return (
    <div className="page form-page">
      <Header
        variant="form"
        title={t('reviewsFullTitle')}
        onBack={() => navigate({ screen: 'home' })}
      />

      <main className="page-content form-content">
        <div className="form-stack">
          <div className="page-heading">
            <span className="eyebrow">
              <Icon name="star" size={15} />
              {t('demoShort')}
            </span>
            <h1>{t('reviewsFullTitle')}</h1>
            <p>{t('reviewsFullSub')}</p>
          </div>

          <section className="card reviews-summary-card" aria-labelledby="reviews-summary-title">
            <div className="reviews-card-head">
              <div>
                <h2 id="reviews-summary-title">{t('reviewsAverage', { rating: rating.toFixed(1) })}</h2>
                <p>{t('reviewsCount', { count: reviews.length })}</p>
              </div>
              <DemoBadge label={t('reviewDemoBadge')} />
            </div>
            <div className="reviews-summary">
              <strong className="reviews-score">{rating.toFixed(1)}</strong>
              <div className="reviews-summary-text">
                <Stars value={rating} size={18} />
                <span>{t('reviewsHomeSub')}</span>
              </div>
            </div>
          </section>

          <h2 className="review-section-title">{t('reviewsLatestTitle')}</h2>

          {reviews.length > 0 ? (
            <ul className="all-reviews">
              {reviews.map((review) => (
                <li key={review.id} className="card review-item">
                  <div className="home-review-top">
                    <strong>{review.author}</strong>
                    {review.mine && (
                      <span className="review-mine-chip">{t('reviewAuthorYou')}</span>
                    )}
                    <span className="review-item-stars">
                      <Stars value={review.rating} size={14} />
                    </span>
                  </div>
                  {review.text && <p>{review.text}</p>}
                  <span className="review-meta">
                    {formatDate(review.date, locale)} · {t('reviewDemoBadge')}
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="empty-inline">{t('reviewsEmpty')}</p>
          )}

          <p className="micro-note">
            <Icon name="info" size={15} />
            {t('reviewNotPosted')}
          </p>
          <p className="page-footnote">{t('fictionalData')}</p>
        </div>
      </main>
    </div>
  );
}
