// The 16 everyday pictures used in the picture memory test.
// Each one is a small SVG drawing on a 64 x 64 grid.
// Shapes with class "fill" are filled with white so lines behind them are hidden.
// To change a picture, edit its SVG here. Keep the names in English: they are only
// used in the saved data, never shown to the person.

const PICTURES = {
  key: `
    <circle cx="18" cy="32" r="9"/>
    <path d="M27 32 H56 M48 32 V41 M55 32 V39"/>`,

  apple: `
    <path d="M32 20 C22 12 8 20 12 36 C15 48 24 56 32 52 C40 56 49 48 52 36 C56 20 42 12 32 20 Z"/>
    <path d="M32 20 L34 9"/>
    <path d="M34 14 C39 8 46 9 47 11 C43 16 38 16 34 14 Z"/>`,

  cup: `
    <path d="M12 20 H44 V38 A12 12 0 0 1 32 50 H24 A12 12 0 0 1 12 38 Z"/>
    <path d="M44 25 H49 A6 6 0 0 1 49 37 H44"/>
    <path d="M10 56 H46"/>`,

  house: `
    <path d="M8 31 L32 11 L56 31"/>
    <path d="M15 26 V54 H49 V26"/>
    <path d="M27 54 V40 H37 V54"/>`,

  car: `
    <path d="M6 42 V32 L15 30 L22 19 H42 L49 30 L58 32 V42 Z"/>
    <path d="M24 22 V30 M40 22 V30 M17 30 H47"/>
    <circle class="fill" cx="18" cy="43" r="6"/>
    <circle class="fill" cx="46" cy="43" r="6"/>`,

  umbrella: `
    <path d="M6 32 A26 24 0 0 1 58 32 Q53 28 45 32 Q39 28 32 32 Q25 28 19 32 Q11 28 6 32 Z"/>
    <path d="M32 32 V51 A5 5 0 0 1 22 51"/>
    <path d="M32 8 V5"/>`,

  book: `
    <path d="M32 16 C26 11 16 11 8 13 V50 C16 48 26 48 32 52 C38 48 48 48 56 50 V13 C48 11 38 11 32 16 Z"/>
    <path d="M32 16 V52"/>`,

  fish: `
    <path d="M6 32 C18 15 40 15 48 32 C40 49 18 49 6 32 Z"/>
    <path d="M48 32 L59 21 V43 Z"/>
    <circle cx="17" cy="29" r="2.5" class="solid"/>`,

  tree: `
    <path d="M32 6 C44 6 50 16 48 25 C55 29 53 42 42 42 H22 C11 42 9 29 16 25 C14 16 20 6 32 6 Z"/>
    <path d="M28 42 V58 M36 42 V58 M22 58 H42"/>`,

  ball: `
    <circle cx="32" cy="32" r="21"/>
    <path d="M11 32 H53"/>
    <path d="M32 11 C21 21 21 43 32 53 M32 11 C43 21 43 43 32 53"/>`,

  shoe: `
    <path d="M6 46 V28 C13 29 19 27 23 20 L30 22 C34 31 44 34 54 37 C59 39 59 46 55 46 Z"/>
    <path d="M6 51 H58"/>`,

  glasses: `
    <circle cx="19" cy="34" r="10"/>
    <circle cx="45" cy="34" r="10"/>
    <path d="M29 33 Q32 29 35 33"/>
    <path d="M9 32 L5 22 M55 32 L59 22"/>`,

  flower: `
    <path d="M32 34 V58"/>
    <path d="M32 48 C37 41 44 41 47 43 C43 49 37 50 32 48 Z"/>
    <circle class="fill" cx="32" cy="12" r="7"/>
    <circle class="fill" cx="42" cy="20" r="7"/>
    <circle class="fill" cx="38" cy="31" r="7"/>
    <circle class="fill" cx="26" cy="31" r="7"/>
    <circle class="fill" cx="22" cy="20" r="7"/>
    <circle class="fill" cx="32" cy="22" r="5"/>`,

  envelope: `
    <rect x="8" y="17" width="48" height="32" rx="2"/>
    <path d="M8 19 L32 37 L56 19"/>`,

  sun: `
    <circle cx="32" cy="32" r="11"/>
    <path d="M32 6 V14 M32 50 V58 M6 32 H14 M50 32 H58 M14 14 L20 20 M44 44 L50 50 M50 14 L44 20 M14 50 L20 44"/>`,

  phone: `
    <rect x="20" y="6" width="24" height="52" rx="4"/>
    <path d="M28 12 H36"/>
    <circle cx="32" cy="51" r="2.5" class="solid"/>`
};

// Returns the <svg> for one picture, ready to put inside a button.
function pictureSvg(name) {
  return '<svg viewBox="0 0 64 64" class="picture" aria-hidden="true">' + PICTURES[name] + "</svg>";
}
