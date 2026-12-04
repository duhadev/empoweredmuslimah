import type { ServerProps } from 'payload'

// Heading above the collection cards (admin.components.beforeDashboard).
export default function DashboardWelcome({ user }: ServerProps) {
  const name = (user as { name?: string | null } | undefined)?.name?.trim()
  return (
    <header className="emma-dashboard-welcome">
      <p className="emma-dashboard-welcome__eyebrow">EMMA Foundation</p>
      <h1 className="emma-dashboard-welcome__title">Assalamu Alaikum{name ? `, ${name}` : ''}</h1>
      <p className="emma-dashboard-welcome__line">
        Edit the site&rsquo;s pages, events, team and settings from here.
      </p>
    </header>
  )
}
