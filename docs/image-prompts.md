# Daymark: image generation prompts

One prompt for every image slot on the site. Every prompt is self-contained: it carries the shared photographic style, the subject, the format and the things to avoid, so you can paste any single block into an image generator on its own.

## How to use this file

1. Paste the text block of each image into your generator (Midjourney, Flux, Imagen, DALL-E, Firefly, Ideogram and so on). Set the aspect ratio in the tool as well if it has a separate control.
2. Generate at the highest quality setting. If the tool can't reach the stated pixel size, upscale with a photographic upscaler (for example Topaz Gigapixel with the "Natural" model or Magnific at low creativity) and avoid "creative" upscaling that invents detail.
3. Check each result at 100% zoom: straight verticals, real furniture legs, no melted objects, no text. Regenerate rather than fix anything that looks synthetic.
4. Save it with the file name given, as a JPEG at about 85% quality, under `public/images/` in the repo. Keep long edges between 2400 and 4000 px for the web; keep the full-size original elsewhere.
5. Send me the files (or push them to the repo) and I'll wire them into the site. Each slot already has a `src` option in `src/components/Media.astro`.

## Shared style (already included in every prompt)

- **Rooms:** editorial interior photography, 24mm tilt-shift, f/8, tripod, corrected verticals, natural window light only, Kodak Portra 400 tonality, fine grain, real material texture, styled but lived-in, no people.
- **Portraits:** 85mm at f/2.2, side window light, real unretouched skin, candid expression, muted natural clothing.
- **Details:** 90mm macro at f/4, raking window light, tactile materials.
- **Palette:** granite grey, deep spruce green, salt white, warm white oak, one small rust-orange accent.
- **Seasons:** most rooms read as Maine in the cold months (low sun, snow outside) because the site is about designing for winter light; summer cottage and porch shots are the exceptions.
- **Consistency tip:** generate all images of one project in a single session, reuse its first image as a style or image reference (Midjourney `--sref` or `--cref`, Flux Redux, or the tool's reference image), and keep the same seed where the tool allows it.

---

## Home page

The home hero uses the Bayview Saltbox kitchen image from the projects section (image 17). Selected work, the mega menu and the journal list reuse project and journal images.

### 1. Hero detail: wool throw on window seat

- **File:** `public/images/home/hero-detail-window-seat.jpg`
- **Where it appears:** Home hero, small tilted card overlapping the arched window
- **Aspect ratio and size:** 3:4, at least 3000 x 4000 px

```text
Photorealistic close-up still-life photograph for the website of Daymark, an interior design studio in Portland, Maine. Shot on a full-frame camera with a 90mm macro lens at f/4, ISO 100, natural raking window light that reveals texture, soft believable shadows. Materials must look real and tactile, with natural imperfections, dust-free but not sterile. Gentle film-like tonality similar to Kodak Portra 400, very fine grain, restrained true-to-life colour within a palette of granite grey, spruce green, salt white, warm oak and a small rust-orange accent. No people, no hands unless stated. SUBJECT: A folded heavy undyed wool blanket with a fringed edge and a deep spruce-green stripe, resting on a painted window-seat cushion in natural oatmeal linen. Low winter sun from the left rakes across the weave. Out of focus behind it, a small-paned window with a glimpse of a grey harbor. Quiet, warm, intimate. FORMAT: aspect ratio 3:4, at least 3000 x 4000 px, maximum detail and sharpness at 100% zoom, clean high-resolution JPEG suitable for a full-screen website image, no upscaling artefacts, no compression blocks. Avoid: CGI or 3D-render look, plastic or waxy surfaces, oversaturated colour, over-sharpening, HDR halos, glowing edges, warped or bent straight lines, melted or merged objects, furniture with impossible geometry or missing legs, duplicated objects, floating items, extra or misaligned windows, garbled text, readable labels, logos, brand names, watermarks, signatures, frames or borders, fisheye distortion, tilted horizon, perfect symmetry, staged-showroom gloss, people (unless stated), distorted hands or faces.
```

Midjourney users: add `--ar 3:4 --style raw`. Tools with a separate negative prompt: paste the sentence that begins with "Avoid" there as well.

### 2. Manifesto: low winter light across a pine floor

- **File:** `public/images/home/manifesto-winter-light.jpg`
- **Where it appears:** Home, floating image to the left of the "Most rooms are designed for a photograph in July" statement
- **Aspect ratio and size:** 4:5, at least 3200 x 4000 px

```text
Photorealistic editorial interior photograph for the portfolio of Daymark, a high-end interior design studio in Portland, Maine. Shot on a full-frame mirrorless camera (Sony A7R V) with a 24mm tilt-shift lens at f/8, ISO 100, on a tripod at chest height, verticals perfectly corrected, one-point or gentle two-point perspective. Lit only by natural daylight from real windows, with soft, directional, believable shadows and a slight falloff into the corners of the room; no flash, no HDR halos, no artificial glow. Colour is true to life and restrained, with gentle film-like tonality similar to Kodak Portra 400 and very fine natural grain. The studio palette appears naturally in the materials: granite grey, deep spruce green, salt white, warm white oak, and one small rust-orange accent object. Materials must read as real and tactile: visible wood grain and knots, wool and linen weave, limewash mottling, honed stone with natural veining, unlacquered brass with light patina, small honest imperfections such as a slightly creased throw or a worn threshold. Styled but lived-in, uncluttered, nothing glossy or showroom-like. No people. SUBJECT: Late afternoon in February in an old Maine farmhouse. Two long parallelograms of low golden sunlight fall from small-paned windows across a wide-plank pine floor worn pale at the centre, and climb the base of a limewashed wall. A single spindle-back chair and the corner of a braided wool rug at the edge of frame. Mostly floor and light, very quiet composition, deep soft shadows. FORMAT: aspect ratio 4:5, at least 3200 x 4000 px, maximum detail and sharpness at 100% zoom, clean high-resolution JPEG suitable for a full-screen website image, no upscaling artefacts, no compression blocks. Avoid: CGI or 3D-render look, plastic or waxy surfaces, oversaturated colour, over-sharpening, HDR halos, glowing edges, warped or bent straight lines, melted or merged objects, furniture with impossible geometry or missing legs, duplicated objects, floating items, extra or misaligned windows, garbled text, readable labels, logos, brand names, watermarks, signatures, frames or borders, fisheye distortion, tilted horizon, perfect symmetry, staged-showroom gloss, people (unless stated), distorted hands or faces.
```

Midjourney users: add `--ar 4:5 --style raw`. Tools with a separate negative prompt: paste the sentence that begins with "Avoid" there as well.

### 3. Manifesto: lamp-lit reading corner at dusk

- **File:** `public/images/home/manifesto-reading-corner.jpg`
- **Where it appears:** Home, floating image to the right of the manifesto statement
- **Aspect ratio and size:** 3:4, at least 3000 x 4000 px

```text
Photorealistic editorial interior photograph for the portfolio of Daymark, a high-end interior design studio in Portland, Maine. Shot on a full-frame mirrorless camera (Sony A7R V) with a 24mm tilt-shift lens at f/8, ISO 100, on a tripod at chest height, verticals perfectly corrected, one-point or gentle two-point perspective. Lit only by natural daylight from real windows, with soft, directional, believable shadows and a slight falloff into the corners of the room; no flash, no HDR halos, no artificial glow. Colour is true to life and restrained, with gentle film-like tonality similar to Kodak Portra 400 and very fine natural grain. The studio palette appears naturally in the materials: granite grey, deep spruce green, salt white, warm white oak, and one small rust-orange accent object. Materials must read as real and tactile: visible wood grain and knots, wool and linen weave, limewash mottling, honed stone with natural veining, unlacquered brass with light patina, small honest imperfections such as a slightly creased throw or a worn threshold. Styled but lived-in, uncluttered, nothing glossy or showroom-like. No people. SUBJECT: Blue-hour dusk in winter: a deep wool armchair in faded rust, a linen-shaded brass floor lamp switched on and casting a warm pool of light, a stack of books and a ceramic mug on a small oak side table, a window behind showing cold blue dusk over snowy spruce trees. Warm interior light balanced against the cool window, natural mixed-light colour, no glow halos. FORMAT: aspect ratio 3:4, at least 3000 x 4000 px, maximum detail and sharpness at 100% zoom, clean high-resolution JPEG suitable for a full-screen website image, no upscaling artefacts, no compression blocks. Avoid: CGI or 3D-render look, plastic or waxy surfaces, oversaturated colour, over-sharpening, HDR halos, glowing edges, warped or bent straight lines, melted or merged objects, furniture with impossible geometry or missing legs, duplicated objects, floating items, extra or misaligned windows, garbled text, readable labels, logos, brand names, watermarks, signatures, frames or borders, fisheye distortion, tilted horizon, perfect symmetry, staged-showroom gloss, people (unless stated), distorted hands or faces.
```

Midjourney users: add `--ar 3:4 --style raw`. Tools with a separate negative prompt: paste the sentence that begins with "Avoid" there as well.

### 4. Studio note: portrait of Maren Hale, founder

- **File:** `public/images/home/note-maren-hale.jpg`
- **Where it appears:** Home, "A small studio by the water" section, cropped to an arch shape
- **Aspect ratio and size:** 4:5, at least 3200 x 4000 px

```text
Photorealistic environmental portrait for the team page of Daymark, an interior design studio in Portland, Maine. Shot on a full-frame camera with an 85mm lens at f/2.2, ISO 200, natural window light from the side, soft fill from a pale wall, no studio strobes. Real human skin with visible pores, fine lines and natural unevenness, no retouching, no beauty filter, no smoothing; natural hair with flyaways; relaxed, candid expression, not a stock-photo smile. Clothing is simple, good-quality and slightly worn: wool, linen, cotton, denim, in muted greys, greens, oatmeal and navy. Gentle film-like tonality similar to Kodak Portra 400 with very fine grain, true-to-life colour, shallow depth of field with a softly blurred studio background of worktables, sample boards and timber. SUBJECT: Maren Hale, the founder, a woman in her early forties with shoulder-length dark blonde hair tucked behind one ear, light freckles, wearing a charcoal merino sweater with pushed-up sleeves. She stands at a large oak worktable covered with fabric swatches and a rolled floor plan, one hand resting on the table, looking just past the camera with a calm, thoughtful half-smile. Keep her centred with space above the head, because the image is cropped into a tall arch. FORMAT: aspect ratio 4:5, at least 3200 x 4000 px, maximum detail and sharpness at 100% zoom, clean high-resolution JPEG suitable for a full-screen website image, no upscaling artefacts, no compression blocks. Avoid: CGI or 3D-render look, plastic or waxy surfaces, oversaturated colour, over-sharpening, HDR halos, glowing edges, warped or bent straight lines, melted or merged objects, furniture with impossible geometry or missing legs, duplicated objects, floating items, extra or misaligned windows, garbled text, readable labels, logos, brand names, watermarks, signatures, frames or borders, fisheye distortion, tilted horizon, perfect symmetry, staged-showroom gloss, people (unless stated), distorted hands or faces.
```

Midjourney users: add `--ar 4:5 --style raw`. Tools with a separate negative prompt: paste the sentence that begins with "Avoid" there as well.

### 5. Process: Listen

- **File:** `public/images/process/listen.jpg`
- **Where it appears:** Home, "How a project runs" stacked card 1 (Listen)
- **Aspect ratio and size:** 5:4, at least 4000 x 3200 px

```text
Photorealistic editorial interior photograph for the portfolio of Daymark, a high-end interior design studio in Portland, Maine. Shot on a full-frame mirrorless camera (Sony A7R V) with a 24mm tilt-shift lens at f/8, ISO 100, on a tripod at chest height, verticals perfectly corrected, one-point or gentle two-point perspective. Lit only by natural daylight from real windows, with soft, directional, believable shadows and a slight falloff into the corners of the room; no flash, no HDR halos, no artificial glow. Colour is true to life and restrained, with gentle film-like tonality similar to Kodak Portra 400 and very fine natural grain. The studio palette appears naturally in the materials: granite grey, deep spruce green, salt white, warm white oak, and one small rust-orange accent object. Materials must read as real and tactile: visible wood grain and knots, wool and linen weave, limewash mottling, honed stone with natural veining, unlacquered brass with light patina, small honest imperfections such as a slightly creased throw or a worn threshold. Styled but lived-in, uncluttered, nothing glossy or showroom-like. No people. SUBJECT: Walking through an old Maine cape house before work begins: an empty kitchen with dated 1980s oak cabinets, morning light, a clipboard with a blank site-survey sheet and a tape measure resting on the counter, a pair of muck boots by the side door. Honest, slightly tired, full of potential. FORMAT: aspect ratio 5:4, at least 4000 x 3200 px, maximum detail and sharpness at 100% zoom, clean high-resolution JPEG suitable for a full-screen website image, no upscaling artefacts, no compression blocks. Avoid: CGI or 3D-render look, plastic or waxy surfaces, oversaturated colour, over-sharpening, HDR halos, glowing edges, warped or bent straight lines, melted or merged objects, furniture with impossible geometry or missing legs, duplicated objects, floating items, extra or misaligned windows, garbled text, readable labels, logos, brand names, watermarks, signatures, frames or borders, fisheye distortion, tilted horizon, perfect symmetry, staged-showroom gloss, people (unless stated), distorted hands or faces.
```

Midjourney users: add `--ar 5:4 --style raw`. Tools with a separate negative prompt: paste the sentence that begins with "Avoid" there as well.

### 6. Process: Draw

- **File:** `public/images/process/draw.jpg`
- **Where it appears:** Home, process card 2 (Draw)
- **Aspect ratio and size:** 5:4, at least 4000 x 3200 px

```text
Photorealistic editorial interior photograph for the portfolio of Daymark, a high-end interior design studio in Portland, Maine. Shot on a full-frame mirrorless camera (Sony A7R V) with a 24mm tilt-shift lens at f/8, ISO 100, on a tripod at chest height, verticals perfectly corrected, one-point or gentle two-point perspective. Lit only by natural daylight from real windows, with soft, directional, believable shadows and a slight falloff into the corners of the room; no flash, no HDR halos, no artificial glow. Colour is true to life and restrained, with gentle film-like tonality similar to Kodak Portra 400 and very fine natural grain. The studio palette appears naturally in the materials: granite grey, deep spruce green, salt white, warm white oak, and one small rust-orange accent object. Materials must read as real and tactile: visible wood grain and knots, wool and linen weave, limewash mottling, honed stone with natural veining, unlacquered brass with light patina, small honest imperfections such as a slightly creased throw or a worn threshold. Styled but lived-in, uncluttered, nothing glossy or showroom-like. No people. SUBJECT: Overhead three-quarter view of a designer's oak desk: hand-drawn floor plans and joinery elevations on tracing paper, a scale ruler, a mechanical pencil, a few paint chips in greys and greens, a wool swatch and a small oak sample. Soft north window light. Drawings show lines only, no readable words or numbers. FORMAT: aspect ratio 5:4, at least 4000 x 3200 px, maximum detail and sharpness at 100% zoom, clean high-resolution JPEG suitable for a full-screen website image, no upscaling artefacts, no compression blocks. Avoid: CGI or 3D-render look, plastic or waxy surfaces, oversaturated colour, over-sharpening, HDR halos, glowing edges, warped or bent straight lines, melted or merged objects, furniture with impossible geometry or missing legs, duplicated objects, floating items, extra or misaligned windows, garbled text, readable labels, logos, brand names, watermarks, signatures, frames or borders, fisheye distortion, tilted horizon, perfect symmetry, staged-showroom gloss, people (unless stated), distorted hands or faces.
```

Midjourney users: add `--ar 5:4 --style raw`. Tools with a separate negative prompt: paste the sentence that begins with "Avoid" there as well.

### 7. Process: Source

- **File:** `public/images/process/source.jpg`
- **Where it appears:** Home, process card 3 (Source)
- **Aspect ratio and size:** 5:4, at least 4000 x 3200 px

```text
Photorealistic editorial interior photograph for the portfolio of Daymark, a high-end interior design studio in Portland, Maine. Shot on a full-frame mirrorless camera (Sony A7R V) with a 24mm tilt-shift lens at f/8, ISO 100, on a tripod at chest height, verticals perfectly corrected, one-point or gentle two-point perspective. Lit only by natural daylight from real windows, with soft, directional, believable shadows and a slight falloff into the corners of the room; no flash, no HDR halos, no artificial glow. Colour is true to life and restrained, with gentle film-like tonality similar to Kodak Portra 400 and very fine natural grain. The studio palette appears naturally in the materials: granite grey, deep spruce green, salt white, warm white oak, and one small rust-orange accent object. Materials must read as real and tactile: visible wood grain and knots, wool and linen weave, limewash mottling, honed stone with natural veining, unlacquered brass with light patina, small honest imperfections such as a slightly creased throw or a worn threshold. Styled but lived-in, uncluttered, nothing glossy or showroom-like. No people. SUBJECT: A maker's workshop in coastal Maine: a white-oak dining chair in progress on a workbench, hand planes and spokeshaves, curls of shaving on the floor, a second finished chair behind, daylight from a large barn window. No people. FORMAT: aspect ratio 5:4, at least 4000 x 3200 px, maximum detail and sharpness at 100% zoom, clean high-resolution JPEG suitable for a full-screen website image, no upscaling artefacts, no compression blocks. Avoid: CGI or 3D-render look, plastic or waxy surfaces, oversaturated colour, over-sharpening, HDR halos, glowing edges, warped or bent straight lines, melted or merged objects, furniture with impossible geometry or missing legs, duplicated objects, floating items, extra or misaligned windows, garbled text, readable labels, logos, brand names, watermarks, signatures, frames or borders, fisheye distortion, tilted horizon, perfect symmetry, staged-showroom gloss, people (unless stated), distorted hands or faces.
```

Midjourney users: add `--ar 5:4 --style raw`. Tools with a separate negative prompt: paste the sentence that begins with "Avoid" there as well.

### 8. Process: Build

- **File:** `public/images/process/build.jpg`
- **Where it appears:** Home, process card 4 (Build)
- **Aspect ratio and size:** 5:4, at least 4000 x 3200 px

```text
Photorealistic editorial interior photograph for the portfolio of Daymark, a high-end interior design studio in Portland, Maine. Shot on a full-frame mirrorless camera (Sony A7R V) with a 24mm tilt-shift lens at f/8, ISO 100, on a tripod at chest height, verticals perfectly corrected, one-point or gentle two-point perspective. Lit only by natural daylight from real windows, with soft, directional, believable shadows and a slight falloff into the corners of the room; no flash, no HDR halos, no artificial glow. Colour is true to life and restrained, with gentle film-like tonality similar to Kodak Portra 400 and very fine natural grain. The studio palette appears naturally in the materials: granite grey, deep spruce green, salt white, warm white oak, and one small rust-orange accent object. Materials must read as real and tactile: visible wood grain and knots, wool and linen weave, limewash mottling, honed stone with natural veining, unlacquered brass with light patina, small honest imperfections such as a slightly creased throw or a worn threshold. Styled but lived-in, uncluttered, nothing glossy or showroom-like. No people. SUBJECT: A house mid-renovation: exposed timber studs, new insulation, a freshly framed doorway, sawhorses with a sheet of plywood, a stepladder, construction lamps switched off, winter daylight through plastic-sheeted windows. Tidy, real job site, no people. FORMAT: aspect ratio 5:4, at least 4000 x 3200 px, maximum detail and sharpness at 100% zoom, clean high-resolution JPEG suitable for a full-screen website image, no upscaling artefacts, no compression blocks. Avoid: CGI or 3D-render look, plastic or waxy surfaces, oversaturated colour, over-sharpening, HDR halos, glowing edges, warped or bent straight lines, melted or merged objects, furniture with impossible geometry or missing legs, duplicated objects, floating items, extra or misaligned windows, garbled text, readable labels, logos, brand names, watermarks, signatures, frames or borders, fisheye distortion, tilted horizon, perfect symmetry, staged-showroom gloss, people (unless stated), distorted hands or faces.
```

Midjourney users: add `--ar 5:4 --style raw`. Tools with a separate negative prompt: paste the sentence that begins with "Avoid" there as well.

### 9. Process: Install

- **File:** `public/images/process/install.jpg`
- **Where it appears:** Home, process card 5 (Install)
- **Aspect ratio and size:** 5:4, at least 4000 x 3200 px

```text
Photorealistic editorial interior photograph for the portfolio of Daymark, a high-end interior design studio in Portland, Maine. Shot on a full-frame mirrorless camera (Sony A7R V) with a 24mm tilt-shift lens at f/8, ISO 100, on a tripod at chest height, verticals perfectly corrected, one-point or gentle two-point perspective. Lit only by natural daylight from real windows, with soft, directional, believable shadows and a slight falloff into the corners of the room; no flash, no HDR halos, no artificial glow. Colour is true to life and restrained, with gentle film-like tonality similar to Kodak Portra 400 and very fine natural grain. The studio palette appears naturally in the materials: granite grey, deep spruce green, salt white, warm white oak, and one small rust-orange accent object. Materials must read as real and tactile: visible wood grain and knots, wool and linen weave, limewash mottling, honed stone with natural veining, unlacquered brass with light patina, small honest imperfections such as a slightly creased throw or a worn threshold. Styled but lived-in, uncluttered, nothing glossy or showroom-like. No people. SUBJECT: A just-finished living room on install day: a linen sofa, a wool rug being the last thing unrolled, framed abstract art leaning against the wall waiting to be hung, a cardboard box and packing blanket at the edge of frame, flowers in a stoneware jug on the oak coffee table. Warm afternoon light, sense of completion. FORMAT: aspect ratio 5:4, at least 4000 x 3200 px, maximum detail and sharpness at 100% zoom, clean high-resolution JPEG suitable for a full-screen website image, no upscaling artefacts, no compression blocks. Avoid: CGI or 3D-render look, plastic or waxy surfaces, oversaturated colour, over-sharpening, HDR halos, glowing edges, warped or bent straight lines, melted or merged objects, furniture with impossible geometry or missing legs, duplicated objects, floating items, extra or misaligned windows, garbled text, readable labels, logos, brand names, watermarks, signatures, frames or borders, fisheye distortion, tilted horizon, perfect symmetry, staged-showroom gloss, people (unless stated), distorted hands or faces.
```

Midjourney users: add `--ar 5:4 --style raw`. Tools with a separate negative prompt: paste the sentence that begins with "Avoid" there as well.

### 10. Materials: granite

- **File:** `public/images/materials/granite.jpg`
- **Where it appears:** Home, "Made in Maine, mostly" bento, large tile (Granite)
- **Aspect ratio and size:** 4:3, at least 4000 x 3000 px

```text
Photorealistic close-up still-life photograph for the website of Daymark, an interior design studio in Portland, Maine. Shot on a full-frame camera with a 90mm macro lens at f/4, ISO 100, natural raking window light that reveals texture, soft believable shadows. Materials must look real and tactile, with natural imperfections, dust-free but not sterile. Gentle film-like tonality similar to Kodak Portra 400, very fine grain, restrained true-to-life colour within a palette of granite grey, spruce green, salt white, warm oak and a small rust-orange accent. No people, no hands unless stated. SUBJECT: A thick slab of honed grey Maine granite used as a kitchen counter edge and a hearthstone, with salt-and-pepper speckling, a few natural quartz veins and a slightly chipped arris. A cast-iron pot and a linen towel rest on it, raking daylight from the left shows the honed texture. FORMAT: aspect ratio 4:3, at least 4000 x 3000 px, maximum detail and sharpness at 100% zoom, clean high-resolution JPEG suitable for a full-screen website image, no upscaling artefacts, no compression blocks. Avoid: CGI or 3D-render look, plastic or waxy surfaces, oversaturated colour, over-sharpening, HDR halos, glowing edges, warped or bent straight lines, melted or merged objects, furniture with impossible geometry or missing legs, duplicated objects, floating items, extra or misaligned windows, garbled text, readable labels, logos, brand names, watermarks, signatures, frames or borders, fisheye distortion, tilted horizon, perfect symmetry, staged-showroom gloss, people (unless stated), distorted hands or faces.
```

Midjourney users: add `--ar 4:3 --style raw`. Tools with a separate negative prompt: paste the sentence that begins with "Avoid" there as well.

### 11. Materials: clay

- **File:** `public/images/materials/clay.jpg`
- **Where it appears:** Home, bento tile (Clay)
- **Aspect ratio and size:** 4:3, at least 4000 x 3000 px

```text
Photorealistic close-up still-life photograph for the website of Daymark, an interior design studio in Portland, Maine. Shot on a full-frame camera with a 90mm macro lens at f/4, ISO 100, natural raking window light that reveals texture, soft believable shadows. Materials must look real and tactile, with natural imperfections, dust-free but not sterile. Gentle film-like tonality similar to Kodak Portra 400, very fine grain, restrained true-to-life colour within a palette of granite grey, spruce green, salt white, warm oak and a small rust-orange accent. No people, no hands unless stated. SUBJECT: Hand-thrown stoneware on an oak shelf: a stack of plates and two mugs in a speckled oatmeal glaze, one bowl in a rust-orange glaze with a drip at the foot, a few square handmade wall tiles leaning behind. Subtle wobble and throwing lines in the pots. FORMAT: aspect ratio 4:3, at least 4000 x 3000 px, maximum detail and sharpness at 100% zoom, clean high-resolution JPEG suitable for a full-screen website image, no upscaling artefacts, no compression blocks. Avoid: CGI or 3D-render look, plastic or waxy surfaces, oversaturated colour, over-sharpening, HDR halos, glowing edges, warped or bent straight lines, melted or merged objects, furniture with impossible geometry or missing legs, duplicated objects, floating items, extra or misaligned windows, garbled text, readable labels, logos, brand names, watermarks, signatures, frames or borders, fisheye distortion, tilted horizon, perfect symmetry, staged-showroom gloss, people (unless stated), distorted hands or faces.
```

Midjourney users: add `--ar 4:3 --style raw`. Tools with a separate negative prompt: paste the sentence that begins with "Avoid" there as well.

### 12. Materials: iron and brass

- **File:** `public/images/materials/iron-brass.jpg`
- **Where it appears:** Home, bento wide strip across the full width (Iron and brass)
- **Aspect ratio and size:** 3:1, at least 6000 x 2000 px

```text
Photorealistic close-up still-life photograph for the website of Daymark, an interior design studio in Portland, Maine. Shot on a full-frame camera with a 90mm macro lens at f/4, ISO 100, natural raking window light that reveals texture, soft believable shadows. Materials must look real and tactile, with natural imperfections, dust-free but not sterile. Gentle film-like tonality similar to Kodak Portra 400, very fine grain, restrained true-to-life colour within a palette of granite grey, spruce green, salt white, warm oak and a small rust-orange accent. No people, no hands unless stated. SUBJECT: A long, low panoramic still life along a painted spruce-green door and oak drawer front: a hand-forged black iron thumb latch, a row of unlacquered brass cup pulls with soft patina, and a heavy iron coat hook. Raking side light picks out hammer marks. Lots of calm negative space; keep the important detail in the middle third. FORMAT: aspect ratio 3:1, at least 6000 x 2000 px, maximum detail and sharpness at 100% zoom, clean high-resolution JPEG suitable for a full-screen website image, no upscaling artefacts, no compression blocks. Avoid: CGI or 3D-render look, plastic or waxy surfaces, oversaturated colour, over-sharpening, HDR halos, glowing edges, warped or bent straight lines, melted or merged objects, furniture with impossible geometry or missing legs, duplicated objects, floating items, extra or misaligned windows, garbled text, readable labels, logos, brand names, watermarks, signatures, frames or borders, fisheye distortion, tilted horizon, perfect symmetry, staged-showroom gloss, people (unless stated), distorted hands or faces.
```

Midjourney users: add `--ar 3:1 --style raw`. Tools with a separate negative prompt: paste the sentence that begins with "Avoid" there as well.

## Services

Each service image appears twice: as a tall panel on the home page (it is cropped very narrow when closed, so keep the subject in the centre) and as a 5:4 image on the Services page.

### 13. Service: full interiors

- **File:** `public/images/services/full-interiors.jpg`
- **Where it appears:** Home services panel "Full interiors" and Services page row
- **Aspect ratio and size:** 5:4, at least 4000 x 3200 px

```text
Photorealistic editorial interior photograph for the portfolio of Daymark, a high-end interior design studio in Portland, Maine. Shot on a full-frame mirrorless camera (Sony A7R V) with a 24mm tilt-shift lens at f/8, ISO 100, on a tripod at chest height, verticals perfectly corrected, one-point or gentle two-point perspective. Lit only by natural daylight from real windows, with soft, directional, believable shadows and a slight falloff into the corners of the room; no flash, no HDR halos, no artificial glow. Colour is true to life and restrained, with gentle film-like tonality similar to Kodak Portra 400 and very fine natural grain. The studio palette appears naturally in the materials: granite grey, deep spruce green, salt white, warm white oak, and one small rust-orange accent object. Materials must read as real and tactile: visible wood grain and knots, wool and linen weave, limewash mottling, honed stone with natural veining, unlacquered brass with light patina, small honest imperfections such as a slightly creased throw or a worn threshold. Styled but lived-in, uncluttered, nothing glossy or showroom-like. No people. SUBJECT: A newly built coastal Maine house: open living and dining room with white oak floors, a long oak dining table with spindle chairs, a large linen sofa, pale plaster walls, black steel windows looking onto spruce trees and the sea. Calm, complete, expensive without showing off. Keep the most important part of the room in the central third, because the home panel crops the sides heavily. FORMAT: aspect ratio 5:4, at least 4000 x 3200 px, maximum detail and sharpness at 100% zoom, clean high-resolution JPEG suitable for a full-screen website image, no upscaling artefacts, no compression blocks. Avoid: CGI or 3D-render look, plastic or waxy surfaces, oversaturated colour, over-sharpening, HDR halos, glowing edges, warped or bent straight lines, melted or merged objects, furniture with impossible geometry or missing legs, duplicated objects, floating items, extra or misaligned windows, garbled text, readable labels, logos, brand names, watermarks, signatures, frames or borders, fisheye distortion, tilted horizon, perfect symmetry, staged-showroom gloss, people (unless stated), distorted hands or faces.
```

Midjourney users: add `--ar 5:4 --style raw`. Tools with a separate negative prompt: paste the sentence that begins with "Avoid" there as well.

### 14. Service: renovation

- **File:** `public/images/services/renovation.jpg`
- **Where it appears:** Home services panel "Renovation" and Services page row
- **Aspect ratio and size:** 5:4, at least 4000 x 3200 px

```text
Photorealistic editorial interior photograph for the portfolio of Daymark, a high-end interior design studio in Portland, Maine. Shot on a full-frame mirrorless camera (Sony A7R V) with a 24mm tilt-shift lens at f/8, ISO 100, on a tripod at chest height, verticals perfectly corrected, one-point or gentle two-point perspective. Lit only by natural daylight from real windows, with soft, directional, believable shadows and a slight falloff into the corners of the room; no flash, no HDR halos, no artificial glow. Colour is true to life and restrained, with gentle film-like tonality similar to Kodak Portra 400 and very fine natural grain. The studio palette appears naturally in the materials: granite grey, deep spruce green, salt white, warm white oak, and one small rust-orange accent object. Materials must read as real and tactile: visible wood grain and knots, wool and linen weave, limewash mottling, honed stone with natural veining, unlacquered brass with light patina, small honest imperfections such as a slightly creased throw or a worn threshold. Styled but lived-in, uncluttered, nothing glossy or showroom-like. No people. SUBJECT: A renovated 19th-century Maine farmhouse kitchen: original wide pine floor and exposed hand-hewn ceiling beams, new painted cabinetry in soft granite grey, a honed granite counter, an old window kept with its wavy glass, a cast-iron range. Old and new meeting carefully. Keep the most important part of the room in the central third, because the home panel crops the sides heavily. FORMAT: aspect ratio 5:4, at least 4000 x 3200 px, maximum detail and sharpness at 100% zoom, clean high-resolution JPEG suitable for a full-screen website image, no upscaling artefacts, no compression blocks. Avoid: CGI or 3D-render look, plastic or waxy surfaces, oversaturated colour, over-sharpening, HDR halos, glowing edges, warped or bent straight lines, melted or merged objects, furniture with impossible geometry or missing legs, duplicated objects, floating items, extra or misaligned windows, garbled text, readable labels, logos, brand names, watermarks, signatures, frames or borders, fisheye distortion, tilted horizon, perfect symmetry, staged-showroom gloss, people (unless stated), distorted hands or faces.
```

Midjourney users: add `--ar 5:4 --style raw`. Tools with a separate negative prompt: paste the sentence that begins with "Avoid" there as well.

### 15. Service: furnishing and styling

- **File:** `public/images/services/furnishing.jpg`
- **Where it appears:** Home services panel "Furnishing and styling" and Services page row
- **Aspect ratio and size:** 5:4, at least 4000 x 3200 px

```text
Photorealistic editorial interior photograph for the portfolio of Daymark, a high-end interior design studio in Portland, Maine. Shot on a full-frame mirrorless camera (Sony A7R V) with a 24mm tilt-shift lens at f/8, ISO 100, on a tripod at chest height, verticals perfectly corrected, one-point or gentle two-point perspective. Lit only by natural daylight from real windows, with soft, directional, believable shadows and a slight falloff into the corners of the room; no flash, no HDR halos, no artificial glow. Colour is true to life and restrained, with gentle film-like tonality similar to Kodak Portra 400 and very fine natural grain. The studio palette appears naturally in the materials: granite grey, deep spruce green, salt white, warm white oak, and one small rust-orange accent object. Materials must read as real and tactile: visible wood grain and knots, wool and linen weave, limewash mottling, honed stone with natural veining, unlacquered brass with light patina, small honest imperfections such as a slightly creased throw or a worn threshold. Styled but lived-in, uncluttered, nothing glossy or showroom-like. No people. SUBJECT: A bright living room in a shingled cottage, furnished and styled: a slipcovered linen sofa, a vintage wool kilim, a pair of rush-seat chairs, built-in shelves with books and pottery arranged loosely, a large landscape painting in muted greens, flowers from the garden. Keep the most important part of the room in the central third, because the home panel crops the sides heavily. FORMAT: aspect ratio 5:4, at least 4000 x 3200 px, maximum detail and sharpness at 100% zoom, clean high-resolution JPEG suitable for a full-screen website image, no upscaling artefacts, no compression blocks. Avoid: CGI or 3D-render look, plastic or waxy surfaces, oversaturated colour, over-sharpening, HDR halos, glowing edges, warped or bent straight lines, melted or merged objects, furniture with impossible geometry or missing legs, duplicated objects, floating items, extra or misaligned windows, garbled text, readable labels, logos, brand names, watermarks, signatures, frames or borders, fisheye distortion, tilted horizon, perfect symmetry, staged-showroom gloss, people (unless stated), distorted hands or faces.
```

Midjourney users: add `--ar 5:4 --style raw`. Tools with a separate negative prompt: paste the sentence that begins with "Avoid" there as well.

### 16. Service: hospitality

- **File:** `public/images/services/hospitality.jpg`
- **Where it appears:** Home services panel "Hospitality" and Services page row
- **Aspect ratio and size:** 5:4, at least 4000 x 3200 px

```text
Photorealistic editorial interior photograph for the portfolio of Daymark, a high-end interior design studio in Portland, Maine. Shot on a full-frame mirrorless camera (Sony A7R V) with a 24mm tilt-shift lens at f/8, ISO 100, on a tripod at chest height, verticals perfectly corrected, one-point or gentle two-point perspective. Lit only by natural daylight from real windows, with soft, directional, believable shadows and a slight falloff into the corners of the room; no flash, no HDR halos, no artificial glow. Colour is true to life and restrained, with gentle film-like tonality similar to Kodak Portra 400 and very fine natural grain. The studio palette appears naturally in the materials: granite grey, deep spruce green, salt white, warm white oak, and one small rust-orange accent object. Materials must read as real and tactile: visible wood grain and knots, wool and linen weave, limewash mottling, honed stone with natural veining, unlacquered brass with light patina, small honest imperfections such as a slightly creased throw or a worn threshold. Styled but lived-in, uncluttered, nothing glossy or showroom-like. No people. SUBJECT: The lobby lounge of a small Maine coastal inn: deep spruce-green panelled walls, a fireplace with a low fire, leather club chairs, a long upholstered banquette, brass picture lights, a reception desk in oak to one side. Evening, warm lamps, inviting. Keep the most important part of the room in the central third, because the home panel crops the sides heavily. FORMAT: aspect ratio 5:4, at least 4000 x 3200 px, maximum detail and sharpness at 100% zoom, clean high-resolution JPEG suitable for a full-screen website image, no upscaling artefacts, no compression blocks. Avoid: CGI or 3D-render look, plastic or waxy surfaces, oversaturated colour, over-sharpening, HDR halos, glowing edges, warped or bent straight lines, melted or merged objects, furniture with impossible geometry or missing legs, duplicated objects, floating items, extra or misaligned windows, garbled text, readable labels, logos, brand names, watermarks, signatures, frames or borders, fisheye distortion, tilted horizon, perfect symmetry, staged-showroom gloss, people (unless stated), distorted hands or faces.
```

Midjourney users: add `--ar 5:4 --style raw`. Tools with a separate negative prompt: paste the sentence that begins with "Avoid" there as well.

## Projects

The first image of each project is the master: it is the full-screen case study header, the "Next project" banner, the home Selected work card, the mega-menu thumbnail and the Work index card. It is generated at 16:9 and cropped to 21:9, 4:3 and 4:5, so keep the main subject in the centre. The other images fill the case study gallery in the ratios given.

### Project: Bayview Saltbox, Camden (renovation of an 1840s saltbox above the harbor)

### 17. Kitchen toward harbor window

- **File:** `public/images/projects/bayview-saltbox/01.jpg`
- **Where it appears:** Case study `/work/bayview-saltbox`, full-screen header and gallery lead image
- **Also used as:** home page hero (full screen and arch crop), home Selected work card, mega menu thumbnail, Work index card and "Next project" banner (cropped)
- **Aspect ratio and size:** 16:9, at least 3840 x 2160 px

```text
Photorealistic editorial interior photograph for the portfolio of Daymark, a high-end interior design studio in Portland, Maine. Shot on a full-frame mirrorless camera (Sony A7R V) with a 24mm tilt-shift lens at f/8, ISO 100, on a tripod at chest height, verticals perfectly corrected, one-point or gentle two-point perspective. Lit only by natural daylight from real windows, with soft, directional, believable shadows and a slight falloff into the corners of the room; no flash, no HDR halos, no artificial glow. Colour is true to life and restrained, with gentle film-like tonality similar to Kodak Portra 400 and very fine natural grain. The studio palette appears naturally in the materials: granite grey, deep spruce green, salt white, warm white oak, and one small rust-orange accent object. Materials must read as real and tactile: visible wood grain and knots, wool and linen weave, limewash mottling, honed stone with natural veining, unlacquered brass with light patina, small honest imperfections such as a slightly creased throw or a worn threshold. Styled but lived-in, uncluttered, nothing glossy or showroom-like. No people. SUBJECT: Project: Bayview Saltbox, Camden (renovation of an 1840s saltbox above the harbor). Renovated kitchen in an 1840s saltbox: a single long run of white oak cabinetry with simple slab doors and brass cup pulls ends at a deep window seat under a small-paned window looking down onto Camden harbor with moored sailboats. Limewashed plaster walls, a honed granite counter, wide pine floor. Morning light. Compose with the window seat and harbor view in the right half so the image also crops well into a tall arch and into a 4:5 portrait from the centre-right. FORMAT: aspect ratio 16:9, at least 3840 x 2160 px, maximum detail and sharpness at 100% zoom, clean high-resolution JPEG suitable for a full-screen website image, no upscaling artefacts, no compression blocks. Avoid: CGI or 3D-render look, plastic or waxy surfaces, oversaturated colour, over-sharpening, HDR halos, glowing edges, warped or bent straight lines, melted or merged objects, furniture with impossible geometry or missing legs, duplicated objects, floating items, extra or misaligned windows, garbled text, readable labels, logos, brand names, watermarks, signatures, frames or borders, fisheye distortion, tilted horizon, perfect symmetry, staged-showroom gloss, people (unless stated), distorted hands or faces.
```

Midjourney users: add `--ar 16:9 --style raw`. Tools with a separate negative prompt: paste the sentence that begins with "Avoid" there as well.

### 18. Limewashed chimney and stair

- **File:** `public/images/projects/bayview-saltbox/02.jpg`
- **Where it appears:** Case study `/work/bayview-saltbox`, gallery image 2
- **Aspect ratio and size:** 21:9, at least 5040 x 2160 px

```text
Photorealistic editorial interior photograph for the portfolio of Daymark, a high-end interior design studio in Portland, Maine. Shot on a full-frame mirrorless camera (Sony A7R V) with a 24mm tilt-shift lens at f/8, ISO 100, on a tripod at chest height, verticals perfectly corrected, one-point or gentle two-point perspective. Lit only by natural daylight from real windows, with soft, directional, believable shadows and a slight falloff into the corners of the room; no flash, no HDR halos, no artificial glow. Colour is true to life and restrained, with gentle film-like tonality similar to Kodak Portra 400 and very fine natural grain. The studio palette appears naturally in the materials: granite grey, deep spruce green, salt white, warm white oak, and one small rust-orange accent object. Materials must read as real and tactile: visible wood grain and knots, wool and linen weave, limewash mottling, honed stone with natural veining, unlacquered brass with light patina, small honest imperfections such as a slightly creased throw or a worn threshold. Styled but lived-in, uncluttered, nothing glossy or showroom-like. No people. SUBJECT: Project: Bayview Saltbox, Camden (renovation of an 1840s saltbox above the harbor). The original central chimney mass wrapped in warm white limewashed plaster with soft mottling, a new oak stair with a simple handrail curling around it, low ceiling with painted beams. Panoramic, calm, light raking across the plaster. FORMAT: aspect ratio 21:9, at least 5040 x 2160 px, maximum detail and sharpness at 100% zoom, clean high-resolution JPEG suitable for a full-screen website image, no upscaling artefacts, no compression blocks. Avoid: CGI or 3D-render look, plastic or waxy surfaces, oversaturated colour, over-sharpening, HDR halos, glowing edges, warped or bent straight lines, melted or merged objects, furniture with impossible geometry or missing legs, duplicated objects, floating items, extra or misaligned windows, garbled text, readable labels, logos, brand names, watermarks, signatures, frames or borders, fisheye distortion, tilted horizon, perfect symmetry, staged-showroom gloss, people (unless stated), distorted hands or faces.
```

Midjourney users: add `--ar 21:9 --style raw`. Tools with a separate negative prompt: paste the sentence that begins with "Avoid" there as well.

### 19. Window seat detail

- **File:** `public/images/projects/bayview-saltbox/03.jpg`
- **Where it appears:** Case study `/work/bayview-saltbox`, gallery image 3
- **Aspect ratio and size:** 4:5, at least 3200 x 4000 px

```text
Photorealistic editorial interior photograph for the portfolio of Daymark, a high-end interior design studio in Portland, Maine. Shot on a full-frame mirrorless camera (Sony A7R V) with a 24mm tilt-shift lens at f/8, ISO 100, on a tripod at chest height, verticals perfectly corrected, one-point or gentle two-point perspective. Lit only by natural daylight from real windows, with soft, directional, believable shadows and a slight falloff into the corners of the room; no flash, no HDR halos, no artificial glow. Colour is true to life and restrained, with gentle film-like tonality similar to Kodak Portra 400 and very fine natural grain. The studio palette appears naturally in the materials: granite grey, deep spruce green, salt white, warm white oak, and one small rust-orange accent object. Materials must read as real and tactile: visible wood grain and knots, wool and linen weave, limewash mottling, honed stone with natural veining, unlacquered brass with light patina, small honest imperfections such as a slightly creased throw or a worn threshold. Styled but lived-in, uncluttered, nothing glossy or showroom-like. No people. SUBJECT: Project: Bayview Saltbox, Camden (renovation of an 1840s saltbox above the harbor). Close view of the window seat: oatmeal linen cushion, a wool throw with a spruce stripe, a few books, a pair of binoculars on the deep painted sill, harbor blurred outside the old glass. FORMAT: aspect ratio 4:5, at least 3200 x 4000 px, maximum detail and sharpness at 100% zoom, clean high-resolution JPEG suitable for a full-screen website image, no upscaling artefacts, no compression blocks. Avoid: CGI or 3D-render look, plastic or waxy surfaces, oversaturated colour, over-sharpening, HDR halos, glowing edges, warped or bent straight lines, melted or merged objects, furniture with impossible geometry or missing legs, duplicated objects, floating items, extra or misaligned windows, garbled text, readable labels, logos, brand names, watermarks, signatures, frames or borders, fisheye distortion, tilted horizon, perfect symmetry, staged-showroom gloss, people (unless stated), distorted hands or faces.
```

Midjourney users: add `--ar 4:5 --style raw`. Tools with a separate negative prompt: paste the sentence that begins with "Avoid" there as well.

### 20. Primary bedroom, morning

- **File:** `public/images/projects/bayview-saltbox/04.jpg`
- **Where it appears:** Case study `/work/bayview-saltbox`, gallery image 4
- **Aspect ratio and size:** 4:3, at least 4000 x 3000 px

```text
Photorealistic editorial interior photograph for the portfolio of Daymark, a high-end interior design studio in Portland, Maine. Shot on a full-frame mirrorless camera (Sony A7R V) with a 24mm tilt-shift lens at f/8, ISO 100, on a tripod at chest height, verticals perfectly corrected, one-point or gentle two-point perspective. Lit only by natural daylight from real windows, with soft, directional, believable shadows and a slight falloff into the corners of the room; no flash, no HDR halos, no artificial glow. Colour is true to life and restrained, with gentle film-like tonality similar to Kodak Portra 400 and very fine natural grain. The studio palette appears naturally in the materials: granite grey, deep spruce green, salt white, warm white oak, and one small rust-orange accent object. Materials must read as real and tactile: visible wood grain and knots, wool and linen weave, limewash mottling, honed stone with natural veining, unlacquered brass with light patina, small honest imperfections such as a slightly creased throw or a worn threshold. Styled but lived-in, uncluttered, nothing glossy or showroom-like. No people. SUBJECT: Project: Bayview Saltbox, Camden (renovation of an 1840s saltbox above the harbor). Small, warm primary bedroom under a sloped ceiling: oak bed with white linen and a grey wool blanket, heavy undyed wool curtains, a low reading lamp, deep window sill, wide pine floor. Soft early morning light. FORMAT: aspect ratio 4:3, at least 4000 x 3000 px, maximum detail and sharpness at 100% zoom, clean high-resolution JPEG suitable for a full-screen website image, no upscaling artefacts, no compression blocks. Avoid: CGI or 3D-render look, plastic or waxy surfaces, oversaturated colour, over-sharpening, HDR halos, glowing edges, warped or bent straight lines, melted or merged objects, furniture with impossible geometry or missing legs, duplicated objects, floating items, extra or misaligned windows, garbled text, readable labels, logos, brand names, watermarks, signatures, frames or borders, fisheye distortion, tilted horizon, perfect symmetry, staged-showroom gloss, people (unless stated), distorted hands or faces.
```

Midjourney users: add `--ar 4:3 --style raw`. Tools with a separate negative prompt: paste the sentence that begins with "Avoid" there as well.

### 21. Mudroom bench and pegs

- **File:** `public/images/projects/bayview-saltbox/05.jpg`
- **Where it appears:** Case study `/work/bayview-saltbox`, gallery image 5
- **Aspect ratio and size:** 3:4, at least 3000 x 4000 px

```text
Photorealistic editorial interior photograph for the portfolio of Daymark, a high-end interior design studio in Portland, Maine. Shot on a full-frame mirrorless camera (Sony A7R V) with a 24mm tilt-shift lens at f/8, ISO 100, on a tripod at chest height, verticals perfectly corrected, one-point or gentle two-point perspective. Lit only by natural daylight from real windows, with soft, directional, believable shadows and a slight falloff into the corners of the room; no flash, no HDR halos, no artificial glow. Colour is true to life and restrained, with gentle film-like tonality similar to Kodak Portra 400 and very fine natural grain. The studio palette appears naturally in the materials: granite grey, deep spruce green, salt white, warm white oak, and one small rust-orange accent object. Materials must read as real and tactile: visible wood grain and knots, wool and linen weave, limewash mottling, honed stone with natural veining, unlacquered brass with light patina, small honest imperfections such as a slightly creased throw or a worn threshold. Styled but lived-in, uncluttered, nothing glossy or showroom-like. No people. SUBJECT: Project: Bayview Saltbox, Camden (renovation of an 1840s saltbox above the harbor). A mudroom by the side door: painted spruce-green beadboard, a built-in oak bench, a row of peg hooks with wool coats and a canvas bag, rubber boots on a slate floor, a woven basket. FORMAT: aspect ratio 3:4, at least 3000 x 4000 px, maximum detail and sharpness at 100% zoom, clean high-resolution JPEG suitable for a full-screen website image, no upscaling artefacts, no compression blocks. Avoid: CGI or 3D-render look, plastic or waxy surfaces, oversaturated colour, over-sharpening, HDR halos, glowing edges, warped or bent straight lines, melted or merged objects, furniture with impossible geometry or missing legs, duplicated objects, floating items, extra or misaligned windows, garbled text, readable labels, logos, brand names, watermarks, signatures, frames or borders, fisheye distortion, tilted horizon, perfect symmetry, staged-showroom gloss, people (unless stated), distorted hands or faces.
```

Midjourney users: add `--ar 3:4 --style raw`. Tools with a separate negative prompt: paste the sentence that begins with "Avoid" there as well.

### 22. Kitchen, before

- **File:** `public/images/projects/bayview-saltbox/before.jpg`
- **Where it appears:** Case study `/work/bayview-saltbox`, left side of the before-and-after slider
- **Aspect ratio and size:** 16:9, at least 3840 x 2160 px

```text
Photorealistic editorial interior photograph for the portfolio of Daymark, a high-end interior design studio in Portland, Maine. Shot on a full-frame mirrorless camera (Sony A7R V) with a 24mm tilt-shift lens at f/8, ISO 100, on a tripod at chest height, verticals perfectly corrected, one-point or gentle two-point perspective. Lit only by natural daylight from real windows, with soft, directional, believable shadows and a slight falloff into the corners of the room; no flash, no HDR halos, no artificial glow. Colour is true to life and restrained, with gentle film-like tonality similar to Kodak Portra 400 and very fine natural grain. The studio palette appears naturally in the materials: granite grey, deep spruce green, salt white, warm white oak, and one small rust-orange accent object. Materials must read as real and tactile: visible wood grain and knots, wool and linen weave, limewash mottling, honed stone with natural veining, unlacquered brass with light patina, small honest imperfections such as a slightly creased throw or a worn threshold. No people. SUBJECT: Project: Bayview Saltbox, Camden (renovation of an 1840s saltbox above the harbor). The same saltbox kitchen before renovation, from the same camera position and lens: dark, dated 1970s honey-oak cabinets, a dropped ceiling, a partition wall blocking the harbor window, worn linoleum, a fluorescent ceiling light switched off. Dim, flat, honest. Must match the framing of the "after" image so a before-and-after slider lines up. FORMAT: aspect ratio 16:9, at least 3840 x 2160 px, maximum detail and sharpness at 100% zoom, clean high-resolution JPEG suitable for a full-screen website image, no upscaling artefacts, no compression blocks. Avoid: CGI or 3D-render look, plastic or waxy surfaces, oversaturated colour, over-sharpening, HDR halos, glowing edges, warped or bent straight lines, melted or merged objects, furniture with impossible geometry or missing legs, duplicated objects, floating items, extra or misaligned windows, garbled text, readable labels, logos, brand names, watermarks, signatures, frames or borders, fisheye distortion, tilted horizon, perfect symmetry, staged-showroom gloss, people (unless stated), distorted hands or faces. Do not make it look renovated or styled.
```

Midjourney users: add `--ar 16:9 --style raw`. Tools with a separate negative prompt: paste the sentence that begins with "Avoid" there as well.

The "after" side of this slider uses image `projects/bayview-saltbox/01.jpg`. Generate the before image from the same viewpoint, ideally using the after image as an image reference.

### Project: The Alder Inn, Kennebunkport (14-room inn in a sea captain's house)

### 23. Reading parlor

- **File:** `public/images/projects/the-alder-inn/01.jpg`
- **Where it appears:** Case study `/work/the-alder-inn`, full-screen header and gallery lead image
- **Also used as:** home Selected work card, mega menu thumbnail, Work index card and "Next project" banner (cropped)
- **Aspect ratio and size:** 16:9, at least 3840 x 2160 px

```text
Photorealistic editorial interior photograph for the portfolio of Daymark, a high-end interior design studio in Portland, Maine. Shot on a full-frame mirrorless camera (Sony A7R V) with a 24mm tilt-shift lens at f/8, ISO 100, on a tripod at chest height, verticals perfectly corrected, one-point or gentle two-point perspective. Lit only by natural daylight from real windows, with soft, directional, believable shadows and a slight falloff into the corners of the room; no flash, no HDR halos, no artificial glow. Colour is true to life and restrained, with gentle film-like tonality similar to Kodak Portra 400 and very fine natural grain. The studio palette appears naturally in the materials: granite grey, deep spruce green, salt white, warm white oak, and one small rust-orange accent object. Materials must read as real and tactile: visible wood grain and knots, wool and linen weave, limewash mottling, honed stone with natural veining, unlacquered brass with light patina, small honest imperfections such as a slightly creased throw or a worn threshold. Styled but lived-in, uncluttered, nothing glossy or showroom-like. No people. SUBJECT: Project: The Alder Inn, Kennebunkport (14-room inn in a sea captain's house). The inn's reading parlor in a Federal-style sea captain's house: deep spruce-green walls, tall windows with simple linen panels, built-in bookshelves, a pair of rust velvet armchairs, a large wool rug, a fire in a carved wood mantel. Late afternoon. Keep the main seating group in the centre so a 4:5 crop works. FORMAT: aspect ratio 16:9, at least 3840 x 2160 px, maximum detail and sharpness at 100% zoom, clean high-resolution JPEG suitable for a full-screen website image, no upscaling artefacts, no compression blocks. Avoid: CGI or 3D-render look, plastic or waxy surfaces, oversaturated colour, over-sharpening, HDR halos, glowing edges, warped or bent straight lines, melted or merged objects, furniture with impossible geometry or missing legs, duplicated objects, floating items, extra or misaligned windows, garbled text, readable labels, logos, brand names, watermarks, signatures, frames or borders, fisheye distortion, tilted horizon, perfect symmetry, staged-showroom gloss, people (unless stated), distorted hands or faces.
```

Midjourney users: add `--ar 16:9 --style raw`. Tools with a separate negative prompt: paste the sentence that begins with "Avoid" there as well.

### 24. Guest room, pine floor

- **File:** `public/images/projects/the-alder-inn/02.jpg`
- **Where it appears:** Case study `/work/the-alder-inn`, gallery image 2
- **Aspect ratio and size:** 4:5, at least 3200 x 4000 px

```text
Photorealistic editorial interior photograph for the portfolio of Daymark, a high-end interior design studio in Portland, Maine. Shot on a full-frame mirrorless camera (Sony A7R V) with a 24mm tilt-shift lens at f/8, ISO 100, on a tripod at chest height, verticals perfectly corrected, one-point or gentle two-point perspective. Lit only by natural daylight from real windows, with soft, directional, believable shadows and a slight falloff into the corners of the room; no flash, no HDR halos, no artificial glow. Colour is true to life and restrained, with gentle film-like tonality similar to Kodak Portra 400 and very fine natural grain. The studio palette appears naturally in the materials: granite grey, deep spruce green, salt white, warm white oak, and one small rust-orange accent object. Materials must read as real and tactile: visible wood grain and knots, wool and linen weave, limewash mottling, honed stone with natural veining, unlacquered brass with light patina, small honest imperfections such as a slightly creased throw or a worn threshold. Styled but lived-in, uncluttered, nothing glossy or showroom-like. No people. SUBJECT: Project: The Alder Inn, Kennebunkport (14-room inn in a sea captain's house). A guest room: painted wide pine floorboards, a four-poster bed in dark oak with crisp white bedding and a marsh-green quilt, a writing desk under the window, a brass reading lamp, view of marsh grass outside. FORMAT: aspect ratio 4:5, at least 3200 x 4000 px, maximum detail and sharpness at 100% zoom, clean high-resolution JPEG suitable for a full-screen website image, no upscaling artefacts, no compression blocks. Avoid: CGI or 3D-render look, plastic or waxy surfaces, oversaturated colour, over-sharpening, HDR halos, glowing edges, warped or bent straight lines, melted or merged objects, furniture with impossible geometry or missing legs, duplicated objects, floating items, extra or misaligned windows, garbled text, readable labels, logos, brand names, watermarks, signatures, frames or borders, fisheye distortion, tilted horizon, perfect symmetry, staged-showroom gloss, people (unless stated), distorted hands or faces.
```

Midjourney users: add `--ar 4:5 --style raw`. Tools with a separate negative prompt: paste the sentence that begins with "Avoid" there as well.

### 25. Carriage house bar

- **File:** `public/images/projects/the-alder-inn/03.jpg`
- **Where it appears:** Case study `/work/the-alder-inn`, gallery image 3
- **Aspect ratio and size:** 4:5, at least 3200 x 4000 px

```text
Photorealistic editorial interior photograph for the portfolio of Daymark, a high-end interior design studio in Portland, Maine. Shot on a full-frame mirrorless camera (Sony A7R V) with a 24mm tilt-shift lens at f/8, ISO 100, on a tripod at chest height, verticals perfectly corrected, one-point or gentle two-point perspective. Lit only by natural daylight from real windows, with soft, directional, believable shadows and a slight falloff into the corners of the room; no flash, no HDR halos, no artificial glow. Colour is true to life and restrained, with gentle film-like tonality similar to Kodak Portra 400 and very fine natural grain. The studio palette appears naturally in the materials: granite grey, deep spruce green, salt white, warm white oak, and one small rust-orange accent object. Materials must read as real and tactile: visible wood grain and knots, wool and linen weave, limewash mottling, honed stone with natural veining, unlacquered brass with light patina, small honest imperfections such as a slightly creased throw or a worn threshold. Styled but lived-in, uncluttered, nothing glossy or showroom-like. No people. SUBJECT: Project: The Alder Inn, Kennebunkport (14-room inn in a sea captain's house). A twelve-seat bar in an old carriage house: a zinc bar top with soft patina, oak stools, exposed timber beams, an old brick fireplace with a fire, low warm lamps, bottles on a simple shelf without readable labels. Evening, moody but natural. FORMAT: aspect ratio 4:5, at least 3200 x 4000 px, maximum detail and sharpness at 100% zoom, clean high-resolution JPEG suitable for a full-screen website image, no upscaling artefacts, no compression blocks. Avoid: CGI or 3D-render look, plastic or waxy surfaces, oversaturated colour, over-sharpening, HDR halos, glowing edges, warped or bent straight lines, melted or merged objects, furniture with impossible geometry or missing legs, duplicated objects, floating items, extra or misaligned windows, garbled text, readable labels, logos, brand names, watermarks, signatures, frames or borders, fisheye distortion, tilted horizon, perfect symmetry, staged-showroom gloss, people (unless stated), distorted hands or faces.
```

Midjourney users: add `--ar 4:5 --style raw`. Tools with a separate negative prompt: paste the sentence that begins with "Avoid" there as well.

### 26. Breakfast room table

- **File:** `public/images/projects/the-alder-inn/04.jpg`
- **Where it appears:** Case study `/work/the-alder-inn`, gallery image 4
- **Aspect ratio and size:** 4:3, at least 4000 x 3000 px

```text
Photorealistic editorial interior photograph for the portfolio of Daymark, a high-end interior design studio in Portland, Maine. Shot on a full-frame mirrorless camera (Sony A7R V) with a 24mm tilt-shift lens at f/8, ISO 100, on a tripod at chest height, verticals perfectly corrected, one-point or gentle two-point perspective. Lit only by natural daylight from real windows, with soft, directional, believable shadows and a slight falloff into the corners of the room; no flash, no HDR halos, no artificial glow. Colour is true to life and restrained, with gentle film-like tonality similar to Kodak Portra 400 and very fine natural grain. The studio palette appears naturally in the materials: granite grey, deep spruce green, salt white, warm white oak, and one small rust-orange accent object. Materials must read as real and tactile: visible wood grain and knots, wool and linen weave, limewash mottling, honed stone with natural veining, unlacquered brass with light patina, small honest imperfections such as a slightly creased throw or a worn threshold. Styled but lived-in, uncluttered, nothing glossy or showroom-like. No people. SUBJECT: Project: The Alder Inn, Kennebunkport (14-room inn in a sea captain's house). Breakfast room in morning light: a long scrubbed farmhouse table, mismatched Windsor chairs, a linen runner, stoneware plates and a basket of bread, tall windows to a garden. FORMAT: aspect ratio 4:3, at least 4000 x 3000 px, maximum detail and sharpness at 100% zoom, clean high-resolution JPEG suitable for a full-screen website image, no upscaling artefacts, no compression blocks. Avoid: CGI or 3D-render look, plastic or waxy surfaces, oversaturated colour, over-sharpening, HDR halos, glowing edges, warped or bent straight lines, melted or merged objects, furniture with impossible geometry or missing legs, duplicated objects, floating items, extra or misaligned windows, garbled text, readable labels, logos, brand names, watermarks, signatures, frames or borders, fisheye distortion, tilted horizon, perfect symmetry, staged-showroom gloss, people (unless stated), distorted hands or faces.
```

Midjourney users: add `--ar 4:3 --style raw`. Tools with a separate negative prompt: paste the sentence that begins with "Avoid" there as well.

### 27. Bath with marble ledge

- **File:** `public/images/projects/the-alder-inn/05.jpg`
- **Where it appears:** Case study `/work/the-alder-inn`, gallery image 5
- **Aspect ratio and size:** 3:4, at least 3000 x 4000 px

```text
Photorealistic editorial interior photograph for the portfolio of Daymark, a high-end interior design studio in Portland, Maine. Shot on a full-frame mirrorless camera (Sony A7R V) with a 24mm tilt-shift lens at f/8, ISO 100, on a tripod at chest height, verticals perfectly corrected, one-point or gentle two-point perspective. Lit only by natural daylight from real windows, with soft, directional, believable shadows and a slight falloff into the corners of the room; no flash, no HDR halos, no artificial glow. Colour is true to life and restrained, with gentle film-like tonality similar to Kodak Portra 400 and very fine natural grain. The studio palette appears naturally in the materials: granite grey, deep spruce green, salt white, warm white oak, and one small rust-orange accent object. Materials must read as real and tactile: visible wood grain and knots, wool and linen weave, limewash mottling, honed stone with natural veining, unlacquered brass with light patina, small honest imperfections such as a slightly creased throw or a worn threshold. Styled but lived-in, uncluttered, nothing glossy or showroom-like. No people. SUBJECT: Project: The Alder Inn, Kennebunkport (14-room inn in a sea captain's house). A guest bathroom: a freestanding tub, a honed white marble ledge with soap and a folded waffle towel, unlacquered brass taps, painted panelling in soft grey-green, a small window with frosted lower pane. FORMAT: aspect ratio 3:4, at least 3000 x 4000 px, maximum detail and sharpness at 100% zoom, clean high-resolution JPEG suitable for a full-screen website image, no upscaling artefacts, no compression blocks. Avoid: CGI or 3D-render look, plastic or waxy surfaces, oversaturated colour, over-sharpening, HDR halos, glowing edges, warped or bent straight lines, melted or merged objects, furniture with impossible geometry or missing legs, duplicated objects, floating items, extra or misaligned windows, garbled text, readable labels, logos, brand names, watermarks, signatures, frames or borders, fisheye distortion, tilted horizon, perfect symmetry, staged-showroom gloss, people (unless stated), distorted hands or faces.
```

Midjourney users: add `--ar 3:4 --style raw`. Tools with a separate negative prompt: paste the sentence that begins with "Avoid" there as well.

### Project: Rangeley Lake Camp, Rangeley (1920s sporting camp winterised)

### 28. Great room with stone fireplace

- **File:** `public/images/projects/rangeley-lake-camp/01.jpg`
- **Where it appears:** Case study `/work/rangeley-lake-camp`, full-screen header and gallery lead image
- **Also used as:** home Selected work card, mega menu thumbnail, Work index card and "Next project" banner (cropped)
- **Aspect ratio and size:** 16:9, at least 3840 x 2160 px

```text
Photorealistic editorial interior photograph for the portfolio of Daymark, a high-end interior design studio in Portland, Maine. Shot on a full-frame mirrorless camera (Sony A7R V) with a 24mm tilt-shift lens at f/8, ISO 100, on a tripod at chest height, verticals perfectly corrected, one-point or gentle two-point perspective. Lit only by natural daylight from real windows, with soft, directional, believable shadows and a slight falloff into the corners of the room; no flash, no HDR halos, no artificial glow. Colour is true to life and restrained, with gentle film-like tonality similar to Kodak Portra 400 and very fine natural grain. The studio palette appears naturally in the materials: granite grey, deep spruce green, salt white, warm white oak, and one small rust-orange accent object. Materials must read as real and tactile: visible wood grain and knots, wool and linen weave, limewash mottling, honed stone with natural veining, unlacquered brass with light patina, small honest imperfections such as a slightly creased throw or a worn threshold. Styled but lived-in, uncluttered, nothing glossy or showroom-like. No people. SUBJECT: Project: Rangeley Lake Camp, Rangeley (1920s sporting camp winterised). Great room of a 1920s lakeside sporting camp: oiled knotty pine walls and ceiling, a massive round-stone fireplace with a fire, a deep wool sofa, red-and-cream wool blankets, black iron lamps, big windows onto a frozen lake and snowy spruce forest. Winter afternoon. Keep the fireplace in the centre-right. FORMAT: aspect ratio 16:9, at least 3840 x 2160 px, maximum detail and sharpness at 100% zoom, clean high-resolution JPEG suitable for a full-screen website image, no upscaling artefacts, no compression blocks. Avoid: CGI or 3D-render look, plastic or waxy surfaces, oversaturated colour, over-sharpening, HDR halos, glowing edges, warped or bent straight lines, melted or merged objects, furniture with impossible geometry or missing legs, duplicated objects, floating items, extra or misaligned windows, garbled text, readable labels, logos, brand names, watermarks, signatures, frames or borders, fisheye distortion, tilted horizon, perfect symmetry, staged-showroom gloss, people (unless stated), distorted hands or faces.
```

Midjourney users: add `--ar 16:9 --style raw`. Tools with a separate negative prompt: paste the sentence that begins with "Avoid" there as well.

### 29. Built-in bunk room

- **File:** `public/images/projects/rangeley-lake-camp/02.jpg`
- **Where it appears:** Case study `/work/rangeley-lake-camp`, gallery image 2
- **Aspect ratio and size:** 4:5, at least 3200 x 4000 px

```text
Photorealistic editorial interior photograph for the portfolio of Daymark, a high-end interior design studio in Portland, Maine. Shot on a full-frame mirrorless camera (Sony A7R V) with a 24mm tilt-shift lens at f/8, ISO 100, on a tripod at chest height, verticals perfectly corrected, one-point or gentle two-point perspective. Lit only by natural daylight from real windows, with soft, directional, believable shadows and a slight falloff into the corners of the room; no flash, no HDR halos, no artificial glow. Colour is true to life and restrained, with gentle film-like tonality similar to Kodak Portra 400 and very fine natural grain. The studio palette appears naturally in the materials: granite grey, deep spruce green, salt white, warm white oak, and one small rust-orange accent object. Materials must read as real and tactile: visible wood grain and knots, wool and linen weave, limewash mottling, honed stone with natural veining, unlacquered brass with light patina, small honest imperfections such as a slightly creased throw or a worn threshold. Styled but lived-in, uncluttered, nothing glossy or showroom-like. No people. SUBJECT: Project: Rangeley Lake Camp, Rangeley (1920s sporting camp winterised). A bunk room: built-in pine bunks for six with wool curtains, individual reading lights and small shelves, plaid wool blankets, a small window at each bunk looking onto snow and spruce. FORMAT: aspect ratio 4:5, at least 3200 x 4000 px, maximum detail and sharpness at 100% zoom, clean high-resolution JPEG suitable for a full-screen website image, no upscaling artefacts, no compression blocks. Avoid: CGI or 3D-render look, plastic or waxy surfaces, oversaturated colour, over-sharpening, HDR halos, glowing edges, warped or bent straight lines, melted or merged objects, furniture with impossible geometry or missing legs, duplicated objects, floating items, extra or misaligned windows, garbled text, readable labels, logos, brand names, watermarks, signatures, frames or borders, fisheye distortion, tilted horizon, perfect symmetry, staged-showroom gloss, people (unless stated), distorted hands or faces.
```

Midjourney users: add `--ar 4:5 --style raw`. Tools with a separate negative prompt: paste the sentence that begins with "Avoid" there as well.

### 30. Boot room, slate floor

- **File:** `public/images/projects/rangeley-lake-camp/03.jpg`
- **Where it appears:** Case study `/work/rangeley-lake-camp`, gallery image 3
- **Aspect ratio and size:** 4:5, at least 3200 x 4000 px

```text
Photorealistic editorial interior photograph for the portfolio of Daymark, a high-end interior design studio in Portland, Maine. Shot on a full-frame mirrorless camera (Sony A7R V) with a 24mm tilt-shift lens at f/8, ISO 100, on a tripod at chest height, verticals perfectly corrected, one-point or gentle two-point perspective. Lit only by natural daylight from real windows, with soft, directional, believable shadows and a slight falloff into the corners of the room; no flash, no HDR halos, no artificial glow. Colour is true to life and restrained, with gentle film-like tonality similar to Kodak Portra 400 and very fine natural grain. The studio palette appears naturally in the materials: granite grey, deep spruce green, salt white, warm white oak, and one small rust-orange accent object. Materials must read as real and tactile: visible wood grain and knots, wool and linen weave, limewash mottling, honed stone with natural veining, unlacquered brass with light patina, small honest imperfections such as a slightly creased throw or a worn threshold. Styled but lived-in, uncluttered, nothing glossy or showroom-like. No people. SUBJECT: Project: Rangeley Lake Camp, Rangeley (1920s sporting camp winterised). Boot room: a heated dark slate floor with a drain, a long pine bench, iron hooks at adult and child height with ski jackets and wool hats, snowshoes leaning in a corner, a wet dog towel on a peg. FORMAT: aspect ratio 4:5, at least 3200 x 4000 px, maximum detail and sharpness at 100% zoom, clean high-resolution JPEG suitable for a full-screen website image, no upscaling artefacts, no compression blocks. Avoid: CGI or 3D-render look, plastic or waxy surfaces, oversaturated colour, over-sharpening, HDR halos, glowing edges, warped or bent straight lines, melted or merged objects, furniture with impossible geometry or missing legs, duplicated objects, floating items, extra or misaligned windows, garbled text, readable labels, logos, brand names, watermarks, signatures, frames or borders, fisheye distortion, tilted horizon, perfect symmetry, staged-showroom gloss, people (unless stated), distorted hands or faces.
```

Midjourney users: add `--ar 4:5 --style raw`. Tools with a separate negative prompt: paste the sentence that begins with "Avoid" there as well.

### 31. Screened porch in snow

- **File:** `public/images/projects/rangeley-lake-camp/04.jpg`
- **Where it appears:** Case study `/work/rangeley-lake-camp`, gallery image 4
- **Aspect ratio and size:** 4:3, at least 4000 x 3000 px

```text
Photorealistic editorial interior photograph for the portfolio of Daymark, a high-end interior design studio in Portland, Maine. Shot on a full-frame mirrorless camera (Sony A7R V) with a 24mm tilt-shift lens at f/8, ISO 100, on a tripod at chest height, verticals perfectly corrected, one-point or gentle two-point perspective. Lit only by natural daylight from real windows, with soft, directional, believable shadows and a slight falloff into the corners of the room; no flash, no HDR halos, no artificial glow. Colour is true to life and restrained, with gentle film-like tonality similar to Kodak Portra 400 and very fine natural grain. The studio palette appears naturally in the materials: granite grey, deep spruce green, salt white, warm white oak, and one small rust-orange accent object. Materials must read as real and tactile: visible wood grain and knots, wool and linen weave, limewash mottling, honed stone with natural veining, unlacquered brass with light patina, small honest imperfections such as a slightly creased throw or a worn threshold. Styled but lived-in, uncluttered, nothing glossy or showroom-like. No people. SUBJECT: Project: Rangeley Lake Camp, Rangeley (1920s sporting camp winterised). A screened porch in winter: snow piled softly outside the screens, a pair of old Adirondack-style rockers with wool cushions, a frozen lake beyond, flat white winter light. FORMAT: aspect ratio 4:3, at least 4000 x 3000 px, maximum detail and sharpness at 100% zoom, clean high-resolution JPEG suitable for a full-screen website image, no upscaling artefacts, no compression blocks. Avoid: CGI or 3D-render look, plastic or waxy surfaces, oversaturated colour, over-sharpening, HDR halos, glowing edges, warped or bent straight lines, melted or merged objects, furniture with impossible geometry or missing legs, duplicated objects, floating items, extra or misaligned windows, garbled text, readable labels, logos, brand names, watermarks, signatures, frames or borders, fisheye distortion, tilted horizon, perfect symmetry, staged-showroom gloss, people (unless stated), distorted hands or faces.
```

Midjourney users: add `--ar 4:3 --style raw`. Tools with a separate negative prompt: paste the sentence that begins with "Avoid" there as well.

### 32. Kitchen island in pine

- **File:** `public/images/projects/rangeley-lake-camp/05.jpg`
- **Where it appears:** Case study `/work/rangeley-lake-camp`, gallery image 5
- **Aspect ratio and size:** 3:4, at least 3000 x 4000 px

```text
Photorealistic editorial interior photograph for the portfolio of Daymark, a high-end interior design studio in Portland, Maine. Shot on a full-frame mirrorless camera (Sony A7R V) with a 24mm tilt-shift lens at f/8, ISO 100, on a tripod at chest height, verticals perfectly corrected, one-point or gentle two-point perspective. Lit only by natural daylight from real windows, with soft, directional, believable shadows and a slight falloff into the corners of the room; no flash, no HDR halos, no artificial glow. Colour is true to life and restrained, with gentle film-like tonality similar to Kodak Portra 400 and very fine natural grain. The studio palette appears naturally in the materials: granite grey, deep spruce green, salt white, warm white oak, and one small rust-orange accent object. Materials must read as real and tactile: visible wood grain and knots, wool and linen weave, limewash mottling, honed stone with natural veining, unlacquered brass with light patina, small honest imperfections such as a slightly creased throw or a worn threshold. Styled but lived-in, uncluttered, nothing glossy or showroom-like. No people. SUBJECT: Project: Rangeley Lake Camp, Rangeley (1920s sporting camp winterised). A camp kitchen with a knotty pine island, a black iron pot rack, open shelving with enamelware, a big farmhouse sink under a window onto the lake. FORMAT: aspect ratio 3:4, at least 3000 x 4000 px, maximum detail and sharpness at 100% zoom, clean high-resolution JPEG suitable for a full-screen website image, no upscaling artefacts, no compression blocks. Avoid: CGI or 3D-render look, plastic or waxy surfaces, oversaturated colour, over-sharpening, HDR halos, glowing edges, warped or bent straight lines, melted or merged objects, furniture with impossible geometry or missing legs, duplicated objects, floating items, extra or misaligned windows, garbled text, readable labels, logos, brand names, watermarks, signatures, frames or borders, fisheye distortion, tilted horizon, perfect symmetry, staged-showroom gloss, people (unless stated), distorted hands or faces.
```

Midjourney users: add `--ar 3:4 --style raw`. Tools with a separate negative prompt: paste the sentence that begins with "Avoid" there as well.

### 33. Great room, before

- **File:** `public/images/projects/rangeley-lake-camp/before.jpg`
- **Where it appears:** Case study `/work/rangeley-lake-camp`, left side of the before-and-after slider
- **Aspect ratio and size:** 16:9, at least 3840 x 2160 px

```text
Photorealistic editorial interior photograph for the portfolio of Daymark, a high-end interior design studio in Portland, Maine. Shot on a full-frame mirrorless camera (Sony A7R V) with a 24mm tilt-shift lens at f/8, ISO 100, on a tripod at chest height, verticals perfectly corrected, one-point or gentle two-point perspective. Lit only by natural daylight from real windows, with soft, directional, believable shadows and a slight falloff into the corners of the room; no flash, no HDR halos, no artificial glow. Colour is true to life and restrained, with gentle film-like tonality similar to Kodak Portra 400 and very fine natural grain. The studio palette appears naturally in the materials: granite grey, deep spruce green, salt white, warm white oak, and one small rust-orange accent object. Materials must read as real and tactile: visible wood grain and knots, wool and linen weave, limewash mottling, honed stone with natural veining, unlacquered brass with light patina, small honest imperfections such as a slightly creased throw or a worn threshold. No people. SUBJECT: Project: Rangeley Lake Camp, Rangeley (1920s sporting camp winterised). The same great room before renovation, same camera position and lens: dusty knotty pine with dark old varnish, mismatched 1970s furniture, a sagging plaid sofa, bare bulbs, a cold fireplace full of ash, curtains half fallen. Flat winter light. Must line up with the "after" image for a before-and-after slider. FORMAT: aspect ratio 16:9, at least 3840 x 2160 px, maximum detail and sharpness at 100% zoom, clean high-resolution JPEG suitable for a full-screen website image, no upscaling artefacts, no compression blocks. Avoid: CGI or 3D-render look, plastic or waxy surfaces, oversaturated colour, over-sharpening, HDR halos, glowing edges, warped or bent straight lines, melted or merged objects, furniture with impossible geometry or missing legs, duplicated objects, floating items, extra or misaligned windows, garbled text, readable labels, logos, brand names, watermarks, signatures, frames or borders, fisheye distortion, tilted horizon, perfect symmetry, staged-showroom gloss, people (unless stated), distorted hands or faces. Do not make it look renovated or styled.
```

Midjourney users: add `--ar 16:9 --style raw`. Tools with a separate negative prompt: paste the sentence that begins with "Avoid" there as well.

The "after" side of this slider uses image `projects/rangeley-lake-camp/01.jpg`. Generate the before image from the same viewpoint, ideally using the after image as an image reference.

### Project: Ledge House, Cape Elizabeth (new concrete-and-glass house on granite ledge)

### 34. Living room toward the ledge

- **File:** `public/images/projects/ledge-house/01.jpg`
- **Where it appears:** Case study `/work/ledge-house`, full-screen header and gallery lead image
- **Also used as:** home Selected work card, mega menu thumbnail, Work index card and "Next project" banner (cropped)
- **Aspect ratio and size:** 16:9, at least 3840 x 2160 px

```text
Photorealistic editorial interior photograph for the portfolio of Daymark, a high-end interior design studio in Portland, Maine. Shot on a full-frame mirrorless camera (Sony A7R V) with a 24mm tilt-shift lens at f/8, ISO 100, on a tripod at chest height, verticals perfectly corrected, one-point or gentle two-point perspective. Lit only by natural daylight from real windows, with soft, directional, believable shadows and a slight falloff into the corners of the room; no flash, no HDR halos, no artificial glow. Colour is true to life and restrained, with gentle film-like tonality similar to Kodak Portra 400 and very fine natural grain. The studio palette appears naturally in the materials: granite grey, deep spruce green, salt white, warm white oak, and one small rust-orange accent object. Materials must read as real and tactile: visible wood grain and knots, wool and linen weave, limewash mottling, honed stone with natural veining, unlacquered brass with light patina, small honest imperfections such as a slightly creased throw or a worn threshold. Styled but lived-in, uncluttered, nothing glossy or showroom-like. No people. SUBJECT: Project: Ledge House, Cape Elizabeth (new concrete-and-glass house on granite ledge). A modern living room with board-formed concrete walls and floor-to-ceiling glass looking onto granite ledge and the Atlantic: a deep low sofa in oatmeal wool, a heavy wool rug, an oiled walnut coffee table, a large dog bed by the window. Overcast soft light. Keep the sofa group centred. FORMAT: aspect ratio 16:9, at least 3840 x 2160 px, maximum detail and sharpness at 100% zoom, clean high-resolution JPEG suitable for a full-screen website image, no upscaling artefacts, no compression blocks. Avoid: CGI or 3D-render look, plastic or waxy surfaces, oversaturated colour, over-sharpening, HDR halos, glowing edges, warped or bent straight lines, melted or merged objects, furniture with impossible geometry or missing legs, duplicated objects, floating items, extra or misaligned windows, garbled text, readable labels, logos, brand names, watermarks, signatures, frames or borders, fisheye distortion, tilted horizon, perfect symmetry, staged-showroom gloss, people (unless stated), distorted hands or faces.
```

Midjourney users: add `--ar 16:9 --style raw`. Tools with a separate negative prompt: paste the sentence that begins with "Avoid" there as well.

### 35. Walnut library wall

- **File:** `public/images/projects/ledge-house/02.jpg`
- **Where it appears:** Case study `/work/ledge-house`, gallery image 2
- **Aspect ratio and size:** 4:5, at least 3200 x 4000 px

```text
Photorealistic editorial interior photograph for the portfolio of Daymark, a high-end interior design studio in Portland, Maine. Shot on a full-frame mirrorless camera (Sony A7R V) with a 24mm tilt-shift lens at f/8, ISO 100, on a tripod at chest height, verticals perfectly corrected, one-point or gentle two-point perspective. Lit only by natural daylight from real windows, with soft, directional, believable shadows and a slight falloff into the corners of the room; no flash, no HDR halos, no artificial glow. Colour is true to life and restrained, with gentle film-like tonality similar to Kodak Portra 400 and very fine natural grain. The studio palette appears naturally in the materials: granite grey, deep spruce green, salt white, warm white oak, and one small rust-orange accent object. Materials must read as real and tactile: visible wood grain and knots, wool and linen weave, limewash mottling, honed stone with natural veining, unlacquered brass with light patina, small honest imperfections such as a slightly creased throw or a worn threshold. Styled but lived-in, uncluttered, nothing glossy or showroom-like. No people. SUBJECT: Project: Ledge House, Cape Elizabeth (new concrete-and-glass house on granite ledge). A full-height wall of oiled walnut shelving with books, ceramics and a rolling library ladder in black steel, against concrete, a reading chair in front. FORMAT: aspect ratio 4:5, at least 3200 x 4000 px, maximum detail and sharpness at 100% zoom, clean high-resolution JPEG suitable for a full-screen website image, no upscaling artefacts, no compression blocks. Avoid: CGI or 3D-render look, plastic or waxy surfaces, oversaturated colour, over-sharpening, HDR halos, glowing edges, warped or bent straight lines, melted or merged objects, furniture with impossible geometry or missing legs, duplicated objects, floating items, extra or misaligned windows, garbled text, readable labels, logos, brand names, watermarks, signatures, frames or borders, fisheye distortion, tilted horizon, perfect symmetry, staged-showroom gloss, people (unless stated), distorted hands or faces.
```

Midjourney users: add `--ar 4:5 --style raw`. Tools with a separate negative prompt: paste the sentence that begins with "Avoid" there as well.

### 36. Dining under skylight

- **File:** `public/images/projects/ledge-house/03.jpg`
- **Where it appears:** Case study `/work/ledge-house`, gallery image 3
- **Aspect ratio and size:** 4:5, at least 3200 x 4000 px

```text
Photorealistic editorial interior photograph for the portfolio of Daymark, a high-end interior design studio in Portland, Maine. Shot on a full-frame mirrorless camera (Sony A7R V) with a 24mm tilt-shift lens at f/8, ISO 100, on a tripod at chest height, verticals perfectly corrected, one-point or gentle two-point perspective. Lit only by natural daylight from real windows, with soft, directional, believable shadows and a slight falloff into the corners of the room; no flash, no HDR halos, no artificial glow. Colour is true to life and restrained, with gentle film-like tonality similar to Kodak Portra 400 and very fine natural grain. The studio palette appears naturally in the materials: granite grey, deep spruce green, salt white, warm white oak, and one small rust-orange accent object. Materials must read as real and tactile: visible wood grain and knots, wool and linen weave, limewash mottling, honed stone with natural veining, unlacquered brass with light patina, small honest imperfections such as a slightly creased throw or a worn threshold. Styled but lived-in, uncluttered, nothing glossy or showroom-like. No people. SUBJECT: Project: Ledge House, Cape Elizabeth (new concrete-and-glass house on granite ledge). Dining area under a long skylight: a solid walnut table, black steel and leather chairs, a linen-shaded pendant, concrete walls, soft top light. FORMAT: aspect ratio 4:5, at least 3200 x 4000 px, maximum detail and sharpness at 100% zoom, clean high-resolution JPEG suitable for a full-screen website image, no upscaling artefacts, no compression blocks. Avoid: CGI or 3D-render look, plastic or waxy surfaces, oversaturated colour, over-sharpening, HDR halos, glowing edges, warped or bent straight lines, melted or merged objects, furniture with impossible geometry or missing legs, duplicated objects, floating items, extra or misaligned windows, garbled text, readable labels, logos, brand names, watermarks, signatures, frames or borders, fisheye distortion, tilted horizon, perfect symmetry, staged-showroom gloss, people (unless stated), distorted hands or faces.
```

Midjourney users: add `--ar 4:5 --style raw`. Tools with a separate negative prompt: paste the sentence that begins with "Avoid" there as well.

### 37. Primary suite

- **File:** `public/images/projects/ledge-house/04.jpg`
- **Where it appears:** Case study `/work/ledge-house`, gallery image 4
- **Aspect ratio and size:** 4:3, at least 4000 x 3000 px

```text
Photorealistic editorial interior photograph for the portfolio of Daymark, a high-end interior design studio in Portland, Maine. Shot on a full-frame mirrorless camera (Sony A7R V) with a 24mm tilt-shift lens at f/8, ISO 100, on a tripod at chest height, verticals perfectly corrected, one-point or gentle two-point perspective. Lit only by natural daylight from real windows, with soft, directional, believable shadows and a slight falloff into the corners of the room; no flash, no HDR halos, no artificial glow. Colour is true to life and restrained, with gentle film-like tonality similar to Kodak Portra 400 and very fine natural grain. The studio palette appears naturally in the materials: granite grey, deep spruce green, salt white, warm white oak, and one small rust-orange accent object. Materials must read as real and tactile: visible wood grain and knots, wool and linen weave, limewash mottling, honed stone with natural veining, unlacquered brass with light patina, small honest imperfections such as a slightly creased throw or a worn threshold. Styled but lived-in, uncluttered, nothing glossy or showroom-like. No people. SUBJECT: Project: Ledge House, Cape Elizabeth (new concrete-and-glass house on granite ledge). Primary bedroom with a glass wall to the sea: a low oak bed, grey linen bedding, a rust wool throw, concrete floor softened by a thick rug, a single sculptural lamp. FORMAT: aspect ratio 4:3, at least 4000 x 3000 px, maximum detail and sharpness at 100% zoom, clean high-resolution JPEG suitable for a full-screen website image, no upscaling artefacts, no compression blocks. Avoid: CGI or 3D-render look, plastic or waxy surfaces, oversaturated colour, over-sharpening, HDR halos, glowing edges, warped or bent straight lines, melted or merged objects, furniture with impossible geometry or missing legs, duplicated objects, floating items, extra or misaligned windows, garbled text, readable labels, logos, brand names, watermarks, signatures, frames or borders, fisheye distortion, tilted horizon, perfect symmetry, staged-showroom gloss, people (unless stated), distorted hands or faces.
```

Midjourney users: add `--ar 4:3 --style raw`. Tools with a separate negative prompt: paste the sentence that begins with "Avoid" there as well.

### Project: Munjoy Hill Flat, Portland (top-floor flat in a triple-decker)

### 38. Window bench over Casco Bay

- **File:** `public/images/projects/munjoy-hill-flat/01.jpg`
- **Where it appears:** Case study `/work/munjoy-hill-flat`, full-screen header and gallery lead image
- **Also used as:** home Selected work card, mega menu thumbnail, Work index card and "Next project" banner (cropped)
- **Aspect ratio and size:** 16:9, at least 3840 x 2160 px

```text
Photorealistic editorial interior photograph for the portfolio of Daymark, a high-end interior design studio in Portland, Maine. Shot on a full-frame mirrorless camera (Sony A7R V) with a 24mm tilt-shift lens at f/8, ISO 100, on a tripod at chest height, verticals perfectly corrected, one-point or gentle two-point perspective. Lit only by natural daylight from real windows, with soft, directional, believable shadows and a slight falloff into the corners of the room; no flash, no HDR halos, no artificial glow. Colour is true to life and restrained, with gentle film-like tonality similar to Kodak Portra 400 and very fine natural grain. The studio palette appears naturally in the materials: granite grey, deep spruce green, salt white, warm white oak, and one small rust-orange accent object. Materials must read as real and tactile: visible wood grain and knots, wool and linen weave, limewash mottling, honed stone with natural veining, unlacquered brass with light patina, small honest imperfections such as a slightly creased throw or a worn threshold. Styled but lived-in, uncluttered, nothing glossy or showroom-like. No people. SUBJECT: Project: Munjoy Hill Flat, Portland (top-floor flat in a triple-decker). A small top-floor living room in a Portland triple-decker: a long built-in ash window bench with cushions under three windows looking over rooftops to Casco Bay and a ferry, books stored beneath, a small round dining table. Bright, airy, compact. Keep the bench centred. FORMAT: aspect ratio 16:9, at least 3840 x 2160 px, maximum detail and sharpness at 100% zoom, clean high-resolution JPEG suitable for a full-screen website image, no upscaling artefacts, no compression blocks. Avoid: CGI or 3D-render look, plastic or waxy surfaces, oversaturated colour, over-sharpening, HDR halos, glowing edges, warped or bent straight lines, melted or merged objects, furniture with impossible geometry or missing legs, duplicated objects, floating items, extra or misaligned windows, garbled text, readable labels, logos, brand names, watermarks, signatures, frames or borders, fisheye distortion, tilted horizon, perfect symmetry, staged-showroom gloss, people (unless stated), distorted hands or faces.
```

Midjourney users: add `--ar 16:9 --style raw`. Tools with a separate negative prompt: paste the sentence that begins with "Avoid" there as well.

### 39. Kitchen wall of ash

- **File:** `public/images/projects/munjoy-hill-flat/02.jpg`
- **Where it appears:** Case study `/work/munjoy-hill-flat`, gallery image 2
- **Aspect ratio and size:** 4:5, at least 3200 x 4000 px

```text
Photorealistic editorial interior photograph for the portfolio of Daymark, a high-end interior design studio in Portland, Maine. Shot on a full-frame mirrorless camera (Sony A7R V) with a 24mm tilt-shift lens at f/8, ISO 100, on a tripod at chest height, verticals perfectly corrected, one-point or gentle two-point perspective. Lit only by natural daylight from real windows, with soft, directional, believable shadows and a slight falloff into the corners of the room; no flash, no HDR halos, no artificial glow. Colour is true to life and restrained, with gentle film-like tonality similar to Kodak Portra 400 and very fine natural grain. The studio palette appears naturally in the materials: granite grey, deep spruce green, salt white, warm white oak, and one small rust-orange accent object. Materials must read as real and tactile: visible wood grain and knots, wool and linen weave, limewash mottling, honed stone with natural veining, unlacquered brass with light patina, small honest imperfections such as a slightly creased throw or a worn threshold. Styled but lived-in, uncluttered, nothing glossy or showroom-like. No people. SUBJECT: Project: Munjoy Hill Flat, Portland (top-floor flat in a triple-decker). A compact kitchen along one wall in pale ash cabinetry with a rust-orange enamel kettle on the hob, open shelf with glasses, a narrow window. FORMAT: aspect ratio 4:5, at least 3200 x 4000 px, maximum detail and sharpness at 100% zoom, clean high-resolution JPEG suitable for a full-screen website image, no upscaling artefacts, no compression blocks. Avoid: CGI or 3D-render look, plastic or waxy surfaces, oversaturated colour, over-sharpening, HDR halos, glowing edges, warped or bent straight lines, melted or merged objects, furniture with impossible geometry or missing legs, duplicated objects, floating items, extra or misaligned windows, garbled text, readable labels, logos, brand names, watermarks, signatures, frames or borders, fisheye distortion, tilted horizon, perfect symmetry, staged-showroom gloss, people (unless stated), distorted hands or faces.
```

Midjourney users: add `--ar 4:5 --style raw`. Tools with a separate negative prompt: paste the sentence that begins with "Avoid" there as well.

### 40. Fold-away desk

- **File:** `public/images/projects/munjoy-hill-flat/03.jpg`
- **Where it appears:** Case study `/work/munjoy-hill-flat`, gallery image 3
- **Aspect ratio and size:** 4:5, at least 3200 x 4000 px

```text
Photorealistic editorial interior photograph for the portfolio of Daymark, a high-end interior design studio in Portland, Maine. Shot on a full-frame mirrorless camera (Sony A7R V) with a 24mm tilt-shift lens at f/8, ISO 100, on a tripod at chest height, verticals perfectly corrected, one-point or gentle two-point perspective. Lit only by natural daylight from real windows, with soft, directional, believable shadows and a slight falloff into the corners of the room; no flash, no HDR halos, no artificial glow. Colour is true to life and restrained, with gentle film-like tonality similar to Kodak Portra 400 and very fine natural grain. The studio palette appears naturally in the materials: granite grey, deep spruce green, salt white, warm white oak, and one small rust-orange accent object. Materials must read as real and tactile: visible wood grain and knots, wool and linen weave, limewash mottling, honed stone with natural veining, unlacquered brass with light patina, small honest imperfections such as a slightly creased throw or a worn threshold. Styled but lived-in, uncluttered, nothing glossy or showroom-like. No people. SUBJECT: Project: Munjoy Hill Flat, Portland (top-floor flat in a triple-decker). A fold-down desk built into an ash storage wall, open with a laptop-free tidy setup: notebook, lamp, plant, a chair tucked in. FORMAT: aspect ratio 4:5, at least 3200 x 4000 px, maximum detail and sharpness at 100% zoom, clean high-resolution JPEG suitable for a full-screen website image, no upscaling artefacts, no compression blocks. Avoid: CGI or 3D-render look, plastic or waxy surfaces, oversaturated colour, over-sharpening, HDR halos, glowing edges, warped or bent straight lines, melted or merged objects, furniture with impossible geometry or missing legs, duplicated objects, floating items, extra or misaligned windows, garbled text, readable labels, logos, brand names, watermarks, signatures, frames or borders, fisheye distortion, tilted horizon, perfect symmetry, staged-showroom gloss, people (unless stated), distorted hands or faces.
```

Midjourney users: add `--ar 4:5 --style raw`. Tools with a separate negative prompt: paste the sentence that begins with "Avoid" there as well.

### 41. Bedroom alcove

- **File:** `public/images/projects/munjoy-hill-flat/04.jpg`
- **Where it appears:** Case study `/work/munjoy-hill-flat`, gallery image 4
- **Aspect ratio and size:** 4:3, at least 4000 x 3000 px

```text
Photorealistic editorial interior photograph for the portfolio of Daymark, a high-end interior design studio in Portland, Maine. Shot on a full-frame mirrorless camera (Sony A7R V) with a 24mm tilt-shift lens at f/8, ISO 100, on a tripod at chest height, verticals perfectly corrected, one-point or gentle two-point perspective. Lit only by natural daylight from real windows, with soft, directional, believable shadows and a slight falloff into the corners of the room; no flash, no HDR halos, no artificial glow. Colour is true to life and restrained, with gentle film-like tonality similar to Kodak Portra 400 and very fine natural grain. The studio palette appears naturally in the materials: granite grey, deep spruce green, salt white, warm white oak, and one small rust-orange accent object. Materials must read as real and tactile: visible wood grain and knots, wool and linen weave, limewash mottling, honed stone with natural veining, unlacquered brass with light patina, small honest imperfections such as a slightly creased throw or a worn threshold. Styled but lived-in, uncluttered, nothing glossy or showroom-like. No people. SUBJECT: Project: Munjoy Hill Flat, Portland (top-floor flat in a triple-decker). A bedroom alcove at the back of the flat: a built-in bed nook with linen curtains, shelves at the head, a small window, soft morning light. FORMAT: aspect ratio 4:3, at least 4000 x 3000 px, maximum detail and sharpness at 100% zoom, clean high-resolution JPEG suitable for a full-screen website image, no upscaling artefacts, no compression blocks. Avoid: CGI or 3D-render look, plastic or waxy surfaces, oversaturated colour, over-sharpening, HDR halos, glowing edges, warped or bent straight lines, melted or merged objects, furniture with impossible geometry or missing legs, duplicated objects, floating items, extra or misaligned windows, garbled text, readable labels, logos, brand names, watermarks, signatures, frames or borders, fisheye distortion, tilted horizon, perfect symmetry, staged-showroom gloss, people (unless stated), distorted hands or faces.
```

Midjourney users: add `--ar 4:3 --style raw`. Tools with a separate negative prompt: paste the sentence that begins with "Avoid" there as well.

### Project: Harbor Rye Bakery, Portland (bakery and 20-seat café)

### 42. Bake floor behind glass

- **File:** `public/images/projects/harbor-rye-bakery/01.jpg`
- **Where it appears:** Case study `/work/harbor-rye-bakery`, full-screen header and gallery lead image
- **Also used as:** home Selected work card, mega menu thumbnail, Work index card and "Next project" banner (cropped)
- **Aspect ratio and size:** 16:9, at least 3840 x 2160 px

```text
Photorealistic editorial interior photograph for the portfolio of Daymark, a high-end interior design studio in Portland, Maine. Shot on a full-frame mirrorless camera (Sony A7R V) with a 24mm tilt-shift lens at f/8, ISO 100, on a tripod at chest height, verticals perfectly corrected, one-point or gentle two-point perspective. Lit only by natural daylight from real windows, with soft, directional, believable shadows and a slight falloff into the corners of the room; no flash, no HDR halos, no artificial glow. Colour is true to life and restrained, with gentle film-like tonality similar to Kodak Portra 400 and very fine natural grain. The studio palette appears naturally in the materials: granite grey, deep spruce green, salt white, warm white oak, and one small rust-orange accent object. Materials must read as real and tactile: visible wood grain and knots, wool and linen weave, limewash mottling, honed stone with natural veining, unlacquered brass with light patina, small honest imperfections such as a slightly creased throw or a worn threshold. Styled but lived-in, uncluttered, nothing glossy or showroom-like. No people. SUBJECT: Project: Harbor Rye Bakery, Portland (bakery and 20-seat café). A bakery seen from the café side: a glass wall revealing a steel deck oven and wooden racks of crusty loaves on the bake floor, flour dust in the air catching early morning light, a long oak counter in the foreground. No people. Keep the oven centred. FORMAT: aspect ratio 16:9, at least 3840 x 2160 px, maximum detail and sharpness at 100% zoom, clean high-resolution JPEG suitable for a full-screen website image, no upscaling artefacts, no compression blocks. Avoid: CGI or 3D-render look, plastic or waxy surfaces, oversaturated colour, over-sharpening, HDR halos, glowing edges, warped or bent straight lines, melted or merged objects, furniture with impossible geometry or missing legs, duplicated objects, floating items, extra or misaligned windows, garbled text, readable labels, logos, brand names, watermarks, signatures, frames or borders, fisheye distortion, tilted horizon, perfect symmetry, staged-showroom gloss, people (unless stated), distorted hands or faces.
```

Midjourney users: add `--ar 16:9 --style raw`. Tools with a separate negative prompt: paste the sentence that begins with "Avoid" there as well.

### 43. Communal table

- **File:** `public/images/projects/harbor-rye-bakery/02.jpg`
- **Where it appears:** Case study `/work/harbor-rye-bakery`, gallery image 2
- **Aspect ratio and size:** 4:5, at least 3200 x 4000 px

```text
Photorealistic editorial interior photograph for the portfolio of Daymark, a high-end interior design studio in Portland, Maine. Shot on a full-frame mirrorless camera (Sony A7R V) with a 24mm tilt-shift lens at f/8, ISO 100, on a tripod at chest height, verticals perfectly corrected, one-point or gentle two-point perspective. Lit only by natural daylight from real windows, with soft, directional, believable shadows and a slight falloff into the corners of the room; no flash, no HDR halos, no artificial glow. Colour is true to life and restrained, with gentle film-like tonality similar to Kodak Portra 400 and very fine natural grain. The studio palette appears naturally in the materials: granite grey, deep spruce green, salt white, warm white oak, and one small rust-orange accent object. Materials must read as real and tactile: visible wood grain and knots, wool and linen weave, limewash mottling, honed stone with natural veining, unlacquered brass with light patina, small honest imperfections such as a slightly creased throw or a worn threshold. Styled but lived-in, uncluttered, nothing glossy or showroom-like. No people. SUBJECT: Project: Harbor Rye Bakery, Portland (bakery and 20-seat café). A long communal oak table under tall windows with bentwood stools, a few cups and a half-eaten pastry on a plate, morning light. FORMAT: aspect ratio 4:5, at least 3200 x 4000 px, maximum detail and sharpness at 100% zoom, clean high-resolution JPEG suitable for a full-screen website image, no upscaling artefacts, no compression blocks. Avoid: CGI or 3D-render look, plastic or waxy surfaces, oversaturated colour, over-sharpening, HDR halos, glowing edges, warped or bent straight lines, melted or merged objects, furniture with impossible geometry or missing legs, duplicated objects, floating items, extra or misaligned windows, garbled text, readable labels, logos, brand names, watermarks, signatures, frames or borders, fisheye distortion, tilted horizon, perfect symmetry, staged-showroom gloss, people (unless stated), distorted hands or faces.
```

Midjourney users: add `--ar 4:5 --style raw`. Tools with a separate negative prompt: paste the sentence that begins with "Avoid" there as well.

### 44. Pastry counter

- **File:** `public/images/projects/harbor-rye-bakery/03.jpg`
- **Where it appears:** Case study `/work/harbor-rye-bakery`, gallery image 3
- **Aspect ratio and size:** 4:5, at least 3200 x 4000 px

```text
Photorealistic editorial interior photograph for the portfolio of Daymark, a high-end interior design studio in Portland, Maine. Shot on a full-frame mirrorless camera (Sony A7R V) with a 24mm tilt-shift lens at f/8, ISO 100, on a tripod at chest height, verticals perfectly corrected, one-point or gentle two-point perspective. Lit only by natural daylight from real windows, with soft, directional, believable shadows and a slight falloff into the corners of the room; no flash, no HDR halos, no artificial glow. Colour is true to life and restrained, with gentle film-like tonality similar to Kodak Portra 400 and very fine natural grain. The studio palette appears naturally in the materials: granite grey, deep spruce green, salt white, warm white oak, and one small rust-orange accent object. Materials must read as real and tactile: visible wood grain and knots, wool and linen weave, limewash mottling, honed stone with natural veining, unlacquered brass with light patina, small honest imperfections such as a slightly creased throw or a worn threshold. Styled but lived-in, uncluttered, nothing glossy or showroom-like. No people. SUBJECT: Project: Harbor Rye Bakery, Portland (bakery and 20-seat café). A long shallow counter with pastries on stoneware trays at eye level under glass domes, a brass cash bell, no readable signs. FORMAT: aspect ratio 4:5, at least 3200 x 4000 px, maximum detail and sharpness at 100% zoom, clean high-resolution JPEG suitable for a full-screen website image, no upscaling artefacts, no compression blocks. Avoid: CGI or 3D-render look, plastic or waxy surfaces, oversaturated colour, over-sharpening, HDR halos, glowing edges, warped or bent straight lines, melted or merged objects, furniture with impossible geometry or missing legs, duplicated objects, floating items, extra or misaligned windows, garbled text, readable labels, logos, brand names, watermarks, signatures, frames or borders, fisheye distortion, tilted horizon, perfect symmetry, staged-showroom gloss, people (unless stated), distorted hands or faces.
```

Midjourney users: add `--ar 4:5 --style raw`. Tools with a separate negative prompt: paste the sentence that begins with "Avoid" there as well.

### 45. Morning queue

- **File:** `public/images/projects/harbor-rye-bakery/04.jpg`
- **Where it appears:** Case study `/work/harbor-rye-bakery`, gallery image 4
- **Aspect ratio and size:** 4:3, at least 4000 x 3000 px

```text
Photorealistic editorial interior photograph for the portfolio of Daymark, a high-end interior design studio in Portland, Maine. Shot on a full-frame mirrorless camera (Sony A7R V) with a 24mm tilt-shift lens at f/8, ISO 100, on a tripod at chest height, verticals perfectly corrected, one-point or gentle two-point perspective. Lit only by natural daylight from real windows, with soft, directional, believable shadows and a slight falloff into the corners of the room; no flash, no HDR halos, no artificial glow. Colour is true to life and restrained, with gentle film-like tonality similar to Kodak Portra 400 and very fine natural grain. The studio palette appears naturally in the materials: granite grey, deep spruce green, salt white, warm white oak, and one small rust-orange accent object. Materials must read as real and tactile: visible wood grain and knots, wool and linen weave, limewash mottling, honed stone with natural veining, unlacquered brass with light patina, small honest imperfections such as a slightly creased throw or a worn threshold. Styled but lived-in, uncluttered, nothing glossy or showroom-like. No people. SUBJECT: Project: Harbor Rye Bakery, Portland (bakery and 20-seat café). The café entrance and counter at opening time, empty of people but with the door propped open, chalkboard menu left blank, sunlight across terrazzo floor. FORMAT: aspect ratio 4:3, at least 4000 x 3000 px, maximum detail and sharpness at 100% zoom, clean high-resolution JPEG suitable for a full-screen website image, no upscaling artefacts, no compression blocks. Avoid: CGI or 3D-render look, plastic or waxy surfaces, oversaturated colour, over-sharpening, HDR halos, glowing edges, warped or bent straight lines, melted or merged objects, furniture with impossible geometry or missing legs, duplicated objects, floating items, extra or misaligned windows, garbled text, readable labels, logos, brand names, watermarks, signatures, frames or borders, fisheye distortion, tilted horizon, perfect symmetry, staged-showroom gloss, people (unless stated), distorted hands or faces.
```

Midjourney users: add `--ar 4:3 --style raw`. Tools with a separate negative prompt: paste the sentence that begins with "Avoid" there as well.

### Project: Blue Hill Barn, Blue Hill (post-and-beam barn turned pottery studio)

### 46. Pottery studio under clerestory

- **File:** `public/images/projects/blue-hill-barn/01.jpg`
- **Where it appears:** Case study `/work/blue-hill-barn`, full-screen header and gallery lead image
- **Also used as:** home Selected work card, mega menu thumbnail, Work index card and "Next project" banner (cropped)
- **Aspect ratio and size:** 16:9, at least 3840 x 2160 px

```text
Photorealistic editorial interior photograph for the portfolio of Daymark, a high-end interior design studio in Portland, Maine. Shot on a full-frame mirrorless camera (Sony A7R V) with a 24mm tilt-shift lens at f/8, ISO 100, on a tripod at chest height, verticals perfectly corrected, one-point or gentle two-point perspective. Lit only by natural daylight from real windows, with soft, directional, believable shadows and a slight falloff into the corners of the room; no flash, no HDR halos, no artificial glow. Colour is true to life and restrained, with gentle film-like tonality similar to Kodak Portra 400 and very fine natural grain. The studio palette appears naturally in the materials: granite grey, deep spruce green, salt white, warm white oak, and one small rust-orange accent object. Materials must read as real and tactile: visible wood grain and knots, wool and linen weave, limewash mottling, honed stone with natural veining, unlacquered brass with light patina, small honest imperfections such as a slightly creased throw or a worn threshold. Styled but lived-in, uncluttered, nothing glossy or showroom-like. No people. SUBJECT: Project: Blue Hill Barn, Blue Hill (post-and-beam barn turned pottery studio). A pottery studio inside an old post-and-beam barn: exposed hand-hewn beams, a new insulated white interior, north clerestory windows giving even light, a potter's wheel, wooden ware boards with drying pots, a kiln to one side. Keep the wheel centred. FORMAT: aspect ratio 16:9, at least 3840 x 2160 px, maximum detail and sharpness at 100% zoom, clean high-resolution JPEG suitable for a full-screen website image, no upscaling artefacts, no compression blocks. Avoid: CGI or 3D-render look, plastic or waxy surfaces, oversaturated colour, over-sharpening, HDR halos, glowing edges, warped or bent straight lines, melted or merged objects, furniture with impossible geometry or missing legs, duplicated objects, floating items, extra or misaligned windows, garbled text, readable labels, logos, brand names, watermarks, signatures, frames or borders, fisheye distortion, tilted horizon, perfect symmetry, staged-showroom gloss, people (unless stated), distorted hands or faces.
```

Midjourney users: add `--ar 16:9 --style raw`. Tools with a separate negative prompt: paste the sentence that begins with "Avoid" there as well.

### 47. Guest loft in the frame

- **File:** `public/images/projects/blue-hill-barn/02.jpg`
- **Where it appears:** Case study `/work/blue-hill-barn`, gallery image 2
- **Aspect ratio and size:** 4:5, at least 3200 x 4000 px

```text
Photorealistic editorial interior photograph for the portfolio of Daymark, a high-end interior design studio in Portland, Maine. Shot on a full-frame mirrorless camera (Sony A7R V) with a 24mm tilt-shift lens at f/8, ISO 100, on a tripod at chest height, verticals perfectly corrected, one-point or gentle two-point perspective. Lit only by natural daylight from real windows, with soft, directional, believable shadows and a slight falloff into the corners of the room; no flash, no HDR halos, no artificial glow. Colour is true to life and restrained, with gentle film-like tonality similar to Kodak Portra 400 and very fine natural grain. The studio palette appears naturally in the materials: granite grey, deep spruce green, salt white, warm white oak, and one small rust-orange accent object. Materials must read as real and tactile: visible wood grain and knots, wool and linen weave, limewash mottling, honed stone with natural veining, unlacquered brass with light patina, small honest imperfections such as a slightly creased throw or a worn threshold. Styled but lived-in, uncluttered, nothing glossy or showroom-like. No people. SUBJECT: Project: Blue Hill Barn, Blue Hill (post-and-beam barn turned pottery studio). A guest loft tucked between barn beams: a low bed with linen, a wool rug, a small round window letting in sunrise light. FORMAT: aspect ratio 4:5, at least 3200 x 4000 px, maximum detail and sharpness at 100% zoom, clean high-resolution JPEG suitable for a full-screen website image, no upscaling artefacts, no compression blocks. Avoid: CGI or 3D-render look, plastic or waxy surfaces, oversaturated colour, over-sharpening, HDR halos, glowing edges, warped or bent straight lines, melted or merged objects, furniture with impossible geometry or missing legs, duplicated objects, floating items, extra or misaligned windows, garbled text, readable labels, logos, brand names, watermarks, signatures, frames or borders, fisheye distortion, tilted horizon, perfect symmetry, staged-showroom gloss, people (unless stated), distorted hands or faces.
```

Midjourney users: add `--ar 4:5 --style raw`. Tools with a separate negative prompt: paste the sentence that begins with "Avoid" there as well.

### 48. Glaze shelves

- **File:** `public/images/projects/blue-hill-barn/03.jpg`
- **Where it appears:** Case study `/work/blue-hill-barn`, gallery image 3
- **Aspect ratio and size:** 4:5, at least 3200 x 4000 px

```text
Photorealistic editorial interior photograph for the portfolio of Daymark, a high-end interior design studio in Portland, Maine. Shot on a full-frame mirrorless camera (Sony A7R V) with a 24mm tilt-shift lens at f/8, ISO 100, on a tripod at chest height, verticals perfectly corrected, one-point or gentle two-point perspective. Lit only by natural daylight from real windows, with soft, directional, believable shadows and a slight falloff into the corners of the room; no flash, no HDR halos, no artificial glow. Colour is true to life and restrained, with gentle film-like tonality similar to Kodak Portra 400 and very fine natural grain. The studio palette appears naturally in the materials: granite grey, deep spruce green, salt white, warm white oak, and one small rust-orange accent object. Materials must read as real and tactile: visible wood grain and knots, wool and linen weave, limewash mottling, honed stone with natural veining, unlacquered brass with light patina, small honest imperfections such as a slightly creased throw or a worn threshold. Styled but lived-in, uncluttered, nothing glossy or showroom-like. No people. SUBJECT: Project: Blue Hill Barn, Blue Hill (post-and-beam barn turned pottery studio). Shelves of glaze test tiles and finished bowls in a range of muted greens and oatmeal, with one rust-orange piece, in a clay-dusted studio. FORMAT: aspect ratio 4:5, at least 3200 x 4000 px, maximum detail and sharpness at 100% zoom, clean high-resolution JPEG suitable for a full-screen website image, no upscaling artefacts, no compression blocks. Avoid: CGI or 3D-render look, plastic or waxy surfaces, oversaturated colour, over-sharpening, HDR halos, glowing edges, warped or bent straight lines, melted or merged objects, furniture with impossible geometry or missing legs, duplicated objects, floating items, extra or misaligned windows, garbled text, readable labels, logos, brand names, watermarks, signatures, frames or borders, fisheye distortion, tilted horizon, perfect symmetry, staged-showroom gloss, people (unless stated), distorted hands or faces.
```

Midjourney users: add `--ar 4:5 --style raw`. Tools with a separate negative prompt: paste the sentence that begins with "Avoid" there as well.

### 49. Barn at dusk

- **File:** `public/images/projects/blue-hill-barn/04.jpg`
- **Where it appears:** Case study `/work/blue-hill-barn`, gallery image 4
- **Aspect ratio and size:** 4:3, at least 4000 x 3000 px

```text
Photorealistic editorial interior photograph for the portfolio of Daymark, a high-end interior design studio in Portland, Maine. Shot on a full-frame mirrorless camera (Sony A7R V) with a 24mm tilt-shift lens at f/8, ISO 100, on a tripod at chest height, verticals perfectly corrected, one-point or gentle two-point perspective. Lit only by natural daylight from real windows, with soft, directional, believable shadows and a slight falloff into the corners of the room; no flash, no HDR halos, no artificial glow. Colour is true to life and restrained, with gentle film-like tonality similar to Kodak Portra 400 and very fine natural grain. The studio palette appears naturally in the materials: granite grey, deep spruce green, salt white, warm white oak, and one small rust-orange accent object. Materials must read as real and tactile: visible wood grain and knots, wool and linen weave, limewash mottling, honed stone with natural veining, unlacquered brass with light patina, small honest imperfections such as a slightly creased throw or a worn threshold. Styled but lived-in, uncluttered, nothing glossy or showroom-like. No people. SUBJECT: Project: Blue Hill Barn, Blue Hill (post-and-beam barn turned pottery studio). Exterior of the barn at dusk with warm light glowing from the clerestory windows, weathered grey shingles, a field with long grass, spruce trees behind. FORMAT: aspect ratio 4:3, at least 4000 x 3000 px, maximum detail and sharpness at 100% zoom, clean high-resolution JPEG suitable for a full-screen website image, no upscaling artefacts, no compression blocks. Avoid: CGI or 3D-render look, plastic or waxy surfaces, oversaturated colour, over-sharpening, HDR halos, glowing edges, warped or bent straight lines, melted or merged objects, furniture with impossible geometry or missing legs, duplicated objects, floating items, extra or misaligned windows, garbled text, readable labels, logos, brand names, watermarks, signatures, frames or borders, fisheye distortion, tilted horizon, perfect symmetry, staged-showroom gloss, people (unless stated), distorted hands or faces.
```

Midjourney users: add `--ar 4:3 --style raw`. Tools with a separate negative prompt: paste the sentence that begins with "Avoid" there as well.

### Project: Peaks Island Cottage, Peaks Island (shingled summer cottage)

### 50. Porch with sea view

- **File:** `public/images/projects/peaks-island-cottage/01.jpg`
- **Where it appears:** Case study `/work/peaks-island-cottage`, full-screen header and gallery lead image
- **Also used as:** home Selected work card, mega menu thumbnail, Work index card and "Next project" banner (cropped)
- **Aspect ratio and size:** 16:9, at least 3840 x 2160 px

```text
Photorealistic editorial interior photograph for the portfolio of Daymark, a high-end interior design studio in Portland, Maine. Shot on a full-frame mirrorless camera (Sony A7R V) with a 24mm tilt-shift lens at f/8, ISO 100, on a tripod at chest height, verticals perfectly corrected, one-point or gentle two-point perspective. Lit only by natural daylight from real windows, with soft, directional, believable shadows and a slight falloff into the corners of the room; no flash, no HDR halos, no artificial glow. Colour is true to life and restrained, with gentle film-like tonality similar to Kodak Portra 400 and very fine natural grain. The studio palette appears naturally in the materials: granite grey, deep spruce green, salt white, warm white oak, and one small rust-orange accent object. Materials must read as real and tactile: visible wood grain and knots, wool and linen weave, limewash mottling, honed stone with natural veining, unlacquered brass with light patina, small honest imperfections such as a slightly creased throw or a worn threshold. Styled but lived-in, uncluttered, nothing glossy or showroom-like. No people. SUBJECT: Project: Peaks Island Cottage, Peaks Island (shingled summer cottage). A deep wraparound porch on a shingled island cottage: white painted rail, wicker chairs with faded blue cushions, a view across to Portland and the bay, summer afternoon. Keep the chairs centred. FORMAT: aspect ratio 16:9, at least 3840 x 2160 px, maximum detail and sharpness at 100% zoom, clean high-resolution JPEG suitable for a full-screen website image, no upscaling artefacts, no compression blocks. Avoid: CGI or 3D-render look, plastic or waxy surfaces, oversaturated colour, over-sharpening, HDR halos, glowing edges, warped or bent straight lines, melted or merged objects, furniture with impossible geometry or missing legs, duplicated objects, floating items, extra or misaligned windows, garbled text, readable labels, logos, brand names, watermarks, signatures, frames or borders, fisheye distortion, tilted horizon, perfect symmetry, staged-showroom gloss, people (unless stated), distorted hands or faces.
```

Midjourney users: add `--ar 16:9 --style raw`. Tools with a separate negative prompt: paste the sentence that begins with "Avoid" there as well.

### 51. Living room, shingle walls

- **File:** `public/images/projects/peaks-island-cottage/02.jpg`
- **Where it appears:** Case study `/work/peaks-island-cottage`, gallery image 2
- **Aspect ratio and size:** 4:5, at least 3200 x 4000 px

```text
Photorealistic editorial interior photograph for the portfolio of Daymark, a high-end interior design studio in Portland, Maine. Shot on a full-frame mirrorless camera (Sony A7R V) with a 24mm tilt-shift lens at f/8, ISO 100, on a tripod at chest height, verticals perfectly corrected, one-point or gentle two-point perspective. Lit only by natural daylight from real windows, with soft, directional, believable shadows and a slight falloff into the corners of the room; no flash, no HDR halos, no artificial glow. Colour is true to life and restrained, with gentle film-like tonality similar to Kodak Portra 400 and very fine natural grain. The studio palette appears naturally in the materials: granite grey, deep spruce green, salt white, warm white oak, and one small rust-orange accent object. Materials must read as real and tactile: visible wood grain and knots, wool and linen weave, limewash mottling, honed stone with natural veining, unlacquered brass with light patina, small honest imperfections such as a slightly creased throw or a worn threshold. Styled but lived-in, uncluttered, nothing glossy or showroom-like. No people. SUBJECT: Project: Peaks Island Cottage, Peaks Island (shingled summer cottage). Cottage living room with exposed stud walls and the backs of the shingles visible, a slipcovered sofa, sea-glass-coloured cushions, a jute rug, driftwood on the mantel. FORMAT: aspect ratio 4:5, at least 3200 x 4000 px, maximum detail and sharpness at 100% zoom, clean high-resolution JPEG suitable for a full-screen website image, no upscaling artefacts, no compression blocks. Avoid: CGI or 3D-render look, plastic or waxy surfaces, oversaturated colour, over-sharpening, HDR halos, glowing edges, warped or bent straight lines, melted or merged objects, furniture with impossible geometry or missing legs, duplicated objects, floating items, extra or misaligned windows, garbled text, readable labels, logos, brand names, watermarks, signatures, frames or borders, fisheye distortion, tilted horizon, perfect symmetry, staged-showroom gloss, people (unless stated), distorted hands or faces.
```

Midjourney users: add `--ar 4:5 --style raw`. Tools with a separate negative prompt: paste the sentence that begins with "Avoid" there as well.

### 52. Bunk nook

- **File:** `public/images/projects/peaks-island-cottage/03.jpg`
- **Where it appears:** Case study `/work/peaks-island-cottage`, gallery image 3
- **Aspect ratio and size:** 4:5, at least 3200 x 4000 px

```text
Photorealistic editorial interior photograph for the portfolio of Daymark, a high-end interior design studio in Portland, Maine. Shot on a full-frame mirrorless camera (Sony A7R V) with a 24mm tilt-shift lens at f/8, ISO 100, on a tripod at chest height, verticals perfectly corrected, one-point or gentle two-point perspective. Lit only by natural daylight from real windows, with soft, directional, believable shadows and a slight falloff into the corners of the room; no flash, no HDR halos, no artificial glow. Colour is true to life and restrained, with gentle film-like tonality similar to Kodak Portra 400 and very fine natural grain. The studio palette appears naturally in the materials: granite grey, deep spruce green, salt white, warm white oak, and one small rust-orange accent object. Materials must read as real and tactile: visible wood grain and knots, wool and linen weave, limewash mottling, honed stone with natural veining, unlacquered brass with light patina, small honest imperfections such as a slightly creased throw or a worn threshold. Styled but lived-in, uncluttered, nothing glossy or showroom-like. No people. SUBJECT: Project: Peaks Island Cottage, Peaks Island (shingled summer cottage). A cozy bunk nook under the eaves with built-in beds, striped ticking pillows, small porthole-style window. FORMAT: aspect ratio 4:5, at least 3200 x 4000 px, maximum detail and sharpness at 100% zoom, clean high-resolution JPEG suitable for a full-screen website image, no upscaling artefacts, no compression blocks. Avoid: CGI or 3D-render look, plastic or waxy surfaces, oversaturated colour, over-sharpening, HDR halos, glowing edges, warped or bent straight lines, melted or merged objects, furniture with impossible geometry or missing legs, duplicated objects, floating items, extra or misaligned windows, garbled text, readable labels, logos, brand names, watermarks, signatures, frames or borders, fisheye distortion, tilted horizon, perfect symmetry, staged-showroom gloss, people (unless stated), distorted hands or faces.
```

Midjourney users: add `--ar 4:5 --style raw`. Tools with a separate negative prompt: paste the sentence that begins with "Avoid" there as well.

### 53. Outdoor shower

- **File:** `public/images/projects/peaks-island-cottage/04.jpg`
- **Where it appears:** Case study `/work/peaks-island-cottage`, gallery image 4
- **Aspect ratio and size:** 4:3, at least 4000 x 3000 px

```text
Photorealistic editorial interior photograph for the portfolio of Daymark, a high-end interior design studio in Portland, Maine. Shot on a full-frame mirrorless camera (Sony A7R V) with a 24mm tilt-shift lens at f/8, ISO 100, on a tripod at chest height, verticals perfectly corrected, one-point or gentle two-point perspective. Lit only by natural daylight from real windows, with soft, directional, believable shadows and a slight falloff into the corners of the room; no flash, no HDR halos, no artificial glow. Colour is true to life and restrained, with gentle film-like tonality similar to Kodak Portra 400 and very fine natural grain. The studio palette appears naturally in the materials: granite grey, deep spruce green, salt white, warm white oak, and one small rust-orange accent object. Materials must read as real and tactile: visible wood grain and knots, wool and linen weave, limewash mottling, honed stone with natural veining, unlacquered brass with light patina, small honest imperfections such as a slightly creased throw or a worn threshold. Styled but lived-in, uncluttered, nothing glossy or showroom-like. No people. SUBJECT: Project: Peaks Island Cottage, Peaks Island (shingled summer cottage). An outdoor cedar shower enclosure beside the cottage, unlacquered brass shower head with patina, hydrangeas, beach towels on hooks, late afternoon sun. FORMAT: aspect ratio 4:3, at least 4000 x 3000 px, maximum detail and sharpness at 100% zoom, clean high-resolution JPEG suitable for a full-screen website image, no upscaling artefacts, no compression blocks. Avoid: CGI or 3D-render look, plastic or waxy surfaces, oversaturated colour, over-sharpening, HDR halos, glowing edges, warped or bent straight lines, melted or merged objects, furniture with impossible geometry or missing legs, duplicated objects, floating items, extra or misaligned windows, garbled text, readable labels, logos, brand names, watermarks, signatures, frames or borders, fisheye distortion, tilted horizon, perfect symmetry, staged-showroom gloss, people (unless stated), distorted hands or faces.
```

Midjourney users: add `--ar 4:3 --style raw`. Tools with a separate negative prompt: paste the sentence that begins with "Avoid" there as well.

## Studio page

### 54. Studio interior, worktables

- **File:** `public/images/studio/studio-interior.jpg`
- **Where it appears:** Studio page header, left image (arch crop)
- **Aspect ratio and size:** 3:4, at least 3000 x 4000 px

```text
Photorealistic editorial interior photograph for the portfolio of Daymark, a high-end interior design studio in Portland, Maine. Shot on a full-frame mirrorless camera (Sony A7R V) with a 24mm tilt-shift lens at f/8, ISO 100, on a tripod at chest height, verticals perfectly corrected, one-point or gentle two-point perspective. Lit only by natural daylight from real windows, with soft, directional, believable shadows and a slight falloff into the corners of the room; no flash, no HDR halos, no artificial glow. Colour is true to life and restrained, with gentle film-like tonality similar to Kodak Portra 400 and very fine natural grain. The studio palette appears naturally in the materials: granite grey, deep spruce green, salt white, warm white oak, and one small rust-orange accent object. Materials must read as real and tactile: visible wood grain and knots, wool and linen weave, limewash mottling, honed stone with natural veining, unlacquered brass with light patina, small honest imperfections such as a slightly creased throw or a worn threshold. Styled but lived-in, uncluttered, nothing glossy or showroom-like. No people. SUBJECT: Inside a converted 19th-century ship chandlery in Portland: tall multi-pane windows, exposed brick and timber posts, two long oak worktables covered with floor plans, fabric swatches and material samples, pendant lights, plants. Daylight. Keep the main window centred for an arch crop. FORMAT: aspect ratio 3:4, at least 3000 x 4000 px, maximum detail and sharpness at 100% zoom, clean high-resolution JPEG suitable for a full-screen website image, no upscaling artefacts, no compression blocks. Avoid: CGI or 3D-render look, plastic or waxy surfaces, oversaturated colour, over-sharpening, HDR halos, glowing edges, warped or bent straight lines, melted or merged objects, furniture with impossible geometry or missing legs, duplicated objects, floating items, extra or misaligned windows, garbled text, readable labels, logos, brand names, watermarks, signatures, frames or borders, fisheye distortion, tilted horizon, perfect symmetry, staged-showroom gloss, people (unless stated), distorted hands or faces.
```

Midjourney users: add `--ar 3:4 --style raw`. Tools with a separate negative prompt: paste the sentence that begins with "Avoid" there as well.

### 55. Sample library wall

- **File:** `public/images/studio/sample-library.jpg`
- **Where it appears:** Studio page header, right image
- **Aspect ratio and size:** 3:4, at least 3000 x 4000 px

```text
Photorealistic close-up still-life photograph for the website of Daymark, an interior design studio in Portland, Maine. Shot on a full-frame camera with a 90mm macro lens at f/4, ISO 100, natural raking window light that reveals texture, soft believable shadows. Materials must look real and tactile, with natural imperfections, dust-free but not sterile. Gentle film-like tonality similar to Kodak Portra 400, very fine grain, restrained true-to-life colour within a palette of granite grey, spruce green, salt white, warm oak and a small rust-orange accent. No people, no hands unless stated. SUBJECT: A floor-to-ceiling wall of open oak cubbies holding fabric bolts, wool swatches, tile samples and wood offcuts, organised by colour from greys to greens to warm neutrals, with one rust section. Soft daylight. FORMAT: aspect ratio 3:4, at least 3000 x 4000 px, maximum detail and sharpness at 100% zoom, clean high-resolution JPEG suitable for a full-screen website image, no upscaling artefacts, no compression blocks. Avoid: CGI or 3D-render look, plastic or waxy surfaces, oversaturated colour, over-sharpening, HDR halos, glowing edges, warped or bent straight lines, melted or merged objects, furniture with impossible geometry or missing legs, duplicated objects, floating items, extra or misaligned windows, garbled text, readable labels, logos, brand names, watermarks, signatures, frames or borders, fisheye distortion, tilted horizon, perfect symmetry, staged-showroom gloss, people (unless stated), distorted hands or faces.
```

Midjourney users: add `--ar 3:4 --style raw`. Tools with a separate negative prompt: paste the sentence that begins with "Avoid" there as well.

### 56. Team: Maren Hale, founder and principal

- **File:** `public/images/team/maren-hale.jpg`
- **Where it appears:** Studio page, "The people" grid (arch crop)
- **Aspect ratio and size:** 4:5, at least 3200 x 4000 px

```text
Photorealistic environmental portrait for the team page of Daymark, an interior design studio in Portland, Maine. Shot on a full-frame camera with an 85mm lens at f/2.2, ISO 200, natural window light from the side, soft fill from a pale wall, no studio strobes. Real human skin with visible pores, fine lines and natural unevenness, no retouching, no beauty filter, no smoothing; natural hair with flyaways; relaxed, candid expression, not a stock-photo smile. Clothing is simple, good-quality and slightly worn: wool, linen, cotton, denim, in muted greys, greens, oatmeal and navy. Gentle film-like tonality similar to Kodak Portra 400 with very fine grain, true-to-life colour, shallow depth of field with a softly blurred studio background of worktables, sample boards and timber. SUBJECT: Maren Hale, a woman in her early forties with shoulder-length dark blonde hair and light freckles, charcoal merino sweater, standing by a tall window in the studio, arms loosely folded, calm and direct gaze. Leave space above the head because the image is cropped into an arch. FORMAT: aspect ratio 4:5, at least 3200 x 4000 px, maximum detail and sharpness at 100% zoom, clean high-resolution JPEG suitable for a full-screen website image, no upscaling artefacts, no compression blocks. Avoid: CGI or 3D-render look, plastic or waxy surfaces, oversaturated colour, over-sharpening, HDR halos, glowing edges, warped or bent straight lines, melted or merged objects, furniture with impossible geometry or missing legs, duplicated objects, floating items, extra or misaligned windows, garbled text, readable labels, logos, brand names, watermarks, signatures, frames or borders, fisheye distortion, tilted horizon, perfect symmetry, staged-showroom gloss, people (unless stated), distorted hands or faces. No studio backdrop, no ring-light catchlights, no airbrushed skin, no perfect teeth, no stock-photo pose.
```

Midjourney users: add `--ar 4:5 --style raw`. Tools with a separate negative prompt: paste the sentence that begins with "Avoid" there as well.

### 57. Team: Josiah Thibodeau, design director

- **File:** `public/images/team/josiah-thibodeau.jpg`
- **Where it appears:** Studio page, "The people" grid
- **Aspect ratio and size:** 4:5, at least 3200 x 4000 px

```text
Photorealistic environmental portrait for the team page of Daymark, an interior design studio in Portland, Maine. Shot on a full-frame camera with an 85mm lens at f/2.2, ISO 200, natural window light from the side, soft fill from a pale wall, no studio strobes. Real human skin with visible pores, fine lines and natural unevenness, no retouching, no beauty filter, no smoothing; natural hair with flyaways; relaxed, candid expression, not a stock-photo smile. Clothing is simple, good-quality and slightly worn: wool, linen, cotton, denim, in muted greys, greens, oatmeal and navy. Gentle film-like tonality similar to Kodak Portra 400 with very fine grain, true-to-life colour, shallow depth of field with a softly blurred studio background of worktables, sample boards and timber. SUBJECT: Josiah Thibodeau, a Franco-American man in his late forties with short salt-and-pepper hair and a trimmed beard, rolled-sleeve chambray shirt, leaning on a drafting table with a pencil behind his ear, a slight wry smile. FORMAT: aspect ratio 4:5, at least 3200 x 4000 px, maximum detail and sharpness at 100% zoom, clean high-resolution JPEG suitable for a full-screen website image, no upscaling artefacts, no compression blocks. Avoid: CGI or 3D-render look, plastic or waxy surfaces, oversaturated colour, over-sharpening, HDR halos, glowing edges, warped or bent straight lines, melted or merged objects, furniture with impossible geometry or missing legs, duplicated objects, floating items, extra or misaligned windows, garbled text, readable labels, logos, brand names, watermarks, signatures, frames or borders, fisheye distortion, tilted horizon, perfect symmetry, staged-showroom gloss, people (unless stated), distorted hands or faces. No studio backdrop, no ring-light catchlights, no airbrushed skin, no perfect teeth, no stock-photo pose.
```

Midjourney users: add `--ar 4:5 --style raw`. Tools with a separate negative prompt: paste the sentence that begins with "Avoid" there as well.

### 58. Team: Ada Kowalczyk, senior designer

- **File:** `public/images/team/ada-kowalczyk.jpg`
- **Where it appears:** Studio page, "The people" grid
- **Aspect ratio and size:** 4:5, at least 3200 x 4000 px

```text
Photorealistic environmental portrait for the team page of Daymark, an interior design studio in Portland, Maine. Shot on a full-frame camera with an 85mm lens at f/2.2, ISO 200, natural window light from the side, soft fill from a pale wall, no studio strobes. Real human skin with visible pores, fine lines and natural unevenness, no retouching, no beauty filter, no smoothing; natural hair with flyaways; relaxed, candid expression, not a stock-photo smile. Clothing is simple, good-quality and slightly worn: wool, linen, cotton, denim, in muted greys, greens, oatmeal and navy. Gentle film-like tonality similar to Kodak Portra 400 with very fine grain, true-to-life colour, shallow depth of field with a softly blurred studio background of worktables, sample boards and timber. SUBJECT: Ada Kowalczyk, a woman in her early thirties with straight dark brown hair in a low bun and tortoiseshell glasses, oatmeal linen shirt, holding a fabric swatch book, mid-laugh, looking slightly off camera. FORMAT: aspect ratio 4:5, at least 3200 x 4000 px, maximum detail and sharpness at 100% zoom, clean high-resolution JPEG suitable for a full-screen website image, no upscaling artefacts, no compression blocks. Avoid: CGI or 3D-render look, plastic or waxy surfaces, oversaturated colour, over-sharpening, HDR halos, glowing edges, warped or bent straight lines, melted or merged objects, furniture with impossible geometry or missing legs, duplicated objects, floating items, extra or misaligned windows, garbled text, readable labels, logos, brand names, watermarks, signatures, frames or borders, fisheye distortion, tilted horizon, perfect symmetry, staged-showroom gloss, people (unless stated), distorted hands or faces. No studio backdrop, no ring-light catchlights, no airbrushed skin, no perfect teeth, no stock-photo pose.
```

Midjourney users: add `--ar 4:5 --style raw`. Tools with a separate negative prompt: paste the sentence that begins with "Avoid" there as well.

### 59. Team: Nell Sprague, sourcing and styling

- **File:** `public/images/team/nell-sprague.jpg`
- **Where it appears:** Studio page, "The people" grid
- **Aspect ratio and size:** 4:5, at least 3200 x 4000 px

```text
Photorealistic environmental portrait for the team page of Daymark, an interior design studio in Portland, Maine. Shot on a full-frame camera with an 85mm lens at f/2.2, ISO 200, natural window light from the side, soft fill from a pale wall, no studio strobes. Real human skin with visible pores, fine lines and natural unevenness, no retouching, no beauty filter, no smoothing; natural hair with flyaways; relaxed, candid expression, not a stock-photo smile. Clothing is simple, good-quality and slightly worn: wool, linen, cotton, denim, in muted greys, greens, oatmeal and navy. Gentle film-like tonality similar to Kodak Portra 400 with very fine grain, true-to-life colour, shallow depth of field with a softly blurred studio background of worktables, sample boards and timber. SUBJECT: Nell Sprague, a woman in her late fifties with cropped silver hair, a navy wool cardigan and a canvas apron, sitting on a vintage wooden chair in a warehouse full of furniture, warm grounded expression. FORMAT: aspect ratio 4:5, at least 3200 x 4000 px, maximum detail and sharpness at 100% zoom, clean high-resolution JPEG suitable for a full-screen website image, no upscaling artefacts, no compression blocks. Avoid: CGI or 3D-render look, plastic or waxy surfaces, oversaturated colour, over-sharpening, HDR halos, glowing edges, warped or bent straight lines, melted or merged objects, furniture with impossible geometry or missing legs, duplicated objects, floating items, extra or misaligned windows, garbled text, readable labels, logos, brand names, watermarks, signatures, frames or borders, fisheye distortion, tilted horizon, perfect symmetry, staged-showroom gloss, people (unless stated), distorted hands or faces. No studio backdrop, no ring-light catchlights, no airbrushed skin, no perfect teeth, no stock-photo pose.
```

Midjourney users: add `--ar 4:5 --style raw`. Tools with a separate negative prompt: paste the sentence that begins with "Avoid" there as well.

### 60. Team: Rafe Delisle, studio manager

- **File:** `public/images/team/rafe-delisle.jpg`
- **Where it appears:** Studio page, "The people" grid
- **Aspect ratio and size:** 4:5, at least 3200 x 4000 px

```text
Photorealistic environmental portrait for the team page of Daymark, an interior design studio in Portland, Maine. Shot on a full-frame camera with an 85mm lens at f/2.2, ISO 200, natural window light from the side, soft fill from a pale wall, no studio strobes. Real human skin with visible pores, fine lines and natural unevenness, no retouching, no beauty filter, no smoothing; natural hair with flyaways; relaxed, candid expression, not a stock-photo smile. Clothing is simple, good-quality and slightly worn: wool, linen, cotton, denim, in muted greys, greens, oatmeal and navy. Gentle film-like tonality similar to Kodak Portra 400 with very fine grain, true-to-life colour, shallow depth of field with a softly blurred studio background of worktables, sample boards and timber. SUBJECT: Rafe Delisle, a Black man in his mid thirties with close-cropped hair, a dark green crewneck sweater, standing at a standing desk with a notebook, friendly and relaxed. FORMAT: aspect ratio 4:5, at least 3200 x 4000 px, maximum detail and sharpness at 100% zoom, clean high-resolution JPEG suitable for a full-screen website image, no upscaling artefacts, no compression blocks. Avoid: CGI or 3D-render look, plastic or waxy surfaces, oversaturated colour, over-sharpening, HDR halos, glowing edges, warped or bent straight lines, melted or merged objects, furniture with impossible geometry or missing legs, duplicated objects, floating items, extra or misaligned windows, garbled text, readable labels, logos, brand names, watermarks, signatures, frames or borders, fisheye distortion, tilted horizon, perfect symmetry, staged-showroom gloss, people (unless stated), distorted hands or faces. No studio backdrop, no ring-light catchlights, no airbrushed skin, no perfect teeth, no stock-photo pose.
```

Midjourney users: add `--ar 4:5 --style raw`. Tools with a separate negative prompt: paste the sentence that begins with "Avoid" there as well.

## Journal

Each article needs a portrait cover (journal index and home list preview) and a wide header (top of the article). The first article's cover is also shown at 16:10 as the featured story, so keep its subject centred.

### 61. Designing for February: cover

- **File:** `public/images/journal/designing-for-february-cover.jpg`
- **Where it appears:** Journal index card and home journal list preview for "Designing for February"
- **Aspect ratio and size:** 4:5, at least 3200 x 4000 px

```text
Photorealistic editorial interior photograph for the portfolio of Daymark, a high-end interior design studio in Portland, Maine. Shot on a full-frame mirrorless camera (Sony A7R V) with a 24mm tilt-shift lens at f/8, ISO 100, on a tripod at chest height, verticals perfectly corrected, one-point or gentle two-point perspective. Lit only by natural daylight from real windows, with soft, directional, believable shadows and a slight falloff into the corners of the room; no flash, no HDR halos, no artificial glow. Colour is true to life and restrained, with gentle film-like tonality similar to Kodak Portra 400 and very fine natural grain. The studio palette appears naturally in the materials: granite grey, deep spruce green, salt white, warm white oak, and one small rust-orange accent object. Materials must read as real and tactile: visible wood grain and knots, wool and linen weave, limewash mottling, honed stone with natural veining, unlacquered brass with light patina, small honest imperfections such as a slightly creased throw or a worn threshold. Styled but lived-in, uncluttered, nothing glossy or showroom-like. No people. SUBJECT: Article "Designing for February". A Maine living room in mid-February at 3 pm: low sun pouring through small-paned windows in long bars of gold across a pine floor and a wool rug, snow visible outside, a lamp already switched on in the corner, an armchair with a throw. Vertical composition. FORMAT: aspect ratio 4:5, at least 3200 x 4000 px, maximum detail and sharpness at 100% zoom, clean high-resolution JPEG suitable for a full-screen website image, no upscaling artefacts, no compression blocks. Avoid: CGI or 3D-render look, plastic or waxy surfaces, oversaturated colour, over-sharpening, HDR halos, glowing edges, warped or bent straight lines, melted or merged objects, furniture with impossible geometry or missing legs, duplicated objects, floating items, extra or misaligned windows, garbled text, readable labels, logos, brand names, watermarks, signatures, frames or borders, fisheye distortion, tilted horizon, perfect symmetry, staged-showroom gloss, people (unless stated), distorted hands or faces.
```

Midjourney users: add `--ar 4:5 --style raw`. Tools with a separate negative prompt: paste the sentence that begins with "Avoid" there as well.

### 62. Designing for February: header

- **File:** `public/images/journal/designing-for-february-header.jpg`
- **Where it appears:** Header image at the top of `/journal/designing-for-february`
- **Aspect ratio and size:** 21:9, at least 5040 x 2160 px

```text
Photorealistic editorial interior photograph for the portfolio of Daymark, a high-end interior design studio in Portland, Maine. Shot on a full-frame mirrorless camera (Sony A7R V) with a 24mm tilt-shift lens at f/8, ISO 100, on a tripod at chest height, verticals perfectly corrected, one-point or gentle two-point perspective. Lit only by natural daylight from real windows, with soft, directional, believable shadows and a slight falloff into the corners of the room; no flash, no HDR halos, no artificial glow. Colour is true to life and restrained, with gentle film-like tonality similar to Kodak Portra 400 and very fine natural grain. The studio palette appears naturally in the materials: granite grey, deep spruce green, salt white, warm white oak, and one small rust-orange accent object. Materials must read as real and tactile: visible wood grain and knots, wool and linen weave, limewash mottling, honed stone with natural veining, unlacquered brass with light patina, small honest imperfections such as a slightly creased throw or a worn threshold. Styled but lived-in, uncluttered, nothing glossy or showroom-like. No people. SUBJECT: Article "Designing for February". A Maine living room in mid-February at 3 pm: low sun pouring through small-paned windows in long bars of gold across a pine floor and a wool rug, snow visible outside, a lamp already switched on in the corner, an armchair with a throw. Wide panoramic composition with calm space on both sides. FORMAT: aspect ratio 21:9, at least 5040 x 2160 px, maximum detail and sharpness at 100% zoom, clean high-resolution JPEG suitable for a full-screen website image, no upscaling artefacts, no compression blocks. Avoid: CGI or 3D-render look, plastic or waxy surfaces, oversaturated colour, over-sharpening, HDR halos, glowing edges, warped or bent straight lines, melted or merged objects, furniture with impossible geometry or missing legs, duplicated objects, floating items, extra or misaligned windows, garbled text, readable labels, logos, brand names, watermarks, signatures, frames or borders, fisheye distortion, tilted horizon, perfect symmetry, staged-showroom gloss, people (unless stated), distorted hands or faces.
```

Midjourney users: add `--ar 21:9 --style raw`. Tools with a separate negative prompt: paste the sentence that begins with "Avoid" there as well.

### 63. A short guide to Maine wool: cover

- **File:** `public/images/journal/a-short-guide-to-maine-wool-cover.jpg`
- **Where it appears:** Journal index card and home journal list preview for "A short guide to Maine wool"
- **Aspect ratio and size:** 4:5, at least 3200 x 4000 px

```text
Photorealistic editorial interior photograph for the portfolio of Daymark, a high-end interior design studio in Portland, Maine. Shot on a full-frame mirrorless camera (Sony A7R V) with a 24mm tilt-shift lens at f/8, ISO 100, on a tripod at chest height, verticals perfectly corrected, one-point or gentle two-point perspective. Lit only by natural daylight from real windows, with soft, directional, believable shadows and a slight falloff into the corners of the room; no flash, no HDR halos, no artificial glow. Colour is true to life and restrained, with gentle film-like tonality similar to Kodak Portra 400 and very fine natural grain. The studio palette appears naturally in the materials: granite grey, deep spruce green, salt white, warm white oak, and one small rust-orange accent object. Materials must read as real and tactile: visible wood grain and knots, wool and linen weave, limewash mottling, honed stone with natural veining, unlacquered brass with light patina, small honest imperfections such as a slightly creased throw or a worn threshold. Styled but lived-in, uncluttered, nothing glossy or showroom-like. No people. SUBJECT: Article "A short guide to Maine wool". Folded stacks of heavy woolen blankets in undyed cream, granite grey, spruce green and one rust stripe, on a scrubbed pine table in an old mill building with tall windows and an iron loom softly out of focus. Vertical composition. FORMAT: aspect ratio 4:5, at least 3200 x 4000 px, maximum detail and sharpness at 100% zoom, clean high-resolution JPEG suitable for a full-screen website image, no upscaling artefacts, no compression blocks. Avoid: CGI or 3D-render look, plastic or waxy surfaces, oversaturated colour, over-sharpening, HDR halos, glowing edges, warped or bent straight lines, melted or merged objects, furniture with impossible geometry or missing legs, duplicated objects, floating items, extra or misaligned windows, garbled text, readable labels, logos, brand names, watermarks, signatures, frames or borders, fisheye distortion, tilted horizon, perfect symmetry, staged-showroom gloss, people (unless stated), distorted hands or faces.
```

Midjourney users: add `--ar 4:5 --style raw`. Tools with a separate negative prompt: paste the sentence that begins with "Avoid" there as well.

### 64. A short guide to Maine wool: header

- **File:** `public/images/journal/a-short-guide-to-maine-wool-header.jpg`
- **Where it appears:** Header image at the top of `/journal/a-short-guide-to-maine-wool`
- **Aspect ratio and size:** 21:9, at least 5040 x 2160 px

```text
Photorealistic editorial interior photograph for the portfolio of Daymark, a high-end interior design studio in Portland, Maine. Shot on a full-frame mirrorless camera (Sony A7R V) with a 24mm tilt-shift lens at f/8, ISO 100, on a tripod at chest height, verticals perfectly corrected, one-point or gentle two-point perspective. Lit only by natural daylight from real windows, with soft, directional, believable shadows and a slight falloff into the corners of the room; no flash, no HDR halos, no artificial glow. Colour is true to life and restrained, with gentle film-like tonality similar to Kodak Portra 400 and very fine natural grain. The studio palette appears naturally in the materials: granite grey, deep spruce green, salt white, warm white oak, and one small rust-orange accent object. Materials must read as real and tactile: visible wood grain and knots, wool and linen weave, limewash mottling, honed stone with natural veining, unlacquered brass with light patina, small honest imperfections such as a slightly creased throw or a worn threshold. Styled but lived-in, uncluttered, nothing glossy or showroom-like. No people. SUBJECT: Article "A short guide to Maine wool". Folded stacks of heavy woolen blankets in undyed cream, granite grey, spruce green and one rust stripe, on a scrubbed pine table in an old mill building with tall windows and an iron loom softly out of focus. Wide panoramic composition with calm space on both sides. FORMAT: aspect ratio 21:9, at least 5040 x 2160 px, maximum detail and sharpness at 100% zoom, clean high-resolution JPEG suitable for a full-screen website image, no upscaling artefacts, no compression blocks. Avoid: CGI or 3D-render look, plastic or waxy surfaces, oversaturated colour, over-sharpening, HDR halos, glowing edges, warped or bent straight lines, melted or merged objects, furniture with impossible geometry or missing legs, duplicated objects, floating items, extra or misaligned windows, garbled text, readable labels, logos, brand names, watermarks, signatures, frames or borders, fisheye distortion, tilted horizon, perfect symmetry, staged-showroom gloss, people (unless stated), distorted hands or faces.
```

Midjourney users: add `--ar 21:9 --style raw`. Tools with a separate negative prompt: paste the sentence that begins with "Avoid" there as well.

### 65. The mudroom is the front door: cover

- **File:** `public/images/journal/the-mudroom-is-the-front-door-cover.jpg`
- **Where it appears:** Journal index card and home journal list preview for "The mudroom is the front door"
- **Aspect ratio and size:** 4:5, at least 3200 x 4000 px

```text
Photorealistic editorial interior photograph for the portfolio of Daymark, a high-end interior design studio in Portland, Maine. Shot on a full-frame mirrorless camera (Sony A7R V) with a 24mm tilt-shift lens at f/8, ISO 100, on a tripod at chest height, verticals perfectly corrected, one-point or gentle two-point perspective. Lit only by natural daylight from real windows, with soft, directional, believable shadows and a slight falloff into the corners of the room; no flash, no HDR halos, no artificial glow. Colour is true to life and restrained, with gentle film-like tonality similar to Kodak Portra 400 and very fine natural grain. The studio palette appears naturally in the materials: granite grey, deep spruce green, salt white, warm white oak, and one small rust-orange accent object. Materials must read as real and tactile: visible wood grain and knots, wool and linen weave, limewash mottling, honed stone with natural veining, unlacquered brass with light patina, small honest imperfections such as a slightly creased throw or a worn threshold. Styled but lived-in, uncluttered, nothing glossy or showroom-like. No people. SUBJECT: Article "The mudroom is the front door". A hardworking Maine mudroom in late winter: heated slate floor with salt marks, a long bench, wool coats and a dog leash on pegs, boots of different sizes, a door with snow outside. Vertical composition. FORMAT: aspect ratio 4:5, at least 3200 x 4000 px, maximum detail and sharpness at 100% zoom, clean high-resolution JPEG suitable for a full-screen website image, no upscaling artefacts, no compression blocks. Avoid: CGI or 3D-render look, plastic or waxy surfaces, oversaturated colour, over-sharpening, HDR halos, glowing edges, warped or bent straight lines, melted or merged objects, furniture with impossible geometry or missing legs, duplicated objects, floating items, extra or misaligned windows, garbled text, readable labels, logos, brand names, watermarks, signatures, frames or borders, fisheye distortion, tilted horizon, perfect symmetry, staged-showroom gloss, people (unless stated), distorted hands or faces.
```

Midjourney users: add `--ar 4:5 --style raw`. Tools with a separate negative prompt: paste the sentence that begins with "Avoid" there as well.

### 66. The mudroom is the front door: header

- **File:** `public/images/journal/the-mudroom-is-the-front-door-header.jpg`
- **Where it appears:** Header image at the top of `/journal/the-mudroom-is-the-front-door`
- **Aspect ratio and size:** 21:9, at least 5040 x 2160 px

```text
Photorealistic editorial interior photograph for the portfolio of Daymark, a high-end interior design studio in Portland, Maine. Shot on a full-frame mirrorless camera (Sony A7R V) with a 24mm tilt-shift lens at f/8, ISO 100, on a tripod at chest height, verticals perfectly corrected, one-point or gentle two-point perspective. Lit only by natural daylight from real windows, with soft, directional, believable shadows and a slight falloff into the corners of the room; no flash, no HDR halos, no artificial glow. Colour is true to life and restrained, with gentle film-like tonality similar to Kodak Portra 400 and very fine natural grain. The studio palette appears naturally in the materials: granite grey, deep spruce green, salt white, warm white oak, and one small rust-orange accent object. Materials must read as real and tactile: visible wood grain and knots, wool and linen weave, limewash mottling, honed stone with natural veining, unlacquered brass with light patina, small honest imperfections such as a slightly creased throw or a worn threshold. Styled but lived-in, uncluttered, nothing glossy or showroom-like. No people. SUBJECT: Article "The mudroom is the front door". A hardworking Maine mudroom in late winter: heated slate floor with salt marks, a long bench, wool coats and a dog leash on pegs, boots of different sizes, a door with snow outside. Wide panoramic composition with calm space on both sides. FORMAT: aspect ratio 21:9, at least 5040 x 2160 px, maximum detail and sharpness at 100% zoom, clean high-resolution JPEG suitable for a full-screen website image, no upscaling artefacts, no compression blocks. Avoid: CGI or 3D-render look, plastic or waxy surfaces, oversaturated colour, over-sharpening, HDR halos, glowing edges, warped or bent straight lines, melted or merged objects, furniture with impossible geometry or missing legs, duplicated objects, floating items, extra or misaligned windows, garbled text, readable labels, logos, brand names, watermarks, signatures, frames or borders, fisheye distortion, tilted horizon, perfect symmetry, staged-showroom gloss, people (unless stated), distorted hands or faces.
```

Midjourney users: add `--ar 21:9 --style raw`. Tools with a separate negative prompt: paste the sentence that begins with "Avoid" there as well.

### 67. Paint that survives March: cover

- **File:** `public/images/journal/paint-that-survives-march-cover.jpg`
- **Where it appears:** Journal index card and home journal list preview for "Paint that survives March"
- **Aspect ratio and size:** 4:5, at least 3200 x 4000 px

```text
Photorealistic editorial interior photograph for the portfolio of Daymark, a high-end interior design studio in Portland, Maine. Shot on a full-frame mirrorless camera (Sony A7R V) with a 24mm tilt-shift lens at f/8, ISO 100, on a tripod at chest height, verticals perfectly corrected, one-point or gentle two-point perspective. Lit only by natural daylight from real windows, with soft, directional, believable shadows and a slight falloff into the corners of the room; no flash, no HDR halos, no artificial glow. Colour is true to life and restrained, with gentle film-like tonality similar to Kodak Portra 400 and very fine natural grain. The studio palette appears naturally in the materials: granite grey, deep spruce green, salt white, warm white oak, and one small rust-orange accent object. Materials must read as real and tactile: visible wood grain and knots, wool and linen weave, limewash mottling, honed stone with natural veining, unlacquered brass with light patina, small honest imperfections such as a slightly creased throw or a worn threshold. Styled but lived-in, uncluttered, nothing glossy or showroom-like. No people. SUBJECT: Article "Paint that survives March". Large brushed paint samples in several warm whites and soft green-greys on a plaster wall in flat overcast March light, a paint tin lid and a brush resting on a dust sheet below, no readable labels. Vertical composition. FORMAT: aspect ratio 4:5, at least 3200 x 4000 px, maximum detail and sharpness at 100% zoom, clean high-resolution JPEG suitable for a full-screen website image, no upscaling artefacts, no compression blocks. Avoid: CGI or 3D-render look, plastic or waxy surfaces, oversaturated colour, over-sharpening, HDR halos, glowing edges, warped or bent straight lines, melted or merged objects, furniture with impossible geometry or missing legs, duplicated objects, floating items, extra or misaligned windows, garbled text, readable labels, logos, brand names, watermarks, signatures, frames or borders, fisheye distortion, tilted horizon, perfect symmetry, staged-showroom gloss, people (unless stated), distorted hands or faces.
```

Midjourney users: add `--ar 4:5 --style raw`. Tools with a separate negative prompt: paste the sentence that begins with "Avoid" there as well.

### 68. Paint that survives March: header

- **File:** `public/images/journal/paint-that-survives-march-header.jpg`
- **Where it appears:** Header image at the top of `/journal/paint-that-survives-march`
- **Aspect ratio and size:** 21:9, at least 5040 x 2160 px

```text
Photorealistic editorial interior photograph for the portfolio of Daymark, a high-end interior design studio in Portland, Maine. Shot on a full-frame mirrorless camera (Sony A7R V) with a 24mm tilt-shift lens at f/8, ISO 100, on a tripod at chest height, verticals perfectly corrected, one-point or gentle two-point perspective. Lit only by natural daylight from real windows, with soft, directional, believable shadows and a slight falloff into the corners of the room; no flash, no HDR halos, no artificial glow. Colour is true to life and restrained, with gentle film-like tonality similar to Kodak Portra 400 and very fine natural grain. The studio palette appears naturally in the materials: granite grey, deep spruce green, salt white, warm white oak, and one small rust-orange accent object. Materials must read as real and tactile: visible wood grain and knots, wool and linen weave, limewash mottling, honed stone with natural veining, unlacquered brass with light patina, small honest imperfections such as a slightly creased throw or a worn threshold. Styled but lived-in, uncluttered, nothing glossy or showroom-like. No people. SUBJECT: Article "Paint that survives March". Large brushed paint samples in several warm whites and soft green-greys on a plaster wall in flat overcast March light, a paint tin lid and a brush resting on a dust sheet below, no readable labels. Wide panoramic composition with calm space on both sides. FORMAT: aspect ratio 21:9, at least 5040 x 2160 px, maximum detail and sharpness at 100% zoom, clean high-resolution JPEG suitable for a full-screen website image, no upscaling artefacts, no compression blocks. Avoid: CGI or 3D-render look, plastic or waxy surfaces, oversaturated colour, over-sharpening, HDR halos, glowing edges, warped or bent straight lines, melted or merged objects, furniture with impossible geometry or missing legs, duplicated objects, floating items, extra or misaligned windows, garbled text, readable labels, logos, brand names, watermarks, signatures, frames or borders, fisheye distortion, tilted horizon, perfect symmetry, staged-showroom gloss, people (unless stated), distorted hands or faces.
```

Midjourney users: add `--ar 21:9 --style raw`. Tools with a separate negative prompt: paste the sentence that begins with "Avoid" there as well.

## Contact page

The contact page has a slot labelled as a map. AI-generated maps look fake, so use a photo of the studio building instead (below), or ask me to embed a real map.

### 69. Studio exterior, Danforth Street

- **File:** `public/images/contact/studio-exterior.jpg`
- **Where it appears:** Contact page, under the address
- **Aspect ratio and size:** 4:3, at least 4000 x 3000 px

```text
Photorealistic architectural exterior photograph for the website of Daymark, an interior design studio in Portland, Maine. Shot on a full-frame camera with a 24mm tilt-shift lens at f/8, ISO 100, tripod, verticals corrected, natural overcast or low-sun daylight, true-to-life colour, gentle film-like tonality similar to Kodak Portra 400 with very fine grain. SUBJECT: A three-storey 19th-century brick commercial building in Portland's West End that was once a ship chandlery: tall arched ground-floor windows with dark green painted frames, a simple black door, granite steps and a granite sill course, an old cast-iron boot scraper, a bicycle leaning by the door. Brick sidewalk, late winter afternoon light. No readable signs or house numbers. FORMAT: aspect ratio 4:3, at least 4000 x 3000 px, maximum detail and sharpness at 100% zoom, clean high-resolution JPEG suitable for a full-screen website image, no upscaling artefacts, no compression blocks. Avoid: CGI or 3D-render look, plastic or waxy surfaces, oversaturated colour, over-sharpening, HDR halos, glowing edges, warped or bent straight lines, melted or merged objects, furniture with impossible geometry or missing legs, duplicated objects, floating items, extra or misaligned windows, garbled text, readable labels, logos, brand names, watermarks, signatures, frames or borders, fisheye distortion, tilted horizon, perfect symmetry, staged-showroom gloss, people (unless stated), distorted hands or faces.
```

Midjourney users: add `--ar 4:3 --style raw`. Tools with a separate negative prompt: paste the sentence that begins with "Avoid" there as well.


---

**Total: 69 images.** The logo, favicon and social share image are already made and live in `public/brand/`.
