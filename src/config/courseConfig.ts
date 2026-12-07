/**
 * Centralized Course & Business Configuration for SGA Architect Solutions.
 *
 * Administrators can update demo video URLs, batch dates, fees, timings,
 * training mode, mentor photo, original logo path, curriculum topics,
 * optional benefits visibility, social links, and ad tracking IDs here
 * without modifying any page layout or component code.
 */

export interface CurriculumWeek {
  week: number;
  title: string;
  subtitle: string;
  topics: string[];
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  description: string;
  sheetCode: string;
  scale: string;
  imageUrl?: string;
  svgPlateType?: 'commercial-plan' | 'furniture-layout' | 'architectural-drafting';
  isSampleIllustration: boolean;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface SocialLink {
  id: 'instagram' | 'youtube' | 'linkedin' | 'facebook';
  label: string;
  url: string;
}

export const courseConfig = {
  brand: {
    name: 'SGA Architect Solutions',
    shortName: 'SGA',
    /**
     * Exact original uploaded SGA Architect Solutions logo stored in public assets.
     * Rendered with object-contain on a clean white background to preserve exact
     * shape, colours, and aspect ratio.
     */
    logoUrl: '/assets/aistudio/image_b0d5ca05_c08333d1.png',
    phoneDisplay: '+91 80745 99551',
    phoneHref: 'tel:+918074599551',
    whatsappNumber: '918074599551',
    location: 'Hyderabad, Telangana, India',
    experienceYears: '6+ Years',
    experienceLabel: '6+ Years of Industry Experience',
    expertise: [
      'Civil Engineering',
      'Architectural Design',
      'Vaastu Consultancy',
      'Real Estate',
      '2D & 3D Planning',
      'Residential & Commercial Project Planning',
    ],
    defaultWhatsAppMessage:
      'Hello SGA Architect Solutions, I am interested in your 1 Month AutoCAD Training Course. Please share the demo class details, course fees, batch timings and admission information.',
  },

  demoVideo: {
    /**
     * Supported values:
     * - Full YouTube URL (e.g. 'https://www.youtube.com/watch?v=VIDEO_ID')
     * - Short YouTube URL (e.g. 'https://youtu.be/VIDEO_ID')
     * - YouTube embed URL (e.g. 'https://www.youtube.com/embed/VIDEO_ID')
     * - Self-hosted MP4 URL (e.g. '/videos/sga-autocad-demo.mp4' or 'https://cdn.example.com/demo.mp4')
     * Leave empty ('') to show the official Coming Soon placeholder.
     */
    url: '',
    posterImage: '/src/assets/images/demo_video_poster_1796649177284.jpg',
    title: 'AutoCAD Demo Class – SGA Architect Solutions',
    description:
      'Experience SGA Architect Solutions practical AutoCAD training methodology covering interface basics, drawing commands, live floor plan drafting, and architectural drafting concepts.',
    uploadDate: '', // Set ISO date (e.g. '2026-12-15') when publishing the demo video for VideoObject schema
    durationIso: 'PT15M',
    expectations: [
      'AutoCAD Interface',
      'Basic Drawing Commands',
      'Live Floor Plan Drawing',
      'Architectural Drafting Concepts',
    ],
  },

  courseDetails: {
    programTitle: '1 Month AutoCAD Training Program',
    shortCourseName: '1 Month AutoCAD Training',
    duration: '1 Month',
    skillLevel: 'Beginner to Advanced',
    courseFocus: 'Architectural & Interior Drafting',
    learningMethod: 'Practical Training',
    trainingLanguage: 'Telugu / English, subject to confirmation',
    trainingMode: 'To Be Announced',
    courseFee: 'Contact for Details',
    nextBatch: 'To Be Announced',
    classTimings: 'Contact for Details',
  },

  /**
   * Proposed 4-week curriculum roadmap. Editable directly by the administrator.
   */
  curriculum: [
    {
      week: 1,
      title: 'Week 01 – AutoCAD Fundamentals',
      subtitle: 'Master the CAD interface, precision drawing units, and core geometry commands',
      topics: [
        'Introduction to AutoCAD',
        'Software interface and workspace',
        'Drawing setup and units',
        'Basic drawing commands',
        'Line, circle, rectangle and polyline',
        'Modify commands',
        'Object selection and snapping',
      ],
    },
    {
      week: 2,
      title: 'Week 02 – Architectural Floor Planning',
      subtitle: 'Draft structured residential & commercial floor plans with clean layer control',
      topics: [
        'Residential floor plans',
        'Commercial floor plans',
        'Wall, door and window drawings',
        'Layer management',
        'Dimensions and annotations',
        'Basic space planning',
      ],
    },
    {
      week: 3,
      title: 'Week 03 – Elevations, Sections & Interior Drawings',
      subtitle: 'Develop facade elevations, building sections, furniture layouts, and execution sheets',
      topics: [
        'Building elevations',
        'Interior elevations',
        'Building sections',
        'Furniture layouts',
        'Interior working drawings',
        'Hatching and detailing',
      ],
    },
    {
      week: 4,
      title: 'Week 04 – Professional Drafting & Practical Projects',
      subtitle: 'Apply studio drawing standards, layout plotting, PDF export, and portfolio delivery',
      topics: [
        'Professional drawing standards',
        'Layout and plotting',
        'Drawing scales',
        'PDF export',
        'Project-based drafting exercises',
        'Final practical assignment',
        'Portfolio preparation guidance',
      ],
    },
  ] as CurriculumWeek[],

  learnModules: [
    {
      id: '2d-floor-plans',
      number: '01',
      title: '2D Floor Plans',
      description: 'Residential and commercial building layouts, dimensions and room planning.',
      imageUrl: '/src/assets/images/cad_floor_plan_1796649178321.jpg',
      alt: '2D residential architectural floor plan CAD drafting example with room dimensions',
    },
    {
      id: 'elevations',
      number: '02',
      title: 'Interior & Exterior Elevations',
      description: 'Proportional interior wall and exterior building elevation drawings.',
      imageUrl: '/src/assets/images/cad_building_elevation_1796649179647.jpg',
      alt: 'Architectural exterior building elevation CAD line drawing on drafting sheet',
    },
    {
      id: 'sections',
      number: '03',
      title: 'Building Sections',
      description: 'Vertical structural and interior cross-sectional CAD drawings.',
      imageUrl: '/src/assets/images/cad_building_section_1796649181016.jpg',
      alt: 'Architectural cross-section CAD drawing showing staircase, slabs, and structural heights',
    },
    {
      id: 'furniture-layout',
      number: '04',
      title: 'Furniture Layout',
      description: 'Furniture placement, space utilization and functional planning.',
      svgPlateType: 'furniture-layout' as const,
      alt: 'AutoCAD furniture placement and interior clearance layout training illustration',
    },
    {
      id: 'interior-working-drawings',
      number: '05',
      title: 'Interior Working Drawings',
      description: 'Detailed drawings for practical interior project execution.',
      imageUrl: '/src/assets/images/cad_interior_working_1796649181266.jpg',
      alt: 'Interior working drawing and joinery elevation CAD flatlay with material samples',
    },
    {
      id: 'architectural-basics',
      number: '06',
      title: 'Architectural Basics',
      description: 'Building planning, technical drawing concepts and drawing interpretation.',
      svgPlateType: 'architectural-drafting' as const,
      alt: 'Architectural drafting standards, dimension conventions, and building planning illustration',
    },
  ],

  /**
   * Practical Project Gallery.
   * All items are explicitly labeled as Sample Training Illustrations until
   * verified original SGA training project images are supplied.
   */
  gallery: [
    {
      id: 'residential-floor-plans',
      title: 'Residential Floor Plans',
      category: '2D Planning',
      description:
        'Sample training illustration demonstrating residential wall thicknesses, room sizing, door swing arcs, and exterior grid dimensions.',
      sheetCode: 'TRN-A101',
      scale: 'Scale 1:50',
      imageUrl: '/src/assets/images/cad_floor_plan_1796649178321.jpg',
      isSampleIllustration: true,
    },
    {
      id: 'commercial-floor-plans',
      title: 'Commercial Floor Plans',
      category: 'Commercial CAD',
      description:
        'Sample training illustration covering structural column grids, reception zoning, workstation bays, and circulation clearances.',
      sheetCode: 'TRN-A102',
      scale: 'Scale 1:100',
      svgPlateType: 'commercial-plan',
      isSampleIllustration: true,
    },
    {
      id: 'building-elevations',
      title: 'Building Elevations',
      category: 'Exterior Drafting',
      description:
        'Sample training illustration showing multi-level facade proportions, cantilevered balconies, window mullions, and datum levels.',
      sheetCode: 'TRN-A201',
      scale: 'Scale 1:50',
      imageUrl: '/src/assets/images/cad_building_elevation_1796649179647.jpg',
      isSampleIllustration: true,
    },
    {
      id: 'building-sections',
      title: 'Building Sections',
      category: 'Sectional Detailing',
      description:
        'Sample training illustration detailing staircase flight geometry, slab thicknesses, parapet heights, and footing levels.',
      sheetCode: 'TRN-A301',
      scale: 'Scale 1:50',
      imageUrl: '/src/assets/images/cad_building_section_1796649181016.jpg',
      isSampleIllustration: true,
    },
    {
      id: 'furniture-layouts',
      title: 'Furniture Layouts',
      category: 'Space Planning',
      description:
        'Sample training illustration focusing on ergonomic furniture clearances, living-dining alignment, and functional room circulation.',
      sheetCode: 'TRN-I101',
      scale: 'Scale 1:50',
      svgPlateType: 'furniture-layout',
      isSampleIllustration: true,
    },
    {
      id: 'interior-working-drawings',
      title: 'Interior Working Drawings',
      category: 'Interior Execution',
      description:
        'Sample training illustration demonstrating millwork joinery elevations, cabinetry dimensions, and execution annotations.',
      sheetCode: 'TRN-I201',
      scale: 'Scale 1:25',
      imageUrl: '/src/assets/images/cad_interior_working_1796649181266.jpg',
      isSampleIllustration: true,
    },
    {
      id: 'architectural-drafting',
      title: 'Architectural Drafting',
      category: 'Drawing Standards',
      description:
        'Sample training illustration highlighting CAD layer hierarchies, line weights, hatching conventions, and A3 title-block plotting.',
      sheetCode: 'TRN-G001',
      scale: 'Scale 1:100',
      svgPlateType: 'architectural-drafting',
      isSampleIllustration: true,
    },
  ] as GalleryItem[],

  mentor: {
    name: 'Gundawar Sushanth',
    role: 'Founder – SGA Architect Solutions',
    background: 'Civil Engineering, Architectural Design, Vaastu Consultancy and Real Estate.',
    experience: '6+ Years of Professional Industry Experience.',
    description:
      'Learn architectural drafting concepts and practical planning workflows through industry-oriented guidance.',
    /**
     * Place the verified founder photograph in /public/mentor-sushanth.jpg
     * and set photoUrl: '/mentor-sushanth.jpg' to display the real portrait.
     */
    photoUrl: '',
  },

  /**
   * Optional benefit cards remain hidden until SGA Architect Solutions confirms availability.
   */
  optionalBenefits: {
    showCertificate: false,
    showInternship: false,
    showCareerGuidance: false,
  },

  faqs: [
    {
      id: 'faq-beginners',
      question: 'Can beginners join this AutoCAD course?',
      answer:
        'Yes. This 1 Month AutoCAD Training Program is structured to start from AutoCAD fundamentals—covering the software interface, units, drawing commands, and snapping—before moving into residential and commercial architectural drafting.',
    },
    {
      id: 'faq-duration',
      question: 'What is the duration of the course?',
      answer:
        'The proposed program duration is 1 Month, organized across four focused weekly modules progressing from AutoCAD basics to practical architectural and interior project drafting.',
    },
    {
      id: 'faq-prior-knowledge',
      question: 'Do I need previous AutoCAD knowledge?',
      answer:
        'No previous AutoCAD or drafting software experience is required. The curriculum begins with workspace setup and core commands so beginners can build drafting confidence step by step.',
    },
    {
      id: 'faq-civil-students',
      question: 'Can civil engineering students join?',
      answer:
        'Yes. Civil Engineering students (Diploma and B.Tech), Architecture students, Interior Design students, fresh graduates, and working professionals are all welcome to join.',
    },
    {
      id: 'faq-drawings',
      question: 'What architectural drawings will I learn?',
      answer:
        'You will practice 2D residential and commercial floor plans, interior and exterior elevations, building sections, furniture layouts, interior working drawings, and layout plotting with PDF export.',
    },
    {
      id: 'faq-projects',
      question: 'Will practical projects be included?',
      answer:
        'Yes. Training emphasizes hands-on practical drafting exercises, project-based architectural assignments in Week 4, and portfolio preparation guidance.',
    },
    {
      id: 'faq-online',
      question: 'Are online classes available?',
      answer:
        'Training mode (classroom or online) is currently To Be Announced. Please select your preferred mode in the demo class registration form or contact SGA Architect Solutions on +91 80745 99551 for upcoming batch availability.',
    },
    {
      id: 'faq-fees',
      question: 'What is the course fee?',
      answer:
        'Course fee details are shared directly by our admissions team. Please contact SGA Architect Solutions via WhatsApp or call +91 80745 99551 for current fee and batch information.',
    },
    {
      id: 'faq-certificate',
      question: 'Is a course completion certificate provided?',
      answer:
        'Please contact SGA Architect Solutions on +91 80745 99551 to confirm current certificate availability for your upcoming batch.',
    },
    {
      id: 'faq-internship',
      question: 'Are internship opportunities available?',
      answer:
        'Internship availability is not guaranteed and depends on current studio requirements. Please contact SGA Architect Solutions directly for verified information regarding any upcoming opportunities.',
    },
    {
      id: 'faq-register',
      question: 'How can I register for a demo class?',
      answer:
        'Fill out the Demo Class Registration Form on this page with your mobile number and preferred training mode, or message us directly on WhatsApp at +91 80745 99551.',
    },
    {
      id: 'faq-location',
      question: 'Where is SGA Architect Solutions located?',
      answer:
        'SGA Architect Solutions is based in Hyderabad, Telangana, India. Call or WhatsApp +91 80745 99551 for exact studio address details and batch schedule updates.',
    },
  ] as FaqItem[],

  /**
   * Configure verified social profile URLs below.
   * Any item with an empty url ('') is automatically hidden in the footer.
   */
  socialLinks: [
    { id: 'instagram', label: 'Instagram', url: '' },
    { id: 'youtube', label: 'YouTube', url: '' },
    { id: 'linkedin', label: 'LinkedIn', url: '' },
    { id: 'facebook', label: 'Facebook', url: '' },
  ] as SocialLink[],

  /**
   * Paid Advertising & Analytics Tracking IDs.
   * Populate via environment variables (VITE_*) or edit directly before deployment.
   */
  tracking: {
    ga4MeasurementId:
      (typeof import.meta !== 'undefined' && import.meta.env?.VITE_GA4_MEASUREMENT_ID) || '',
    gtmId: (typeof import.meta !== 'undefined' && import.meta.env?.VITE_GTM_ID) || '',
    googleAdsId:
      (typeof import.meta !== 'undefined' && import.meta.env?.VITE_GOOGLE_ADS_ID) || '',
    googleAdsConversionLabel:
      (typeof import.meta !== 'undefined' && import.meta.env?.VITE_GOOGLE_ADS_CONVERSION_LABEL) ||
      '',
    metaPixelId:
      (typeof import.meta !== 'undefined' && import.meta.env?.VITE_META_PIXEL_ID) || '',
  },

  assets: {
    heroWorkspaceImage: '/src/assets/images/hero_cad_workspace_1796649187599.jpg',
  },
} as const;
