import antfu from '@antfu/eslint-config'

export default antfu({
  vue: true,
  unocss: true,
  formatters: { css: true, html: true },
  typescript: { tsconfigPath: 'tsconfig.json' },
})
