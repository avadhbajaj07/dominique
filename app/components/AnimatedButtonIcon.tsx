import styles from './scrapbook-button.module.css';

export type ScrapbookIconName =
  | 'rocket'
  | 'plant'
  | 'chat'
  | 'daisy'
  | 'heart'
  | 'eiffel'
  | 'book'
  | 'linkedin'
  | 'envelope'
  | 'calendar';

interface AnimatedButtonIconProps {
  icon: ScrapbookIconName;
}

export function AnimatedButtonIcon({ icon }: AnimatedButtonIconProps) {
  switch (icon) {
    case 'rocket':
      return (
        <svg className={styles.iconSvg} viewBox="0 0 28 28" fill="none" aria-hidden="true">
          <path
            className={styles.rocketTrail}
            d="M4.5 22.5c1.5-2.6 3.1-4.1 5.2-5-.9 2.2-2.4 3.8-5.2 5Z"
            fill="#FFCF25"
            stroke="#D91673"
            strokeWidth="1.2"
          />
          <g className={styles.rocketShip}>
            <path
              d="M17.2 4.2c3.2.1 6.1 1.7 6.6 6.7-5 .6-6.6 3.5-6.7 6.7l-6.6-6.6c3.2-.1 6.1-1.7 6.7-6.8Z"
              stroke="currentColor"
              strokeWidth="2.1"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="17.8" cy="10.2" r="1.6" fill="#D91673" />
            <path
              d="M10.8 14.5 7.4 17.8M13.5 17.2 10.2 20.6"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </g>
        </svg>
      );

    case 'plant':
      return (
        <svg className={styles.iconSvg} viewBox="0 0 28 28" fill="none" aria-hidden="true">
          <path
            className={styles.plantStem}
            d="M14 23.5c0-4.8.2-9.5 0-13.5"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            className={styles.plantLeafLeft}
            d="M14 14.5c-4.5.3-7.5-2.2-7.5-6.2 4.1-.4 7 1.8 7.5 6.2Z"
            fill="#CDE9DA"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            className={styles.plantLeafRight}
            d="M14 11.8c.5-4.3 3.5-6.8 7.6-6.2-.2 4.1-3.1 6.6-7.6 6.2Z"
            fill="#FFEBAB"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M9.5 23.5h9"
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'chat':
      return (
        <svg className={styles.iconSvg} viewBox="0 0 28 28" fill="none" aria-hidden="true">
          <path
            className={styles.bubbleBack}
            d="M17.5 5.2h4.6a2.3 2.3 0 0 1 2.3 2.3v5.4a2.3 2.3 0 0 1-2.3 2.3h-1.4l.6 2.8-3-2.8h-.8"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            className={styles.bubbleFront}
            d="M5.6 9.2h10.2a2.4 2.4 0 0 1 2.4 2.4v5.8a2.4 2.4 0 0 1-2.4 2.4h-5.6l-3.8 3.2.7-3.2H5.6a2.4 2.4 0 0 1-2.4-2.4v-5.8a2.4 2.4 0 0 1 2.4-2.4Z"
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <g className={styles.bubbleDots} fill="#D91673">
            <circle cx="8.2" cy="14.5" r="1.2" />
            <circle cx="10.9" cy="14.5" r="1.2" />
            <circle cx="13.6" cy="14.5" r="1.2" />
          </g>
        </svg>
      );

    case 'daisy':
      return (
        <svg className={styles.iconSvg} viewBox="0 0 28 28" fill="none" aria-hidden="true">
          <g className={styles.daisyPetals} stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round">
            <path d="M14 3.5c1.5 0 2.1 2.8 1 5.1-.5 1-.9 1.4-1 1.4-.1 0-.5-.4-1-1.4-1.1-2.3-.5-5.1 1-5.1Z" fill="#FFFDF8" />
            <path d="M14 24.5c-1.5 0-2.1-2.8-1-5.1.5-1 .9-1.4 1-1.4.1 0 .5.4 1 1.4 1.1 2.3.5 5.1-1 5.1Z" fill="#FFFDF8" />
            <path d="M3.5 14c0-1.5 2.8-2.1 5.1-1 1 .5 1.4.9 1.4 1 0 .1-.4.5-1.4 1-2.3 1.1-5.1.5-5.1-1Z" fill="#FFFDF8" />
            <path d="M24.5 14c0 1.5-2.8 2.1-5.1 1-1-.5-1.4-.9-1.4-1 0-.1.4-.5 1.4-1 2.3-1.1 5.1-.5 5.1 1Z" fill="#FFFDF8" />
            <path d="M6.6 6.6c1.1-1.1 3.4.5 4.2 3 .4 1.1.3 1.7.2 1.7-.1.1-.7 0-1.8-.4-2.4-.8-3.7-3.2-2.6-4.3Z" fill="#FFFDF8" />
            <path d="M21.4 21.4c-1.1 1.1-3.4-.5-4.2-3-.4-1.1-.3-1.7-.2-1.7.1-.1.7 0 1.8.4 2.4.8 3.7 3.2 2.6 4.3Z" fill="#FFFDF8" />
            <path d="M21.4 6.6c1.1 1.1-.5 3.4-3 4.2-1.1.4-1.7.3-1.7.2-.1-.1 0-.7.4-1.8.8-2.4 3.2-3.7 4.3-2.6Z" fill="#FFFDF8" />
            <path d="M6.6 21.4c-1.1-1.1.5-3.4 3-4.2 1.1-.4 1.7-.3 1.7-.2.1.1 0 .7-.4 1.8-.8 2.4-3.2 3.7-4.3 2.6Z" fill="#FFFDF8" />
          </g>
          <circle cx="14" cy="14" r="3.1" fill="#FFCF25" stroke="currentColor" strokeWidth="1.8" />
        </svg>
      );

    case 'heart':
      return (
        <img
          src="/decorations/heart-outline.webp"
          alt=""
          width={311}
          height={320}
          aria-hidden="true"
          className={`${styles.iconImg} ${styles.animHeart}`}
        />
      );

    case 'eiffel':
      return (
        <svg className={`${styles.iconSvg} ${styles.eiffelIcon}`} viewBox="0 0 28 28" fill="none" aria-hidden="true">
          <path
            d="M14 2.6v2.8M12.6 5.4h2.8M12.9 5.4c-.5 5.6-2 11.4-6 18.4h3.9c.7-2.5 1.8-3.6 3.2-3.6s2.5 1.1 3.2 3.6h3.9c-4-7-5.5-12.8-6-18.4"
            stroke="currentColor"
            strokeWidth="2.05"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M10.8 15.8h6.4M11.8 11.2h4.4M5.8 23.8h16.4"
            stroke="currentColor"
            strokeWidth="1.95"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'book':
      return (
        <svg className={styles.iconSvg} viewBox="0 0 28 28" fill="none" aria-hidden="true">
          <path
            d="M14 7.6c-2.1-1.5-5.2-2-9.2-1.7v14.8c4-.3 7.1.2 9.2 1.7 2.1-1.5 5.2-2 9.2-1.7V5.9c-4-.3-7.1.2-9.2 1.7Z"
            stroke="currentColor"
            strokeWidth="2.05"
            strokeLinejoin="round"
          />
          <path
            className={styles.bookPage}
            d="M14 7.6v14.8M8 10.4h3.2M8 14h2.8M17 10.4h3.2"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'linkedin':
      return (
        <svg className={`${styles.iconSvg} ${styles.linkedinGlyph}`} viewBox="0 0 28 28" fill="currentColor" aria-hidden="true">
          <path d="M7.9 9.7a2.2 2.2 0 1 1 0-4.4 2.2 2.2 0 0 1 0 4.4ZM6 22.4v-11h3.8v11H6Zm6.1 0v-11h3.5v1.5h.1c.6-1 1.9-1.8 3.6-1.8 3.6 0 4.3 2.3 4.3 5.5v5.8h-3.8v-5.1c0-1.3 0-2.9-1.8-2.9s-2.1 1.4-2.1 2.8v5.2h-3.8Z" />
        </svg>
      );

    case 'envelope':
      return (
        <svg className={styles.iconSvg} viewBox="0 0 28 28" fill="none" aria-hidden="true">
          <g className={styles.envelopeBody}>
            <rect
              x="3.6"
              y="7.2"
              width="20.8"
              height="14.8"
              rx="2.6"
              stroke="currentColor"
              strokeWidth="2.1"
            />
            <path
              d="m4.5 8.8 9.5 6.6 9.5-6.6"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
          <path
            className={styles.envelopeHeart}
            d="M14 14.3c-1.8-1.3-3-2.5-3-3.7 0-.8.7-1.5 1.5-1.5.6 0 1.1.4 1.5.9.4-.5.9-.9 1.5-.9.8 0 1.5.7 1.5 1.5 0 1.2-1.2 2.4-3 3.7Z"
            fill="#D91673"
          />
        </svg>
      );

    case 'calendar':
      return (
        <svg className={`${styles.iconSvg} ${styles.calendarIcon}`} viewBox="0 0 28 28" fill="none" aria-hidden="true">
          <rect
            x="4"
            y="6"
            width="20"
            height="18"
            rx="2.8"
            stroke="currentColor"
            strokeWidth="2.05"
          />
          <path
            d="M9.4 3.6v4.2M18.6 3.6v4.2M4.2 11.2h19.6M10.5 17l2.4 2.4 4.6-4.8"
            stroke="currentColor"
            strokeWidth="2.05"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
}
