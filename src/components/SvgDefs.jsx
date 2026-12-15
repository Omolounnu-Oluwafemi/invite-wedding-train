import { SVG_DEFS } from '../svgDefs';

// Renders the shared SVG shapes once; other SVGs reuse them with <use href="#..."/>.
export default function SvgDefs() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
      <defs dangerouslySetInnerHTML={{ __html: SVG_DEFS }} />
    </svg>
  );
}
