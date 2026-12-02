# Hill Solar Project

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
| [Monitor](https://solar.marcosantana.dev) (`solar-diario.html`) | The front page. The battery, the panel and the loads by the last reading typed in, two charts of the readings over time, and the form for new readings (panel volts and watts, battery volts and amps, charge level, sky, devices running). The readings live in one file, `data/leituras.js`, so every device shows the same list; a new one stays in the browser until it is added to that file. |
| [The system](https://solar.marcosantana.dev/solar-resumo) (`solar-resumo.html`) | The whole system on one page: how it connects, what is on hand and what is missing, the power-up order, the controller settings, the energy budget, and a future home-built monitor. |
| [Detailed page](https://solar.marcosantana.dev/solar-build) (`solar-build.html`) | Every part, the build plan by phase, the golden rules and the checks to make when the boxes arrive. |
| [Cart assembly](https://solar.marcosantana.dev/solar-montagem) (`solar-montagem.html`) | A 3D model of the cart you can turn and zoom, and 16 steps in building order. Each step shows what to do, which cables it uses, what to measure, and photos of the real build. |
| [The clamp meter, from zero](https://solar.marcosantana.dev/solar-multimetro) (`solar-multimetro.html`) | Lessons for someone who has never held a meter, one small thing per screen. Two parts so far: DC volts (is the battery off?) and the continuity beep (is this cable really connected?). |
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

The live site is a static deployment of the same files, with `solar-diario.html` also served as the home page.

## What is in the repository

```
solar-resumo.html        the system: installer brief
solar-build.html         detailed page
solar-montagem.html      cart assembly, 3D and step by step
solar-multimetro.html    clamp meter lessons
solar-diario.html        the monitor: the site's front page
data/leituras.js         every reading, in one place; the monitor loads it
solar-system.md          build plan, English
solar-system.pt-BR.md    build plan, Brazilian Portuguese
img/build/               photos of the build shown on the assembly page (with thumbnails in t/)
img/monitor/             example photos for the future monitor project
img/readme/              the two screenshots on this page
vendor/three.min.js      three.js r128
```

`solar-montagem-a.html` is an earlier snapshot of the assembly page, kept for reference.

## Status

The system has been running since 30 November 2026: the cart is fully wired, every connection was checked by photo and by meter, and the panel charges the battery through the controller. First reading under cloud: 125 W from the panel, 9 A into the battery. On 1 December, in direct sun, it took the battery from 48 % to 100 % in about five hours, peaking at 650 W. The office now runs from it: a Starlink Mini, two laptops and a monitor, about 95 W in all, inverter included. On 2 December it carried the office through its first grid outage.

Still to do, each with its own step on the assembly page: bringing the panel cable in from the back (step 14), tying the cables (step 15), earthing the panel frame to a rod (step 16; the parts are on the purchase list of the system page), and the re-tightening rounds.

## Measurements

Every number here was read by hand from the controller, the battery and the inverter, and typed into the monitor. The readings are in [`data/leituras.js`](data/leituras.js), one row per date and time, and the last column names the row each figure comes from. All dates are in 2026.

| What | Measured | Rated value or limit | Reading |
|---|---|---|---|
| First charge, under cloud | 125 W from the panel, 9 A into the battery | 630 W panel | 30 Nov, 15:03 |
| Panel in the hill's shadow, under cloud | 47 W | | 30 Nov, 17:48 |
| Panel in the hill's shadow, later afternoon | 77.5 W | | 1 Dec, 16:42 |
| Peak panel power, broken cloud | 650 W | 630 W panel; 720 W controller input at 12 V | 1 Dec, 10:35 |
| Peak charging current | 45 A | 60 A controller | 1 Dec, 10:35 |
| Highest battery voltage while charging | 14.4 V | 14.4 V, the battery's maximum charging voltage | 1 Dec, 10:35 onwards |
| Hottest controller heat sink | 62.8 °C at 40.7 A | above 65 °C the controller reduces the charge | 1 Dec, 09:48 |
| Full charge in direct sun | 48 % to 100 % in 5 h 10 min | 280 Ah battery, about 3.6 kWh | 1 Dec, 08:58 to 14:08 |
| Starlink Mini alone | 20 W inverter load, 35 W from the panel | 1000 W inverter | 1 Dec, 14:47 |
| Starlink Mini and Dell 27″ monitor | 50 W inverter load, 63 W from the panel | | 1 Dec, 14:50 |
| The above plus a MacBook Pro and a Dell Latitude, both fully charged | 78 W inverter load, 95 W from the panel | | 1 Dec, 15:05 |

With the battery full, the controller takes from the panel only what is being used. So in the last three rows "from the panel" is the whole draw, and the 13 to 17 W above the inverter load is what the inverter and the controller use themselves.

The rated values and limits come from the manufacturers' datasheets and manuals, which are linked under "Fontes" at the foot of [the system page](https://solar.marcosantana.dev/solar-resumo).

## A word of caution

This is one person's record of one build. It follows the manuals of these specific parts and was checked step by step, but it is not professional electrical advice, and a different battery, controller or inverter needs its own numbers. A 12 V battery of this size can deliver hundreds of amps into a short circuit: fuse it, keep it switched off while you work, and measure before you touch.

## Credits

- [three.js](https://threejs.org), MIT licence.
- The example photos in `img/monitor/` come from Wikimedia Commons and are credited where they appear on the page.
- The plan, the pages and drawings, and the step-by-step guidance at the bench, from the first crimped ferrule to the first charge, came from [Claude Code](https://claude.com/claude-code). None of this would have been possible without that help.

---

## Em português

Um primeiro sistema solar off-grid de 12 V para um escritório em casa, no interior do Brasil, montado pelo próprio dono sem experiência anterior em elétrica, e o guia passo a passo escrito durante a montagem.

O site está em **[solar.marcosantana.dev](https://solar.marcosantana.dev)**, em português por padrão. Ele tem o resumo para o instalador, a página detalhada, a montagem do carrinho em 3D etapa por etapa, e as lições do alicate amperímetro para quem nunca usou um. Cada página é um único arquivo HTML: basta abrir no navegador.
