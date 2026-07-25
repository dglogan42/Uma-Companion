import type { usePwaInstall } from '../hooks/usePwaInstall'

type Pwa = ReturnType<typeof usePwaInstall>

export function InstallBanner({ pwa }: { pwa: Pwa }) {
  if (pwa.installed) return null

  return (
    <>
      {(pwa.canInstall || pwa.platform === 'ios') && (
        <div className="install-banner" role="region" aria-label="Install app">
          <div className="install-copy">
            <strong>Install Uma</strong>
            <span>
              {pwa.platform === 'ios'
                ? 'Add to Home Screen for a full-screen app on iPhone/iPad.'
                : 'Install for offline use on phone or desktop.'}
            </span>
          </div>
          <button type="button" className="btn btn-primary" onClick={pwa.promptInstall}>
            Install
          </button>
        </div>
      )}

      {pwa.iosHint && (
        <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="ios-title">
          <div className="modal">
            <h2 id="ios-title">Install on iOS</h2>
            <ol className="ios-steps">
              <li>
                Tap the <strong>Share</strong> button in Safari
                <span className="ios-glyph" aria-hidden>
                  ⎋
                </span>
              </li>
              <li>
                Scroll and tap <strong>Add to Home Screen</strong>
              </li>
              <li>
                Tap <strong>Add</strong> — Uma opens like a native app
              </li>
            </ol>
            <p className="muted">
              Chrome/Edge on Android and desktop: use the Install button or the browser install icon.
            </p>
            <button
              type="button"
              className="btn btn-primary full"
              onClick={() => pwa.setIosHint(false)}
            >
              Got it
            </button>
          </div>
        </div>
      )}
    </>
  )
}
