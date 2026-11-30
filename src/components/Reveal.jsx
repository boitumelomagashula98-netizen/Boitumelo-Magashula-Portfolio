import { motion } from 'framer-motion'
import { useMotionOff } from '../lib/motion.js'

/** Fades and lifts its children into view once, on scroll. Static when motion is off. */
export default function Reveal({ as = 'div', delay = 0, className, children, ...rest }) {
  const motionOff = useMotionOff()
  if (motionOff) {
    const Tag = as
    return (
      <Tag className={className} {...rest}>
        {children}
      </Tag>
    )
  }
  const MotionTag = motion[as] ?? motion.div
  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{
        opacity: { duration: 0.7, ease: 'easeOut', delay },
        y: { duration: 0.85, ease: [0.22, 1, 0.36, 1], delay },
      }}
      {...rest}
    >
      {children}
    </MotionTag>
  )
}
