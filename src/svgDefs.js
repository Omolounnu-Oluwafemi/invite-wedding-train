// All shared SVG artwork (medallion, butterfly wing, emblem, florals).
// Kept as one static string and rendered once in <SvgDefs />.
export const SVG_DEFS = `
    <radialGradient id="gwU" cx="100%" cy="45%" r="110%"><stop offset="0" stop-color="#fff6d2"/><stop offset=".35" stop-color="#f3cd6a"/><stop offset=".75" stop-color="#d79a34"/><stop offset="1" stop-color="#8f5b16"/></radialGradient>
    <radialGradient id="gwL" cx="100%" cy="10%" r="110%"><stop offset="0" stop-color="#fff2c4"/><stop offset=".45" stop-color="#eebc52"/><stop offset="1" stop-color="#9a6219"/></radialGradient>
    <clipPath id="fwC" clipPathUnits="userSpaceOnUse"><path d="M60 15 C48 8 27 1 5 2 C1.5 3 1 6 3 9 C8 15 14 20 20 23 C34 22 48 20 60 19Z"/></clipPath>
    <clipPath id="hwC" clipPathUnits="userSpaceOnUse"><path d="M60 19 C48 21 33 23 25 28 C20 32 23 38 31 38 C42 37 53 30 60 23Z"/></clipPath>
    <radialGradient id="wcF" cx="100%" cy="50%" r="100%"><stop offset="0" stop-color="#fff7d8"/><stop offset=".5" stop-color="#f4df9c"/><stop offset="1" stop-color="#d8b45a"/></radialGradient>
    <g id="wingL">
      <g clip-path="url(#hwC)">
        <rect x="0" y="0" width="60" height="40" fill="url(#wcF)"/>
        <g stroke="#24160a" stroke-width=".55" fill="none" opacity=".8"><path d="M60 21 C48 24 38 28 28 34"/><path d="M60 21 C50 26 44 31 38 37"/><path d="M60 21 C52 27 50 31 47 35"/></g>
        <path d="M60 19 C48 21 33 23 25 28 C20 32 23 38 31 38 C42 37 53 30 60 23Z" fill="none" stroke="#24160a" stroke-width="5"/>
        <g fill="#fff6dc"><circle cx="27" cy="34.5" r=".9"/><circle cx="32" cy="36" r=".9"/><circle cx="37" cy="35.3" r=".8"/></g>
      </g>
      <g clip-path="url(#fwC)">
        <rect x="0" y="0" width="60" height="40" fill="url(#wcF)"/>
        <path d="M0 0 L30 0 C24 6 18 12 13 20 L0 20Z" fill="#24160a"/>
        <g stroke="#24160a" stroke-width=".6" fill="none" opacity=".85"><path d="M60 16 C46 11 32 7 14 5"/><path d="M60 17 C46 13 32 11 12 11"/><path d="M60 17.5 C48 16 36 16 17 17"/><path d="M60 18 C50 19 38 21 22 22"/><path d="M40 12 C38 15 37 18 36 20.5"/></g>
        <path d="M60 15 C48 8 27 1 5 2 C1.5 3 1 6 3 9 C8 15 14 20 20 23 C34 22 48 20 60 19Z" fill="none" stroke="#24160a" stroke-width="3.4"/>
        <g fill="#fff6dc"><circle cx="7" cy="5" r="1.1"/><circle cx="12" cy="4.2" r=".9"/><circle cx="17" cy="4" r=".8"/><circle cx="6" cy="10" r=".9"/><circle cx="10" cy="14" r=".8"/><ellipse cx="18" cy="9" rx="2.6" ry="1.1" transform="rotate(-20 18 9)"/><ellipse cx="14" cy="13" rx="2.2" ry=".9" transform="rotate(-35 14 13)"/></g>
      </g>
    </g>
    <g id="florArt" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round">
      <path d="M4 116 C30 90 50 60 58 20"/><path d="M30 92 C14 84 6 70 8 56 C20 62 28 76 30 92Z"/><path d="M44 66 C58 60 72 62 82 70 C70 78 56 76 44 66Z"/><path d="M52 40 C40 32 36 20 38 8 C48 16 54 28 52 40Z"/>
      <g transform="translate(70 30)"><circle r="5"/><path d="M0 -5 C-6 -16 6 -16 0 -5 M5 0 C16 -6 16 6 5 0 M0 5 C6 16 -6 16 0 5 M-5 0 C-16 6 -16 -6 -5 0"/></g>
      <g transform="translate(22 40) scale(.7)"><circle r="5"/><path d="M0 -5 C-6 -16 6 -16 0 -5 M5 0 C16 -6 16 6 5 0 M0 5 C6 16 -6 16 0 5 M-5 0 C-16 6 -16 -6 -5 0"/></g>
      <path d="M58 20 l-6 -4 M58 20 l5 -5 M54 34 l-7 -2 M54 34 l6 -4 M48 52 l-7 0 M48 52 l6 -5" stroke-width="1"/>
    </g>
    <path id="h7" d="M50 87 C44 77 29 64 27.5 47 C26.5 33 33 25 41 25 C46 25 49.5 29 50 36 C50.5 29 54 25 59 25 C67 25 73.5 33 72.5 47 C71 64 56 77 50 87Z"/>
    <path id="i7" d="M50 51 C42 39 19 34 19 51 C19 68 42 63 50 51 C58 39 81 34 81 51 C81 68 58 63 50 51Z"/>
    <path id="x7" d="M19 51 C19 68 42 63 50 51 C58 39 81 34 81 51"/>
    <clipPath id="c7" clipPathUnits="userSpaceOnUse"><circle cx="27.6" cy="40.6" r="5.5"/><circle cx="72.4" cy="40.6" r="5.5"/></clipPath>
    <clipPath id="k7" clipPathUnits="userSpaceOnUse"><circle cx="50" cy="51" r="6"/></clipPath>
    <g id="r7" fill="none" stroke-linejoin="round" stroke-linecap="round">
      <g style="stroke:var(--ro)" stroke-width="4.8"><use href="#h7"/></g><g style="stroke:var(--ri)" stroke-width="2.6"><use href="#h7"/></g>
      <g style="stroke:var(--ro)" stroke-width="4.8"><use href="#i7"/></g><g style="stroke:var(--ri)" stroke-width="2.6"><use href="#i7"/></g>
      <g clip-path="url(#k7)"><use href="#x7" style="stroke:var(--ro)" stroke-width="4.8"/><use href="#x7" style="stroke:var(--ri)" stroke-width="2.6"/></g>
      <g clip-path="url(#c7)"><use href="#h7" style="stroke:var(--ro)" stroke-width="4.8"/><use href="#h7" style="stroke:var(--ri)" stroke-width="2.6"/></g>
    </g>
    <radialGradient id="cu" cx="35%" cy="30%" r="80%"><stop offset="0" stop-color="#f6c08a"/><stop offset=".45" stop-color="#c47a40"/><stop offset="1" stop-color="#6e3a17"/></radialGradient>
    <radialGradient id="ivory" cx="40%" cy="35%" r="75%"><stop offset="0" stop-color="#fffdf7"/><stop offset=".7" stop-color="#f6ead6"/><stop offset="1" stop-color="#e3cba6"/></radialGradient>
    <radialGradient id="cu2" cx="60%" cy="70%" r="70%"><stop offset="0" stop-color="#d98e52"/><stop offset="1" stop-color="#9a5527"/></radialGradient>
    <g id="coinArt">
      <circle cx="50" cy="50" r="48" fill="url(#cu)"/>
      <circle cx="50" cy="50" r="48" fill="none" stroke="#5a2e12" stroke-width="1"/>
      <g fill="#ffd9ad" opacity=".75">
        <circle cx="50" cy="8" r="1.3"/><circle cx="50" cy="92" r="1.3"/><circle cx="8" cy="50" r="1.3"/><circle cx="92" cy="50" r="1.3"/>
        <circle cx="79.7" cy="20.3" r="1.3"/><circle cx="20.3" cy="20.3" r="1.3"/><circle cx="79.7" cy="79.7" r="1.3"/><circle cx="20.3" cy="79.7" r="1.3"/>
        <circle cx="66" cy="11.2" r="1"/><circle cx="34" cy="11.2" r="1"/><circle cx="88.8" cy="34" r="1"/><circle cx="88.8" cy="66" r="1"/><circle cx="66" cy="88.8" r="1"/><circle cx="34" cy="88.8" r="1"/><circle cx="11.2" cy="34" r="1"/><circle cx="11.2" cy="66" r="1"/>
      </g>
      <circle cx="50" cy="50" r="36" fill="url(#ivory)" stroke="#f3b67c" stroke-width="1.5"/>
      <circle cx="50" cy="50" r="33" fill="none" stroke="#c49a6c" stroke-width=".6" opacity=".7"/>
      <image href="/logo.png" x="14" y="38" width="72" height="24" preserveAspectRatio="xMidYMid meet"/>
      <path d="M22 32 A34 34 0 0 1 46 17" fill="none" stroke="#fff3e2" stroke-width="2" stroke-linecap="round" opacity=".55"/>
    </g>
`;
