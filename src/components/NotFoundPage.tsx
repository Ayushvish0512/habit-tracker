import { ResilientImage } from './ResilientImage';
import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <div className="relative min-h-[884px] max-w-[390px] mx-auto px-page-margin py-gutter-xl flex flex-col justify-between overflow-hidden bg-background text-on-background" data-stitch-vh="min-h-[884px]===min-h-screen">
      {/* Subtle Corner Spider Webs */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 w-28 h-28 text-line opacity-80"
        viewBox="0 0 120 120"
        fill="none"
      >
        <path
          d="M0 0 L110 20 M0 0 L85 65 M0 0 L50 95 M0 0 L15 112"
          stroke="currentColor"
          strokeWidth="1.2"
        />
        <path d="M26 5 Q22 22 6 28" stroke="currentColor" strokeWidth="1.2" />
        <path d="M52 10 Q42 40 10 54" stroke="currentColor" strokeWidth="1.2" />
        <path d="M80 15 Q62 60 12 82" stroke="currentColor" strokeWidth="1.2" />
      </svg>
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 w-28 h-28 text-line opacity-80"
        viewBox="0 0 120 120"
        fill="none"
      >
        <path
          d="M120 0 L10 20 M120 0 L35 65 M120 0 L70 95 M120 0 L105 112"
          stroke="currentColor"
          strokeWidth="1.2"
        />
        <path d="M94 5 Q98 22 114 28" stroke="currentColor" strokeWidth="1.2" />
        <path d="M68 10 Q78 40 110 54" stroke="currentColor" strokeWidth="1.2" />
        <path d="M40 15 Q58 60 108 82" stroke="currentColor" strokeWidth="1.2" />
      </svg>

      {/* Brand Header */}
      <header className="relative z-10 flex items-center justify-center pt-gutter-sm">
        <Link to="/" className="inline-flex items-center gap-gutter-sm">
          <span className="inline-flex items-center justify-center w-9 h-9 rounded-md bg-primary text-on-primary">
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              sync_saved_locally
            </span>
          </span>
          <span className="font-title text-title-md text-ink">
            RoutineSync
          </span>
        </Link>
      </header>

      {/* Main 404 Content */}
      <main className="relative z-10 flex flex-col items-center text-center gap-gutter-xl my-auto py-gutter-xl">
        <div className="w-full overflow-hidden rounded-lg border border-line bg-surface shadow-sm">
          <ResilientImage
            src="https://lh3.googleusercontent.com/aida/ALJJyrD7klLG1DVPqCafyBmDSVeOMt8_sQSyVZwq7LM-4ciXwo86d1cd_uL6DWG546430uL2JMb0VMxyA6FxO4bVvT-aJmnC1Vf9xot-pujapAPOh52guDvNtlRxEzoyqixYafSByuXveJNmpGKF_0-nkJYwec9eSi46UXgB2agGtN3MJ_6yKzIDP4299wM76zZnDEG53PsVyJA_ZWjlzzhKM8RbgTOF9-gTbtV75kzsxSRfSOT6IgWi"
            alt="Cute 404 numbers standing on a dusty floor with corner spider webs"
            variant="banner"
            fallbackText="404 - Page Not Found"
            className="w-full h-56 object-cover"
          />
        </div>
        <div className="flex flex-col items-center gap-gutter-sm px-gutter-sm">
          <span className="font-label text-label-md px-3 py-1 rounded-full bg-primary-soft text-on-primary-soft border border-line tabular-nums">
            Error 404
          </span>
          <h1 className="font-display text-display-lg-mobile text-ink text-balance">
            Oops, this corner is a little dusty
          </h1>
          <p className="font-body text-body-md text-ink-2 text-pretty">
            We could not find the routine or page you were looking for. It may
            have been completed, moved, or tucked away.
          </p>
        </div>
        <div className="w-full flex flex-col gap-gutter-sm">
          <Link
            to="/dashboard"
            className="w-full inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-full bg-primary text-on-primary transition-opacity duration-state-change hover:opacity-90"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              home
            </span>
            <span className="font-label text-label-lg">
              Back to Dashboard
            </span>
          </Link>
          <Link
            to="/"
            className="w-full inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-full bg-surface text-ink border border-line transition-colors duration-state-change hover:bg-surface-2"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              explore
            </span>
            <span className="font-label text-label-lg">
              Explore Demo Home
            </span>
          </Link>
        </div>
      </main>

      {/* Subtle Dusty Floor Footer Note */}
      <footer className="relative z-10 flex items-center justify-center">
        <span className="font-label text-label-sm text-ink-2">
          RoutineSync · Nothing lost for long
        </span>
      </footer>
    </div>
  );
}