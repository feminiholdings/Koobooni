import { BlogPost, BusinessConfig, ServiceItem } from '../types';

export interface RouteMeta {
  title: string;
  description: string;
  robots: string;
  isIndexable: boolean;
  ogType: 'website' | 'article';
  image?: string;
}

const DEFAULT_TITLE = 'Koobooni | Printing, Graphic Design & Branding Studio Nairobi';
const DEFAULT_DESCRIPTION =
  'Order crisp digital printing, graphic design, DTF T-shirts, thesis binding, photocopying & sublimation at Koobooni, GHE Plaza, Jogoo Road, Nairobi.';

const ROUTE_TO_PATH: Record<string, string> = {
  home: '/',
  about: '/about',
  services: '/services',
  portfolio: '/portfolio',
  'request-quotation': '/request-quotation',
  contact: '/contact',
  faq: '/faq',
  blog: '/blog',
  'local-seo': '/nairobi-printing-hub',
  'privacy-policy': '/privacy-policy',
  'terms-and-conditions': '/terms-and-conditions',
  admin: '/admin',
};

const PATH_TO_ROUTE: Record<string, string> = Object.fromEntries(
  Object.entries(ROUTE_TO_PATH).map(([route, path]) => [path, route])
);

export function routeToPath(route: string): string {
  if (ROUTE_TO_PATH[route]) {
    return ROUTE_TO_PATH[route];
  }
  if (route.startsWith('service-')) {
    const slug = route.slice('service-'.length);
    return `/services/${slug}`;
  }
  if (route.startsWith('blog-')) {
    const slug = route.slice('blog-'.length);
    return `/blog/${slug}`;
  }
  return '/';
}

export function pathToRoute(pathname: string, hash = ''): string {
  if (hash === '#admin') {
    return 'admin';
  }

  const normalized = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname || '/';

  if (PATH_TO_ROUTE[normalized]) {
    return PATH_TO_ROUTE[normalized];
  }

  if (normalized.startsWith('/services/')) {
    const slug = normalized.slice('/services/'.length);
    if (slug) return `service-${slug}`;
  }

  if (normalized.startsWith('/blog/')) {
    const slug = normalized.slice('/blog/'.length);
    if (slug) return `blog-${slug}`;
  }

  return 'home';
}

export function getRouteMeta(
  route: string,
  services: ServiceItem[] = [],
  blogPosts: BlogPost[] = []
): RouteMeta {
  if (route === 'admin') {
    return {
      title: 'Koobooni Studio Portal',
      description: 'Internal studio management portal.',
      robots: 'noindex, nofollow, noarchive, nosnippet',
      isIndexable: false,
      ogType: 'website',
    };
  }

  const map: Record<string, { title: string; description: string }> = {
    home: {
      title: DEFAULT_TITLE,
      description: DEFAULT_DESCRIPTION,
    },
    about: {
      title: 'About Koobooni | Creative & Printing Studio Nairobi',
      description:
        'Discover Koobooni at GHE Plaza, Jogoo Road — Nairobi’s African-owned studio for digital printing, graphic design, DTF apparel branding, and binding.',
    },
    services: {
      title: 'Printing, Design & Branding Services | Koobooni Nairobi',
      description:
        'Explore commercial printing, graphic design, DTF apparel transfers, sublimation gifts, photocopy, scanning, lamination & thesis binding in Nairobi.',
    },
    portfolio: {
      title: 'Completed Print & Apparel Portfolio | Koobooni Nairobi',
      description:
        'Browse completed business cards, custom polo shirts, sublimation mugs, event programmes, and branding produced along Jogoo Road, Nairobi.',
    },
    'request-quotation': {
      title: 'Request a Print Quote Online | Koobooni Nairobi',
      description:
        'Upload your artwork and get a fast, tailored price quote for printing, DTF T-shirts, binding, or graphic design from Koobooni in Nairobi.',
    },
    contact: {
      title: 'Contact & Visit Us | Koobooni GHE Plaza Jogoo Road',
      description:
        'Visit Koobooni at GHE Plaza, Shop No. B006, 1st Floor, Jogoo Road, Opposite Shell – Uhuru Market, or call and WhatsApp 0113 382 823.',
    },
    faq: {
      title: 'Printing & Turnaround FAQs | Koobooni Nairobi',
      description:
        'Quick answers on turnaround times, PDF file prep, hardcover thesis binding, DTF T-shirt printing, and bulk order discounts in Nairobi.',
    },
    blog: {
      title: 'Printing & Design Resource Centre | Koobooni Nairobi',
      description:
        'Practical guides on preparing print-ready PDFs, choosing DTF vs sublimation apparel printing, and reliable printing services in Nairobi.',
    },
    'local-seo': {
      title: 'Printing Services Jogoo Road & Uhuru Market | Koobooni',
      description:
        'Fast printing, photocopying, graphic design, thesis binding & custom T-shirts near Jogoo Road, Makadara, Buruburu, and Nairobi CBD.',
    },
    'privacy-policy': {
      title: 'Privacy Policy | Koobooni Nairobi',
      description:
        'How Koobooni handles quotation requests, uploaded artwork files, and customer contact information securely in Nairobi.',
    },
    'terms-and-conditions': {
      title: 'Terms & Conditions | Koobooni Nairobi',
      description:
        'Service terms, artwork proofing, payment options, and turnaround guidelines for Koobooni Printing & Creative Studio.',
    },
  };

  if (map[route]) {
    return {
      ...map[route],
      robots: 'index, follow, max-image-preview:large, max-snippet:-1',
      isIndexable: true,
      ogType: 'website',
    };
  }

  if (route.startsWith('service-')) {
    const slug = route.slice('service-'.length);
    const service = services.find((s) => s.slug === slug);
    const label =
      service?.title ||
      slug
        .split('-')
        .map((part) => (part === 'dtf' || part === 'cbe' ? part.toUpperCase() : part.charAt(0).toUpperCase() + part.slice(1)))
        .join(' ');
    return {
      title: `${label} in Nairobi | Koobooni`,
      description:
        service?.shortDescription ||
        `Professional ${label.toLowerCase()} services in Nairobi at Koobooni, GHE Plaza, Jogoo Road. Fast turnaround and sharp print finish.`,
      robots: 'index, follow, max-image-preview:large, max-snippet:-1',
      isIndexable: true,
      ogType: 'website',
      image: service?.image,
    };
  }

  if (route.startsWith('blog-')) {
    const slug = route.slice('blog-'.length);
    const post = blogPosts.find((b) => b.slug === slug);
    const label =
      post?.title ||
      slug
        .split('-')
        .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
        .join(' ');
    return {
      title: `${label} | Koobooni Guide`,
      description: post?.excerpt || DEFAULT_DESCRIPTION,
      robots: 'index, follow, max-image-preview:large, max-snippet:-1',
      isIndexable: true,
      ogType: 'article',
      image: post?.image,
    };
  }

  return {
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    robots: 'index, follow, max-image-preview:large, max-snippet:-1',
    isIndexable: true,
    ogType: 'website',
  };
}

function toAbsoluteUrl(origin: string, pathOrUrl?: string): string {
  if (!pathOrUrl || pathOrUrl.startsWith('data:')) {
    return `${origin}/assets/koobooni-logo.png`;
  }
  if (pathOrUrl.startsWith('http://') || pathOrUrl.startsWith('https://')) {
    return pathOrUrl;
  }
  return `${origin}${pathOrUrl.startsWith('/') ? pathOrUrl : `/${pathOrUrl}`}`;
}

export function buildRouteJsonLd(params: {
  route: string;
  origin: string;
  meta: RouteMeta;
  config: BusinessConfig;
  services: ServiceItem[];
  blogPosts: BlogPost[];
}): Record<string, unknown> | null {
  const { route, origin, meta, config, services, blogPosts } = params;
  if (!meta.isIndexable) return null;

  const pageUrl = `${origin}${routeToPath(route)}`;
  const graph: Record<string, unknown>[] = [];

  // 1. BreadcrumbList
  const breadcrumbs: { name: string; item: string }[] = [{ name: 'Home', item: `${origin}/` }];
  if (route.startsWith('service-')) {
    const slug = route.slice('service-'.length);
    const service = services.find((s) => s.slug === slug);
    breadcrumbs.push({ name: 'Our Services', item: `${origin}/services` });
    breadcrumbs.push({ name: service?.title || meta.title, item: pageUrl });
  } else if (route.startsWith('blog-')) {
    const slug = route.slice('blog-'.length);
    const post = blogPosts.find((b) => b.slug === slug);
    breadcrumbs.push({ name: 'Resource Centre', item: `${origin}/blog` });
    breadcrumbs.push({ name: post?.title || meta.title, item: pageUrl });
  } else if (route !== 'home') {
    breadcrumbs.push({ name: meta.title.split(' | ')[0], item: pageUrl });
  }

  graph.push({
    '@type': 'BreadcrumbList',
    itemListElement: breadcrumbs.map((crumb, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: crumb.name,
      item: crumb.item,
    })),
  });

  // 2. WebPage
  const pageType =
    route === 'about'
      ? 'AboutPage'
      : route === 'contact'
      ? 'ContactPage'
      : route === 'services' || route === 'portfolio' || route === 'blog'
      ? 'CollectionPage'
      : 'WebPage';

  graph.push({
    '@type': pageType,
    '@id': `${pageUrl}#webpage`,
    url: pageUrl,
    name: meta.title,
    description: meta.description,
    inLanguage: 'en-KE',
    isPartOf: { '@id': `${origin}/#website` },
  });

  // 3. Service + Service FAQs
  if (route.startsWith('service-')) {
    const slug = route.slice('service-'.length);
    const service = services.find((s) => s.slug === slug);
    if (service) {
      graph.push({
        '@type': 'Service',
        name: service.title,
        description: service.fullDescription,
        serviceType: service.title,
        url: pageUrl,
        image: toAbsoluteUrl(origin, service.image),
        provider: {
          '@type': 'LocalBusiness',
          name: config.name || 'Koobooni',
          telephone: config.whatsapp || '+254113382823',
          address: {
            '@type': 'PostalAddress',
            streetAddress: `${config.location}, ${config.street}`,
            addressLocality: 'Nairobi',
            addressCountry: 'KE',
          },
        },
        areaServed: ['Nairobi', 'Jogoo Road', 'Uhuru Market', 'Makadara', 'Kenya'],
      });

      if (service.faqs && service.faqs.length > 0) {
        graph.push({
          '@type': 'FAQPage',
          mainEntity: service.faqs.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: faq.answer,
            },
          })),
        });
      }
    }
  }

  // 4. Dedicated FAQ Page
  if (route === 'faq') {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'Where is Koobooni located?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: `${config.location}, ${config.street}, Nairobi (${config.landmark}).`,
          },
        },
        {
          '@type': 'Question',
          name: 'What are your telephone and WhatsApp contact numbers?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: `You can reach Koobooni by phone or WhatsApp at ${config.phone}.`,
          },
        },
        {
          '@type': 'Question',
          name: 'What file formats do you accept for printing?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'We accept PDF, Microsoft Word (.docx), PowerPoint (.pptx), and image files (JPEG, PNG). PDF is recommended to preserve formatting.',
          },
        },
        {
          '@type': 'Question',
          name: 'Do you offer hardcover thesis and dissertation binding?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes, we offer professional hardcover thesis binding with gold foil stamping as well as spiral and wire-O binding.',
          },
        },
      ],
    });
  }

  // 5. Blog Article
  if (route.startsWith('blog-')) {
    const slug = route.slice('blog-'.length);
    const post = blogPosts.find((b) => b.slug === slug);
    if (post) {
      graph.push({
        '@type': 'BlogPosting',
        headline: post.title,
        description: post.excerpt,
        image: toAbsoluteUrl(origin, post.image),
        author: {
          '@type': 'Organization',
          name: post.author || config.name || 'Koobooni',
        },
        publisher: {
          '@type': 'Organization',
          name: config.name || 'Koobooni',
          logo: {
            '@type': 'ImageObject',
            url: toAbsoluteUrl(origin, config.logoUrl),
          },
        },
        mainEntityOfPage: pageUrl,
      });
    }
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}
