import styles from './button-3d.module.css';

export type ButtonIconName =
  | 'rocket'
  | 'sparkles'
  | 'chat'
  | 'daisy'
  | 'heart'
  | 'eiffel'
  | 'book'
  | 'linkedin'
  | 'envelope'
  | 'calendar';

interface AnimatedButtonIconProps {
  icon: ButtonIconName;
}

export function AnimatedButtonIcon({ icon }: AnimatedButtonIconProps) {
  switch (icon) {
    case 'rocket':
      return (
        <svg className={styles.iconSvg} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            className={styles.rocketFlame}
            d="M5 19c1.2-2.2 2.4-3.4 4.2-4.2-.8 1.8-2 3-4.2 4.2Z"
            fill="#FFCF25"
          />
          <g className={styles.rocketShip}>
            <path
              d="M14.5 3.5c2.8 0 5.3 1.4 6 6-4.6.7-6 3.2-6 6l-6-6c2.8 0 5.3-1.4 6-6Z"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="15.2" cy="8.8" r="1.4" fill="currentColor" />
            <path
              d="M9 12.5 6.2 15.3M11.5 15 8.7 17.8"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </g>
        </svg>
      );

    case 'sparkles':
      return (
        <svg className={styles.iconSvg} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            className={styles.sparkleMain}
            d="M11 3.5 12.9 8.6 18 10.5 12.9 12.4 11 17.5 9.1 12.4 4 10.5 9.1 8.6 11 3.5Z"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
          <path
            className={styles.sparkleAccent}
            d="M18.5 14.5 19.3 16.7 21.5 17.5 19.3 18.3 18.5 20.5 17.7 18.3 15.5 17.5 17.7 16.7 18.5 14.5Z"
            fill="currentColor"
          />
        </svg>
      );

    case 'chat':
      return (
        <svg className={styles.iconSvg} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            className={styles.bubbleBack}
            d="M15 4.5h4a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-1.2l.4 2.5-2.6-2.5H15"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            className={styles.bubbleFront}
            d="M5 7.5h8.5a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2H8.8L5.5 19.5l.6-3H5a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2Z"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <g className={styles.bubbleDots} fill="currentColor">
            <circle cx="6.8" cy="12" r="1" />
            <circle cx="9.3" cy="12" r="1" />
            <circle cx="11.8" cy="12" r="1" />
          </g>
        </svg>
      );

    case 'daisy':
      return (
        <svg className={styles.iconSvg} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <g className={styles.daisyPetals} stroke="currentColor" strokeWidth="1.75" strokeLinejoin="round">
            <path d="M12 3.2c1.2 0 1.8 2.4.8 4.4-.5 1-.9 1.3-.8 1.3-.1 0-.3-.3-.8-1.3-1-2-.4-4.4.8-4.4Z" />
            <path d="M12 20.8c-1.2 0-1.8-2.4-.8-4.4.5-1 .9-1.3.8-1.3.1 0 .3.3.8 1.3 1 2 .4 4.4-.8 4.4Z" />
            <path d="M3.2 12c0-1.2 2.4-1.8 4.4-.8 1 .5 1.3.9 1.3.8 0 .1-.3.3-1.3.8-2 1-4.4.4-4.4-.8Z" />
            <path d="M20.8 12c0 1.2-2.4 1.8-4.4.8-1-.5-1.3-.9-1.3-.8 0-.1.3-.3 1.3-.8 2-1 4.4-.4 4.4.8Z" />
            <path d="M5.8 5.8c.9-.9 2.9.4 3.6 2.5.4 1 .3 1.5.2 1.5-.1.1-.5 0-1.5-.4-2.1-.7-3.2-2.7-2.3-3.6Z" />
            <path d="M18.2 18.2c-.9.9-2.9-.4-3.6-2.5-.4-1-.3-1.5-.2-1.5.1-.1.5 0 1.5.4 2.1.7 3.2 2.7 2.3 3.6Z" />
            <path d="M18.2 5.8c.9.9-.4 2.9-2.5 3.6-1 .4-1.5.3-1.5.2-.1-.1 0-.5.4-1.5.7-2.1 2.7-3.2 3.6-2.3Z" />
            <path d="M5.8 18.2c-.9-.9.4-2.9 2.5-3.6 1-.4 1.5-.3 1.5-.2.1.1 0 .5-.4 1.5-.7 2.1-2.7 3.2-3.6 2.3Z" />
          </g>
          <circle cx="12" cy="12" r="2.6" fill="#FFCF25" stroke="currentColor" strokeWidth="1.6" />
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
        <svg className={`${styles.iconSvg} ${styles.eiffelIcon}`} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M12 2.2v2.4M10.8 4.6h2.4M11 4.6c-.4 4.8-1.6 9.8-5 15.8h3.2c.6-2.1 1.6-3.1 2.8-3.1s2.2 1 2.8 3.1H18c-3.4-6-4.6-11-5-15.8"
            stroke="currentColor"
            strokeWidth="1.85"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M9.4 13.5h5.2M10.2 9.6h3.6M5.2 20.4h13.6"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'book':
      return (
        <svg className={styles.iconSvg} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M12 6.5C10.2 5.2 7.5 4.8 4.2 5v12.5c3.3-.2 6 .2 7.8 1.5 1.8-1.3 4.5-1.7 7.8-1.5V5c-3.3-.2-6 .2-7.8 1.5Z"
            stroke="currentColor"
            strokeWidth="1.85"
            strokeLinejoin="round"
          />
          <path
            className={styles.bookPage}
            d="M12 6.5v12.5M7 8.8h2.6M7 11.8h2.4"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'linkedin':
      return (
        <svg className={`${styles.iconSvg} ${styles.linkedinGlyph}`} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M6.8 8.3a1.9 1.9 0 1 1 0-3.8 1.9 1.9 0 0 1 0 3.8ZM5.2 19.2V9.8h3.2v9.4H5.2Zm5.2 0V9.8h3v1.3h.1c.5-.9 1.6-1.6 3.1-1.6 3.1 0 3.7 2 3.7 4.7v5h-3.2v-4.4c0-1.1 0-2.5-1.6-2.5-1.5 0-1.8 1.2-1.8 2.4v4.5h-3.3Z" />
        </svg>
      );

    case 'envelope':
      return (
        <svg className={styles.iconSvg} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <g className={styles.envelopeBody}>
            <rect
              x="3.2"
              y="6.2"
              width="17.6"
              height="12.6"
              rx="2.4"
              stroke="currentColor"
              strokeWidth="1.85"
            />
            <path
              d="m4 7.5 8 5.6 8-5.6"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
          <path
            className={styles.envelopeHeart}
            d="M12 12.2c-1.5-1.1-2.5-2.1-2.5-3.1 0-.7.6-1.3 1.3-1.3.5 0 .9.3 1.2.7.3-.4.7-.7 1.2-.7.7 0 1.3.6 1.3 1.3 0 1-1 2-2.5 3.1Z"
            fill="#F04494"
          />
        </svg>
      );

    case 'calendar':
      return (
        <svg className={`${styles.iconSvg} ${styles.calendarIcon}`} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect
            x="3.5"
            y="5.2"
            width="17"
            height="15.3"
            rx="2.6"
            stroke="currentColor"
            strokeWidth="1.85"
          />
          <path
            d="M8 3.2v3.6M16 3.2v3.6M3.8 9.6h16.4M9.2 14.5l2 2 3.8-4"
            stroke="currentColor"
            strokeWidth="1.85"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
}
