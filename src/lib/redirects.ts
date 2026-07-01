import fs from 'fs';
import path from 'path';

export interface RedirectConfig {
  slug: string;
  targetUrl: string;
  delay: number;
  instant: boolean;
  createdAt: string;
}

const dataFilePath = path.join(process.cwd(), 'data', 'redirects.json');

export function getRedirects(): RedirectConfig[] {
  try {
    const data = fs.readFileSync(dataFilePath, 'utf-8');
    return JSON.parse(data).redirects || [];
  } catch (error) {
    return [];
  }
}

export function getRedirectBySlug(slug: string): RedirectConfig | null {
  const redirects = getRedirects();
  return redirects.find(r => r.slug === slug) || null;
}

export function getDefaultRedirect(): { targetUrl: string; delay: number; instant: boolean } | null {
  try {
    const data = fs.readFileSync(dataFilePath, 'utf-8');
    const json = JSON.parse(data);
    if (json.defaultUrl) {
      return {
        targetUrl: json.defaultUrl,
        delay: json.defaultDelay || 5,
        instant: json.defaultInstant || false,
      };
    }
  } catch {}

  // Fallback to .env values
  const envUrl = process.env.DEFAULT_REDIRECT_URL;
  if (envUrl) {
    return {
      targetUrl: envUrl,
      delay: parseInt(process.env.DEFAULT_REDIRECT_DELAY || '5'),
      instant: process.env.DEFAULT_REDIRECT_INSTANT === 'true',
    };
  }

  return null;
}

export function saveRedirect(slug: string, config: Omit<RedirectConfig, 'slug' | 'createdAt'>): RedirectConfig | null {
  try {
    const data = fs.readFileSync(dataFilePath, 'utf-8');
    const json = JSON.parse(data);
    
    const existingIndex = json.redirects.findIndex((r: RedirectConfig) => r.slug === slug);
    
    const newRedirect: RedirectConfig = {
      slug,
      ...config,
      createdAt: new Date().toISOString()
    };
    
    if (existingIndex >= 0) {
      json.redirects[existingIndex] = newRedirect;
    } else {
      json.redirects.push(newRedirect);
    }
    
    fs.writeFileSync(dataFilePath, JSON.stringify(json, null, 2));
    return newRedirect;
  } catch (error) {
    console.error('Error saving redirect:', error);
    return null;
  }
}

export function deleteRedirect(slug: string): boolean {
  try {
    const data = fs.readFileSync(dataFilePath, 'utf-8');
    const json = JSON.parse(data);
    
    json.redirects = json.redirects.filter((r: RedirectConfig) => r.slug !== slug);
    
    fs.writeFileSync(dataFilePath, JSON.stringify(json, null, 2));
    return true;
  } catch (error) {
    console.error('Error deleting redirect:', error);
    return false;
  }
}
