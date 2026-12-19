// Normalmodus (opt-out vom Art-Modus ueber den Button im Header).
// Default ist der kubistische Art-Modus. Der Zustand liegt direkt im Cookie
// 'normal-mode' (0/1): useCookie liest ihn serverseitig aus dem Request
// (SSR rendert die Klasse ohne Aufblitzen) und clientseitig aus
// document.cookie; der Toggle schreibt ihn zurueck. Mehrere Aufrufe teilen
// sich dieselbe Cookie-Ref. Das CSS liegt gebuendelt unter `.normal-mode`
// in main.css.
//
// WICHTIG: Nuxt dekodiert Cookie-Werte mit JSON.parse — eine rohe '1'
// wird dabei zur NUMBER 1, ein vom Browser geschriebener Wert zum String.
// Der Vergleich muss deshalb ueber String() laufen, nicht === '1'.
export function useNormalMode() {
  const cookie = useCookie<'0' | '1'>('normal-mode', { default: () => '0' })

  const active = computed(() => String(cookie.value) === '1')

  function toggle() {
    cookie.value = active.value ? '0' : '1'
  }

  return { active, toggle }
}
