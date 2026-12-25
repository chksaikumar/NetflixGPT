const Wordmark = () => (
  <span className="wordmark">
    <svg viewBox="0 0 32 32" aria-hidden="true">
      <circle cx="16" cy="16" r="15" />
      {[0, 72, 144, 216, 288].map((a) => (
        <circle key={a} className="hole" cx="16" cy="7.5" r="3.4" transform={`rotate(${a} 16 16)`} />
      ))}
    </svg>
    NetflixGPT
  </span>
);

export default Wordmark;
