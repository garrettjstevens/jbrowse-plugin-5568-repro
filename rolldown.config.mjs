import { defineConfig } from 'rolldown'
import jbrowseGlobals from '@jbrowse/core/ReExports/list'
import path from 'node:path'

const GLOBALS = {}
for (const global of jbrowseGlobals) {
  GLOBALS[global] = `JBrowseExports["${global}"]`
}

export default defineConfig({
  input: 'src/index.js',
  platform: 'browser',
  external: (id) => {
    const isExternal = !id.startsWith('.') && !path.isAbsolute(id)
    if (isExternal && !jbrowseGlobals.includes(id)) {
      return false
    }
    return isExternal
  },
  output: [
    {
      file: 'dist/jbrowse-plugin-5568-repro.iife.development.js',
      format: 'iife',
      name: 'JBrowsePlugin5568Repro',
      globals: GLOBALS,
      exports: 'named',
      sourcemap: true,
    },
    {
      file: 'dist/jbrowse-plugin-5568-repro.iife.production.min.js',
      format: 'iife',
      name: 'JBrowsePlugin5568Repro',
      globals: GLOBALS,
      exports: 'named',
      sourcemap: true,
      minify: true,
    },
  ],
  watch: { clearScreen: false },
})
