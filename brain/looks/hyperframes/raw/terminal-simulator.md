# Terminal Simulator

> A terminal window types commands and streams log output.

# Terminal Simulator

A terminal window types commands and streams log output.

**Terminal Simulator**

```html terminal-simulator.html theme={null}
<!--
  Terminal Simulator - catalog component for HyperFrames.

  Paste the markup and CSS into a composition. Drive the timeline integration
  from a paused GSAP timeline so renders remain deterministic.
-->

<div class="hf-catalog-terminal-simulator">
  <div class="chrome"><span class="dot"></span><span>Terminal Simulator</span></div>
  <div class="body">
    <div class="files">index.html<br />style.css<br />timeline.js</div>
    <div class="editor">
      <span class="line" style="width: 92%"></span><span class="line" style="width: 72%"></span
      ><span class="line" style="width: 84%"></span><span class="line" style="width: 58%"></span
      ><span class="line" style="width: 78%"></span>
    </div>
  </div>
  <div class="terminal">$ hyperframes render --skill=terminal-simulator</div>
</div>

<style>
  .hf-catalog-terminal-simulator {
    --hf-accent: var(--accent, #18181b);
    --hf-ink: #111827;
    --hf-muted: #6b7280;
    --hf-surface: #ffffff;
    color: var(--hf-ink);
    font-family: Inter, system-ui, sans-serif;
  }
  .hf-catalog-terminal-simulator {
    width: 760px;
    border-radius: 24px;
    overflow: hidden;
    background: #0f172a;
    color: #e4e4e7;
    box-shadow: 0 28px 80px rgba(15, 23, 42, 0.2);
    font-family: ui-monospace, Menlo, monospace;
  }
  .hf-catalog-terminal-simulator .chrome {
    height: 48px;
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 0 18px;
    background: #111827;
    color: #94a3b8;
  }
  .hf-catalog-terminal-simulator .dot {
    width: 11px;
    height: 11px;
    border-radius: 999px;
    background: #ef4444;
    box-shadow:
      18px 0 #f59e0b,
      36px 0 #22c55e;
  }
  .hf-catalog-terminal-simulator .body {
    display: grid;
    grid-template-columns: 210px 1fr;
    min-height: 340px;
  }
  .hf-catalog-terminal-simulator .files {
    padding: 22px;
    border-right: 1px solid rgba(148, 163, 184, 0.18);
    color: #94a3b8;
  }
  .hf-catalog-terminal-simulator .editor {
    padding: 22px;
    display: grid;
    gap: 12px;
  }
  .hf-catalog-terminal-simulator .line {
    display: block;
    height: 16px;
    border-radius: 999px;
    background: rgba(228, 228, 231, 0.18);
    transform: scaleX(var(--hf-line, 1));
    transform-origin: left center;
    opacity: var(--hf-line-opacity, 1);
  }
  .hf-catalog-terminal-simulator .terminal {
    padding: 18px 22px 24px;
    border-top: 1px solid rgba(148, 163, 184, 0.18);
    color: #86efac;
    min-height: 78px;
  }
</style>

<!--
  Timeline integration:
  tl.fromTo('.hf-catalog-terminal-simulator .line', { '--hf-line': 0, '--hf-line-opacity': 0 }, { '--hf-line': 1, '--hf-line-opacity': 1, duration: 0.24, stagger: 0.08, ease: 'power2.out' }, startTime); tl.fromTo('.hf-catalog-terminal-simulator .terminal', { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.34, ease: 'power2.out' }, startTime + 0.48);
-->
```

Copy npx hyperframes add terminal-simulator to the clipboard

That writes one file: `compositions/components/terminal-simulator.html`.

## Paste it into your composition

Open `compositions/components/terminal-simulator.html` and copy what is inside into your own composition.
The file opens with a comment header that walks you through it.

A component has no size or duration of its own. It takes both from the composition
you paste it into.

Tagged `code-animation`.

## Related topics

* [Browse the complete Catalog](https://hyperframes.heygen.com/catalog.md)
* [Add assets and Catalog items in the browser editor](https://hyperframes.heygen.com/studio/assets-and-blocks.md)
* [Put blocks together into one video](https://hyperframes.heygen.com/concepts/compositions.md)


## Related topics

- [Code Terminal Run](https://hyperframes.heygen.com/catalog/components/code-terminal-run.md)
- [Text, captions and code on screen](https://hyperframes.heygen.com/prompting/captions-catalog.md)
- [Scramble Reveal](https://hyperframes.heygen.com/catalog/components/scramble-reveal.md)
