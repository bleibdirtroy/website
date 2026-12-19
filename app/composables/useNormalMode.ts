// Normalmodus (opt-out vom Art-Modus ueber den Button im Header).
// Default ist der kubistische Art-Modus. Der Zustand liegt in useState +
// Cookie: SSR rendert die Klasse serverseitig am Layout-Element (kein
// Aufblitzen des Art-Modus bei wiederkehrenden Besuchern), der Toggle
// aktualisiert State und Cookie. Das CSS liegt gebuendelt unter
// `.normal-mode` in main.css.
export function useNormalMode() {
  const cookie = useCookie<'0' | '1'>('normal-mode', { default: () => '0' })
  const active = useState<boolean>('normal-mode', () => cookie.value === '1')

  watch(cookie, (value) => {
    active.value = value === '1'
  })

  function toggle() {
    active.value = !active.value
    cookie.value = active.value ? '1' : '0'
  }

  return { active, toggle }
}
