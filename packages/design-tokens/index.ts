/**
 * NAMMA OORU 360 - Design System Tokens & Color Psychology
 * "One App. Every Service. One Connected Community."
 */

export interface ServiceTheme {
  id: string;
  name: string;
  tamilName: string;
  category: 'daily' | 'safety' | 'livelihood' | 'health' | 'civic';
  color: string;           // Primary service color
  lightColor: string;      // 50-tint pale card background
  borderColor: string;     // 200-tint subtle border
  darkColor: string;       // 800-tint text / contrast
  gradient: string;        // Hero gradient
  icon: string;
  tagline: string;
  tamilTagline: string;
}

export const PLATFORM_THEME = {
  primary: '#1E40AF',       // Royal Chennai Blue
  primaryDark: '#0A192F',   // Deep Coastal Indigo
  secondary: '#0284C7',     // Bay of Bengal Sky Blue
  accent: '#DC2626',        // Emergency SOS Accent
  background: '#F8FAFC',    // Crisp Slate Tint
  surface: '#FFFFFF',       // Card Surface
  textPrimary: '#0F172A',
  textSecondary: '#64748B',
  border: '#E2E8F0',
};

export const SERVICE_THEMES: Record<string, ServiceTheme> = {
  emergency: {
    id: 'emergency',
    name: 'SOS & Emergency',
    tamilName: 'அவசர உதவி (SOS)',
    category: 'safety',
    color: '#DC2626',
    lightColor: '#FEF2F2',
    borderColor: '#FCA5A5',
    darkColor: '#991B1B',
    gradient: 'linear-gradient(135deg, #DC2626 0%, #991B1B 100%)',
    icon: 'AlertTriangle',
    tagline: 'Urgency & Immediate Action',
    tamilTagline: 'உடனடி அவசர உதவி மற்றும் பாதுகாப்பு',
  },
  safety: {
    id: 'safety',
    name: "Women & Child Safety",
    tamilName: 'பெண்கள் & குழந்தைகள் பாதுகாப்பு',
    category: 'safety',
    color: '#EA7B24',
    lightColor: '#FFF7ED',
    borderColor: '#FDBA74',
    darkColor: '#9A3412',
    gradient: 'linear-gradient(135deg, #EA7B24 0%, #C2410C 100%)',
    icon: 'Shield',
    tagline: 'Visibility, Alertness & Protection',
    tamilTagline: 'விழிப்புணர்வு மற்றும் தொடர் கண்காணிப்பு',
  },
  healthcare: {
    id: 'healthcare',
    name: 'Healthcare Connect',
    tamilName: 'மருத்துவ நலம்',
    category: 'health',
    color: '#0D9488',
    lightColor: '#F0FDFA',
    borderColor: '#5EEAD4',
    darkColor: '#115E59',
    gradient: 'linear-gradient(135deg, #0D9488 0%, #0F766E 100%)',
    icon: 'HeartPulse',
    tagline: 'Care, Calmness & Wellbeing',
    tamilTagline: 'அருகிலுள்ள ஆரம்ப சுகாதார நிலையங்கள் & சிகிச்சை',
  },
  employment: {
    id: 'employment',
    name: 'Employment Hub',
    tamilName: 'வேலைவாய்ப்பு மையம்',
    category: 'livelihood',
    color: '#7C3AED',
    lightColor: '#FAF5FF',
    borderColor: '#D8B4FE',
    darkColor: '#5B21B6',
    gradient: 'linear-gradient(135deg, #7C3AED 0%, #6D28D9 100%)',
    icon: 'Briefcase',
    tagline: 'Opportunity & Ambition',
    tamilTagline: 'உள்ளூர் வேலைகள் & திறன் சேவைகள்',
  },
  waste: {
    id: 'waste',
    name: 'Waste Management',
    tamilName: 'தூய்மை & கழிவு மேலாண்மை',
    category: 'daily',
    color: '#16A34A',
    lightColor: '#F0FDF4',
    borderColor: '#86EFAC',
    darkColor: '#166534',
    gradient: 'linear-gradient(135deg, #16A34A 0%, #15803D 100%)',
    icon: 'Trash2',
    tagline: 'Sustainability & Cleanliness',
    tamilTagline: 'குப்பை அகற்றுதல் மற்றும் மறுசுழற்சி',
  },
  water: {
    id: 'water',
    name: 'Water Management',
    tamilName: 'குடிநீர் மேலாண்மை',
    category: 'daily',
    color: '#0284C7',
    lightColor: '#F0F9FF',
    borderColor: '#7DD3FC',
    darkColor: '#075985',
    gradient: 'linear-gradient(135deg, #0284C7 0%, #0369A1 100%)',
    icon: 'Droplets',
    tagline: 'Water, Trust & Clarity',
    tamilTagline: 'நீர் வழங்கல் நிலை & கசிவு புகார்கள்',
  },
  flood: {
    id: 'flood',
    name: 'Flood Management',
    tamilName: 'மழை வெள்ள முன்னெச்சரிக்கை',
    category: 'safety',
    color: '#D97706',
    lightColor: '#FFFBEB',
    borderColor: '#FCD34D',
    darkColor: '#92400E',
    gradient: 'linear-gradient(135deg, #D97706 0%, #B45309 100%)',
    icon: 'CloudRain',
    tagline: 'Caution & Preparedness',
    tamilTagline: 'நீர் தேக்கம், முகாம்கள் & மீட்பு பணிகள்',
  },
  civic: {
    id: 'civic',
    name: 'Civic Services',
    tamilName: 'நகராட்சி சேவைகள்',
    category: 'civic',
    color: '#2563EB',
    lightColor: '#EFF6FF',
    borderColor: '#93C5FD',
    darkColor: '#1E40AF',
    gradient: 'linear-gradient(135deg, #2563EB 0%, #1D4ED8 100%)',
    icon: 'Building2',
    tagline: 'Trust & Civic Responsibility',
    tamilTagline: 'சாலை, தெருவிளக்கு & சாக்கடை புகார்கள்',
  },
  business: {
    id: 'business',
    name: 'Local Business Hub',
    tamilName: 'உள்ளூர் வணிகங்கள்',
    category: 'livelihood',
    color: '#9333EA',
    lightColor: '#FAF5FF',
    borderColor: '#D8B4FE',
    darkColor: '#6B21A8',
    gradient: 'linear-gradient(135deg, #9333EA 0%, #7E22CE 100%)',
    icon: 'Store',
    tagline: 'Creativity & Enterprise',
    tamilTagline: 'உள்ளூர் கடைகள் & விற்பனையாளர்கள்',
  },
  community: {
    id: 'community',
    name: 'Community Connect',
    tamilName: 'சமூக இணைப்புகள்',
    category: 'civic',
    color: '#4F46E5',
    lightColor: '#EEF2FF',
    borderColor: '#A5B4FC',
    darkColor: '#3730A3',
    gradient: 'linear-gradient(135deg, #4F46E5 0%, #4338CA 100%)',
    icon: 'Users',
    tagline: 'Unity & Belonging',
    tamilTagline: 'அறிவிப்புகள், நிகழ்வுகள் & தன்னார்வம்',
  },
  assistant: {
    id: 'assistant',
    name: 'AI Community Assistant',
    tamilName: 'AI வழிகாட்டி',
    category: 'civic',
    color: '#475569',
    lightColor: '#F8FAFC',
    borderColor: '#CBD5E1',
    darkColor: '#1E293B',
    gradient: 'linear-gradient(135deg, #475569 0%, #334155 100%)',
    icon: 'Bot',
    tagline: 'Intelligence & Neutrality',
    tamilTagline: 'இருமொழியில் உடனடி வழிகாட்டல் மற்றும் உதவி',
  },
};
