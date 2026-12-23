# Vignette

> Cinematic radial vignette overlay using a pure-CSS gradient — darkens the edges to pull focus toward the center

# Vignette

Cinematic radial vignette overlay using a pure-CSS gradient — darkens the edges to pull focus toward the center

**Vignette**

```html vignette.html theme={null}
<!--
  Vignette — cinematic radial darkening overlay.

  Usage: paste this snippet inside your composition's positioned stage.
  The overlay covers the full viewport with pointer-events: none so it
  sits on top of all content without blocking interaction.

  Customize:
  - --vignette-color: edge color and alpha (default rgba(0, 0, 0, 0.7))
  - --vignette-size: where the transparent center ends (default 45%)
  - --vignette-edge: where the color reaches its final stop (default 100%)
  - --vignette-shape: ellipse | circle (default ellipse)
  - z-index: defaults to 90 so grain-overlay (100) reads on top
-->

<div
  id="hf-vignette"
  style="
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    pointer-events: none;
    z-index: 90;
  "
></div>

<style>
  #hf-vignette {
    background: radial-gradient(
      var(--vignette-shape, ellipse) at center,
      transparent var(--vignette-size, 45%),
      var(--vignette-color, rgba(0, 0, 0, 0.7)) var(--vignette-edge, 100%)
    );
  }
</style>

<!--
  Timeline integration example (add to your composition's GSAP timeline):

  // Fade the vignette in over the first second
  tl.fromTo("#hf-vignette",
    { "--vignette-color": "rgba(0, 0, 0, 0)" },
    { "--vignette-color": "rgba(0, 0, 0, 0.7)", duration: 1, ease: "power2.out" },
    0,
  );

  // Or breathe the size in and out (works with any easing)
  tl.to("#hf-vignette", { "--vignette-size": "35%", duration: 1, ease: "sine.inOut" }, 2);
-->
```

Copy npx hyperframes add vignette to the clipboard

That writes one file: `compositions/components/vignette.html`.

## Paste it into your composition

Open `compositions/components/vignette.html` and copy what is inside into your own composition.
The file opens with a comment header that walks you through it.

A component has no size or duration of its own. It takes both from the composition
you paste it into.

Tagged `vignette` `overlay` `cinematic` `effect`.

## Related topics

* [Browse the complete Catalog](https://hyperframes.heygen.com/catalog.md)
* [Add assets and Catalog items in the browser editor](https://hyperframes.heygen.com/studio/assets-and-blocks.md)
* [Put blocks together into one video](https://hyperframes.heygen.com/concepts/compositions.md)


## Related topics

- [Colour, effects, 3D and generated art](https://hyperframes.heygen.com/prompting/color-grading.md)
- [Aurora Drift](https://hyperframes.heygen.com/catalog/components/aurora-drift.md)
- [On-Screen Display Effect](https://hyperframes.heygen.com/catalog/components/yt-screen-warp.md)
