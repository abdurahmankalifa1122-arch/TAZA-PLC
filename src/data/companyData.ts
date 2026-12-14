export interface ProductItem {
  id: string;
  name: string;
  category: 'Household & Surface' | 'Kitchen & Laundry' | 'Personal Hygiene';
  shortDescription: string;
  packagingShown: string;
  availableSizes: string;
  isSizeVerified: boolean;
}

export interface CompanyFactPlaceholder {
  label: string;
  value: string;
  isPlaceholder: boolean;
}

export interface ContactConfig {
  phoneDisplay: string | null;
  phoneHref: string | null;
  whatsappDisplay: string | null;
  whatsappNumberRaw: string | null; // Digits only with country code, e.g. "251911000000"
  email: string | null;
  address: string | null;
  socialLinks: Array<{ label: string; url: string }>;
}

/**
 * CENTRAL VERIFIED COMPANY DATA & EDITABLE PLACEHOLDERS
 * Update verified TAZA PLC details here without editing layout components.
 * Unverified facts are explicitly marked as editable placeholders.
 */
export const COMPANY_INFO = {
  name: 'TAZA PLC',
  tagline: 'Everyday Cleanliness. Quality You Can Trust.',
  shortDescription:
    'A detergent manufacturing company committed to delivering consistent, reliable cleaning solutions for everyday needs.',
  aboutFacts: [
    {
      label: 'Primary Sector',
      value: 'Detergent Manufacturing & Cleaning Products',
      isPlaceholder: false,
    },
    {
      label: 'Headquarters & Plant Location',
      value: '[Editable Placeholder: Verified factory & office address pending]',
      isPlaceholder: true,
    },
    {
      label: 'Year Established',
      value: '[Editable Placeholder: Verified founding year pending]',
      isPlaceholder: true,
    },
    {
      label: 'Production Capacity & Standards',
      value: '[Editable Placeholder: Verified capacity & certifications pending]',
      isPlaceholder: true,
    },
  ] satisfies CompanyFactPlaceholder[],
};

/**
 * Products visibly depicted in the official TAZA PLC product range image.
 * Packaging details and names reflect only the supplied visual asset.
 */
export const PRODUCTS: ProductItem[] = [
  {
    id: 'taza-berekina',
    name: 'TAZA Berekina',
    category: 'Household & Surface',
    shortDescription:
      'Concentrated household bleaching and cleaning solution formulated for everyday stain removal and surface hygiene.',
    packagingShown: 'Bottle and handled jerrycan shown in official lineup',
    availableSizes: '5L container shown · Additional pack sizes confirmed on inquiry',
    isSizeVerified: false,
  },
  {
    id: 'taza-dish-wash',
    name: 'TAZA Dish Wash',
    category: 'Kitchen & Laundry',
    shortDescription:
      'Liquid dishwashing detergent designed to lift kitchen grease effectively while leaving cookware clean and fresh.',
    packagingShown: 'Dispensing bottle and handled jerrycan shown in official lineup',
    availableSizes: 'Retail bottle & bulk jerrycan shown · Full sizes confirmed on inquiry',
    isSizeVerified: false,
  },
  {
    id: 'taza-laundry-gel',
    name: 'TAZA Laundry Gel',
    category: 'Kitchen & Laundry',
    shortDescription:
      'Liquid laundry detergent formulated for dependable fabric cleaning and lasting garment freshness.',
    packagingShown: 'Handled jerrycan and retail bottle shown in official lineup',
    availableSizes: 'Bulk jerrycan & bottle shown · Full sizes confirmed on inquiry',
    isSizeVerified: false,
  },
  {
    id: 'taza-window-cleaner',
    name: 'TAZA Window Cleaner',
    category: 'Household & Surface',
    shortDescription:
      'Clear glass and mirror surface spray engineered for quick, streak-free everyday cleaning.',
    packagingShown: 'Trigger spray bottle shown in official lineup',
    availableSizes: 'Trigger spray bottle shown · Additional sizes confirmed on inquiry',
    isSizeVerified: false,
  },
  {
    id: 'taza-hand-wash',
    name: 'TAZA Hand Wash',
    category: 'Personal Hygiene',
    shortDescription:
      'Gentle liquid hand cleanser packaged for convenient daily hygiene in homes and commercial washrooms.',
    packagingShown: 'Pump dispenser bottles shown in official lineup',
    availableSizes: 'Pump dispenser bottle shown · Additional sizes confirmed on inquiry',
    isSizeVerified: false,
  },
  {
    id: 'taza-disinfectant',
    name: 'TAZA Antiseptic & Disinfectant Liquid',
    category: 'Personal Hygiene',
    shortDescription:
      'Multi-purpose antiseptic and surface disinfecting liquid for household and institutional cleanliness.',
    packagingShown: 'Bottle and handled jerrycan shown in official lineup',
    availableSizes: 'Bottle & bulk jerrycan shown · Full sizes confirmed on inquiry',
    isSizeVerified: false,
  },
];

export const MANUFACTURING_PILLARS = [
  {
    step: '01',
    title: 'Controlled Formulation & Mixing',
    description:
      'Consistent raw material handling and measured batch preparation designed to maintain uniform cleaning performance across every production run.',
  },
  {
    step: '02',
    title: 'Automated Filling & Packaging',
    description:
      'Clean-environment bottling, capping, and secure container sealing across retail bottles, trigger sprays, pump dispensers, and bulk jerrycans.',
  },
  {
    step: '03',
    title: 'Inspection & Organized Dispatch',
    description:
      'Structured visual checks, protective carton staging, and dependable warehouse readiness for wholesale and retail distribution.',
  },
];

export const WHY_CHOOSE_ITEMS = [
  {
    id: 'quality',
    title: 'Quality Commitment',
    description:
      'Dedicated focus on consistent formulation and dependable cleaning results across every bottle and bulk container.',
  },
  {
    id: 'reliable',
    title: 'Reliable Products',
    description:
      'Practical household and commercial detergent solutions built for everyday cleaning confidence.',
  },
  {
    id: 'customer',
    title: 'Customer Focus',
    description:
      'Responsive support for distributors, retail partners, institutions, and everyday consumers.',
  },
  {
    id: 'improvement',
    title: 'Continuous Improvement',
    description:
      'Ongoing attention to packaging durability, production hygiene, and evolving market needs.',
  },
];

/**
 * VERIFIED CONTACT DETAILS
 * Replace `null` values below with verified TAZA PLC phone, WhatsApp, email, and address
 * to automatically activate direct call (`tel:`), WhatsApp (`https://wa.me/...`), and `mailto:` buttons.
 */
export const CONTACT_DETAILS: ContactConfig = {
  phoneDisplay: null,
  phoneHref: null,
  whatsappDisplay: null,
  whatsappNumberRaw: null,
  email: null,
  address: null,
  socialLinks: [],
};
