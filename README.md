# Hillside Office Solar

A first 12 V off-grid solar system for a home office in rural Brazil, built by its owner with no prior electrical experience, and the step-by-step guide that was written while building it.

**Live site: [solar.marcosantana.dev](https://solar.marcosantana.dev)** (Portuguese by default, English one tap away)

[![The cart assembly page: a 3D model of the cart with the steps beside it](img/readme/assembly.jpg)](https://solar.marcosantana.dev/solar-montagem)

## The system

```
Helius 630 W panel
   └─ 25 A DC breaker
        └─ PowMr 60 A MPPT controller
             └─ 63 A DC breaker
                  └─ Felicity 12.8 V 280 Ah LiFePO4 battery
                       └─ MEGA 100 A fuse
                            └─ Knup 1000 W pure-sine inverter (12 V DC → 110 V AC)
```

Everything except the panel lives on a wooden cart on casters: the battery on the lower shelf, the inverter on the middle shelf, the breaker box and the fuse on the timber under the lid, and the controller on a non-flammable plate on the outside of one end.

## The pages

| Page | What it is |
|---|---|
| [Installer brief](https://solar.marcosantana.dev) (`solar-resumo.html`) | The whole system on one page: how it connects, what is on hand and what is missing, the power-up order, the controller settings, the energy budget, and a future home-built monitor. |
| [Detailed page](https://solar.marcosantana.dev/solar-build) (`solar-build.html`) | Every part, the build plan by phase, the golden rules and the checks to make when the boxes arrive. |
| [Cart assembly](https://solar.marcosantana.dev/solar-montagem) (`solar-montagem.html`) | A 3D model of the cart you can turn and zoom, and 14 steps in building order. Each step shows what to do, which cables it uses, what to measure, and photos of the real build. |
| [The clamp meter, from zero](https://solar.marcosantana.dev/solar-multimetro) (`solar-multimetro.html`) | Lessons for someone who has never held a meter, one small thing per screen. Two parts so far: DC volts (is the battery off?) and the continuity beep (is this cable really connected?). |
| [Readings log](https://solar.marcosantana.dev/solar-diario) (`solar-diario.html`) | A form for the daily readings from the controller and the battery (panel volts and watts, battery volts and amps, charge level, sky). The entries build up by day and stay in the browser, with copy, download and restore. |
| Build plan (`solar-system.md`, `solar-system.pt-BR.md`) | The same plan as plain text, in English and in Brazilian Portuguese. |

[![The meter lessons: the first beep, with the two probe tips together](img/readme/meter.jpg)](https://solar.marcosantana.dev/solar-multimetro#p11)

## How it is made

- **Plain files.** Each page is a single HTML file with its own CSS and JavaScript. There is no build step and no framework.
- **Bilingual.** Every text exists in Portuguese and English in the same file, and each page remembers the language you chose.
- **Drawn, not photographed.** The wiring drawings, the meter and its dial are SVG generated in the page. The cart is a [three.js](https://threejs.org) scene built from its real measurements.
- **Light and dark.** The pages follow the system theme.
- **Works from a phone at the workbench.** Large tap targets, a fixed back and next bar, and progress saved in the browser.

## Run it

Open any of the `.html` files in a browser. Nothing needs to be installed; the only local dependency is `vendor/three.min.js`, used by the assembly page.

The live site is a static deployment of the same files, with `solar-resumo.html` also served as the home page.

## What is in the repository

```
solar-resumo.html        installer brief (the home page)
solar-build.html         detailed page
solar-montagem.html      cart assembly, 3D and step by step
solar-multimetro.html    clamp meter lessons
solar-diario.html        daily readings log
solar-system.md          build plan, English
solar-system.pt-BR.md    build plan, Brazilian Portuguese
img/build/               photos of the build shown on the assembly page (with thumbnails in t/)
img/monitor/             example photos for the future monitor project
img/readme/              the two screenshots on this page
dropbox/                 the original photos, named by date and content
vendor/three.min.js      three.js r128
```

`solar-montagem-a.html` is an earlier snapshot of the assembly page, kept for reference.

## Status

The system has been running since 30 November 2026: the cart is fully wired, every connection was checked by photo and by meter, and the panel charges the battery through the controller. First reading under cloud: 125 W from the panel, 9 A into the battery. Still to do: earthing (rod and surge protector), tidying the cables, and the re-tightening rounds.

## A word of caution

This is one person's record of one build. It follows the manuals of these specific parts and was checked step by step, but it is not professional electrical advice, and a different battery, controller or inverter needs its own numbers. A 12 V battery of this size can deliver hundreds of amps into a short circuit: fuse it, keep it switched off while you work, and measure before you touch.

## Credits

- [three.js](https://threejs.org), MIT licence.
- The example photos in `img/monitor/` come from Wikimedia Commons and are credited where they appear on the page.
- The pages, drawings and plans were written with [Claude Code](https://claude.com/claude-code).

---

## Em português

Um primeiro sistema solar off-grid de 12 V para um escritório em casa, no interior do Brasil, montado pelo próprio dono sem experiência anterior em elétrica, e o guia passo a passo escrito durante a montagem.

O site está em **[solar.marcosantana.dev](https://solar.marcosantana.dev)**, em português por padrão. Ele tem o resumo para o instalador, a página detalhada, a montagem do carrinho em 3D etapa por etapa, e as lições do alicate amperímetro para quem nunca usou um. Cada página é um único arquivo HTML: basta abrir no navegador.
