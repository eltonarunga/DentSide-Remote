import { FileText } from 'lucide-react';
import { LegalLayout } from '../components/LegalLayout';

export default function Terms() {
  return (
    <LegalLayout
      title="Terms of Service"
      lastUpdated="April 12, 2026"
      icon={<FileText className="w-7 h-7" />}
    >
      <h2 className="text-xl font-semibold text-on-surface mt-8 mb-3">1. Agreement to Terms</h2>
      <p className="text-on-surface-variant mb-6 leading-relaxed">
        By accessing or using DentSide Remote, you agree to be bound by these Terms of Service and all applicable laws and regulations.
      </p>

      <h2 className="text-xl font-semibold text-on-surface mt-8 mb-3">2. Professional Licensing and Verification</h2>
      <p className="text-on-surface-variant mb-6 leading-relaxed">
        DentSide Remote serves verified dental professionals and licensed clinics. By registering as a practitioner, you warrant that you hold valid, active dental licenses in the jurisdictions you claim and agree to provide accurate documentation for verification.
      </p>

      <h2 className="text-xl font-semibold text-on-surface mt-8 mb-3">3. Platform Services and Gig Matching</h2>
      <p className="text-on-surface-variant mb-6 leading-relaxed">
        DentSide Remote connects dental professionals with remote opportunities across teledentistry, claims review, freelance engagements, and enterprise DSO contracts. Practitioners operate as independent contractors unless stated otherwise by the hiring entity.
      </p>

      <h2 className="text-xl font-semibold text-on-surface mt-8 mb-3">4. HIPAA and Patient Privacy</h2>
      <p className="text-on-surface-variant mb-6 leading-relaxed">
        When engaging in teledentistry or diagnostic review, practitioners and clinics must strictly adhere to HIPAA and applicable regional data-protection standards regarding Protected Health Information (PHI).
      </p>

      <h2 className="text-xl font-semibold text-on-surface mt-8 mb-3">5. Payments and Escrow Settlement</h2>
      <p className="text-on-surface-variant mb-6 leading-relaxed">
        Payouts are routed through supported rails such as Stripe Connect and M-Pesa. Applicable platform fees and escrow release terms are disclosed prior to accepting an engagement.
      </p>

      <h2 className="text-xl font-semibold text-on-surface mt-8 mb-3">6. Limitation of Liability</h2>
      <p className="text-on-surface-variant mb-2 leading-relaxed">
        To the fullest extent permitted by law, DentSide Remote is not liable for indirect or consequential damages arising from platform usage or third-party clinical engagements.
      </p>
    </LegalLayout>
  );
}
