export default function Logo({ size = 40 }) {
  return (
    <span className="brand-icon" style={{ width: size, height: size }}>
      <svg width={size * 0.55} height={size * 0.55} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M3 9L12 4L21 9L12 14L3 9Z" stroke="white" strokeWidth="1.8" strokeLinejoin="round"/>
        <path d="M7 11.5V16.5C7 17.6 9.2 19 12 19C14.8 19 17 17.6 17 16.5V11.5" stroke="white" strokeWidth="1.8" strokeLinecap="round"/>
        <path d="M21 9V14" stroke="white" strokeWidth="1.8" strokeLinecap="round"/>
      </svg>
    </span>
  );
}
