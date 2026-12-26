/**
 * The navbar link's hover effect, made reusable.
 *
 * The label is masked to a single line; when an ancestor carrying the `group`
 * class is hovered, the visible copy rolls up and out while a second copy rolls
 * in from below. Wrap it in a button/link that has `group` (a filled CTA, say):
 *
 *   <button className="group ...">
 *     <RollingText>Get in touch</RollingText>
 *   </button>
 */
const RollingText = ({ children, className = '' }) => (
  <span className={`relative grid overflow-hidden ${className}`}>
    <span className="col-start-1 row-start-1 whitespace-nowrap transition-transform duration-[450ms] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform group-hover:-translate-y-[110%]">
      {children}
    </span>
    <span
      aria-hidden="true"
      className="col-start-1 row-start-1 translate-y-[110%] whitespace-nowrap transition-transform duration-[450ms] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform group-hover:translate-y-0"
    >
      {children}
    </span>
  </span>
);

export default RollingText;
