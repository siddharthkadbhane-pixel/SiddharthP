const fs = require('fs');
const path = require('path');

const pagesDir = 'C:/Users/SIDHARTH/Documents/GitHub/Portfolio/pages';
const files = fs.readdirSync(pagesDir).filter(f => f.endsWith('.html'));

files.forEach(file => {
    let content = fs.readFileSync(path.join(pagesDir, file), 'utf-8');

    // 1. Replace gold RGBA
    content = content.replace(/212,\s*168,\s*67/g, '0,229,255');

    // 2. Add 3D scripts before script.js
    if (!content.includes('vanta.net.min.js')) {
        const scriptTags = `
<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r134/three.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/vanta@latest/dist/vanta.net.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/vanilla-tilt/1.8.1/vanilla-tilt.min.js"></script>
<script src="../script.js"></script>
`;
        content = content.replace('<script src="../script.js"></script>', scriptTags);
    }

    // 3. Add background canvas to page-hero
    if (!content.includes('id="hero-bg"')) {
        const heroBg = `\n  <div id="hero-bg" style="position:absolute;inset:0;z-index:0;"><canvas id="bg-canvas" style="position: absolute; top: 0; left: 0; width: 100%; height: 100%;"></canvas></div>`;
        content = content.replace('<section class="page-hero">', '<section class="page-hero">' + heroBg);
    }

    fs.writeFileSync(path.join(pagesDir, file), content);
});

// Update script.js to target all card types
const scriptJsPath = 'C:/Users/SIDHARTH/Documents/GitHub/Portfolio/script.js';
let scriptContent = fs.readFileSync(scriptJsPath, 'utf-8');
scriptContent = scriptContent.replace('.skill-card, .project-card, .timeline-card', '.skill-card, .project-card, .timeline-card, .value-card, .contact-card, .info-card');
fs.writeFileSync(scriptJsPath, scriptContent);

// Update style.css to target all card types for 3D depth
const styleCssPath = 'C:/Users/SIDHARTH/Documents/GitHub/Portfolio/style.css';
let styleContent = fs.readFileSync(styleCssPath, 'utf-8');
styleContent = styleContent.replace('.skill-card, .project-card, .timeline-card {', '.skill-card, .project-card, .timeline-card, .value-card, .contact-card, .info-card {');
styleContent = styleContent.replace('.skill-card > *, .project-card > *, .timeline-card > * {', '.skill-card > *, .project-card > *, .timeline-card > *, .value-card > *, .contact-card > *, .info-card > * {');
fs.writeFileSync(styleCssPath, styleContent);

console.log("Pages successfully updated to 3D!");
