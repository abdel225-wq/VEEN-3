# VeenMediq Huisstijl Overzicht

## 🎨 Brand Colors

### Primaire Kleuren

| Naam | Hex Code | RGB | Gebruik |
|------|----------|-----|---------|
| **Medical Teal** | `#006B6F` | rgb(0, 107, 111) | Primaire kleur, headers, buttons, accenten |
| **Teal Medium** | `#008080` | rgb(0, 128, 128) | Secondary kleur, iconen, accenten |
| **Care Green** | `#00A896` | rgb(0, 168, 150) | Accent kleur, highlights, success states |

### Accent Kleuren

| Naam | Hex Code | RGB | Gebruik |
|------|----------|-----|---------|
| **Brand Red** | `#E63946` | rgb(230, 57, 70) | CTA buttons, accenten, belangrijke acties |
| **Red Light** | `#FF4D5A` | rgb(255, 77, 90) | Hover states voor rood |
| **Red Dark** | `#C52836` | rgb(197, 40, 54) | Active states voor rood |

### Neutrale Kleuren

| Naam | Hex Code | RGB | Gebruik |
|------|----------|-----|---------|
| **Dark Text** | `#2F3A40` | rgb(47, 58, 64) | Body text, headings |
| **Muted Text** | `#5a6872` | rgb(90, 104, 114) | Secondary text, descriptions |
| **Light Teal** | `#E6F2F5` | rgb(230, 242, 245) | Backgrounds, cards |
| **Border Gray** | `#E6EEF3` | rgb(230, 238, 243) | Borders, dividers |
| **White** | `#FFFFFF` | rgb(255, 255, 255) | Backgrounds, text on dark |

---

## 🖥️ UI Components

### Buttons

```css
/* Primary Button - Teal */
.btn-primary {
  background: linear-gradient(135deg, #006B6F 0%, #008080 100%);
}

/* Secondary Button - Red */
.btn-secondary {
  background: linear-gradient(135deg, #E63946 0%, #FF4D5A 100%);
}

/* Turquoise Button */
.btn-turquoise {
  background: linear-gradient(135deg, #006B6F 0%, #00A896 100%);
}
```

### Headers

- **Handwriting Headers**: Caveat font voor sectie titels
- **Standard Headers**: System sans-serif, Medical Teal color

---

## 📱 Mobile Features

### Floating Action Buttons
- **Bel Button**: Rood gradient (#E63946 → #FF4D5A)
- **Chat Button**: Teal gradient (#006B6F → #00A896)
- **Scroll to Top**: Teal (#006B6F)

### Cursor
- **Desktop**: Custom cursor met teal accent
- **Mobile**: Floating action buttons

---

## 🏥 Brand Guidelines

### Kleurgebruik

1. **CTA Buttons**: Gebruik rood (#E63946) voor primaire acties
2. **Informatief**: Gebruik teal (#006B6F) voor informatie en navigatie
3. **Success/Accent**: Gebruik care green (#00A896) voor success states
4. **Tekst**: Dark text (#2F3A40) voor body, Muted (#5a6872) voor secondary

### Niet doen

- ❌ Gebruik geen blauwe of indigo kleuren
- ❌ Gebruik geen oranje kleuren (vervangen door rood)
- ❌ Gebruik geen felle kleuren zonder gradient verzachting

---

## 📋 Contact Gegevens

| Type | Waarde |
|------|--------|
| **Telefoon** | +31 6 1771 3066 |
| **E-mail** | info@veenmediq.nl |
| **Adres** | EGoli 21 D, Amsterdam |
| **KVK** | 86931172 |

---

## 🔗 CSS Variables

```css
:root {
  --primary: #006B6F;
  --secondary: #E63946;
  --accent: #008080;
  --medical-teal: #006B6F;
  --accent-red: #E63946;
  --care-green: #00A896;
  --light-teal: #E6F2F5;
}
```

---

*Laatst bijgewerkt: Maart 2024*
