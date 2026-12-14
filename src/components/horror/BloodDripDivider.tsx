import { useId } from 'react';
import { SvgPropBoundary } from './SvgPropBoundary';

interface BloodDripDividerProps {
  variant?: 0 | 1 | 2;
  className?: string;
}

const DRIP_PATHS: Record<0 | 1 | 2, { rim: string; drops: string; splatters: string }> = {
  0: {
    rim: 'M0,0 L1440,0 L1440,8 C1390,8 1378,24 1374,42 C1370,58 1364,58 1360,40 C1356,22 1344,8 1295,8 C1225,8 1212,18 1208,32 C1204,44 1198,44 1194,28 C1190,14 1170,8 1105,8 C1018,8 1008,28 1004,54 C1000,72 993,72 989,52 C985,26 972,8 912,8 C836,8 824,18 820,28 C816,40 810,40 806,26 C802,14 788,8 710,8 C632,8 620,26 616,46 C612,60 606,60 602,42 C598,22 586,8 510,8 C430,8 418,22 414,50 C410,68 403,68 399,48 C395,24 382,8 308,8 C240,8 228,18 224,32 C220,44 214,44 210,30 C206,16 190,8 122,8 C72,8 60,20 56,34 C52,46 46,46 42,32 C38,18 24,8 0,8 Z',
    drops:
      'M399,78 C399,83 403,88 406.5,88 C410,88 414,83 414,78 C414,73 409,66 406.5,63 C404,66 399,73 399,78 Z M989,82 C989,87 993,92 996.5,92 C1000,92 1004,87 1004,82 C1004,77 999,70 996.5,67 C994,70 989,77 989,82 Z',
    splatters:
      'M168,24 a3,3 0 1,0 6,0 a3,3 0 1,0 -6,0 M442,32 a2.2,2.2 0 1,0 4.4,0 a2.2,2.2 0 1,0 -4.4,0 M748,22 a2.8,2.8 0 1,0 5.6,0 a2.8,2.8 0 1,0 -5.6,0 M1044,34 a2.4,2.4 0 1,0 4.8,0 a2.4,2.4 0 1,0 -4.8,0 M1312,26 a2.2,2.2 0 1,0 4.4,0 a2.2,2.2 0 1,0 -4.4,0',
  },
  1: {
    rim: 'M0,0 L1440,0 L1440,8 C1368,8 1354,18 1350,32 C1346,46 1340,46 1336,30 C1332,16 1316,8 1235,8 C1154,8 1142,26 1138,52 C1134,70 1127,70 1123,50 C1119,24 1106,8 1030,8 C948,8 936,18 932,30 C928,42 922,42 918,28 C914,14 898,8 820,8 C750,8 738,22 734,44 C730,60 724,60 720,42 C716,20 704,8 625,8 C550,8 538,20 534,34 C530,46 524,46 520,32 C516,18 500,8 424,8 C332,8 320,28 316,56 C312,74 305,74 301,54 C297,28 284,8 214,8 C154,8 142,18 138,30 C134,42 128,42 124,28 C120,14 102,8 0,8 Z',
    drops:
      'M301,84 C301,89 305,94 308.5,94 C312,94 316,89 316,84 C316,79 311,72 308.5,69 C306,72 301,79 301,84 Z M1123,80 C1123,85 1127,90 1130.5,90 C1134,90 1138,85 1138,80 C1138,75 1133,68 1130.5,65 C1128,68 1123,75 1123,80 Z',
    splatters:
      'M84,22 a2.4,2.4 0 1,0 4.8,0 a2.4,2.4 0 1,0 -4.8,0 M356,28 a2.8,2.8 0 1,0 5.6,0 a2.8,2.8 0 1,0 -5.6,0 M668,20 a2.2,2.2 0 1,0 4.4,0 a2.2,2.2 0 1,0 -4.4,0 M974,26 a3,3 0 1,0 6,0 a3,3 0 1,0 -6,0 M1264,30 a2.4,2.4 0 1,0 4.8,0 a2.4,2.4 0 1,0 -4.8,0',
  },
  2: {
    rim: 'M0,0 L1440,0 L1440,8 C1392,8 1380,22 1376,38 C1372,54 1366,54 1362,36 C1358,20 1344,8 1268,8 C1184,8 1172,18 1168,30 C1164,42 1158,42 1154,28 C1150,14 1132,8 1062,8 C972,8 960,26 956,50 C952,68 945,68 941,48 C937,24 924,8 848,8 C772,8 760,18 756,30 C752,40 746,40 742,28 C738,16 724,8 650,8 C568,8 556,28 552,54 C548,72 541,72 537,52 C533,26 520,8 446,8 C362,8 350,20 346,34 C342,46 336,46 332,32 C328,18 314,8 238,8 C166,8 154,22 150,40 C146,56 140,56 136,38 C132,20 118,8 0,8 Z',
    drops:
      'M537,82 C537,87 541,92 544.5,92 C548,92 552,87 552,82 C552,77 547,70 544.5,67 C542,70 537,77 537,82 Z M941,78 C941,83 945,88 948.5,88 C952,88 956,83 956,78 C956,73 951,66 948.5,63 C946,66 941,73 941,78 Z',
    splatters:
      'M192,30 a2.5,2.5 0 1,0 5,0 a2.5,2.5 0 1,0 -5,0 M502,24 a2.4,2.4 0 1,0 4.8,0 a2.4,2.4 0 1,0 -4.8,0 M794,28 a3,3 0 1,0 6,0 a3,3 0 1,0 -6,0 M1098,22 a2.2,2.2 0 1,0 4.4,0 a2.2,2.2 0 1,0 -4.4,0 M1392,32 a2.4,2.4 0 1,0 4.8,0 a2.4,2.4 0 1,0 -4.8,0',
  },
};

/**
 * Full-width inline SVG dripping blood-red splatter section separator.
 */
export function BloodDripDivider({ variant = 0, className = '' }: BloodDripDividerProps) {
  const uid = useId().replace(/:/g, '');
  const gradId = `blood-drip-grad-${uid}`;
  const glowId = `blood-drip-glow-${uid}`;
  const paths = DRIP_PATHS[variant];

  return (
    <SvgPropBoundary>
      <div
        className={`relative z-10 w-full overflow-hidden pointer-events-none select-none -my-3 ${className}`}
        aria-hidden="true"
      >
        {/* High-contrast blood-crimson horizon hairline */}
        <div className="w-full h-px bg-gradient-to-r from-transparent via-[#FF2A36]/75 to-transparent" />

        <svg
          viewBox="0 0 1440 96"
          preserveAspectRatio="none"
          className="w-full h-11 sm:h-14 md:h-16 block"
        >
          <defs>
            <linearGradient id={gradId} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#5C060B" stopOpacity="0.96" />
              <stop offset="55%" stopColor="#C4121C" stopOpacity="0.98" />
              <stop offset="100%" stopColor="#FF2A36" stopOpacity="0.92" />
            </linearGradient>
            <filter id={glowId} x="-5%" y="-20%" width="110%" height="160%">
              <feDropShadow
                dx="0"
                dy="3"
                stdDeviation="4"
                floodColor="#FF2A36"
                floodOpacity="0.52"
              />
            </filter>
          </defs>

          <g filter={`url(#${glowId})`}>
            <path d={paths.rim} fill={`url(#${gradId})`} />
            <path d={paths.drops} fill="#FF2A36" fillOpacity="0.92" />
            <path d={paths.splatters} fill="#C4121C" fillOpacity="0.86" />
          </g>
        </svg>
      </div>
    </SvgPropBoundary>
  );
}
