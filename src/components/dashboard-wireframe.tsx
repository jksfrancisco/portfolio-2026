const stats = [134, 741, 1350, 1957]

/** Wireframe of the school system dashboard, drawn on the same grid as its screenshot. */
export function DashboardWireframe() {
  return (
    <svg
      viewBox="0 0 2576 1396"
      aria-hidden="true"
      fill="none"
      strokeWidth="5"
      className="size-full bg-[#e9eefc] stroke-[#2a49c8]"
    >
      <path d="M0 97H2576M97 97V1396" />
      <circle cx="130" cy="48" r="30" />
      <path d="M174 48H706M1590 48H1930" strokeWidth="18" opacity=".45" />
      <rect x="1962" y="21" width="437" height="54" rx="27" />
      <circle cx="2522" cy="46" r="24" />
      {[171, 249, 326, 404, 482, 574].map((y) => (
        <rect key={y} x="28" y={y - 20} width="40" height="40" rx="8" />
      ))}
      <path d="M134 165H734" strokeWidth="44" opacity=".6" />
      <path d="M134 218H357" strokeWidth="14" opacity=".35" />
      <rect x="2391" y="158" width="148" height="54" rx="12" />
      <rect x="134" y="286" width="157" height="54" rx="12" />
      <rect x="303" y="286" width="180" height="54" rx="12" />
      <rect x="1882" y="286" width="195" height="54" rx="27" />
      <rect x="2091" y="286" width="214" height="54" rx="27" />
      <rect x="2319" y="286" width="220" height="54" rx="27" />
      {stats.map((x) => (
        <g key={x}>
          <rect x={x} y="390" width="583" height="233" rx="22" />
          <path d={`M${x + 38} 442h260`} strokeWidth="14" opacity=".35" />
          <path d={`M${x + 38} 506h120`} strokeWidth="40" opacity=".6" />
          <rect x={x + 473} y="428" width="72" height="72" rx="16" />
          <path d={`M${x + 473} 428l72 72m0-72l-72 72`} strokeWidth="3" />
          <rect x={x} y="751" width="583" height="221" rx="22" />
          <rect x={x + 30} y="781" width="60" height="60" rx="14" />
          <path d={`M${x + 106} 811h110`} strokeWidth="18" opacity=".45" />
          <path d={`M${x + 30} 861h522M${x + 205} 876v66M${x + 379} 876v66`} strokeWidth="3" />
          <path d={`M${x + 90} 920h50m125 0h50m125 0h50`} strokeWidth="24" opacity=".45" />
        </g>
      ))}
      <path d="M134 698H394" strokeWidth="24" opacity=".6" />
      <path d="M134 1396V1044q0-22 22-22H2517q22 0 22 22V1396" />
      <path d="M171 1085H836" strokeWidth="20" opacity=".6" />
      <rect x="1935" y="1059" width="213" height="54" rx="12" />
      <rect x="2161" y="1059" width="198" height="54" rx="12" />
      <rect x="2372" y="1059" width="132" height="54" rx="12" />
      <path d="M171 1396V1132H2504V1396M171 1193H2504M171 1254H2504M171 1315H2504M171 1376H2504" />
      {[1162, 1224, 1285, 1346].map((y) => (
        <path
          key={y}
          d={`M200 ${y}h110M1190 ${y}h50M1700 ${y}h50M2230 ${y}h50`}
          strokeWidth="14"
          opacity=".35"
        />
      ))}
    </svg>
  )
}
