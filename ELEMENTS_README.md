# Elements Documentation

This folder contains high-fidelity, reusable React components extracted from the Giggles Safer website.

> **Note:** Detailed customization options (colors, speeds, timing, etc.) are available as **inline comments** within each file.

## 1. BackgroundElement.tsx
**Description:** A 3D interactive Nebula background with rotating stars and sparkles.
**Dependencies:**
```bash
npm install three @types/three @react-three/fiber @react-three/drei
```
**Usage:**
Place it in your root `layout.tsx` or any page wrapper.
```tsx
import BackgroundElement from './elements/BackgroundElement';

export default function Layout({ children }) {
  return (
    <body>
       <BackgroundElement />
       {children}
    </body>
  );
}
```

---

## 2. NavbarElement.tsx
**Description:** A floating, glassmorphic navigation bar with spring animations and hover effects.
**Dependencies:**
```bash
npm install framer-motion lucide-react clsx tailwind-merge
```
**Usage:**
```tsx
import NavbarElement from './elements/NavbarElement';

// Inside your component
<NavbarElement />
```

---

## 3. CursorLightElement.tsx
**Description:** A 600px radial light gradient that follows the mouse with a smooth spring delay.
**Dependencies:**
```bash
npm install framer-motion
```
**Usage:**
Place in your root layout for global effect.
```tsx
<CursorLightElement />
```

---

## 4. SplashScreenElement.tsx
**Description:** A "Big Bang" style initial loading animation.
**Dependencies:**
```bash
npm install framer-motion
```
**Usage:**
```tsx
const [showContent, setShowContent] = useState(false);

return (
  <>
    <SplashScreenElement onComplete={() => setShowContent(true)} />
    {showContent && <MainContent />}
  </>
)
```

---

## 5. GlassButtonElement.tsx
**Description:** A premium button with a sliding backdrop hover effect.
**Dependencies:**
```bash
npm install lucide-react
```
**Usage:**
```tsx
import GlassButtonElement from './elements/GlassButtonElement';

<GlassButtonElement href="/about">
  Explore
</GlassButtonElement>
```

---

## 6. Floating3DCardElement.tsx
**Description:** A 3D tilt-effect card that responds to mouse movement.
**Dependencies:**
```bash
npm install framer-motion lucide-react clsx tailwind-merge
```
**Usage:**
```tsx
import Floating3DCardElement from './elements/Floating3DCardElement';

<Floating3DCardElement 
  title="Safe Walk"
  tagline="Live Tracking"
  description="Real-time location sharing."
  price="Free"
  gradient="from-blue-500 to-cyan-500"
/>
```

---

## 7. floating2dcard.tsx
**Description:** A glassmorphic card with a slight 3D rotation effect on hover (The "Safer Shield" card).
**Dependencies:**
None (Requires standard Tailwind configuration).
**Usage:**
```tsx
import { Floating2DCard } from './elements/floating2dcard';

export default function MyPage() {
  return <Floating2DCard />;
}
```

---

## 8. 1dcards.tsx
**Description:** Includes two floating card variants: a `SquareCard` (Rocket) and `RoundCard` (Star/Planet).
**Dependencies:**
None (Requires standard Tailwind configuration). 
*Note:* these rely on `animate-float` and `animate-bounce-slow` CSS classes in your Tailwind config.
**Usage:**
```tsx
import { FloatingSquareCard, FloatingRoundCard } from './elements/1dcards';

// Use them individually
<FloatingSquareCard />
<FloatingRoundCard />
```

---

## 9. floating_button.tsx
**Description:** A "Magnetic" button that pulls towards the cursor when hovered (The "Get Started" button).
**Dependencies:**
```bash
npm install framer-motion lucide-react
```
**Usage:**
```tsx
import { FloatingButton } from './elements/floating_button';

<FloatingButton />
```
