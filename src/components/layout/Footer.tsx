'use client';

import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Mail, Phone, MapPin, Github, Linkedin, Twitter } from 'lucide-react';
import Image from 'next/image';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_FOOTER = {
  logoUrl:
    'https://pub-60de11c8c43b49ea9bd786eb6273aa91.r2.dev/761ffc4e9011e790b133ef7829fbf10d.svg',
  logoAlt: 'Company Logo',
  companyDescription:
    'Streamlined technology solutions that simplify your digital experience and drive results.',

  // Company Links
  companyTitle: 'Company',
  companyLinks: [
    { label: 'About Us', href: '/about' },
    { label: 'Services', href: '/services' },
    { label: 'Careers', href: '/careers' },
  ],

  // Resources Links
  resourcesTitle: 'Resources',
  resourcesLinks: [
    { label: 'Documentation', href: '/docs' },
    { label: 'Support', href: '/support' },
    { label: 'Blog', href: '/blog' },
  ],

  // Legal Links
  legalTitle: 'Legal',
  legalLinks: [
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Terms of Service', href: '/terms' },
  ],

  // Contact Information
  contactTitle: 'Contact',
  email: 'hello@testsite.com',
  phone: '+1 (555) 123-4567',
  address: '123 Tech Street, Digital City, DC 12345',

  // Social Media
  socialTitle: 'Follow Us',
  socialLinks: [
    { platform: 'GitHub', href: 'https://github.com', icon: 'github' },
    { platform: 'LinkedIn', href: 'https://linkedin.com', icon: 'linkedin' },
    { platform: 'Twitter', href: 'https://twitter.com', icon: 'twitter' },
  ],

  // Copyright
  copyrightText: '© 2024 Test Site. All rights reserved.',

  // Newsletter
  newsletterTitle: 'Stay Updated',
  newsletterDescription: 'Get the latest updates on our streamlined solutions.',
  newsletterPlaceholder: 'Enter your email',
  newsletterButtonText: 'Subscribe',
} as const;

type FooterProps = Partial<typeof DEFAULT_FOOTER>;

export default function Footer(props: FooterProps) {
  const config = { ...DEFAULT_FOOTER, ...props };
  const navigate = useSmartNavigation();

  const handleLinkClick = (href: string) => {
    navigate(href);
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Newsletter subscription logic would go here
  };

  const renderSocialIcon = (iconType: string) => {
    switch (iconType) {
      case 'github':
        return <Github className="h-5 w-5" />;
      case 'linkedin':
        return <Linkedin className="h-5 w-5" />;
      case 'twitter':
        return <Twitter className="h-5 w-5" />;
      default:
        return null;
    }
  };

  return (
    <footer id="footer" className="bg-muted text-muted-foreground">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="py-12 lg:py-16">
          <div className="grid gap-8 lg:grid-cols-5">
            {/* Company Info */}
            <div className="lg:col-span-2">
              <div className="mb-6">
                <Image
                  src={config.logoUrl}
                  alt={config.logoAlt}
                  width={120}
                  height={32}
                  className="h-8 md:h-10 w-auto object-contain"
                  data-editable-src="logoUrl"
                />
              </div>
              <p className="text-sm leading-relaxed mb-6 max-w-md">
                <span data-editable="companyDescription">{config.companyDescription}</span>
              </p>

              {/* Newsletter Signup */}
              <div className="space-y-4">
                <h3 className="font-semibold text-foreground">
                  <span data-editable="newsletterTitle">{config.newsletterTitle}</span>
                </h3>
                <p className="text-sm">
                  <span data-editable="newsletterDescription">{config.newsletterDescription}</span>
                </p>
                <form
                  onSubmit={handleNewsletterSubmit}
                  className="flex gap-2"
                  data-form-id="69581b5f7b242d400b8f85b7"
                >
                  <input
                    type="email"
                    placeholder={config.newsletterPlaceholder}
                    className="flex-1 px-3 py-2 text-sm bg-background border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-ring"
                    data-editable="newsletterPlaceholder"
                  />
                  <Button
                    type="submit"
                    size="sm"
                    className="bg-primary text-primary-foreground hover:bg-primary/90"
                  >
                    <span data-editable="newsletterButtonText">{config.newsletterButtonText}</span>
                  </Button>
                </form>
              </div>
            </div>

            {/* Company Links */}
            <div>
              <h3 className="font-semibold text-foreground mb-4">
                <span data-editable="companyTitle">{config.companyTitle}</span>
              </h3>
              <ul className="space-y-3">
                {config.companyLinks.map((link, idx) => (
                  <li key={idx}>
                    <button
                      onClick={() => handleLinkClick(link.href)}
                      className="text-sm hover:text-foreground transition-colors"
                      data-editable-href={`companyLinks[${idx}].href`}
                      data-href={link.href}
                    >
                      <span data-editable={`companyLinks[${idx}].label`}>{link.label}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Resources Links */}
            <div>
              <h3 className="font-semibold text-foreground mb-4">
                <span data-editable="resourcesTitle">{config.resourcesTitle}</span>
              </h3>
              <ul className="space-y-3">
                {config.resourcesLinks.map((link, idx) => (
                  <li key={idx}>
                    <button
                      onClick={() => handleLinkClick(link.href)}
                      className="text-sm hover:text-foreground transition-colors"
                      data-editable-href={`resourcesLinks[${idx}].href`}
                      data-href={link.href}
                    >
                      <span data-editable={`resourcesLinks[${idx}].label`}>{link.label}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact & Legal */}
            <div>
              <h3 className="font-semibold text-foreground mb-4">
                <span data-editable="contactTitle">{config.contactTitle}</span>
              </h3>
              <div className="space-y-3 mb-6">
                <div className="flex items-center gap-2 text-sm">
                  <Mail className="h-4 w-4" />
                  <span data-editable="email">{config.email}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Phone className="h-4 w-4" />
                  <span data-editable="phone">{config.phone}</span>
                </div>
                <div className="flex items-start gap-2 text-sm">
                  <MapPin className="h-4 w-4 mt-0.5" />
                  <span data-editable="address">{config.address}</span>
                </div>
              </div>

              <h4 className="font-semibold text-foreground mb-3">
                <span data-editable="legalTitle">{config.legalTitle}</span>
              </h4>
              <ul className="space-y-2">
                {config.legalLinks.map((link, idx) => (
                  <li key={idx}>
                    <button
                      onClick={() => handleLinkClick(link.href)}
                      className="text-sm hover:text-foreground transition-colors"
                      data-editable-href={`legalLinks[${idx}].href`}
                      data-href={link.href}
                    >
                      <span data-editable={`legalLinks[${idx}].label`}>{link.label}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <Separator className="bg-border" />

        {/* Bottom Footer */}
        <div className="py-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm">
            <span data-editable="copyrightText">{config.copyrightText}</span>
          </p>

          {/* Social Links */}
          <div className="flex items-center gap-4">
            <span className="text-sm font-medium text-foreground">
              <span data-editable="socialTitle">{config.socialTitle}</span>
            </span>
            <div className="flex gap-3">
              {config.socialLinks.map((social, idx) => (
                <button
                  key={idx}
                  onClick={() => handleLinkClick(social.href)}
                  className="p-2 hover:bg-accent hover:text-accent-foreground rounded-md transition-colors"
                  aria-label={social.platform}
                  data-editable-href={`socialLinks[${idx}].href`}
                  data-href={social.href}
                >
                  {renderSocialIcon(social.icon)}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
