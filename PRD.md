# Planning Guide

An immersive, boundary-pushing digital experience for Don Ciccio, a Palermitan rapper, that breaks traditional web conventions to showcase his music, social presence, and artistry through radical visual design and unconventional layouts.

**Experience Qualities**:
1. **Disruptive** - Abandons all traditional website structures (no standard nav, footer, or menu) in favor of an experimental, gallery-like scrolling experience that feels more like an art installation than a website
2. **Visceral** - Uses bold typography, dramatic motion, and high-contrast visuals to mirror the raw emotion and authenticity of Don Ciccio's lyrical content
3. **Fluid** - Content flows organically across the viewport with seamless transitions, integrated social feeds, and interactive elements that respond to user interaction with satisfying animations

**Complexity Level**: Light Application (multiple features with basic state) - This is a single-page portfolio with language switching, QR code generation, social media integration widgets, and interactive sections, but without complex data management or multi-view navigation.

## Essential Features

**Language Toggle (IT/EN)**
- Functionality: Switches all text content between Italian (default) and English
- Purpose: Makes the site accessible to international audiences while honoring Italian roots
- Trigger: Floating, morphing language toggle button (IT/EN) positioned strategically in the viewport
- Progression: Click toggle → smooth crossfade animation → all text content updates → button morphs to show active language
- Success criteria: All bio, labels, and CTAs translate instantly without layout shift; state persists across session

**Integrated Instagram Feed Widget**
- Functionality: Displays Don Ciccio's Instagram posts in an interactive carousel with navigation controls
- Purpose: Showcases visual content and recent activity to connect visitors with his Instagram presence
- Trigger: Automatically loads on page mount, updates on scroll into view
- Progression: Section enters viewport → carousel displays with left/right navigation → user can navigate through posts → clicking link opens Instagram profile
- Success criteria: Smooth carousel animations, intuitive navigation, opens correct Instagram link

**YouTube Video Embed**
- Functionality: Embeds featured YouTube video with autoplay muted for immediate engagement
- Purpose: Highlights latest music video as primary artistic showcase, playing automatically (muted) to capture attention
- Trigger: Scroll-triggered reveal
- Progression: User scrolls → video section appears → video autoplays muted with controls → user can unmute and interact → link to channel for more content
- Success criteria: Video autoplays muted, responsive on mobile, correct channel link (https://www.youtube.com/@donciccio/featured)

**Spotify Integration**
- Functionality: Direct link to Spotify artist profile with embedded player or creative widget
- Purpose: Drives music streaming and allows instant listening
- Trigger: Prominent placement in hero or dedicated music section
- Progression: User encounters Spotify element → clicks to open profile → optionally plays preview tracks inline
- Success criteria: Opens correct Spotify profile, seamless integration with visual design

**QR Code Generator**
- Functionality: Generates scannable QR code linking to the website or social profiles
- Purpose: Enables easy sharing and access from mobile devices at live events
- Trigger: Always visible or revealed in contact section
- Progression: QR code displays → user scans with phone → redirects to website or social link
- Success criteria: QR code is scannable, links to correct destination, visually integrated into design

**Business Contact (Email)**
- Functionality: Clear display of business email with copy-to-clipboard functionality
- Purpose: Facilitates booking inquiries and professional opportunities
- Trigger: Visible in contact/business section
- Progression: User sees email → clicks to copy → toast notification confirms → can paste in email client
- Success criteria: Email copies to clipboard reliably, provides user feedback

**Artist Bio Section**
- Functionality: Displays Don Ciccio's bio in both languages with dramatic typography
- Purpose: Tells his story and artistic mission in his own words
- Trigger: Scroll-triggered reveal with text animations
- Progression: Section enters view → text animates in word-by-word or line-by-line → creates emotional impact
- Success criteria: Bio is fully readable, translations work correctly, typography is impactful

**Artist Logo Display**
- Functionality: Displays Don Ciccio's official logo in the hero section
- Purpose: Establishes brand identity and visual anchor point
- Trigger: Visible on page load with entrance animation
- Progression: Page loads → logo fades/scales in with animated border → remains visible as visual anchor throughout hero
- Success criteria: Logo displays correctly, maintains quality at all sizes, integrates with glassmorphic hero design

## Edge Case Handling

- **Embedded Video Loading**: YouTube iframe loads with autoplay parameters; if autoplay fails, video remains interactive with manual controls
- **Instagram Carousel Navigation**: Carousel handles edge cases (first/last slide) by wrapping around for continuous navigation
- **Language Toggle State**: Persists selected language using useKV to remember preference across sessions
- **QR Code Generation**: Client-side generation ensures QR code always displays correctly; fallback text provided
- **Long Bio Text**: Typography scales appropriately on mobile; text remains readable at all viewport sizes
- **Email Copy Failure**: Provides manual email display if clipboard API unavailable (older browsers)
- **Slow Media Loading**: Embedded content loads progressively; site remains functional during media loading

## Design Direction

The design should evoke the raw energy of underground hip-hop culture meets contemporary digital art - gritty yet polished, rebellious yet professional. It should feel like stepping into a street art exhibition where every scroll reveals a new layer of Don Ciccio's artistic identity. The atmosphere should be nocturnal, intense, and unapologetically bold, reflecting Palermo's urban landscape and the emotional depth of his lyrics.

## Color Selection

A high-contrast, dramatic palette inspired by nighttime Palermo, street art, and hip-hop culture:

- **Primary Color**: Deep Charcoal Black (oklch(0.15 0 0)) - Represents the rawness and authenticity of underground music, creates dramatic canvas for content
- **Secondary Colors**: 
  - Electric Crimson (oklch(0.55 0.25 25)) - Aggressive accent for CTAs and highlights, evokes passion and energy
  - Concrete Gray (oklch(0.35 0.01 270)) - Industrial texture, grounds the design with urban grit
- **Accent Color**: Neon Cyan (oklch(0.82 0.15 195)) - Sharp, modern highlight for interactive elements and social widgets, creates digital contrast against dark backgrounds
- **Foreground/Background Pairings**:
  - Primary Black (oklch(0.15 0 0)): Pure White text (oklch(0.98 0 0)) - Ratio 14.2:1 ✓
  - Concrete Gray (oklch(0.35 0.01 270)): Pure White text (oklch(0.98 0 0)) - Ratio 8.4:1 ✓
  - Electric Crimson (oklch(0.55 0.25 25)): White text (oklch(0.98 0 0)) - Ratio 5.1:1 ✓
  - Neon Cyan (oklch(0.82 0.15 195)): Deep Charcoal (oklch(0.15 0 0)) - Ratio 11.8:1 ✓

## Font Selection

Typography uses multiple creative typefaces to create visual diversity and prevent monotony - each section has its own typographic personality.

- **Primary Display**: Bebas Neue (Google Fonts) - Aggressive, condensed uppercase for main artist name
- **Secondary Body**: Space Grotesk (Google Fonts) - Technical, geometric sans for body text and descriptions
- **Creative Accents**: 
  - Righteous (Google Fonts) - Rounded, bold display for location and playful elements
  - Passion One (Google Fonts) - Ultra-condensed display for dramatic emphasis
  - Montserrat Black (Google Fonts) - Heavy weight for impactful statements
  - Anton (Google Fonts) - Condensed sans for section headers with outline treatment

- **Typographic Hierarchy**:
  - Artist Name/Hero: Bebas Neue Bold/72-144px/uppercase/tight letter-spacing
  - Section Titles: Mixed fonts - Anton, Passion One, Righteous/48-128px/varied cases
  - Bio Text Chunks: Different fonts per section - creates visual rhythm and interest
  - Body Text: Space Grotesk Regular/20-24px/line-height 1.6
  - Labels/Metadata: Bebas Neue/24px/uppercase
  - Interactive Elements: Space Grotesk SemiBold/16-32px/mixed case

## Animations

Animations should feel deliberate and impactful - every motion serves to guide attention or create emotional resonance. Use bold, confident movements that mirror the energy of live performance.

- **Scroll-triggered reveals**: Content sections fade and slide in from below with strong easing curves (cubic-bezier) as they enter viewport
- **Staggered text animations**: Bio text and headers animate word-by-word or character-by-character with 20-40ms delays for dramatic effect
- **Social feed interactions**: Instagram/YouTube elements use magnetic hover effects and smooth spring physics for tactile feedback
- **Language toggle**: Morphing shape transition with color shift - not a standard button flip but a fluid transformation
- **Parallax depth**: Hero elements and background layers move at different speeds creating dimensional space
- **Magnetic cursor effects**: Interactive elements subtly pull toward cursor on hover (desktop only)
- **QR code reveal**: Slides or rotates into view with satisfying snap animation

## Component Selection

- **Components**: 
  - Card (heavily customized) - for social media widgets with transparent backgrounds and custom borders
  - Button (reimagined) - no standard buttons; create custom interactive shapes and morphing elements
  - Dialog - for potential expanded video/image views
  - Tooltip - for subtle hints on interactive elements
  - Separator - as artistic dividers between sections
  - NO standard navigation, footer, or menu components

- **Customizations**: 
  - Custom Instagram feed component with draggable carousel using embla-carousel-react
  - Custom YouTube grid with hover states and inline players
  - Morphing language toggle component (not a switch, but a shape-shifting UI element)
  - Custom QR code component generated client-side
  - Spotify widget with custom styling (potentially using iframe if needed)
  - Glassmorphic containers for social widgets with backdrop-filter effects

- **States**: 
  - Interactive elements pulse or glow on hover with neon cyan accent
  - Social media cards scale up (1.05x) and lift with shadow on hover
  - Email displays copy-success state with color shift and checkmark
  - Language toggle shows active state through shape/color transformation
  - Video thumbnails reveal overlay controls on hover with smooth opacity transitions

- **Icon Selection**: 
  - InstagramLogo, YoutubeLogo, SpotifyLogo from @phosphor-icons/react for social links
  - Copy, Check for email copy functionality
  - QrCode for QR code section indicator
  - GlobeHemisphereWest for language toggle
  - Avoid generic icons; use custom shapes where possible for unique identity

- **Spacing**: 
  - Generous vertical spacing between sections (20vh-40vh) to create breathing room and scrolling drama
  - Content padding: px-8 md:px-16 lg:px-24 for comfortable edge spacing
  - Section content max-width: max-w-7xl for readability while allowing full-bleed backgrounds
  - Component gaps: gap-12 md:gap-16 for major section separation; gap-4 md:gap-6 for related content grouping

- **Mobile**: 
  - Hero text scales down to 36px on mobile, maintains impact
  - Social feeds switch from multi-column grids to single-column swipeable carousels
  - Reduce parallax effects on mobile for performance; prefer simple scroll-triggered fades
  - Language toggle repositions to top-right corner on mobile, remains easily accessible
  - Bio text size reduces to 16px for comfortable mobile reading
  - Touch-optimized hit areas (minimum 44px) for all interactive elements
  - QR code section becomes more prominent on mobile as primary sharing method
