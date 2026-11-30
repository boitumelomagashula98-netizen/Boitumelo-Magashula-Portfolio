/**
 * Soft card with a blurred coloured edge and paper grain —
 * the shared look for Experience and Education.
 */
export default function GlowCard({ center, edge, as: Tag = 'article', className = '', children, ...rest }) {
  return (
    <Tag className={`glow-card ${className}`} style={{ '--glow-center': center, '--glow-edge': edge }} {...rest}>
      {children}
    </Tag>
  )
}
