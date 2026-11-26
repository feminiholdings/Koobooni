import React, { useState, useEffect, useCallback } from 'react';
import { MotionConfig, AnimatePresence, motion } from 'motion/react';
import { useKoobooniStore } from './hooks/useKoobooniStore';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { WhatsAppWidget } from './components/layout/WhatsAppWidget';
import { MobileBottomNav } from './components/layout/MobileBottomNav';
import { buildRouteJsonLd, getRouteMeta, pathToRoute, routeToPath } from './utils/routes';

import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import { PortfolioPage } from './pages/PortfolioPage';
import { QuotationPage } from './pages/QuotationPage';
import { ContactPage } from './pages/ContactPage';
import { FaqPage } from './pages/FaqPage';
import { BlogPage } from './pages/BlogPage';
import { BlogPostPage } from './pages/BlogPostPage';
import { LocalSeoPage } from './pages/LocalSeoPage';
import { PrivacyPage } from './pages/PrivacyPage';
import { TermsPage } from './pages/TermsPage';
import { AdminDashboard } from './pages/AdminDashboard';

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let tag = document.head.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attr, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

function upsertIconLink(rel: string, href: string) {
  let link = document.head.querySelector(`link[rel="${rel}"]`) as HTMLLinkElement | null;
  if (!link) {
    link = document.createElement('link');
    link.rel = rel;
    document.head.appendChild(link);
  }
  link.href = href;
  if (href.startsWith('data:image/svg') || href.endsWith('.svg')) {
    link.type = 'image/svg+xml';
  } else if (href.endsWith('.jpg') || href.endsWith('.jpeg') || href.startsWith('data:image/jpeg')) {
    link.type = 'image/jpeg';
  } else if (href.endsWith('.ico') || href.startsWith('data:image/x-icon')) {
    link.type = 'image/x-icon';
  } else {
    link.type = 'image/png';
  }
}

export default function App() {
  const [currentRoute, setCurrentRoute] = useState<string>(() =>
    pathToRoute(window.location.pathname, window.location.hash)
  );
  const store = useKoobooniStore();

  const navigate = useCallback((route: string) => {
    const targetPath = routeToPath(route);
    if (window.location.pathname !== targetPath || window.location.hash) {
      window.history.pushState({ route }, '', targetPath);
    }
    setCurrentRoute(route);
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentRoute(pathToRoute(window.location.pathname, window.location.hash));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    const meta = getRouteMeta(currentRoute, store.services, store.blogPosts);
    const origin = window.location.origin;
    const rawLogo = store.config.logoUrl?.trim() || '/assets/koobooni-logo.png';
    const rawOgImage = store.config.ogImageUrl?.trim() || rawLogo;
    const absoluteImage =
      rawOgImage.startsWith('http://') || rawOgImage.startsWith('https://') || rawOgImage.startsWith('data:')
        ? rawOgImage
        : `${origin}${rawOgImage.startsWith('/') ? rawOgImage : `/${rawOgImage}`}`;

    document.title = meta.title;
    upsertMeta('name', 'description', meta.description);
    upsertMeta('name', 'robots', meta.robots);
    upsertMeta('name', 'googlebot', meta.robots);
    upsertMeta('property', 'og:type', meta.ogType);
    upsertMeta('property', 'og:title', meta.title);
    upsertMeta('property', 'og:description', meta.description);
    upsertMeta('property', 'og:image', absoluteImage);
    upsertMeta('name', 'twitter:title', meta.title);
    upsertMeta('name', 'twitter:description', meta.description);
    upsertMeta('name', 'twitter:image', absoluteImage);

    const existingCanonical = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (meta.isIndexable) {
      const canonicalUrl = origin + routeToPath(currentRoute);
      if (existingCanonical) {
        existingCanonical.href = canonicalUrl;
      } else {
        const link = document.createElement('link');
        link.rel = 'canonical';
        link.href = canonicalUrl;
        document.head.appendChild(link);
      }
      upsertMeta('property', 'og:url', canonicalUrl);
    } else if (existingCanonical) {
      existingCanonical.remove();
    }

    const existingLd = document.getElementById('koobooni-dynamic-ldjson');
    const jsonLd = buildRouteJsonLd({
      route: currentRoute,
      origin,
      meta,
      config: store.config,
      services: store.services,
      blogPosts: store.blogPosts,
    });
    if (jsonLd) {
      const script = existingLd || document.createElement('script');
      script.id = 'koobooni-dynamic-ldjson';
      script.setAttribute('type', 'application/ld+json');
      script.textContent = JSON.stringify(jsonLd);
      if (!existingLd) {
        document.head.appendChild(script);
      }
    } else if (existingLd) {
      existingLd.remove();
    }
  }, [currentRoute, store.services, store.blogPosts, store.config]);

  useEffect(() => {
    const customFavicon = store.config.faviconUrl?.trim();
    const hasCustomFavicon = Boolean(customFavicon && customFavicon !== '/assets/koobooni-logo.png');
    const logo = store.config.logoUrl?.trim() || '/assets/koobooni-logo.png';
    upsertIconLink('icon', hasCustomFavicon ? customFavicon! : '/pwa-192x192.png');
    upsertIconLink('apple-touch-icon', hasCustomFavicon ? customFavicon! : '/apple-touch-icon.png');
    const safeCssUrl = logo.replace(/"/g, '%22');
    document.documentElement.style.setProperty('--koobooni-logo-url', `url("${safeCssUrl}")`);
  }, [store.config.faviconUrl, store.config.logoUrl]);

  useEffect(() => {
    const doc = document as Document & {
      webkitFullscreenEnabled?: boolean;
      webkitFullscreenElement?: Element | null;
    };
    const root = document.documentElement as HTMLElement & {
      webkitRequestFullscreen?: () => Promise<void> | void;
    };

    const isStandalone =
      window.matchMedia('(display-mode: fullscreen)').matches ||
      window.matchMedia('(display-mode: standalone)').matches ||
      (window.navigator as Navigator & { standalone?: boolean }).standalone === true;

    if (isStandalone) return;

    let enteredOnce = false;
    let userExited = false;

    const getFullscreenEl = () => document.fullscreenElement || doc.webkitFullscreenElement;
    const canFullscreen = () =>
      Boolean(
        (document.fullscreenEnabled ?? doc.webkitFullscreenEnabled ?? true) &&
          (root.requestFullscreen || root.webkitRequestFullscreen)
      );

    const requestFull = () => {
      if (userExited || getFullscreenEl() || !canFullscreen()) return;
      try {
        const result = root.requestFullscreen
          ? root.requestFullscreen({ navigationUI: 'hide' })
          : root.webkitRequestFullscreen?.();
        if (result && typeof (result as Promise<void>).then === 'function') {
          (result as Promise<void>)
            .then(() => {
              enteredOnce = true;
            })
            .catch(() => {
              // Ignore blocked/disallowed fullscreen requests silently
            });
        }
      } catch {
        // Ignore unsupported environments (e.g. restricted iframes)
      }
    };

    const handleInteraction = (e: Event) => {
      if (userExited || getFullscreenEl()) return;
      const target = e.target as HTMLElement | null;
      if (target && ['INPUT', 'TEXTAREA', 'SELECT', 'OPTION'].includes(target.tagName)) {
        return;
      }
      requestFull();
    };

    const handleFullscreenChange = () => {
      if (getFullscreenEl()) {
        enteredOnce = true;
      } else if (enteredOnce) {
        userExited = true;
      }
    };

    window.addEventListener('click', handleInteraction, { capture: true, passive: true });
    window.addEventListener('keydown', handleInteraction, { capture: true, passive: true });
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    document.addEventListener('webkitfullscreenchange', handleFullscreenChange);

    return () => {
      window.removeEventListener('click', handleInteraction, { capture: true });
      window.removeEventListener('keydown', handleInteraction, { capture: true });
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
      document.removeEventListener('webkitfullscreenchange', handleFullscreenChange);
    };
  }, []);

  const renderPage = () => {
    if (currentRoute === 'home') {
      return (
        <HomePage
          navigate={navigate}
          services={store.services}
          portfolio={store.portfolio}
          config={store.config}
        />
      );
    }
    if (currentRoute === 'about') {
      return <AboutPage navigate={navigate} config={store.config} />;
    }
    if (currentRoute === 'services') {
      return <ServicesPage navigate={navigate} services={store.services} />;
    }
    if (currentRoute.startsWith('service-')) {
      const slug = currentRoute.replace('service-', '');
      return <ServiceDetailPage slug={slug} navigate={navigate} services={store.services} />;
    }
    if (currentRoute === 'portfolio') {
      return <PortfolioPage navigate={navigate} portfolio={store.portfolio} />;
    }
    if (currentRoute === 'request-quotation') {
      return <QuotationPage navigate={navigate} services={store.services} addQuotation={store.addQuotation} />;
    }
    if (currentRoute === 'contact') {
      return <ContactPage navigate={navigate} config={store.config} addEnquiry={store.addEnquiry} />;
    }
    if (currentRoute === 'faq') {
      return <FaqPage navigate={navigate} />;
    }
    if (currentRoute === 'blog') {
      return <BlogPage navigate={navigate} blogPosts={store.blogPosts} />;
    }
    if (currentRoute.startsWith('blog-')) {
      const slug = currentRoute.replace('blog-', '');
      return <BlogPostPage slug={slug} navigate={navigate} blogPosts={store.blogPosts} config={store.config} />;
    }
    if (currentRoute === 'local-seo') {
      return <LocalSeoPage navigate={navigate} config={store.config} />;
    }
    if (currentRoute === 'privacy-policy') {
      return <PrivacyPage navigate={navigate} />;
    }
    if (currentRoute === 'terms-and-conditions') {
      return <TermsPage navigate={navigate} />;
    }
    if (currentRoute === 'admin') {
      return (
        <AdminDashboard
          navigate={navigate}
          config={store.config}
          services={store.services}
          portfolio={store.portfolio}
          blogPosts={store.blogPosts}
          quotations={store.quotations}
          enquiries={store.enquiries}
          clients={store.clients}
          updateQuotationStatus={store.updateQuotationStatus}
          deleteQuotation={store.deleteQuotation}
          updateEnquiryStatus={store.updateEnquiryStatus}
          deleteEnquiry={store.deleteEnquiry}
          updateServiceImage={store.updateServiceImage}
          addPortfolioItem={store.addPortfolioItem}
          updatePortfolioItem={store.updatePortfolioItem}
          deletePortfolioItem={store.deletePortfolioItem}
          addBlogPost={store.addBlogPost}
          updateBlogPost={store.updateBlogPost}
          deleteBlogPost={store.deleteBlogPost}
          updateConfig={store.updateConfig}
          addClient={store.addClient}
          deleteClient={store.deleteClient}
        />
      );
    }

    return (
      <HomePage
        navigate={navigate}
        services={store.services}
        portfolio={store.portfolio}
        config={store.config}
      />
    );
  };

  const isAdminRoute = currentRoute === 'admin';

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-dvh flex flex-col bg-white text-[#18202C] font-sans antialiased selection:bg-[#0098D1] selection:text-white">
        {!isAdminRoute && (
          <Navbar
            currentRoute={currentRoute}
            navigate={navigate}
            config={store.config}
          />
        )}

        <main className={`flex-grow ${!isAdminRoute ? 'pb-16 md:pb-0' : ''}`}>
          <AnimatePresence mode="wait">
            <motion.div
              key={currentRoute}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            >
              {renderPage()}
            </motion.div>
          </AnimatePresence>
        </main>

        {!isAdminRoute && (
          <>
            <WhatsAppWidget />
            <Footer
              navigate={navigate}
              config={store.config}
              services={store.services}
            />
            <MobileBottomNav
              currentRoute={currentRoute}
              navigate={navigate}
            />
          </>
        )}
      </div>
    </MotionConfig>
  );
}
