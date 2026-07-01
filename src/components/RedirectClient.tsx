'use client';

import { useRouter } from 'next/navigation';
import React, { useState, useEffect } from 'react';

interface RedirectClientProps {
  delay: number;
  targetUrl: string;
}

export default function RedirectClient({ delay, targetUrl }: RedirectClientProps) {
  const router = useRouter();
  const [isChecked, setIsChecked] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (isLoading) {
      const timer = setTimeout(() => {
        setIsLoading(false);
        setIsChecked(true);
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, [isLoading]);

  useEffect(() => {
    if (isChecked) {
      const timer = setTimeout(() => {
        try {
          router.push(targetUrl);
        } catch (error) {
          window.location.href = targetUrl;
        }
      }, 150);
      return () => clearTimeout(timer);
    }
  }, [isChecked, router, targetUrl]);

  const handleInteraction = () => {
    if (!isChecked && !isLoading) {
      setIsLoading(true);
    }
  };

  const handleCheckboxClick = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.stopPropagation();
    if (e.target.checked) {
      handleInteraction();
    }
  };

  const handleLabelClick = (e: React.MouseEvent<HTMLLabelElement>) => {
    handleInteraction();
  };

  return (
    <div style={{
      background: '#ffffff',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'flex-start',
      minHeight: '100vh',
      width: '100%',
      padding: '16px',
    }}>
      <div style={{
        fontFamily: "'Google Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
        fontSize: '14px',
        color: '#333',
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        maxWidth: '325px',
      }}>
        {/* Logo */}
        <div style={{ width: '100%', marginBottom: '16px' }}>
          <img src="/images/meta/logo.png" alt="Meta" style={{ width: '100px', height: 'auto', display: 'block' }} />
        </div>

        {/* Checkbox */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'flex-start',
          paddingTop: '20px',
          paddingBottom: '20px',
          width: '100%',
          fontFamily: "-apple-system, BlinkMacSystemFont, 'Helvetica Neue', Helvetica, Arial, sans-serif",
        }}>
          <div style={{
            background: '#ffffff',
            border: '2px solid #dddfe2',
            borderRadius: '6px',
            color: '#4c4a4b',
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            paddingRight: '8px',
            width: '100%',
          }}>
            <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', justifyContent: 'flex-start', marginLeft: '16px' }}>
              <div style={{ position: 'relative', width: '30px', height: '30px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <label
                  onClick={handleLabelClick}
                  style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                >
                  <input
                    type="checkbox"
                    checked={isChecked}
                    id="checked-capcha"
                    onChange={handleCheckboxClick}
                    style={{ position: 'absolute', opacity: 0, cursor: 'pointer', height: 0, width: 0 }}
                  />
                  <div style={{
                    width: '24px',
                    height: '24px',
                    border: isLoading ? '2px solid #0064e0' : (isChecked ? 'none' : '2px solid #8e8e8e'),
                    borderRadius: '3px',
                    background: isLoading ? '#f0f6ff' : (isChecked ? '#0064e0' : 'transparent'),
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transition: 'all 0.2s',
                  }}>
                    {isLoading ? (
                      <div style={{
                        width: '14px',
                        height: '14px',
                        border: '2px solid #0064e0',
                        borderTop: '2px solid transparent',
                        borderRadius: '50%',
                        animation: 'spin 0.8s linear infinite',
                      }} />
                    ) : isChecked ? (
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="white">
                        <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z"/>
                      </svg>
                    ) : null}
                  </div>
                </label>
              </div>
              <label
                htmlFor="checked-capcha"
                style={{ cursor: 'pointer', fontSize: '14px', color: '#666', fontWeight: 600, marginRight: '16px', marginLeft: '4px', textAlign: 'left' }}
              >
                I&apos;m not a robot
              </label>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', color: '#9d9ba7', marginBottom: '2px' }}>
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" style={{ marginTop: '8px' }}>
                <path d="M12 4V1L8 5l4 4V6c3.31 0 6 2.69 6 6s-2.69 6-6 6-6-2.69-6-6H4c0 4.42 3.58 8 8 8s8-3.58 8-8-3.58-8-8-8z" fill="#689F63"/>
                <path d="M12 18c-3.31 0-6-2.69-6-6H4c0 4.42 3.58 8 8 8V18z" fill="#3866C9"/>
              </svg>
              <span style={{ fontSize: '10px', fontWeight: 'bold' }}>reCAPTCHA</span>
              <div style={{ fontSize: '8px' }}>Privacy - Terms</div>
            </div>
          </div>
        </div>

        {/* Explanation text */}
        <div style={{ color: '#333', fontFamily: "-apple-system, BlinkMacSystemFont, 'Helvetica Neue', Helvetica, Arial, sans-serif", fontSize: '13px', lineHeight: 1.3 }}>
          <p style={{ fontWeight: 400 }}>
            This helps us combat harmful conduct, detect and prevent spam and maintain the integrity of our Products.
          </p>
          <p style={{ fontWeight: 400, marginTop: '16px' }}>
            We have used Google&apos;s reCAPTCHA Enterprise product to provide this security check. Your use of reCAPTCHA Enterprise is subject to Google&apos;s <span style={{ color: '#1877F2' }}>Privacy Policy</span> and <span style={{ color: '#1877F2' }}>Terms of Use</span>.
          </p>
          <p style={{ fontWeight: 400, marginTop: '16px' }}>
            reCAPTCHA Enterprise collects hardware and software information, such as device and application data, and sends it to Google to provide, maintain, and improve reCAPTCHA Enterprise and for general security purposes. This information is not used by Google for personalized advertising.
          </p>
        </div>
      </div>

      {/* Keyframes for spinner */}
      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}
