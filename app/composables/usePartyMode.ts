// Party-Modus (opt-in ueber den Button im Header). Der Zustand liegt in
// useState + localStorage, damit er Navigation und Sprach-Wechsel ueberlebt.
// Das CSS dazu liegt gebündelt unter `.party-mode` in main.css.
export function usePartyMode() {
  const active = useState<boolean>('party-mode', () => false)

  function apply() {
    document.documentElement.classList.toggle('party-mode', active.value)
  }

  function toggle() {
    active.value = !active.value
    apply()
    localStorage.setItem('party-mode', active.value ? '1' : '0')
  }

  onMounted(() => {
    active.value = localStorage.getItem('party-mode') === '1'
    apply()
  })

  return { active, toggle }
}
