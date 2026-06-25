import { useState } from 'react'

// Image that gracefully degrades to a branded gradient if the source fails to
// load — so a missing Unsplash photo never shows a broken-image icon.
export default function Img({ src, alt = '', className = '', imgClassName = '' }) {
  const [failed, setFailed] = useState(false)
  return (
    <div className={`relative overflow-hidden bg-brand-100 ${className}`}>
      {failed ? (
        <div className="absolute inset-0 bg-gradient-to-br from-brand-200 via-brand-300 to-brand-500" />
      ) : (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          onError={() => setFailed(true)}
          className={`h-full w-full object-cover ${imgClassName}`}
        />
      )}
    </div>
  )
}
