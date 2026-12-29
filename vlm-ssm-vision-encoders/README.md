# Project page

Static page of the paper *State-Space Models as Vision Encoders for VLMs: A Study across Training Settings and Interfaces* (ICLR 2027).
There is no build step: `index.html`, `styles.css`, `page.js` (tooltips, the copy button, and larger figures on phones), and the paper's Figures 1, 6 and 7 in `assets/`.
The chart is plain HTML. The numbers next to a mark, such as `--g:41.31`, set its position.

Preview it from the root of this repository:

```bash
python3 -m http.server 8000
# then open http://localhost:8000/vlm-ssm-vision-encoders/
```

GitHub Pages publishes the default branch at https://lab-spell.github.io/vlm-ssm-vision-encoders/.
