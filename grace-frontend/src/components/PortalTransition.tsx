import React, { createContext, useCallback, useContext, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import type { LinkProps } from 'react-router-dom';

interface PortalOrigin {
  x: number;
  y: number;
  w: number;
  h: number;
  label?: string;
}

interface PortalContextValue {
  triggerPortal: (to: string, origin?: PortalOrigin) => void;
}

const PortalContext = createContext<PortalContextValue>({
  triggerPortal: () => {},
});

export function PortalProvider({ children }: { children: React.ReactNode }) {
  const navigate = useNavigate();
  const location = useLocation();
  const [phase, setPhase] = useState<'idle' | 'expanding' | 'revealing'>('idle');
  const [origin, setOrigin] = useState<PortalOrigin | null>(null);

  const triggerPortal = useCallback(
    (to: string, rectOrigin?: PortalOrigin) => {
      if (to === location.pathname + location.search + location.hash) return;

      setOrigin(
        rectOrigin ?? {
          x: window.innerWidth / 2 - 80,
          y: window.innerHeight / 2 - 40,
          w: 160,
          h: 80,
        }
      );
      setPhase('expanding');

      window.setTimeout(() => {
        navigate(to);
        setPhase('revealing');
        window.setTimeout(() => {
          setPhase('idle');
          setOrigin(null);
        }, 420);
      }, 340);
    },
    [location.pathname, location.search, location.hash, navigate]
  );

  return (
    <PortalContext.Provider value={{ triggerPortal }}>
      <div
        key={location.pathname}
        className="animate-page-portal-in"
      >
        {children}
      </div>

      {/* Unexpected Card-to-Page Kinetic Prism Overlay */}
      {phase !== 'idle' && origin && (
        <div
          aria-hidden="true"
          className="fixed inset-0 z-[100] pointer-events-none overflow-hidden"
        >
          <div
            className={`absolute rounded-3xl border border-[#38BDF8]/50 shadow-[0_0_90px_rgba(0,168,232,0.45)] backdrop-blur-md transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
              phase === 'expanding'
                ? 'scale-[1] opacity-100'
                : 'scale-[1.12] opacity-0'
            }`}
            style={{
              left: phase === 'expanding' ? 0 : origin.x,
              top: phase === 'expanding' ? 0 : origin.y,
              width: phase === 'expanding' ? '100vw' : origin.w,
              height: phase === 'expanding' ? '100vh' : origin.h,
              borderRadius: phase === 'expanding' ? '0px' : '24px',
              background:
                'radial-gradient(circle at 50% 45%, rgba(0, 135, 205, 0.28), rgba(11, 25, 44, 0.96) 58%, rgba(12, 22, 38, 0.99) 100%)',
              animation:
                phase === 'expanding'
                  ? 'portalExpandFromCard 340ms cubic-bezier(0.16, 1, 0.3, 1) forwards'
                  : undefined,
            }}
          >
            <div className="w-full h-full flex items-center justify-center">
              <div className="flex flex-col items-center gap-3 text-white">
                <div className="w-14 h-14 rounded-full border-2 border-[#0087CD] border-t-transparent animate-spin" />
                {origin.label && (
                  <span className="text-xs font-bold uppercase tracking-[0.28em] text-[#7DD3FC]">
                    {origin.label}
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </PortalContext.Provider>
  );
}

interface PortalLinkProps extends LinkProps {
  portalLabel?: string;
}

/**
 * Drop-in replacement for React Router Link that launches an unexpected
 * card-originating 3D portal transition into the destination page.
 */
export const PortalLink: React.FC<PortalLinkProps> = ({
  to,
  portalLabel,
  onClick,
  children,
  ...rest
}) => {
  const { triggerPortal } = useContext(PortalContext);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (onClick) onClick(e);
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;

    if (typeof to === 'string') {
      e.preventDefault();
      const cardEl = e.currentTarget.closest('[data-portal-card]') || e.currentTarget;
      const rect = cardEl.getBoundingClientRect();
      triggerPortal(to, {
        x: rect.left,
        y: rect.top,
        w: rect.width,
        h: rect.height,
        label: portalLabel,
      });
    }
  };

  return (
    <Link to={to} onClick={handleClick} {...rest}>
      {children}
    </Link>
  );
};
