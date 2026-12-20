export default function Wordmark({ size = 'md' }) {
  return (
    <span className={`wordmark wordmark-${size}`}>
      <svg className="wordmark-glyph" viewBox="0 0 32 32" aria-hidden="true" focusable="false">
        <rect x="1" y="1" width="30" height="30" rx="7" fill="none" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1.5" />
        <path d="M6 23 L13 23 L17 16 L20 19 L26 8" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span className="wordmark-text">
        <span className="wordmark-main">UPSURGE</span>
        <span className="wordmark-sub">.LAB</span>
      </span>
    </span>
  )
}
