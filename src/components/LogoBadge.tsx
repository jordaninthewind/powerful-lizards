/** Brand mark: Tulsi's portrait with the name curved over the top.
    Decorative; the link around it carries the accessible name. */
export function LogoBadge() {
  return (
    <svg className="site-nav__badge" viewBox="-112 -112 224 188" aria-hidden="true">
      <image href="/assets/logo.png" x={-75} y={-75} width={150} height={150} />
      {/* Baseline arc: left to right over the portrait */}
      <path id="logo-badge-arc" d="M -86 0 A 86 86 0 0 1 86 0" fill="none" />
      <text className="site-nav__badge-text" textAnchor="middle">
        <textPath href="#logo-badge-arc" startOffset="50%">TULSI AND FRIENDS</textPath>
      </text>
    </svg>
  );
}
