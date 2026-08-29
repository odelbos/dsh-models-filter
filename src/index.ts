/**
 * dsh-models-filter — Host half.
 *
 * A deliberate no-op marker plugin. Its existence is the point: the web
 * client-module scan discovers browser bundles by walking ACTIVATED loader
 * entries and matching each entry's `name` against installed packages that
 * declare `dsh.client`. The bundle patch (cordis.patch.yml) inserts this row;
 * once it activates, the scan resolves this package's manifest, finds
 * `dsh.client.platform: "web"` with an `exports["./client"]` bundle, and adds
 * lib/client.js to the boot graph served at /plugins/dsh-models-filter/client.js.
 *
 * Everything user-visible happens in the client half; this module must stay
 * dependency-free so the package installs with zero runtime dependencies.
 *
 * TypeScript: transpiled to lib/index.js by scripts/build.mjs (types erased,
 * comments preserved — the emitted JS is this file minus annotations).
 */

/** Stable Cordis plugin name (matches the package). */
const name = 'dsh-models-filter'

/**
 * No-op body. Nothing to provide or consume on the host: the filter is pure
 * client-side UI over services the web surface already mounts (slots, locale,
 * modelDirectories, sessions).
 */
function apply(): void {}

export { apply, name }
