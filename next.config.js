const basePath = process.env.SITE_BASE_PATH || ''

module.exports = {
  reactStrictMode: true,
  output: 'export',
  images: { unoptimized: true },
  basePath,
  env: { NEXT_PUBLIC_SITE_BASE_PATH: basePath }
}
