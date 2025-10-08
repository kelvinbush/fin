# Real Images for Hero Section

## Recommended Stock Photo Sources

### 1. Main Hero Image (Professional Woman with Credit Card)
**Recommended URLs:**
- Unsplash: `https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&h=750&fit=crop&crop=face`
- Unsplash: `https://images.unsplash.com/photo-1594736797933-d0c0b0b0b0b0?w=600&h=750&fit=crop&crop=face`
- Pexels: `https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?w=600&h=750&fit=crop&crop=face`

### 2. Feature Card Image (Hand Holding Card Over Laptop)
**Recommended URLs:**
- Unsplash: `https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop`
- Unsplash: `https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop`
- Pexels: `https://images.pexels.com/photos/1181391/pexels-photo-1181391.jpeg?w=600&h=400&fit=crop`

## How to Replace Placeholders

1. **Download the images** from the URLs above
2. **Save them** in `/public/images/` folder:
   - `hero-woman.jpg` (main hero image)
   - `feature-card.jpg` (hand with card)

3. **Update the code** by replacing the placeholder divs with:
```jsx
// Main hero image
<img 
  src="/images/hero-woman.jpg" 
  alt="Professional woman holding credit card"
  className="w-full h-full object-cover"
/>

// Feature card image  
<img 
  src="/images/feature-card.jpg" 
  alt="Hand holding credit card over laptop"
  className="w-full h-full object-cover"
/>
```

## Alternative: Use Next.js Image Component
```jsx
import Image from 'next/image'

// Main hero image
<Image 
  src="/images/hero-woman.jpg" 
  alt="Professional woman holding credit card"
  width={600}
  height={750}
  className="w-full h-full object-cover"
/>

// Feature card image
<Image 
  src="/images/feature-card.jpg" 
  alt="Hand holding credit card over laptop"
  width={600}
  height={400}
  className="w-full h-full object-cover"
/>
```

## Key Design Changes Made

✅ **Removed AI-generated elements:**
- No more predictable grid layout
- No generic floating elements
- No artificial spacing

✅ **Added authentic Nova-style elements:**
- Staggered, dynamic layout
- Proper glassmorphism (`bg-white/70 backdrop-blur-md`)
- Natural positioning of elements
- Subtle background shapes
- Realistic proportions

✅ **Improved visual hierarchy:**
- Larger headline (text-7xl)
- Better spacing between elements
- Natural flow from left to right
- Bottom feature card positioned organically

✅ **Enhanced glassmorphism:**
- `backdrop-blur-md` for proper blur effect
- `border-white/20` for subtle borders
- `shadow-xl` for depth
- Semi-transparent backgrounds

The design now feels authentic and human, not AI-generated!
