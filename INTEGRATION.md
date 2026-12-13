# Plugging a project destination into the landing page

The landing page (`index.html` + `app.js`) owns the board, markers, camera flights and the booklet reader.
What you see after clicking a project marker is an **environment**, loaded from its own script in `envs/`.

To swap the thesis destination, replace the `<script src="envs/thesis-book.js">` tag in `index.html`
with another script that registers the same id. Load order: `app.js` first, then env scripts (classic `<script>`, no modules, so the page still opens by double-click from disk).

```js
Portfolio.registerEnvironment('thesis', (ctx) => {
  // ctx.THREE        shared three.js r187 (also window.THREE)
  // ctx.addons       { RoundedBoxGeometry, GLTFLoader }
  // ctx.scene, ctx.camera, ctx.renderer
  // ctx.anchor       Vector3, ground centre of the project's plot (flat area, radius ~5 units, fades into terrain by ~11)
  // ctx.heightAt(x,z) board height in world units
  // ctx.openReader(id, {delay})  opens the booklet (project.booklet in app config), ctx.closeReader(), ctx.isReaderOpen()
  const root = new ctx.THREE.Group();
  root.position.copy(ctx.anchor);           // origin = plot centre on the ground
  return {
    object: root,                            // app scales it 0 -> 1 when entered (pivot = its origin)
    view: { pos: Vector3, target: Vector3 }, // WORLD-space camera pose the app flies to
    hover(raycaster) { return bool },        // optional: pointer over something clickable
    click(raycaster) {},                     // optional
    onReaderClose() {},                      // optional
    update(timeSec, nowMs, { hovered, readerOpen }) {}, // optional, called every frame while visible
    dispose() {},                            // optional, called if replaced
  };
});
```

Notes
- Scene style (blueprint, since 13 Dec): flat sheet at y = 0, paper `#eef0ec`, ink `#2c5aa0`, signal `#e2562b`, background/fog `#e4e7e3` (120 to 260), cool hemisphere light and one shadow-casting sun from (-40, 60, 25). Each plot is an 11 x 11 hatched square. Set `castShadow` / `receiveShadow` on your meshes.
- Current thesis destination: `envs/thesis-3d.js` wraps `envs/thesis-scene.iife.js` (scaled 0.8, book at anchors.book, camera = views.overview). `envs/thesis-book.js` is the simpler book-only version.
- The floating book factory lives in `site-src/src/envs/book.js`.
- Opening from disk (file://) blocks `fetch`, so external .glb / .json files only load when the site is served (e.g. `npx serve`). Embed assets as data URLs or procedural geometry if it must work by double-click.
- Source for app.js lives in `/mnt/project-files/site-src/` (build: `npx esbuild src/main.js --bundle --minify --format=iife --outfile=../site/app.js`).
