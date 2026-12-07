/** Rehype plugin that fails the build when KaTeX could not render a formula, instead of publishing it as red error text. */
export default function rehypeKatexErrors() {
  return (tree, file) => {
    const error = file.messages.find(message => message.source === 'rehype-katex')
    if (error) throw new Error(`${file.path}: ${error.cause?.message || error.message}`)
  }
}
