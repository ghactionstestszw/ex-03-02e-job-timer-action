import commonjs from '@rollup/plugin-commonjs'
import { nodeResolve } from '@rollup/plugin-node-resolve'

export default {
  input: { main: 'src/main.js', post: 'src/post.js' },
  output: { dir: 'dist', format: 'es' },
  plugins: [nodeResolve({ preferBuiltins: true }), commonjs()]
}
