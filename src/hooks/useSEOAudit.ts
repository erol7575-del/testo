import { useState, useCallback } from 'react';
import type { SEOResult, SEOCategory, SEOCheck, AuditHistory } from '@/types/seo';

const generateId = () => Math.random().toString(36).substring(2, 9);

const simulateSEOAudit = (url: string): SEOResult => {
  const now = new Date().toISOString();
  
  // Common SEO Issues
  const commonSEOIssues: SEOCheck[] = [
    {
      id: generateId(),
      name: 'Meta Title Test',
      description: 'Checks if the webpage has a title tag',
      status: Math.random() > 0.2 ? 'passed' : 'failed',
      message: 'This webpage is using a title tag.',
      details: 'Text: Example Title\nLength: 44 characters',
      recommendation: 'Keep title length between 50-60 characters for optimal display.'
    },
    {
      id: generateId(),
      name: 'Meta Description Test',
      description: 'Checks if the webpage has a meta description',
      status: Math.random() > 0.15 ? 'passed' : 'failed',
      message: 'This webpage is using a meta description tag.',
      details: 'Length: 159 characters',
      recommendation: 'Keep meta description between 150-160 characters.'
    },
    {
      id: generateId(),
      name: 'Google Search Preview',
      description: 'Preview how the site appears in Google search results',
      status: 'passed',
      message: 'Search preview is available for both desktop and mobile.',
    },
    {
      id: generateId(),
      name: 'Social Media Meta Tags',
      description: 'Checks for Open Graph and Twitter Card meta tags',
      status: Math.random() > 0.3 ? 'passed' : 'warning',
      message: 'Open Graph meta tags are present.',
      recommendation: 'Ensure og:image is at least 1200x630 pixels.'
    },
    {
      id: generateId(),
      name: 'Heading Tags Test',
      description: 'Checks for proper H1-H6 heading structure',
      status: Math.random() > 0.2 ? 'passed' : 'failed',
      message: 'This webpage contains heading tags.',
      details: 'H1 tags: 1\nH2 tags: 3',
      recommendation: 'Use only one H1 tag per page.'
    },
    {
      id: generateId(),
      name: 'Robots.txt Test',
      description: 'Checks if robots.txt file exists',
      status: Math.random() > 0.1 ? 'passed' : 'failed',
      message: 'Your site uses a robots.txt file.',
      recommendation: 'Ensure important pages are not disallowed.'
    },
    {
      id: generateId(),
      name: 'Sitemap Test',
      description: 'Checks if XML sitemap exists',
      status: Math.random() > 0.15 ? 'passed' : 'failed',
      message: 'This website has a sitemap file.',
      recommendation: 'Submit your sitemap to Google Search Console.'
    },
    {
      id: generateId(),
      name: 'Image Alt Test',
      description: 'Checks if images have alt attributes',
      status: Math.random() > 0.25 ? 'passed' : 'warning',
      message: 'All img tags have the required alt attribute.',
      recommendation: 'Use descriptive alt text for better accessibility.'
    },
    {
      id: generateId(),
      name: 'Keywords Usage Test',
      description: 'Analyzes keyword distribution across HTML tags',
      status: 'passed',
      message: 'Keywords are distributed well across important HTML tags.',
    },
    {
      id: generateId(),
      name: 'Deprecated HTML Tags',
      description: 'Checks for deprecated HTML tags',
      status: 'passed',
      message: 'This webpage does not use deprecated HTML tags.',
    }
  ];

  // Speed Optimizations
  const speedOptimizations: SEOCheck[] = [
    {
      id: generateId(),
      name: 'HTML Page Size Test',
      description: 'Checks if HTML page size is optimized',
      status: 'passed',
      message: 'HTML size is under the average of 33 KB.',
      details: 'Size: 6.11 KB',
    },
    {
      id: generateId(),
      name: 'DOM Size Test',
      description: 'Checks the number of DOM elements',
      status: 'passed',
      message: 'DOM has fewer than 1,500 nodes.',
      details: 'DOM nodes: 397',
    },
    {
      id: generateId(),
      name: 'HTML Compression/GZIP',
      description: 'Checks if GZIP compression is enabled',
      status: 'passed',
      message: 'Webpage is successfully compressed using gzip.',
      details: 'Compressed from 32.09 KB to 6.11 KB (81% savings)',
    },
    {
      id: generateId(),
      name: 'Site Loading Speed',
      description: 'Measures page loading time',
      status: Math.random() > 0.3 ? 'passed' : 'warning',
      message: 'Loading time is under 5 seconds.',
      details: 'Loading time: 3.08 seconds',
      recommendation: 'Aim for under 2.5 seconds for better user experience.'
    },
    {
      id: generateId(),
      name: 'Page Objects Test',
      description: 'Checks number of HTTP requests',
      status: Math.random() > 0.4 ? 'passed' : 'warning',
      message: 'More than 20 HTTP requests detected.',
      details: 'Total requests: 61',
      recommendation: 'Reduce HTTP requests by combining files and using sprites.'
    },
    {
      id: generateId(),
      name: 'CDN Usage Test',
      description: 'Checks if CDN is used for static assets',
      status: Math.random() > 0.5 ? 'passed' : 'failed',
      message: 'Not all resources are served from CDNs.',
      recommendation: 'Use a CDN for faster global content delivery.'
    },
    {
      id: generateId(),
      name: 'Modern Image Format',
      description: 'Checks for WebP/AVIF image formats',
      status: Math.random() > 0.6 ? 'passed' : 'failed',
      message: 'Images are not in modern format.',
      recommendation: 'Convert images to WebP format for better compression.'
    },
    {
      id: generateId(),
      name: 'Image Caching',
      description: 'Checks cache headers for images',
      status: Math.random() > 0.5 ? 'passed' : 'failed',
      message: 'Cache headers not set for images.',
      recommendation: 'Add Expires headers for better caching.'
    },
    {
      id: generateId(),
      name: 'JavaScript Caching',
      description: 'Checks cache headers for JS files',
      status: Math.random() > 0.5 ? 'passed' : 'failed',
      message: 'Cache headers not set for JavaScript.',
      recommendation: 'Add cache headers to speed up returning visits.'
    },
    {
      id: generateId(),
      name: 'CSS Caching',
      description: 'Checks cache headers for CSS files',
      status: Math.random() > 0.5 ? 'passed' : 'failed',
      message: 'Cache headers not set for CSS.',
      recommendation: 'Add cache headers for CSS resources.'
    },
    {
      id: generateId(),
      name: 'JavaScript Minification',
      description: 'Checks if JS files are minified',
      status: Math.random() > 0.4 ? 'passed' : 'failed',
      message: 'Some JavaScript files are not minified.',
      recommendation: 'Minify all JavaScript files to reduce size.'
    },
    {
      id: generateId(),
      name: 'CSS Minification',
      description: 'Checks if CSS files are minified',
      status: Math.random() > 0.3 ? 'passed' : 'warning',
      message: 'All CSS resources are minified.',
    },
    {
      id: generateId(),
      name: 'Render Blocking Resources',
      description: 'Checks for render-blocking JS/CSS',
      status: Math.random() > 0.5 ? 'passed' : 'failed',
      message: 'Render-blocking resources detected.',
      recommendation: 'Eliminate render-blocking resources for faster loading.'
    },
    {
      id: generateId(),
      name: 'Largest Contentful Paint',
      description: 'Measures LCP performance metric',
      status: Math.random() > 0.3 ? 'passed' : 'warning',
      message: 'LCP duration is within acceptable range.',
      details: 'LCP: 1.62 seconds',
      recommendation: 'Aim for LCP under 2.5 seconds.'
    },
    {
      id: generateId(),
      name: 'Cumulative Layout Shift',
      description: 'Measures CLS performance metric',
      status: 'passed',
      message: 'CLS score is within acceptable range.',
      details: 'CLS: 0.0002',
    }
  ];

  // Server and Security
  const serverSecurity: SEOCheck[] = [
    {
      id: generateId(),
      name: 'URL Canonicalization',
      description: 'Checks www vs non-www redirect',
      status: Math.random() > 0.4 ? 'passed' : 'failed',
      message: 'www and non-www versions should resolve to the same URL.',
      recommendation: 'Set up 301 redirects to your preferred version.'
    },
    {
      id: generateId(),
      name: 'SSL/HTTPS Test',
      description: 'Checks HTTPS implementation',
      status: Math.random() > 0.1 ? 'passed' : 'failed',
      message: 'Website is successfully using HTTPS.',
      details: 'Certificate is valid and trusted.',
    },
    {
      id: generateId(),
      name: 'Mixed Content Test',
      description: 'Checks for HTTP content on HTTPS page',
      status: 'passed',
      message: 'No mixed content detected.',
    },
    {
      id: generateId(),
      name: 'HTTP/2 Test',
      description: 'Checks if HTTP/2 protocol is used',
      status: Math.random() > 0.3 ? 'passed' : 'warning',
      message: 'Webpage is using HTTP/2 protocol.',
    },
    {
      id: generateId(),
      name: 'Plaintext Emails',
      description: 'Checks for email addresses in plaintext',
      status: 'passed',
      message: 'No plaintext email addresses found.',
    },
    {
      id: generateId(),
      name: 'Unsafe Cross-Origin Links',
      description: 'Checks for unsafe target="_blank" links',
      status: 'passed',
      message: 'No unsafe cross-origin links detected.',
    },
    {
      id: generateId(),
      name: 'HSTS Header',
      description: 'Checks for Strict-Transport-Security header',
      status: Math.random() > 0.5 ? 'passed' : 'warning',
      message: 'Consider adding HSTS header.',
      recommendation: 'Add Strict-Transport-Security header for enhanced security.'
    }
  ];

  // Mobile Usability
  const mobileUsability: SEOCheck[] = [
    {
      id: generateId(),
      name: 'Meta Viewport Test',
      description: 'Checks for viewport meta tag',
      status: Math.random() > 0.1 ? 'passed' : 'failed',
      message: 'Webpage is using a viewport meta tag.',
      details: 'content="width=device-width, initial-scale=1"',
    },
    {
      id: generateId(),
      name: 'Media Query Responsive',
      description: 'Checks for CSS media queries',
      status: Math.random() > 0.15 ? 'passed' : 'failed',
      message: 'Webpage is using CSS media queries.',
    },
    {
      id: generateId(),
      name: 'Responsive Images',
      description: 'Checks if images are properly sized',
      status: Math.random() > 0.3 ? 'passed' : 'warning',
      message: 'Some images may not be properly sized.',
      recommendation: 'Use responsive images with srcset attribute.'
    },
    {
      id: generateId(),
      name: 'Touch Target Size',
      description: 'Checks if touch targets are large enough',
      status: Math.random() > 0.2 ? 'passed' : 'warning',
      message: 'Touch targets are appropriately sized.',
      recommendation: 'Ensure touch targets are at least 48x48 pixels.'
    },
    {
      id: generateId(),
      name: 'Font Size Readability',
      description: 'Checks if font sizes are readable on mobile',
      status: Math.random() > 0.15 ? 'passed' : 'warning',
      message: 'Font sizes are readable on mobile devices.',
      recommendation: 'Use base font size of at least 16px.'
    }
  ];

  // Advanced SEO
  const advancedSEO: SEOCheck[] = [
    {
      id: generateId(),
      name: 'Structured Data Test',
      description: 'Checks for schema.org markup',
      status: Math.random() > 0.3 ? 'passed' : 'warning',
      message: 'Webpage is using structured data.',
      recommendation: 'Add more structured data types for rich snippets.'
    },
    {
      id: generateId(),
      name: 'Custom 404 Page',
      description: 'Checks for custom 404 error page',
      status: Math.random() > 0.4 ? 'passed' : 'failed',
      message: 'Custom 404 error page not detected.',
      recommendation: 'Create a custom 404 page with helpful links.'
    },
    {
      id: generateId(),
      name: 'Noindex Tag Test',
      description: 'Checks for noindex meta tag',
      status: 'passed',
      message: 'Page does not use noindex tag - can be indexed.',
    },
    {
      id: generateId(),
      name: 'Canonical Tag Test',
      description: 'Checks for canonical link tag',
      status: Math.random() > 0.3 ? 'passed' : 'warning',
      message: 'Canonical tag implementation checked.',
      recommendation: 'Add canonical tags to prevent duplicate content issues.'
    },
    {
      id: generateId(),
      name: 'Nofollow Tag Test',
      description: 'Checks for nofollow meta tag',
      status: 'passed',
      message: 'Page does not use nofollow - links will be crawled.',
    },
    {
      id: generateId(),
      name: 'Disallow Directive',
      description: 'Checks robots.txt disallow rules',
      status: 'passed',
      message: 'No disallow directive affecting this page.',
    },
    {
      id: generateId(),
      name: 'Meta Refresh Test',
      description: 'Checks for meta refresh redirects',
      status: 'passed',
      message: 'No meta refresh tag detected.',
    },
    {
      id: generateId(),
      name: 'SPF Records',
      description: 'Checks for SPF DNS record',
      status: Math.random() > 0.2 ? 'passed' : 'warning',
      message: 'SPF record is configured.',
      recommendation: 'Ensure SPF record includes all email servers.'
    },
    {
      id: generateId(),
      name: 'Backlinks Test',
      description: 'Analyzes backlink profile',
      status: Math.random() > 0.5 ? 'passed' : 'warning',
      message: 'Backlink profile analyzed.',
      details: 'Backlinks: 173\nReferring domains: 106',
      recommendation: 'Build quality backlinks from relevant websites.'
    }
  ];

  const categories: SEOCategory[] = [
    {
      id: 'common-seo',
      name: 'Common SEO Issues',
      icon: 'Search',
      checks: commonSEOIssues,
      passedCount: commonSEOIssues.filter(c => c.status === 'passed').length,
      failedCount: commonSEOIssues.filter(c => c.status === 'failed').length,
      warningCount: commonSEOIssues.filter(c => c.status === 'warning').length,
    },
    {
      id: 'speed',
      name: 'Speed Optimizations',
      icon: 'Zap',
      checks: speedOptimizations,
      passedCount: speedOptimizations.filter(c => c.status === 'passed').length,
      failedCount: speedOptimizations.filter(c => c.status === 'failed').length,
      warningCount: speedOptimizations.filter(c => c.status === 'warning').length,
    },
    {
      id: 'security',
      name: 'Server & Security',
      icon: 'Shield',
      checks: serverSecurity,
      passedCount: serverSecurity.filter(c => c.status === 'passed').length,
      failedCount: serverSecurity.filter(c => c.status === 'failed').length,
      warningCount: serverSecurity.filter(c => c.status === 'warning').length,
    },
    {
      id: 'mobile',
      name: 'Mobile Usability',
      icon: 'Smartphone',
      checks: mobileUsability,
      passedCount: mobileUsability.filter(c => c.status === 'passed').length,
      failedCount: mobileUsability.filter(c => c.status === 'failed').length,
      warningCount: mobileUsability.filter(c => c.status === 'warning').length,
    },
    {
      id: 'advanced',
      name: 'Advanced SEO',
      icon: 'Settings',
      checks: advancedSEO,
      passedCount: advancedSEO.filter(c => c.status === 'passed').length,
      failedCount: advancedSEO.filter(c => c.status === 'failed').length,
      warningCount: advancedSEO.filter(c => c.status === 'warning').length,
    }
  ];

  const totalPassed = categories.reduce((sum, cat) => sum + cat.passedCount, 0);
  const totalFailed = categories.reduce((sum, cat) => sum + cat.failedCount, 0);
  const totalWarnings = categories.reduce((sum, cat) => sum + cat.warningCount, 0);
  const totalChecks = totalPassed + totalFailed + totalWarnings;
  
  const score = Math.round((totalPassed / totalChecks) * 100);

  return {
    url,
    score,
    categories,
    totalPassed,
    totalFailed,
    totalWarnings,
    generatedAt: now,
  };
};

export const useSEOAudit = () => {
  const [result, setResult] = useState<SEOResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [history, setHistory] = useState<AuditHistory[]>([]);

  const audit = useCallback(async (url: string) => {
    setIsLoading(true);
    
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const auditResult = simulateSEOAudit(url);
    setResult(auditResult);
    
    // Add to history
    const historyItem: AuditHistory = {
      id: generateId(),
      url,
      score: auditResult.score,
      date: new Date().toLocaleDateString(),
    };
    setHistory(prev => [historyItem, ...prev].slice(0, 10));
    
    setIsLoading(false);
    return auditResult;
  }, []);

  const clearResult = useCallback(() => {
    setResult(null);
  }, []);

  return {
    result,
    isLoading,
    history,
    audit,
    clearResult,
  };
};
