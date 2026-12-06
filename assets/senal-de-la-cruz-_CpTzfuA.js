var e=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 350 300" role="img" aria-hidden="true" focusable="false">
  <!-- Diagrama de Traditio: cómo se hace la señal de la cruz (Catecismo de San Pío X, compendio de 1912, pregunta 33).
       La figura mira de frente a quien la ve: su hombro izquierdo queda a la derecha del dibujo. Sin ids, para poder repetirse en la página. -->
  <rect x="0" y="0" width="350" height="300" rx="22" fill="#FFFFFF" fill-opacity=".55"/>
  <!-- Figura -->
  <g fill="#0B1229" fill-opacity=".13" stroke="#0B1229" stroke-opacity=".35" stroke-width="2">
    <path d="M155 112 L155 128 Q100 132 74 156 Q56 174 54 210 L50 300 L300 300 L296 210 Q294 174 276 156 Q250 132 195 128 L195 112 Z"/>
    <circle cx="175" cy="72" r="44"/>
  </g>
  <!-- Trazo vertical: frente (1) al pecho (2) -->
  <g stroke="#8E1F2A" stroke-width="4" stroke-linecap="round" fill="none" stroke-dasharray="2 9">
    <line x1="175" y1="68" x2="175" y2="214"/>
    <line x1="241" y1="168" x2="122" y2="168"/>
  </g>
  <!-- Puntas de flecha -->
  <g fill="#8E1F2A">
    <path d="M175 228 L165 210 L185 210 Z"/>
    <path d="M108 168 L126 158 L126 178 Z"/>
  </g>
  <!-- Puntos numerados -->
  <g font-family="Georgia, 'Times New Roman', serif" font-weight="700" font-size="19" text-anchor="middle">
    <circle cx="175" cy="50" r="17" fill="#D4AF5A" stroke="#A8822E" stroke-width="2"/>
    <text x="175" y="57" fill="#0B1229">1</text>
    <circle cx="175" cy="246" r="17" fill="#D4AF5A" stroke="#A8822E" stroke-width="2"/>
    <text x="175" y="253" fill="#0B1229">2</text>
    <circle cx="258" cy="168" r="17" fill="#D4AF5A" stroke="#A8822E" stroke-width="2"/>
    <text x="258" y="175" fill="#0B1229">3</text>
    <circle cx="92" cy="168" r="17" fill="#D4AF5A" stroke="#A8822E" stroke-width="2"/>
    <text x="92" y="175" fill="#0B1229">4</text>
  </g>
  <!-- Rótulos de los puntos -->
  <g font-family="Georgia, 'Times New Roman', serif" font-size="14" fill="#0B1229">
    <text x="216" y="48">frente</text>
    <text x="204" y="252">pecho</text>
    <text x="236" y="203">hombro</text>
    <text x="236" y="220">izquierdo</text>
    <text x="114" y="203" text-anchor="end">hombro</text>
    <text x="114" y="220" text-anchor="end">derecho</text>
  </g>
  <!-- Con qué mano -->
  <g font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-size="13" fill="#0B1229" fill-opacity=".75">
    <text x="18" y="30">Con la mano derecha</text>
  </g>
</svg>
`;export{e as default};