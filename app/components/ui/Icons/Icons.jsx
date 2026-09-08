export function LeafIcon(props) {
  return (
    <svg
      viewBox="0 0 32 32"
      width="22"
      height="22"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      {/* Main leaf */}
      <path
        d="
          M6.2 23.8
          C4.4 18.1 5.8 11.1 11.2 7
          C15.3 3.9 21.5 3.5 26.5 5.3
          C26.7 11.2 24.4 18.1 19.2 21.5
          C14.9 24.4 9.8 24.7 6.2 23.8Z
        "
        strokeWidth="1.6"
      />

      {/* Main stem */}
      <path
        d="M4.8 28
           C8.1 22.7 12.8 17.1 22.7 9"
        strokeWidth="1.5"
      />

      {/* Leaf veins */}
      <path
        d="M10 20.8 C10.4 17.7 10.5 15.2 10.1 12.7"
        strokeWidth="1.1"
      />

      <path
        d="M13.1 17.3 C13 14.3 13.4 11.9 14.1 9.7"
        strokeWidth="1.1"
      />

      <path
        d="M16.4 14.5 C17.2 12.2 18.2 10.3 19.5 8.7"
        strokeWidth="1.1"
      />

      <path
        d="M10.1 20.5 C13 20.1 15.4 19.1 17.5 17.8"
        strokeWidth="1.1"
      />

      <path
        d="M13.2 17.2 C16.1 16.6 18.7 15.4 20.8 13.7"
        strokeWidth="1.1"
      />

      <path
        d="M16.5 14.4 C19 13.8 21.2 12.7 23 11.2"
        strokeWidth="1.1"
      />
    </svg>
  );
}

export function HeartIcon({
  filled = true,
  ...props
}) {
  return (
    <svg
      viewBox="0 0 32 32"
      width="22"
      height="22"
      fill={filled ? "currentColor" : "none"}
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      {/* Main heart */}
      <path
        d="
          M16 27
          C14.8 26 5 20.1 4.1 13.2
          C3.5 8.9 6.2 5.4 10.2 5.2
          C13 5.1 14.8 6.7 16 8.7
          C17.2 6.7 19 5.1 21.8 5.2
          C25.8 5.4 28.5 8.9 27.9 13.2
          C27 20.1 17.2 26 16 27Z
        "
        strokeWidth={filled ? "0" : "1.6"}
      />

      {/* Decorative inner contour */}
      {filled && (
        <>
          <path
            d="
              M9 10.1
              C10.5 8.8 12.5 9.2 13.5 10.7
            "
            fill="none"
            stroke="rgba(255,255,255,.45)"
            strokeWidth="1.1"
          />

          <path
            d="
              M8 13.3
              C8.5 17.3 11.4 20.3 14.2 22.1
            "
            fill="none"
            stroke="rgba(255,255,255,.3)"
            strokeWidth="1"
          />
        </>
      )}
    </svg>
  );
}

export function GiftIcon(props) {
  return (
    <svg
      viewBox="0 0 32 32"
      width="22"
      height="22"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      {/* Box body */}
      <path
        d="M5 12.2H27V26H5Z"
      />

      {/* Box lid */}
      <path
        d="M4 9.2H28V13H4Z"
      />

      {/* Center ribbon */}
      <path
        d="M16 9.2V26"
        strokeWidth="1.7"
      />

      {/* Left bow */}
      <path
        d="
          M15.7 9.2
          C13.5 8.8 9.3 8.5 7.5 6.8
          C5.9 5.3 6.8 3.2 8.8 3.6
          C11.8 4.1 14.4 6.7 15.7 9.2Z
        "
      />

      {/* Right bow */}
      <path
        d="
          M16.3 9.2
          C18.5 8.8 22.7 8.5 24.5 6.8
          C26.1 5.3 25.2 3.2 23.2 3.6
          C20.2 4.1 17.6 6.7 16.3 9.2Z
        "
      />

      {/* Bow center */}
      <path
        d="M13.8 9.1
           C14.4 8.1 17.6 8.1 18.2 9.1
           L17.5 11.3
           H14.5Z"
      />

      {/* Left ribbon tail detail */}
      <path
        d="M16 26
           L12.8 29
           L13.5 25.1"
      />

      {/* Right ribbon tail detail */}
      <path
        d="M16 26
           L19.2 29
           L18.5 25.1"
      />

      {/* Box panel details */}
      <path
        d="M7.5 15.2H12"
        strokeWidth="1"
        opacity=".6"
      />

      <path
        d="M20 15.2H24.5"
        strokeWidth="1"
        opacity=".6"
      />

      {/* Small decorative dots */}
      <circle
        cx="9"
        cy="18.5"
        r=".8"
        fill="currentColor"
        stroke="none"
      />

      <circle
        cx="23"
        cy="18.5"
        r=".8"
        fill="currentColor"
        stroke="none"
      />
    </svg>
  );
}

export function TruckIcon(props) {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" {...props}>
      <rect x="1" y="7" width="13" height="10" rx="1" />
      <path d="M14 10h4l3 3v4h-7z" />
      <circle cx="6" cy="18.5" r="1.6" />
      <circle cx="17.5" cy="18.5" r="1.6" />
    </svg>
  );
}

export function CalendarIcon(props) {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" {...props}>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M3 10h18" />
      <path d="M8 3v4M16 3v4" />
    </svg>
  );
}

export function SparkleIcon(props) {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" {...props}>
      <path d="M12 2l1.8 6.2L20 10l-6.2 1.8L12 18l-1.8-6.2L4 10l6.2-1.8z" />
    </svg>
  );
}

export function SearchIcon(props) {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" {...props}>
      <circle cx="11" cy="11" r="7" />
      <path d="M21 21l-4.3-4.3" />
    </svg>
  );
}

export function BagIcon(props) {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" {...props}>
      <path d="M6 8h12l-1 12H7z" />
      <path d="M9 8V6a3 3 0 0 1 6 0v2" />
    </svg>
  );
}

export function ArrowRightIcon(props) {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" {...props}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export function MenuIcon(props) {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" {...props}>
      <path d="M3 6h18M3 12h18M3 18h18" />
    </svg>
  );
}

export function CloseIcon(props) {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" {...props}>
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  );
}

export function PhoneIcon({ className = "" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M4 5c0-.6.4-1 1-1h2.4c.5 0 .9.3 1 .8l.8 3.2c.1.4 0 .9-.3 1.2L7.6 10.5a12 12 0 0 0 5.9 5.9l1.3-1.3c.3-.3.8-.4 1.2-.3l3.2.8c.5.1.8.5.8 1V19c0 .6-.4 1-1 1h-1C10.3 20 4 13.7 4 6V5Z" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function MailIcon({ className = "" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.6" />
      <path d="M4 7l8 6 8-6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function PinIcon({ className = "" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 21s7-6.3 7-11.5A7 7 0 0 0 5 9.5C5 14.7 12 21 12 21Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <circle cx="12" cy="9.5" r="2.3" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

export function ClockIcon({ className = "" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.6" />
      <path d="M12 7.5V12l3 2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function SendIcon({ className = "" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M21 3 3 10.5l7 2.5m11-10L13 21l-3-8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function FacebookIcon({ className = "" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M15 8.5h2V5.3c-.3 0-1.5-.1-2.7-.1-2.7 0-4.5 1.6-4.5 4.6v2.3H7v3.5h2.8V21h3.5v-5.4h2.7l.4-3.5h-3.1V10c0-1 .3-1.5 1.7-1.5Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
    </svg>
  );
}

export function InstagramIcon({ className = "" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="17.2" cy="6.8" r="1" fill="currentColor" />
    </svg>
  );
}

export function TiktokIcon({ className = "" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M14 3v10.7a2.8 2.8 0 1 1-2.4-2.8M14 3c.3 2 1.8 3.5 3.8 3.8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// TreatIcons.tsx — hand-drawn line icons matching the Hero doodle style
export const CookieIcon = () => (
  <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path
      d="M20 4c1 3 4 4 7 3-2 3 0 6 3 7-3 1-4 4-3 7-3-1-6 1-7 4-1-3-4-4-7-3 2-3 0-6-3-7 3-1 4-4 3-7 3 1 6-1 7-4Z"
      stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"
    />
    <circle cx="16" cy="17" r="1.6" fill="currentColor" />
    <circle cx="24" cy="15" r="1.6" fill="currentColor" />
    <circle cx="26" cy="23" r="1.6" fill="currentColor" />
    <circle cx="17" cy="25" r="1.6" fill="currentColor" />
    <circle cx="22" cy="27" r="1.6" fill="currentColor" />
  </svg>
);

export const CakeIcon = () => (
  <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M19 8c-1.2 0-2-1-2-2s.8-2 2-2 2 1.6 1 2.6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    <path d="M18 8v4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    <rect x="8" y="19" width="24" height="12" rx="3" stroke="currentColor" strokeWidth="1.6" />
    <path d="M8 19c2-4 6-6 12-6s10 2 12 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    <path d="M8 25h24" stroke="currentColor" strokeWidth="1.4" strokeDasharray="1 5" strokeLinecap="round" />
  </svg>
);

export const CupcakeIcon = () => (
  <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path
      d="M13 18c-3-2-4-8 1-9 1-3 6-4 8-1 4-1 7 3 5 6 3 1 3 4 1 5H13Z"
      stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"
    />
    <path d="M12 19l2 12c0 1.5 1.3 2 6 2s6-.5 6-2l2-12" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
    <path d="M14 22c4 1.5 8 1.5 12 0" stroke="currentColor" strokeWidth="1.2" strokeDasharray="1 4" strokeLinecap="round" />
  </svg>
);

export const BrownieIcon = () => (
  <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="8" y="10" width="24" height="20" rx="3" stroke="currentColor" strokeWidth="1.6" />
    <path d="M8 22l24-8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    <circle cx="14" cy="15" r="1.2" fill="currentColor" />
    <circle cx="22" cy="12" r="1.2" fill="currentColor" />
    <circle cx="27" cy="24" r="1.2" fill="currentColor" />
    <circle cx="16" cy="26" r="1.2" fill="currentColor" />
  </svg>
);

export const CustomTreatIcon = () => (
  <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path
      d="M20 30c-4-3-11-8-11-14 0-4 3-6 6-5 2 .7 3.5 2.3 5 4.5 1.5-2.2 3-3.8 5-4.5 3-1 6 1 6 5 0 6-7 11-11 14Z"
      stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"
    />
    <path d="M6 9l2 2 2-2M32 9l-2 2-2-2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
  </svg>
);

export const LeafSprigIcon = () => (
  <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M8 32c10-1 18-9 20-22" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    <path d="M12 28c3-6 4-11 3-18M20 22c4-3 7-7 8-13" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
  </svg>
);