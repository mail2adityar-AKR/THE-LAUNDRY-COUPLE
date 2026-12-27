import { useState } from 'react';
import { ExternalLink, MapPin } from 'lucide-react';
import { businessConfig } from '../config/businessConfig';

export default function GoogleMap() {
  const hasEmbed = businessConfig.googleMapsEmbedUrl.trim().length > 0;
  const hasLink = businessConfig.googleMapsUrl.trim().length > 0;
  const [showPendingNote, setShowPendingNote] = useState(false);

  return (
    <div className="mt-12 rounded-2xl border border-[#12355B]/10 bg-white p-5 sm:p-6">
      <div className="flex flex-col gap-4 pb-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EBF6FC] text-[#12355B]">
            <MapPin className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
          </div>
          <div>
            <h3 className="font-display text-lg font-bold text-[#12355B]">
              Find Us on Google Maps
            </h3>
            <p className="text-sm text-[#526475]">
              {hasEmbed
                ? `Visit ${businessConfig.name}`
                : 'Verified map directions will be activated once the address is confirmed.'}
            </p>
          </div>
        </div>

        {hasLink ? (
          <a
            href={businessConfig.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] w-fit shrink-0 items-center gap-2 whitespace-nowrap rounded-xl bg-[#12355B] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0D2744] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#12355B]"
          >
            <span>Get Directions</span>
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
        ) : (
          <button
            type="button"
            onClick={() => setShowPendingNote(true)}
            className="inline-flex min-h-[44px] w-fit shrink-0 items-center gap-2 whitespace-nowrap rounded-xl border border-[#12355B]/15 bg-[#F8FBFD] px-5 py-2.5 text-sm font-semibold text-[#12355B] transition-colors hover:bg-[#EBF6FC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#12355B]"
          >
            <span>Get Directions</span>
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </button>
        )}
      </div>

      {showPendingNote && !hasLink && (
        <p role="status" className="mb-4 text-sm text-[#526475]">
          The Google Maps directions link will be activated as soon as our official business location is added.
        </p>
      )}

      <div className="overflow-hidden rounded-xl border border-[#12355B]/10">
        {hasEmbed ? (
          <iframe
            src={businessConfig.googleMapsEmbedUrl}
            title={`${businessConfig.name} Location Map`}
            className="h-[320px] w-full border-0 sm:h-[380px]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        ) : (
          <div className="relative flex h-[280px] flex-col items-center justify-center bg-gradient-to-br from-[#EBF6FC] via-[#F8FBFD] to-[#EFF9F6] px-6 text-center sm:h-[320px]">
            {/* Subtle minimal cartographic grid lines */}
            <svg
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full text-[#12355B]/[0.05]"
            >
              <defs>
                <pattern
                  id="map-grid"
                  width="48"
                  height="48"
                  patternUnits="userSpaceOnUse"
                >
                  <path
                    d="M 48 0 L 0 0 0 48"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1"
                  />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#map-grid)" />
            </svg>

            <div className="relative z-10 flex flex-col items-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-[#12355B] shadow-xs">
                <MapPin className="h-6 w-6" strokeWidth={1.75} aria-hidden="true" />
              </div>
              <p className="mt-4 font-display text-lg font-bold text-[#12355B]">
                Business location will be updated soon.
              </p>
              <p className="mt-1.5 max-w-sm text-sm text-[#526475]">
                An interactive Google Map and directions link will appear here
                once our verified store address is added.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
