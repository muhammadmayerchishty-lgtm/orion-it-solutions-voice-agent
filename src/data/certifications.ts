export interface CertificationItem {
  number: string;
  title: string;
  subtitle: string;
  issuer: string;
  initiativeBadge: string;
  recipient: string;
  verificationStatus: string;
  specLabel: string;
  specMeta: string;
  description: string;
  descriptionHighlightBefore: string;
  descriptionRecipientTitle: string;
  descriptionMiddle: string;
  descriptionBlueprint: string;
  competencies: string[];
  credentialUrl: string;
  downloadFilename: string;
  image: string;
  fallbackImage: string;
  alt: string;
}

export const CERTIFICATIONS_LIST: CertificationItem[] = [
  {
    number: '01',
    title: 'One Million Prompters',
    subtitle: 'Certificate of Completion',
    issuer: 'Dubai Centre for Artificial Intelligence',
    initiativeBadge: 'UAE GOVERNMENT INITIATIVE',
    recipient: 'MUHAMMAD MAYER CHISHTY',
    verificationStatus: 'ISSUED & VERIFIED',
    specLabel: 'VERIFIED CREDENTIAL',
    specMeta: 'HIGH RESOLUTION Â· OFFICIAL PDF',
    description:
      'Successfully completed the landmark initiative launched by His Highness Sheikh Hamdan bin Mohammed bin Rashid Al Maktoum, Crown Prince of Dubai. Focusing on developing high-tier skills in prompt engineering for advanced AI systems in alignment with the Dubai Universal Blueprint for Artificial Intelligence.',
    descriptionHighlightBefore: 'Successfully completed the landmark initiative launched by ',
    descriptionRecipientTitle:
      'His Highness Sheikh Hamdan bin Mohammed bin Rashid Al Maktoum',
    descriptionMiddle:
      ', Crown Prince of Dubai. Focusing on developing high-tier skills in prompt engineering for advanced AI systems in alignment with the ',
    descriptionBlueprint: 'Dubai Universal Blueprint for Artificial Intelligence',
    competencies: [
      'Enterprise Prompt Engineering',
      'AI Conversational Architecture',
      'Autonomous AI Voice Systems',
      'Dubai AI Blueprint Alignment',
    ],
    credentialUrl: '/assets/aistudio/muhammad-mayer-chishty-certificate_a1424490.pdf',
    downloadFilename: 'Muhammad_Mayer_Chishty_Dubai_AI_Certificate.pdf',
    image: '/images/dubai-future-foundation-certificate.webp',
    fallbackImage: '/images/dubai-future-foundation-certificate.png',
    alt: 'One Million Prompters Certificate of Completion issued to Muhammad Mayer Chishty by Dubai Future Foundation',
  },
];
