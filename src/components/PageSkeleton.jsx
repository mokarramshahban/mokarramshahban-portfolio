import React from 'react';

/**
 * Reusable Bento-style skeleton loader for lazy-loaded portfolio sections.
 */
export default function PageSkeleton({ variant = 'home' }) {
  return (
    <div
      className="mt--50"
      aria-busy="true"
      aria-label={`Loading ${variant} section...`}
    >
      {variant === 'home' && (
        <div className="row g-4" aria-hidden="true">
          <div className="col-lg-12">
            <div className="p-4 skeleton-card">
              <div className="skeleton skeleton-pill mb-3" style={{ width: '210px', height: '24px' }}></div>
              <div className="skeleton skeleton-line mb-2" style={{ width: '75%', height: '26px' }}></div>
              <div className="skeleton skeleton-line mb-3" style={{ width: '90%' }}></div>
              <div className="skeleton skeleton-line mb-4" style={{ width: '65%' }}></div>
              <div className="d-flex gap-2">
                <div className="skeleton skeleton-pill" style={{ width: '130px', height: '34px' }}></div>
                <div className="skeleton skeleton-pill" style={{ width: '130px', height: '34px' }}></div>
                <div className="skeleton skeleton-pill" style={{ width: '110px', height: '34px' }}></div>
              </div>
            </div>
          </div>

          {[0, 1, 2, 3].map((i) => (
            <div className="col-lg-3 col-md-6 col-6" key={i}>
              <div className="p-3 skeleton-card text-center">
                <div className="skeleton skeleton-circle mx-auto mb-2" style={{ width: '36px', height: '36px' }}></div>
                <div className="skeleton skeleton-line mx-auto mb-2" style={{ width: '60%', height: '20px' }}></div>
                <div className="skeleton skeleton-line mx-auto" style={{ width: '80%' }}></div>
              </div>
            </div>
          ))}

          <div className="col-lg-12">
            <div className="p-4 skeleton-card">
              <div className="skeleton skeleton-line mb-3" style={{ width: '220px', height: '18px' }}></div>
              <div className="row g-3">
                {[0, 1, 2].map((i) => (
                  <div className="col-lg-4 col-12" key={i}>
                    <div className="p-3 skeleton-card">
                      <div className="skeleton skeleton-line mb-2" style={{ width: '70%', height: '16px' }}></div>
                      <div className="skeleton skeleton-line mb-2" style={{ width: '100%' }}></div>
                      <div className="skeleton skeleton-line" style={{ width: '80%' }}></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {variant === 'projects' && (
        <div className="row g-4" aria-hidden="true">
          <div className="col-12">
            <div className="p-4 skeleton-card">
              <div className="skeleton skeleton-line mx-auto mb-3" style={{ width: '240px', height: '24px' }}></div>
              <div className="d-flex flex-wrap justify-content-center gap-2">
                {[0, 1, 2, 3, 4].map((i) => (
                  <div className="skeleton skeleton-pill" style={{ width: '90px', height: '28px' }} key={i}></div>
                ))}
              </div>
            </div>
          </div>
          {[0, 1, 2, 3].map((i) => (
            <div className="col-lg-6 col-12" key={i}>
              <div className="p-4 skeleton-card">
                <div className="skeleton skeleton-pill mb-3" style={{ width: '100px', height: '22px' }}></div>
                <div className="skeleton skeleton-line mb-2" style={{ width: '70%', height: '18px' }}></div>
                <div className="skeleton skeleton-line mb-2" style={{ width: '100%' }}></div>
                <div className="skeleton skeleton-line mb-3" style={{ width: '85%' }}></div>
                <div className="d-flex gap-2">
                  <div className="skeleton skeleton-pill" style={{ width: '64px', height: '22px' }}></div>
                  <div className="skeleton skeleton-pill" style={{ width: '64px', height: '22px' }}></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {variant !== 'home' && variant !== 'projects' && (
        <div className="row g-4" aria-hidden="true">
          <div className="col-12">
            <div className="p-4 skeleton-card">
              <div className="skeleton skeleton-pill mb-3" style={{ width: '160px', height: '22px' }}></div>
              <div className="skeleton skeleton-line mb-2" style={{ width: '65%', height: '24px' }}></div>
              <div className="skeleton skeleton-line mb-2" style={{ width: '95%' }}></div>
              <div className="skeleton skeleton-line" style={{ width: '75%' }}></div>
            </div>
          </div>
          {[0, 1].map((i) => (
            <div className="col-md-6 col-12" key={i}>
              <div className="p-4 skeleton-card">
                <div className="skeleton skeleton-line mb-3" style={{ width: '55%', height: '18px' }}></div>
                <div className="skeleton skeleton-line mb-2" style={{ width: '100%' }}></div>
                <div className="skeleton skeleton-line mb-2" style={{ width: '90%' }}></div>
                <div className="skeleton skeleton-line" style={{ width: '70%' }}></div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
