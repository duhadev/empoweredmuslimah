import { withPayload } from '@payloadcms/next/withPayload'
import { withBotId } from 'botid/next/config'
import type { NextConfig } from 'next'
import path from 'path'
import { fileURLToPath } from 'url'

const dirname = path.dirname(fileURLToPath(import.meta.url))

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    // Media served by Payload's local storage (dev) ...
    localPatterns: [{ pathname: '/api/media/file/**' }, { pathname: '/assets/**' }],
    // ... and by Vercel Blob (production).
    remotePatterns: [{ protocol: 'https', hostname: '*.public.blob.vercel-storage.com' }],
  },
  webpack: (webpackConfig) => {
    webpackConfig.resolve.extensionAlias = {
      '.cjs': ['.cts', '.cjs'],
      '.js': ['.ts', '.tsx', '.js', '.jsx'],
      '.mjs': ['.mts', '.mjs'],
    }
    return webpackConfig
  },
  turbopack: {
    root: path.resolve(dirname),
  },
}

// withBotId adds the BotID challenge rewrites. On Vercel they are also routed
// automatically, so it is belt and braces there and required anywhere else.
export default withBotId(withPayload(nextConfig, { devBundleServerPackages: false }))
