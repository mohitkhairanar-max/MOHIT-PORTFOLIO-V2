# Mohit Khairanar · Portfolio V2

[Live portfolio](https://mohitkhairanar-max.github.io/MOHIT-PORTFOLIO-V2/)

React and TypeScript portfolio with a photo-based 3D face surface, interactive skills globe, case studies and a client-side command playground.

## Local development

Use Node 24. Run `npm ci` followed by `npm run dev`. Run `npm run build` before `npm run preview` or `npm test`. The Playwright tests expect Google Chrome and start a preview server on port 4199.

## Maintenance

- Update projects, history and social links in `src/data.ts`. The original résumé is served from `public/Mohit-Khairanar.pdf`.
- The hero uses the original V1 portrait, a hand-traced CSS silhouette and a textured partial face mesh. The 468 vertices in `src/surface.json` are estimated from that photograph with MediaPipe and triangulated with Delaunay. A new photo needs a matching silhouette and mesh. The effect approximates small movements from a single viewpoint. No camera access or visitor face tracking is involved.
- The command interface only reads predefined site content. Email uses the visitor’s email app or clipboard.
- Project illustrations are schematic. Cortex uses synthetic demonstration data.
- Push to `main` to build and deploy through the GitHub Pages workflow. The V1 repository is independent.

The portrait, personal details and résumé belong to Mohit Khairanar.

