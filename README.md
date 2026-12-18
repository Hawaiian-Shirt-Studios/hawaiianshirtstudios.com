# Hawaiian Shirt Studios

An independent studio making apps and games for Apple devices.

[**Kingsley Writer**](kingsley-writer.html) is our novel-writing app for Mac, iPad and iPhone.
The studio page introduces the writing workspace through four views of the same fictional project.

Our first game, **Neon Landing**, is a calm iOS game about drawing flight paths and
landing planes. [Out now on the App Store](https://apps.apple.com/us/app/neon-landing/id6802797037).

- Web: [hawaiianshirtstudios.com](https://hawaiianshirtstudios.com)
- Email: contact@hawaiianshirtstudios.com
- X: [@HawaiianStudios](https://x.com/HawaiianStudios)

## Local review

This static site needs no build step. Use Python 3 to preview the [homepage](http://127.0.0.1:4322/) and [Kingsley Writer](http://127.0.0.1:4322/kingsley-writer) with extensionless URLs.

```sh
python3 scripts/preview.py --writer 4321
```

Start the companion Kingsley Writer site separately on port 4321 for the full journey. The studio preview binds only to loopback, disables both analytics scripts, blocks remote connections and serves the studio’s public files. The optional `--writer` flag redirects product links in the HTML to the local companion site. Omit the flag to inspect production links. The source always uses https://kingsleywriter.com/. Use `--port` to change the studio port.

With both previews running on their default ports, use the sibling website's installed Playwright package and its Chromium and WebKit browsers to run the local checks.

```sh
NODE_PATH=../kingsleywriter.com/node_modules node scripts/check.cjs
```

The checks cover the two-tone Kingsley Writer name, both product journeys, pointer movement, anchor and control stability, live changes to Reduce Motion, the four tour selections, linked destinations, 320 to 1440 px layouts, 200% text, keyboard control, emulated touch and no-script access. Physical devices and assistive technologies need separate review.

## Studio artwork and motion

The original transparent mark lives in the studio masthead. The hero is a separate illustration drawn as four SVG layers in `assets/coast/`. Each uses the same 900 × 760 viewBox. The bay, tide, grove and floatplane have independent movement, with constant drop shadows and a stationary text column. The studio social card is a 1200 × 630 crop of this composition. The Neon Landing section uses two of the existing App Store screenshots.

Both pages share a local copy of `public/scenes.js` from the Kingsley Writer website, stored in `assets/kingsley-writer/scenes.js`. Refresh the copy and the matching scene styles in kingsley-writer.css when the source changes. Keep the still and canvas crop aligned. Only the still blurs, and the complete group of layers fades in before pointer movement begins. `data-plane` controls the relative movement of separate illustrated layers. `data-scene` selects the cutout paths for the book or lighthouse. The original artwork stays visible with scripts off or Reduce Motion on. To review, move the pointer across each scene, scroll between sections and toggle Reduce Motion while the page is open.

## Kingsley Writer media and launch checks

The product images in `assets/kingsley-writer/` are copies of public web derivatives from the Kingsley Writer site at `1eee455`. The composed app icon and K are separate marks. The book and lighthouse are editorial illustrations. The four workspace views and responsive details use the synthetic *The Glass Sea* Mac design preview. See that project's `docs/MEDIA.md` for sources, capture details and replacement criteria. Lora Italic 400 comes from @fontsource/lora 5.3.1 (Latin WOFF2). The social card is refreshed from the Lora version of the product site. Inter and Lora licenses accompany the fonts. The studio product link, heading, hero and tour title use upright Inter for Kingsley and Lora italic for Writer with -0.08em word spacing. The light studio background uses a deeper violet for contrast. Navigation, buttons and prose keep plain text.

Treat the product copy as launch copy for local review. Before publication, confirm supported devices and shipping features, replace preview imagery with approved release captures, review the studio’s privacy and terms coverage, and verify the production Kingsley Writer pages are live. The app page has no purchase or store links.

## Font licenses

The studio and product pages self-host six font families under the [SIL Open Font License 1.1](https://openfontlicense.org/open-font-license-official-text/). Keep these notices with the WOFF2 files when copying or deploying the site.

- The Kingsley Writer wordmark uses [Inter](assets/fonts/inter-LICENSE.txt) and [Lora Italic](assets/fonts/lora-LICENSE.txt).
- The studio and game pages use [Oregano](assets/fonts/oregano-LICENSE.txt), [Poppins](assets/fonts/poppins-LICENSE.txt), [JetBrains Mono](assets/fonts/jetbrains-mono-LICENSE.txt) and [Bitcount Grid Single](assets/fonts/bitcount-grid-single-LICENSE.txt).

The four studio notices use the copyright statements embedded in the shipped font files and the matching [Google Fonts license text](https://github.com/google/fonts/tree/main/ofl). Bitcount Grid Single 1.0 credits 2024 in the bundled font. Preserve that notice when updating the family. Recheck the license and reserved names before modifying a font file.
