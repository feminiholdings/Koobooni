import { ServiceItem, PortfolioItem, BlogPost, BusinessConfig, QuotationRequest, Enquiry } from '../types';

export const HERO_STUDIO_IMAGE = '/src/assets/images/koobooni_african_studio_1795696612918.jpg';
const DESIGN_IMAGE = '/src/assets/images/service_graphic_design_1795670272635.jpg';
const APPAREL_IMAGE = '/src/assets/images/service_apparel_print_1795670274154.jpg';
const SUBLIMATION_IMAGE = '/src/assets/images/service_sublimation_gifts_1795670273331.jpg';
const BINDING_IMAGE = '/src/assets/images/service_binding_books_1795670273623.jpg';
export const PHOTOCOPY_IMAGE = '/src/assets/images/koobooni_photocopy_scan_1795698570179.jpg';
export const LAMINATION_IMAGE = '/src/assets/images/koobooni_lamination_studio_1795699719858.jpg';

export const initialBusinessConfig: BusinessConfig = {
  name: 'Koobooni',
  tagline: 'Your Ideas. Our Printing Expertise.',
  phone: '0113 382 823',
  whatsapp: '+254113382823',
  email: 'info@koobooni.co.ke',
  location: 'GHE Plaza, Shop No. B006, 1st Floor',
  building: 'GHE Plaza',
  street: 'Jogoo Road',
  landmark: 'Opposite Shell – Uhuru Market',
  city: 'Nairobi, Kenya',
  hours: 'Mon - Sat: 8:00 AM - 7:00 PM, Sun: Closed',
  logoUrl: '/assets/koobooni-logo.png',
  faviconUrl: '/assets/koobooni-logo.png',
  ogImageUrl: '/assets/koobooni-logo.png',
  heroImageUrl: HERO_STUDIO_IMAGE,
  aboutImageUrl: HERO_STUDIO_IMAGE,
};

export const initialServices: ServiceItem[] = [
  {
    id: '1',
    slug: 'printing-services',
    title: 'Printing Services',
    shortDescription: 'High-speed digital color and black & white document printing for business reports, flyers, posters, and marketing materials.',
    fullDescription: 'Koobooni offers professional digital printing services using top-grade commercial printers. Whether you need crisp black and white lecture notes, vibrant corporate presentations, marketing flyers, or large-format posters, we deliver exceptional clarity and rapid turnaround times. We support multiple paper weights (from 80gsm bond to 300gsm gloss card) and finishes.',
    icon: 'Printer',
    image: HERO_STUDIO_IMAGE,
    features: [
      'A4, A3, and custom paper sizes',
      'High-resolution color and monochrome printing',
      'Glossy, matte, and textured specialty papers',
      'Bulk printing discounts for students and corporates',
      'Express printing while you wait'
    ],
    benefits: [
      'Crisp, professional text and accurate brand colors',
      'Fast turnaround for tight corporate and academic deadlines',
      'Affordable pricing with transparent per-page rates'
    ],
    faqs: [
      {
        question: 'What file formats do you accept for printing?',
        answer: 'We accept PDF, Microsoft Word (.docx), PowerPoint (.pptx), and image files (JPEG, PNG). PDF is always recommended to preserve formatting.'
      },
      {
        question: 'Do you offer bulk printing discounts?',
        answer: 'Yes! We offer discounted rates for high-volume printing such as research thesis, company reports, and event booklets.'
      }
    ]
  },
  {
    id: '2',
    slug: 'graphic-design',
    title: 'Graphic Design',
    shortDescription: 'Professional brand identity creation, logo design, marketing flyers, social media banners, and promotional artwork.',
    fullDescription: 'Bring your vision to life with our expert graphic design team at Koobooni. We craft compelling visual identities that resonate with your target audience. From corporate logos, business cards, and letterheads to eye-catching promotional flyers, posters, and social media branding, our designers ensure your brand stands out in Nairobi competitive market.',
    icon: 'Palette',
    image: DESIGN_IMAGE,
    features: [
      'Custom logo design & brand guidelines',
      'Marketing flyers, brochures, and catalogs',
      'Business stationery (letterheads, envelopes, stamps)',
      'Social media ad creatives and banners',
      'Vector illustration and typesetting'
    ],
    benefits: [
      'Stand out with polished, professional visual branding',
      'Designs optimized for both digital viewing and high-quality print',
      'Collaborative revision process to match your exact taste'
    ],
    faqs: [
      {
        question: 'How long does a logo design project take?',
        answer: 'Initial concepts are typically delivered within 2 to 3 business days, with revisions finalized based on your feedback.'
      },
      {
        question: 'What file formats do I receive upon completion?',
        answer: 'You receive all production-ready files including vector (AI, EPS, SVG) and high-resolution raster files (PDF, PNG, JPG).'
      }
    ]
  },
  {
    id: '3',
    slug: 'photocopy-scanning',
    title: 'Photocopying & Scanning',
    shortDescription: 'High-speed document reproduction, high-resolution document scanning, and digital archiving services.',
    fullDescription: 'Need fast duplicates of important documents or digital copies of physical paperwork? Koobooni provides high-capacity photocopying and crystal-clear scanning services. We handle single-page receipts to multi-chapter academic books with precision and care, ensuring all text and graphics are perfectly captured.',
    icon: 'Copy',
    image: PHOTOCOPY_IMAGE,
    features: [
      'High-speed double-sided (duplex) photocopying',
      'Color and black-and-white duplication',
      'High-resolution PDF scanning to email or USB flash drive',
      'Large-format document scanning'
    ],
    benefits: [
      'Quick turnaround even for large document batches',
      'Clean, smudge-free reproductions',
      'Easy digital archiving for paperwork'
    ],
    faqs: [
      {
        question: 'Can you scan directly to my email or phone?',
        answer: 'Yes! We can scan your documents and email them directly to you or transfer them to your USB drive instantly.'
      }
    ]
  },
  {
    id: '4',
    slug: 'lamination-binding',
    title: 'Lamination & Binding',
    shortDescription: 'Protect and professionalize your documents with heavy-duty lamination, spiral binding, hardcover binding, and padding.',
    fullDescription: 'Ensure your certificates, menus, ID cards, and school projects withstand daily wear and tear with our professional lamination services. We also offer multiple binding options including spiral (comb) binding, wire-O binding, hardcover thesis binding, and thermal binding for a polished, presentation-ready finish.',
    icon: 'BookOpen',
    image: LAMINATION_IMAGE,
    features: [
      'Thermal pouch lamination (ID size up to A3)',
      'Spiral and wire-O binding for reports and manuals',
      'Hardcover thesis and dissertation binding with gold foil stamping',
      'Padding for receipt books and invoice pads'
    ],
    benefits: [
      'Waterproof and tamper-proof document protection',
      'Professional presentation for academic and corporate use',
      'Durable construction that lasts for years'
    ],
    faqs: [
      {
        question: 'How long does thesis hardcover binding take?',
        answer: 'Standard hardcover thesis binding can be completed within 1 to 2 hours depending on current workshop volume.'
      }
    ]
  },
  {
    id: '5',
    slug: 'dtf-printing',
    title: 'DTF Printing',
    shortDescription: 'Direct-to-Film (DTF) transfer printing for vivid, full-color, wash-durable designs on dark and light garments.',
    fullDescription: 'Discover our precision Direct-to-Film (DTF) printing solutions at Koobooni. Ideal for intricate logos, photographic artwork, and vibrant full-color garment transfers with soft hand-feel and zero background film. Perfect for custom apparel, hoodies, tote bags, sportswear, and promotional merchandise.',
    icon: 'Scissors',
    image: APPAREL_IMAGE,
    features: [
      'High-definition Direct-to-Film (DTF) full-color transfers',
      'Sharp detail reproduction on both dark and light fabrics',
      'Soft, flexible finish with high wash durability',
      'Ready for single custom prints and bulk corporate orders'
    ],
    benefits: [
      'Crisp edges with no background residue or vinyl border',
      'Resistant to cracking, peeling, and fading over repeated washes',
      'Compatible with cotton, polyester, poly-cotton blends, and canvas'
    ],
    faqs: [
      {
        question: 'What fabrics work best with DTF printing?',
        answer: 'DTF transfers bond cleanly to 100% cotton, polyester, poly-cotton blends, canvas, denim, and activewear.'
      }
    ]
  },
  {
    id: '6',
    slug: 'sublimation-printing',
    title: 'Sublimation Printing',
    shortDescription: 'Custom personalized mugs, water bottles, keychains, ceramic tiles, mousepads, and promotional corporate gifts.',
    fullDescription: 'Sublimation printing infuses vibrant, permanent inks directly into polymer-coated surfaces. At Koobooni, we create stunning personalized mugs, branded promotional water bottles, custom mousepads, phone cases, and corporate gift sets that make lasting impressions for birthdays, weddings, and corporate events.',
    icon: 'Coffee',
    image: SUBLIMATION_IMAGE,
    features: [
      'Custom photo mugs and magic color-changing mugs',
      'Branded stainless steel and aluminum water bottles',
      'Personalized keychains, coasters, and awards',
      'High-definition full-color graphic reproduction'
    ],
    benefits: [
      'Permanent prints that will never peel, crack, or fade',
      'Dishwasher and microwave safe drinkware',
      'Wonderful personalized gifts and corporate giveaways'
    ],
    faqs: [
      {
        question: 'Can I print my own photos or company logo on mugs?',
        answer: 'Yes! You can bring your own photos, artwork, or company logo, and our design team will layout the perfect print.'
      }
    ]
  },
  {
    id: '7',
    slug: 't-shirt-printing',
    title: 'T-Shirt Printing',
    shortDescription: 'Custom branded t-shirts, hoodies, polo shirts, team uniforms, promotional event wear, and corporate workwear.',
    fullDescription: 'Make your team, event, or brand unforgettable with custom t-shirt printing from Koobooni. We offer high-quality cotton and poly-blend apparel combined with premium printing techniques (screen print feel, DTF, and vinyl heat transfer) for crisp logos, slogans, and artwork.',
    icon: 'Shirt',
    image: APPAREL_IMAGE,
    features: [
      'Round neck t-shirts, polo shirts, and cozy hoodies',
      'Corporate staff uniforms and promotional giveaways',
      'Team jerseys for sports tournaments and schools',
      'Event t-shirts for weddings, funerals, and fundraisers'
    ],
    benefits: [
      'Comfortable, breathable fabrics in multiple sizes (S to 3XL)',
      'Long-lasting prints that endure multiple machine washes',
      'Competitive pricing for both single pieces and bulk orders'
    ],
    faqs: [
      {
        question: 'What is the minimum order quantity for custom t-shirts?',
        answer: 'We cater to both single custom pieces and large bulk orders of hundreds of t-shirts with special volume discounts.'
      }
    ]
  },
  {
    id: '8',
    slug: 'cbe-school-homework',
    title: 'CBE School Homework & Learning Materials',
    shortDescription: 'Competency-Based Curriculum (CBC / CBE) learning aids, school homework printing, charts, projects, and activity booklets.',
    fullDescription: 'Supporting education in Nairobi, Koobooni provides specialized printing and production for Competency-Based Education (CBE/CBC) school homework, learning charts, student activity booklets, and project portfolios. We ensure educational resources are colorful, engaging, and precisely aligned with curriculum guidelines.',
    icon: 'GraduationCap',
    image: BINDING_IMAGE,
    features: [
      'CBC / CBE learning aids and student portfolio printing',
      'Educational wall charts and flashcards',
      'Homework booklet binding and duplication',
      'Student project reports and binding'
    ],
    benefits: [
      'Vibrant illustrations that capture children attention',
      'Durable lamination for classroom teaching aids',
      'Affordable rates for parents and schools'
    ],
    faqs: [
      {
        question: 'Do you help parents print CBC school holiday assignments?',
        answer: 'Yes! Parents frequently bring CBC homework files on flash drives or WhatsApp for quick, clean printing and binding.'
      }
    ]
  }
];

export const initialPortfolio: PortfolioItem[] = [
  {
    id: 'p1',
    title: 'Executive Corporate Business Cards',
    category: 'business-cards',
    image: DESIGN_IMAGE,
    description: 'Matte laminated business cards with spot UV gloss finish for a Nairobi-based financial consultancy.',
    date: 'November 2026'
  },
  {
    id: 'p2',
    title: 'Corporate Event Memorial Programme',
    category: 'programmes',
    image: BINDING_IMAGE,
    description: 'A5 folded glossy booklet with saddle-stitch binding for a celebratory church function.',
    date: 'October 2026'
  },
  {
    id: 'p3',
    title: 'Brand Identity & Logo Design',
    category: 'graphic-design',
    image: DESIGN_IMAGE,
    description: 'Complete logo suite, color palette, and stationery design for a modern Nairobi logistics firm.',
    date: 'November 2026'
  },
  {
    id: 'p4',
    title: 'Custom Staff Polo Shirts',
    category: 't-shirts',
    image: APPAREL_IMAGE,
    description: 'Branded royal blue and white polo shirts with crisp chest logo for retail staff in Nairobi.',
    date: 'September 2026'
  },
  {
    id: 'p5',
    title: 'Personalized Sublimation Gift Mugs',
    category: 'sublimation',
    image: SUBLIMATION_IMAGE,
    description: 'Custom full-color photo mugs and insulated water bottles produced for a corporate team appreciation event.',
    date: 'October 2026'
  },
  {
    id: 'p6',
    title: 'Promotional Marketing Brochures',
    category: 'graphic-design',
    image: HERO_STUDIO_IMAGE,
    description: 'A5 double-sided gloss flyers and presentation booklets designed and printed for a grand opening along Jogoo Road.',
    date: 'November 2026'
  }
];

export const initialBlogPosts: BlogPost[] = [
  {
    id: 'b1',
    slug: 'where-to-find-printing-services-in-nairobi',
    title: 'Where to Find Reliable Printing Services in Nairobi: A Complete Guide',
    excerpt: 'Looking for top-quality printing, photocopying, and design services along Jogoo Road? Discover why Koobooni at GHE Plaza is your ideal hub.',
    content: `Finding a dependable printing partner in Nairobi can make all the difference for your business, academic project, or personal event. Whether you need urgent document duplication, striking marketing flyers, or custom apparel, quality and turnaround time matter immensely.

Located conveniently at **GHE Plaza, Shop No. B006, 1st Floor, Jogoo Road (Opposite Shell – Uhuru Market)**, Koobooni has established itself as a premier destination for individuals and corporate clients alike.

### Why Location and Equipment Matter
When printing research reports, thesis papers, or marketing brochures, you want equipment that delivers sharp resolution and true-to-life colors. At Koobooni, we utilize advanced digital printing technology paired with premium paper stocks ranging from 80gsm bond to heavy cardstocks.

### Services Available Under One Roof
Rather than running across town between designers, printers, and binders, Koobooni offers a comprehensive suite of services:
1. **Document Printing & Photocopying:** High-speed monochrome and color reproduction.
2. **Graphic Design:** Professional logo creation and layout design.
3. **Lamination & Binding:** Spiral, wire-O, and hardcover thesis binding.
4. **DTF & Sublimation Printing:** Custom mugs, branded merchandise, and full-color apparel transfers.
5. **T-Shirt Printing:** Staff uniforms and event wear.

Visit us today at GHE Plaza or reach out via WhatsApp at **0113 382 823** for swift quotations and professional assistance!`,
    author: 'Koobooni Editorial Team',
    date: 'November 15, 2026',
    category: 'Printing Guide',
    image: HERO_STUDIO_IMAGE,
    readTime: '4 min read'
  },
  {
    id: 'b2',
    slug: 'how-to-prepare-documents-for-professional-printing',
    title: 'How to Prepare Your Documents for Professional Printing',
    excerpt: 'Avoid formatting errors and color mismatches by following these expert tips before sending your files to Koobooni.',
    content: `Preparing your files correctly ensures your final printed materials look crisp, professional, and exactly as intended. Here is how you can prepare your digital files before visiting Koobooni or submitting them through our online quotation portal.

### 1. Save as PDF
While we accept Word (.docx) and PowerPoint (.pptx) files, saving your final document as a **PDF (Portable Document Format)** locks in fonts, margins, and graphics so they won't shift across different computers.

### 2. Check Your Margins and Bleed
For flyers, business cards, and brochures, ensure important text and images are kept at least 3mm away from the edge (safe zone). If you have background colors that extend to the edge, include a 3mm bleed.

### 3. Image Resolution
Ensure embedded images have a resolution of at least 300 DPI (Dots Per Inch). Low-resolution internet pictures may appear pixelated or blurry when printed in large formats.

Have questions about your file? Contact our team on WhatsApp at **0113 382 823** for guidance!`,
    author: 'Koobooni Design Lead',
    date: 'November 10, 2026',
    category: 'Design Tips',
    image: DESIGN_IMAGE,
    readTime: '3 min read'
  },
  {
    id: 'b3',
    slug: 'custom-t-shirt-printing-nairobi-guide',
    title: 'Custom T-Shirt Printing in Nairobi: Choosing the Right Technique',
    excerpt: 'Explore the differences between screen feel, sublimation, and DTF transfer printing for your team uniforms and event t-shirts.',
    content: `Custom apparel is one of the most effective ways to promote a business, unify a team, or commemorate a special event like a wedding or graduation. At Koobooni, we offer modern apparel printing methods tailored to your exact requirements.

### Understanding Your Options
- **DTF (Direct-to-Film) Printing:** Excellent for full-color logos and intricate designs without background borders. Works great on cotton, polyester, and blends.
- **Sublimation Printing:** Perfect for white or light-colored 100% polyester sports jerseys, offering breathable, permanent prints.
- **Classic Heat Transfer & Vinyl:** Ideal for bold numbers, names, and solid vector text.

Visit our shop at GHE Plaza, Jogoo Road to touch sample fabrics and see live print samples!`,
    author: 'Koobooni Production Team',
    date: 'November 5, 2026',
    category: 'Apparel',
    image: APPAREL_IMAGE,
    readTime: '5 min read'
  }
];

export const initialQuotations: QuotationRequest[] = [];

export const initialEnquiries: Enquiry[] = [];

