# Image Generation Prompts for Blog Articles

> **Note (2026-12-04):** Creative prompts only. Automated social publishing and some image pipelines were removed; optional local generation may use `npm run generate-social-image` (Puppeteer). Post images are referenced from `public/images/` via `headerImage` / `socialImage` in MDX frontmatter — see [blog-post-publishing.md](./blog-post-publishing.md).

## Header Image (Hero Image) Generation Prompt

```
Create a professional header image for a software engineering blog article. The image should be:

**CRITICAL TECHNICAL SPECIFICATIONS:**
- Dimensions: EXACTLY 1200x630 pixels (16:9 aspect ratio) - NOT square format
- Format: High-quality digital illustration or photo
- Style: Clean, modern, professional
- Color palette: Dark theme with cyberpunk/tech aesthetic
- Primary colors: Black (#000000), dark gray (#1a1a1a), bright green (#00ff00), electric blue (#00ccff)
- Typography: Modern, sans-serif fonts if text is included

**Visual Style Requirements:**
- Cyberpunk/tech aesthetic with neon accents
- Dark background with bright green (#00ff00) highlights
- Clean, minimalist design
- Professional software engineering theme
- Subtle geometric patterns or circuit-like elements
- High contrast for readability
- No cluttered elements - focus on clean composition
- MUST be 16:9 aspect ratio (1200x630) - do not create square images

**Content Integration:**
- Incorporate visual elements related to the article topic
- Use abstract representations of the technology/concepts discussed
- Include subtle branding elements (CyberWorld Builders aesthetic)
- Ensure the image works well with the website's dark theme
- Make it suitable for both desktop and mobile viewing

**Article-Specific Elements:**
[Insert specific technology/concept elements based on the article content]

**Brand Consistency:**
- Match the website's cyberpunk/tech aesthetic
- Use the signature bright green (#00ff00) color
- Maintain professional, engineering-focused tone
- Ensure compatibility with the overall site design

**IMPORTANT: The image MUST be 1200x630 pixels (16:9 ratio), not 1024x1024 or any square format.**
```

## Social Media Image Generation Prompt

```
Create a social media sharing image for a software engineering blog article. The image should be:

**CRITICAL TECHNICAL SPECIFICATIONS:**
- Dimensions: EXACTLY 1200x630 pixels (16:9 aspect ratio) - optimal for social media
- Format: High-quality digital illustration
- Style: Eye-catching, shareable design
- Color palette: Dark theme with bright accents
- Primary colors: Black (#000000), bright green (#00ff00), electric blue (#00ccff)

**Social Media Optimization:**
- High contrast for mobile viewing
- Clear, readable text overlay if needed
- Eye-catching design that encourages sharing
- Professional yet engaging aesthetic
- Works well in social media feeds
- MUST be 16:9 aspect ratio (1200x630) - do not create square images

**Visual Style Requirements:**
- Cyberpunk/tech aesthetic with neon elements
- Dark background with bright green (#00ff00) highlights
- Clean, modern design
- Professional software engineering theme
- Subtle geometric or circuit patterns
- High visual impact for social sharing

**Content Integration:**
- Visual representation of the article's main topic
- Abstract or symbolic representation of key concepts
- Brand-consistent styling
- Suitable for Twitter, LinkedIn, Facebook sharing
- Clear visual hierarchy

**Article-Specific Elements:**
[Insert specific technology/concept elements based on the article content]

**Brand Consistency:**
- Match CyberWorld Builders aesthetic
- Use signature bright green (#00ff00) color
- Maintain professional, engineering-focused tone
- Ensure compatibility with social media platforms

**IMPORTANT: The image MUST be 1200x630 pixels (16:9 ratio), not 1024x1024 or any square format.**
```

## Example Usage for Specific Articles

### For "Revenant Hollow" Article:
```
**Article-Specific Elements:**
- Mixed reality/AR/VR visual elements (holographic displays, VR headsets)
- Horror/entertainment theme integration (dark, atmospheric lighting)
- IoT and automation symbols (connected devices, network nodes)
- Location-based technology concepts (GPS, geolocation indicators)
- Halloween/seasonal elements (subtle - dark, mysterious atmosphere)
- Mobile device integration visuals (smartphones with AR overlays)
- Node-based infrastructure representation (circuit patterns, network diagrams)
- Theatrical/performance elements (stage lighting, props)
- Seasonal business concepts (temporary installations, farm settings)
```

### For "Web Presence" Article:
```
**Article-Specific Elements:**
- Digital networking/connection visuals (network diagrams, connections)
- Professional branding elements (logos, business cards)
- SEO and search optimization symbols (magnifying glass, search results)
- Content creation and publishing themes (writing, publishing workflow)
- Professional development concepts (career growth, skill building)
- Digital marketing and analytics visuals (charts, data visualization)
- Social media integration (platform icons, sharing symbols)
- Professional validation concepts (certificates, achievements)
```

### For "AI & Automation" Articles:
```
**Article-Specific Elements:**
- AI/ML visual elements (neural networks, brain patterns)
- Automation symbols (gears, robots, workflow diagrams)
- Data processing visuals (data streams, algorithms)
- Machine learning concepts (training models, predictions)
- Workflow automation (process flows, decision trees)
- Integration symbols (APIs, connections, webhooks)
```

### For "Development & Tools" Articles:
```
**Article-Specific Elements:**
- Code and programming visuals (syntax highlighting, code blocks)
- Development tools (IDEs, terminals, version control)
- Technology stacks (layered architecture, component diagrams)
- Debugging and testing concepts (bug tracking, test results)
- Deployment and infrastructure (servers, cloud, containers)
- Collaboration tools (team workflows, project management)
```

## Usage Instructions

1. **Copy the base prompt** (Header or Social Media)
2. **Add article-specific elements** based on the content
3. **Specify the article topic** in the content integration section
4. **Use with AI image generation tools** like:
   - DALL-E 3
   - Midjourney
   - Stable Diffusion
   - Adobe Firefly

## Brand Guidelines Reference

- **Primary Color**: Bright green (#00ff00)
- **Secondary Color**: Electric blue (#00ccff)
- **Background**: Dark (#000000, #1a1a1a)
- **Style**: Cyberpunk/tech aesthetic
- **Tone**: Professional, engineering-focused
- **Theme**: Software engineering and technology

## File Naming Convention

- Header images: `[article-slug]-hero.jpg`
- Social images: `[article-slug]-social.jpg`
- Example: `revenant-hollow-hero.jpg`, `revenant-hollow-social.jpg`

## Common Issues and Solutions

### Issue: Square Images (1024x1024)
**Problem**: AI generates square images instead of 16:9 ratio
**Solution**: Emphasize "EXACTLY 1200x630 pixels" and "16:9 aspect ratio" multiple times in the prompt

### Issue: Wrong Color Palette
**Problem**: Images don't match the cyberpunk aesthetic
**Solution**: Be specific about colors: "Dark background with bright green (#00ff00) highlights"

### Issue: Generic Content
**Problem**: Images don't relate to the article topic
**Solution**: Add specific article elements and technology concepts

### Issue: Poor Quality
**Problem**: Images are blurry or low resolution
**Solution**: Specify "High-quality digital illustration" and "professional" in the prompt

## Prompt Template for Quick Use

```
Create a 1200x630 pixel (16:9 ratio) professional header image for a software engineering blog article about [TOPIC]. 

Style: Cyberpunk/tech aesthetic with dark background (#000000) and bright green (#00ff00) highlights. Clean, modern, professional design.

Content: [Add specific elements related to your article topic]

Brand: CyberWorld Builders - software engineering and technology focus.

CRITICAL: Must be exactly 1200x630 pixels, not square format.
```
