import { redirect } from 'next/navigation';
import { getRedirectBySlug, getDefaultRedirect } from '@/lib/redirects';
import RedirectClient from '@/components/RedirectClient';

interface PageProps {
  params: { slug: string };
}

export default async function RedirectPage({ params }: PageProps) {
  const redirectConfig = getRedirectBySlug(params.slug);

  if (!redirectConfig) {
    const defaultConfig = getDefaultRedirect();
    if (defaultConfig) {
      if (defaultConfig.instant) {
        redirect(defaultConfig.targetUrl);
      }
      return (
        <RedirectClient delay={defaultConfig.delay} targetUrl={defaultConfig.targetUrl} />
      );
    }

    return (
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: '100vh',
          background: '#f0f2f5',
          fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
        }}
      >
        <div
          style={{
            background: '#fff',
            borderRadius: '8px',
            padding: '40px 48px',
            textAlign: 'center',
            boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
          }}
        >
          <div
            style={{
              width: '72px',
              height: '72px',
              margin: '0 auto 20px',
              borderRadius: '50%',
              background: '#ffebe6',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <svg width="36" height="36" viewBox="0 0 24 24" fill="#fa383e">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z" />
            </svg>
          </div>
          <h1 style={{ color: '#1c1e21', fontSize: '22px', fontWeight: 600, marginBottom: '8px' }}>
            404 - Not Found
          </h1>
          <p style={{ color: '#65676b', fontSize: '14px', marginBottom: '20px' }}>
            This redirect does not exist.
          </p>
          <a
            href="/admin/redirect"
            style={{
              color: '#1877F2',
              fontSize: '14px',
              fontWeight: 600,
              textDecoration: 'none',
            }}
          >
            Back to Admin
          </a>
        </div>
      </div>
    );
  }

  if (redirectConfig.instant) {
    redirect(redirectConfig.targetUrl);
  }

  return (
    <RedirectClient delay={redirectConfig.delay} targetUrl={redirectConfig.targetUrl} />
  );
}

export async function generateMetadata({ params }: PageProps) {
  const redirectConfig = getRedirectBySlug(params.slug);

  if (!redirectConfig) {
    const defaultConfig = getDefaultRedirect();
    if (defaultConfig) {
      return {
        title: `Verifying | ReDirect`,
        description: 'Redirect verification page',
      };
    }
    return { title: 'Not Found - ReDirect' };
  }

  return {
    title: `Verifying - ${params.slug} | ReDirect`,
    description: 'Redirect verification page',
  };
}
