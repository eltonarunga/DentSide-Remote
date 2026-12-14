import React from 'react';
import { Link } from 'react-router-dom';
import { Stethoscope } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { BrandLogo } from './BrandLogo';
import { ThemeToggle } from './ThemeToggle';

export const DEFAULT_AVATAR_URL =
  'https://api.dicebear.com/7.x/avataaars/svg?seed=Felix';

export type PractitionerRoute =
  | 'dashboard'
  | 'opportunities'
  | 'consultations'
  | 'wallet'
  | 'profile'
  | 'verification';

interface PractitionerHeaderProps {
  activeRoute: PractitionerRoute;
  rightActions?: React.ReactNode;
  showAvatar?: boolean;
  maxWidth?: boolean;
}

const NAV_ITEMS: Array<{
  key: PractitionerRoute;
  to: string;
  label: string;
  withIcon?: boolean;
}> = [
  { key: 'dashboard', to: '/dashboard', label: 'Dashboard' },
  { key: 'opportunities', to: '/opportunities', label: 'Gigs' },
  { key: 'consultations', to: '/consultations', label: 'Teledentistry', withIcon: true },
  { key: 'wallet', to: '/wallet', label: 'Wallet' },
  { key: 'profile', to: '/profile-builder', label: 'Qualifications' },
  { key: 'verification', to: '/verification', label: 'Verify License' },
];

export const PractitionerHeader: React.FC<PractitionerHeaderProps> = ({
  activeRoute,
  rightActions,
  showAvatar = true,
  maxWidth = false,
}) => {
  const { profile } = useAuth();

  return (
    <header className="fixed top-0 w-full z-50 bg-background/88 backdrop-blur-xl border-b border-outline-variant">
      <div
        className={`flex justify-between items-center px-6 h-16 w-full ${
          maxWidth ? 'max-w-7xl mx-auto' : ''
        }`}
      >
        <div className="flex items-center gap-4">
          <BrandLogo to="/dashboard" size={30} />
        </div>

        <nav className="hidden md:flex items-center gap-6">
          {NAV_ITEMS.map((item) => {
            const isActive = activeRoute === item.key;
            return (
              <Link
                key={item.key}
                to={item.to}
                className={`text-sm transition-colors whitespace-nowrap flex items-center gap-1 ${
                  isActive
                    ? 'text-[#2563EB] dark:text-blue-400 font-semibold'
                    : 'text-on-surface-variant hover:text-on-surface font-medium'
                }`}
              >
                {item.withIcon && (
                  <Stethoscope className="w-3.5 h-3.5 text-[#2563EB] dark:text-blue-400" />
                )}
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          <ThemeToggle />
          {rightActions}
          {showAvatar && (
            <div className="w-8 h-8 rounded-full bg-surface-container overflow-hidden border border-outline-variant">
              <img
                alt="User avatar"
                className="w-full h-full object-cover"
                src={profile?.photoURL || DEFAULT_AVATAR_URL}
              />
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export const PractitionerMobileNav: React.FC<{ activeRoute: PractitionerRoute }> = ({
  activeRoute,
}) => {
  const items: Array<{
    key: PractitionerRoute;
    to: string;
    label: string;
    icon: string;
  }> = [
    { key: 'dashboard', to: '/dashboard', label: 'Dashboard', icon: 'dashboard' },
    { key: 'opportunities', to: '/opportunities', label: 'Gigs', icon: 'work_outline' },
    { key: 'consultations', to: '/consultations', label: 'Consults', icon: 'medical_services' },
    { key: 'wallet', to: '/wallet', label: 'Wallet', icon: 'account_balance_wallet' },
    {
      key: activeRoute === 'verification' ? 'verification' : 'profile',
      to: activeRoute === 'verification' ? '/verification' : '/profile-builder',
      label: activeRoute === 'verification' ? 'Verify' : 'Profile',
      icon: activeRoute === 'verification' ? 'verified_user' : 'person',
    },
  ];

  return (
    <nav className="md:hidden fixed bottom-0 w-full z-50 bg-background/90 backdrop-blur-xl border-t border-outline-variant flex justify-around items-center px-4 h-16">
      {items.map((item) => {
        const isActive = activeRoute === item.key;
        return (
          <Link
            key={item.to}
            to={item.to}
            className={`flex flex-col items-center justify-center transition-colors ${
              isActive
                ? 'text-[#2563EB] dark:text-blue-400'
                : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            <span className="material-symbols-outlined text-xl">{item.icon}</span>
            <span
              className={`text-[10px] mt-0.5 ${isActive ? 'font-semibold' : 'font-medium'}`}
            >
              {item.label}
            </span>
          </Link>
        );
      })}
    </nav>
  );
};
