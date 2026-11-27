import{C as e,J as t,K as n,T as r,W as i,Y as a,a as o,j as s,nt as c,rt as l,st as u}from"../chunks/ClwtgC-L.js";import"../chunks/CFKVnMbq.js";import{t as d}from"../chunks/CilH7691.js";import"../chunks/CRXgZ7bN.js";import{t as f}from"../chunks/yhGzof74.js";var p=`:root {
    --font-text: 'Schibsted Grotesk', sans-serif;
    --font-heading: 'JetBrains Mono', monospace;
    --h-family: var(--font-heading);
    --h-size: 28px;
    --h-weight: 700;
    --h-color: var(--color-heading);
    --h-ls: -1px;
    --p-family: var(--font-text);
    --p-size: 18px;
    --p-color: var(--color-text-secondary);
    --p-lh: 1.6;
    --p-weight: 400;
    --p-ls: -0.01em;
}

@media (prefers-color-scheme: dark) {
    body:not(.theme-light) {
        --background: #0E0F11;
        --codeblock-bg: #222327;
        --color-heading: #F2F3F3;
        --color-accent: #EE5E52;
        --color-text: #E8E9EA;
        --color-text-secondary: #C0C2C5;
        --color-text-muted: #94979B;
        --color-border: #2B2D32;
        --color-surface: #16171A;
        --color-heading-on: #0E0F11;
    }
}

@media (prefers-color-scheme: light) {
    body:not(.theme-dark) {
        --background: #F5F5F4;
        --codeblock-bg: #ECECEB;
        --color-heading: #131415;
        --color-accent: #A8241C;
        --color-text: #1B1C1E;
        --color-text-secondary: #404245;
        --color-text-muted: #5E6165;
        --color-border: #D8D9DA;
        --color-surface: #FFFFFF;
        --color-heading-on: #FFFFFF;
    }
}

body.theme-dark {
    --background: #0E0F11;
    --codeblock-bg: #222327;
    --color-heading: #F2F3F3;
    --color-accent: #EE5E52;
    --color-text: #E8E9EA;
    --color-text-secondary: #C0C2C5;
    --color-text-muted: #94979B;
    --color-border: #2B2D32;
    --color-surface: #16171A;
    --color-heading-on: #0E0F11;
}

body.theme-light {
    --background: #F5F5F4;
    --codeblock-bg: #ECECEB;
    --color-heading: #131415;
    --color-accent: #A8241C;
    --color-text: #1B1C1E;
    --color-text-secondary: #404245;
    --color-text-muted: #5E6165;
    --color-border: #D8D9DA;
    --color-surface: #FFFFFF;
    --color-heading-on: #FFFFFF;
}

html, body {
    width: 100%;
    max-width: 100vw;
    overflow-x: clip;
    margin: 0;
    padding: 0;
}

body {
    background-color: var(--background);
    color: var(--color-text);
    margin: 0;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
}

h1, h2, h3 {
    font-family: var(--h-family);
    font-size: var(--h-size);
    font-weight: var(--h-weight);
    color: var(--color-heading);
    letter-spacing: var(--h-ls);
    margin: 0;
}

p {
    font-family: var(--p-family);
    font-size: var(--p-size);
    font-weight: var(--p-weight);
    color: var(--p-color);
    line-height: var(--p-lh);
    letter-spacing: var(--p-ls);
    margin: 0;
}

a {
    color: var(--color-accent);
    text-underline-offset: 4px;
}

* {
    box-sizing: border-box;
    -webkit-tap-highlight-color: transparent;
}`,m=r(`<div class="misc-container svelte-1ago2e9"><p class="svelte-1ago2e9">This site was originally built using <a href="https://github.com/sakethpathike/kapsule" target="_blank" rel="noopener noreferrer">kapsule</a>.
            and a few other pieces, which turned into a custom SSG called <a href="https://github.com/sakethpathike/kamp" target="_blank" rel="noopener noreferrer">kamp</a>.
            It served well for a while, but making
            the static snapshot logic keep up with every single change just wasn't practical long-term. It got archived
            and open-sourced under AGPLv3.</p> <p class="svelte-1ago2e9">Now the site uses SvelteKit. Most of the HTML is literally copy-pasted
            from previous Kamp iterations. A new color scheme, fonts, and a few design changes for components are the
            main differences; other than that, it's mostly the same thing.</p> <h3 class="svelte-1ago2e9">Site License</h3> <p class="svelte-1ago2e9">Unless otherwise stated, all written content on the blog is licensed under <a href="https://creativecommons.org/licenses/by-nc/4.0/" target="_blank" rel="noopener noreferrer">CC BY-NC
                4.0</a>.
            You can share and adapt the material, provided you give appropriate credit.</p> <h3 class="svelte-1ago2e9">Art & Assets</h3> <p class="svelte-1ago2e9">Secretary bird artwork, which is used for the favicon and Open Graph images, is by <a href="https://www.linkedin.com/in/maxime-budar-634795252/" target="_blank" rel="noopener noreferrer">Maxime
            Budar</a> (used under <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer">CC BY 4.0</a>). Check out <a href="https://www.artstation.com/maximebudar" target="_blank" rel="noopener noreferrer">his
            ArtStation</a> for more amazing artworks.</p> <details class="svelte-1ago2e9"><summary class="svelte-1ago2e9"><h3 class="svelte-1ago2e9">Typography</h3></summary> <ul class="typography-list svelte-1ago2e9"><li class="svelte-1ago2e9">Headings & Code: <a href="https://fonts.google.com/specimen/JetBrains+Mono" target="_blank" rel="noopener noreferrer">JetBrains Mono</a></li> <li class="svelte-1ago2e9">Body: <a href="https://fonts.google.com/specimen/Schibsted+Grotesk" target="_blank" rel="noopener noreferrer">Schibsted Grotesk</a></li></ul></details> <details class="svelte-1ago2e9"><summary class="svelte-1ago2e9"><h3 class="svelte-1ago2e9">Color Scheme</h3></summary> <div class="theme-blocks svelte-1ago2e9"><!> <!></div></details></div>`);function h(r,h){l(h,!1);let g=t(``),_=t(``),v=p.match(/body\.theme-dark\s*{([^}]+)}/);v&&a(g,v[1].trim().split(`
`).map(e=>e.trim()).join(`
`));let y=p.match(/body\.theme-light\s*{([^}]+)}/);y&&a(_,y[1].trim().split(`
`).map(e=>e.trim()).join(`
`)),o(),d(r,{currentBaseRoute:`misc`,meta:{ogImageSrc:`https://sakethpathike.github.io/images/misc.png`},children:(t,r)=>{var a=m(),o=n(i(a),14),c=n(i(o),2),l=i(c);f(l,{filename:`dark`,get text(){return s(g)}}),f(n(l,2),{filename:`light`,get text(){return s(_)}}),u(c),u(o),u(a),e(t,a)},$$slots:{default:!0}}),c()}export{h as component};