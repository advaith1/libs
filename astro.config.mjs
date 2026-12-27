import { defineConfig } from 'astro/config'

export default defineConfig({
	site: 'https://libs.advaith.io',
	compressHTML: true,
	server: {
		host: true,
		allowedHosts: true
	}
})
