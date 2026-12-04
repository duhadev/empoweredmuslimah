/* eslint-disable @next/next/no-img-element */
// admin.components.graphics.Logo — Payload renders it only on the auth
// screens (login, verify). Both lockups are rendered; custom.scss shows the one
// that suits html[data-theme]. Forgot/reset password and create-first-user
// render no Logo, so custom.scss draws the same block there.
export default function Logo() {
  return (
    <span className="emma-logo">
      <img className="emma-logo__light" src="/brand/emma-logo-horizontal.svg" alt="EMMA Foundation" width={260} height={76} />
      <img className="emma-logo__dark" src="/brand/emma-logo-horizontal-reversed.svg" alt="" aria-hidden="true" width={260} height={76} />
      <span className="emma-powered-by">
        Powered by{' '}
        <a href="https://payloadcms.com" target="_blank" rel="noopener noreferrer">
          Payload
        </a>{' '}
        Content Management System
      </span>
    </span>
  )
}
