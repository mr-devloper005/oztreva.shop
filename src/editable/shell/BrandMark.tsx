/** The Oztreva line mark, drawn as a vector. Inherits `currentColor`. */
export function BrandMark({ className = 'h-8 w-auto' }: { className?: string }) {
  return (
    <svg viewBox="356 284 538 265" className={className} fill="none" stroke="currentColor" strokeWidth="36" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M378 483C382 441 414 410 455 410C500 410 505 440 531 440C556 440 566 421 602 421C632 421 652 434 672 454L724 504C742 521 760 527 785 527A87 87 0 1 0 735 367" />
      <path d="M516 428C545 431 556 408 568 380L580 352C594 322 622 306 655 306C700 306 735 337 735 372L733 392" />
    </svg>
  )
}
