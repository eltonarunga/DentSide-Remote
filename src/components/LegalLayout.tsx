import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ThemeToggle } from './ThemeToggle';

interface LegalLayoutProps {
  title: string;
  lastUpdated: string;
  icon: React.ReactNode;
  children: React.ReactNode;
}

export const LegalLayout: React.FC<LegalLayoutProps> = ({
  title,
  lastUpdated,
  icon,
  children,
}) => (
  <div className="min-h-screen bg-background font-body text-on-surface py-12 px-4 sm:px-6 lg:px-8">
    <div className="max-w-3xl mx-auto bg-surface-container-lowest p-8 md:p-12 rounded-2xl border border-outline-variant">
      <div className="flex items-center justify-between mb-8">
        <Link
          to="/"
          className="inline-flex items-center text-[#2563EB] dark:text-blue-400 hover:underline font-medium transition-colors"
        >
          <ArrowLeft className="w-4 h-4 mr-2" /> Back to Home
        </Link>
        <ThemeToggle />
      </div>

      <div className="flex items-center gap-3 mb-8">
        <div className="bg-primary-fixed p-3 rounded-xl text-[#2563EB] dark:text-blue-400">
          {icon}
        </div>
        <h1 className="text-3xl font-bold font-headline text-on-surface tracking-tight">
          {title}
        </h1>
      </div>

      <div className="max-w-none">
        <p className="text-on-surface-variant text-sm mb-8">Last updated: {lastUpdated}</p>
        {children}
      </div>
    </div>
  </div>
);
