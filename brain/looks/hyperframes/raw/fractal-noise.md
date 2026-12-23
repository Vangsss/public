# Fractal Noise

> Soft grey fractal noise drifts across the frame like slow clouds. A WebGPU shader from the Shaders library (shaders.com, MIT).

# Fractal Noise

Soft grey fractal noise drifts across the frame like slow clouds. A WebGPU shader from the Shaders library (shaders.com, MIT).

**Fractal Noise**

```html fractal-noise.html theme={null}
<!doctype html>
<html>
  <head>
    <meta charset="utf-8" />
    <style>
      [data-composition-id="fractal-noise"] canvas[data-shader] {
        position: absolute;
        inset: 0;
        width: 1920px;
        height: 1080px;
        display: block;
        background: #000;
      }
    </style>
  </head>
  <body>
    <div
      data-composition-id="fractal-noise"
      data-start="0"
      data-duration="2"
      data-width="1920"
      data-height="1080"
      data-requires-webgpu
      data-no-timeline
      style="position: relative; width: 1920px; height: 1080px; overflow: hidden; background: #000"
    >
      <canvas data-shader="FractalNoise" width="1920" height="1080"></canvas>
    </div>
    <script src="lib/shaders.iife.js"></script>
  </body>
</html>
```

Copy npx hyperframes add fractal-noise to the clipboard

That writes `compositions/fractal-noise.html`, plus 2 supporting files under `compositions/lib/`.

## Add it to your video

It runs for 2 seconds at 1920×1080. Paste this into your composition:

```html index.html theme={null}
<div
  data-composition-id="fractal-noise"
  data-composition-src="compositions/fractal-noise.html"
  data-start="0"
  data-duration="2"
  data-track-index="1"
  data-width="1920"
  data-height="1080"
></div>
```

Move it in time with `data-start`. Put it on a different timeline row with
`data-track-index`. See [data attributes](https://hyperframes.heygen.com/concepts/data-attributes.md) for the rest.

Tagged `webgpu` `webgpu-shader` `background` `noise` `texture` `clouds`.

## Related topics

* [Browse the complete Catalog](https://hyperframes.heygen.com/catalog.md)
* [Add assets and Catalog items in the browser editor](https://hyperframes.heygen.com/studio/assets-and-blocks.md)
* [Put blocks together into one video](https://hyperframes.heygen.com/concepts/compositions.md)


## Related topics

- [Domain Warp Dissolve](https://hyperframes.heygen.com/catalog/blocks/domain-warp-dissolve.md)
- [Per-pixel effects with data-vfx-chain](https://hyperframes.heygen.com/guides/vfx-chain.md)
- [Changelog](https://hyperframes.heygen.com/changelog.md)
