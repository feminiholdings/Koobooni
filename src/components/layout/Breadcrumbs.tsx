import React from 'react';
import { ChevronRight, Home } from 'lucide-react';
import { routeToPath } from '../../utils/routes';

interface BreadcrumbsProps {
  items: { label: string; route?: string }[];
  navigate: (route: string) => void;
}

export const Breadcrumbs: React.FC<BreadcrumbsProps> = ({ items, navigate }) => {
  const handleNav = (route: string, e: React.MouseEvent) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    navigate(route);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <nav className="hidden md:block bg-[#F4FBFF] border-b border-[#DFF3FC] py-3 px-4 sm:px-6 lg:px-8" aria-label="Breadcrumb">
      <ol className="max-w-7xl mx-auto flex items-center space-x-2 text-xs sm:text-sm text-[#4F5D73]">
        <li>
          <a
            href={routeToPath('home')}
            onClick={(e) => handleNav('home', e)}
            className="flex items-center gap-1.5 hover:text-[#0098D1] transition-colors font-medium whitespace-nowrap shrink-0"
          >
            <Home className="w-3.5 h-3.5 text-[#0098D1]" />
            <span>Home</span>
          </a>
        </li>
        {items.map((item, index) => (
          <li key={index} className="flex items-center space-x-2 min-w-0">
            <ChevronRight className="w-3.5 h-3.5 text-[#94A3B8] shrink-0" />
            {item.route ? (
              <a
                href={routeToPath(item.route)}
                onClick={(e) => handleNav(item.route!, e)}
                className="hover:text-[#0098D1] transition-colors font-medium truncate max-w-[200px]"
              >
                {item.label}
              </a>
            ) : (
              <span className="text-[#18202C] font-semibold truncate max-w-[260px]" aria-current="page">
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
};
