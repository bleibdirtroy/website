// Scraper-sichere Kontakt-Route (plan.md 5.4):
// Die E-Mail-Adresse steht nicht im HTML/Client-Bundle, sondern nur hier serverseitig.
// Der Link im Frontend zeigt auf /mail; diese Route redirected auf mailto:.
// Ueberschreibbar ueber die Env-Variable NUXT_CONTACT_EMAIL.
export default defineEventHandler((event) => {
  const email = process.env.NUXT_CONTACT_EMAIL || 'adriangermeck@mailbox.org'
  return sendRedirect(event, `mailto:${email}`, 302)
})
