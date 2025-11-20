# AnatoRush - Pflege Edition

Eine interaktive, gamifizierte Lern-Web-App für Pflegeschüler zum spielerischen Erlernen der Anatomie des Bewegungsapparates.

## 📋 Übersicht

AnatoRush ist eine Progressive Web App (PWA), die trockenen Anatomie-Lernstoff in ein visuell beeindruckendes, temporeiches Spielerlebnis verwandelt. Die App ist speziell für Tablet-Geräte (insbesondere iPads) optimiert und bietet touch-optimierte Interaktionen.

### Hauptfeatures

- 🎮 **Gamifiziertes Lernen**: Interaktive 3D-Modelle mit Drag-&-Drop und Zeitsystem
- 📱 **PWA**: Vollständig offline-fähig nach dem ersten Laden
- 🎯 **Touch-First Design**: Optimiert für iPad und Tablets mit Apple Pencil Support
- 🌙 **Dark Mode mit Neon**: Augenschonendes Design mit leuchtenden Anatomie-Strukturen
- 📊 **Fortschrittstracking**: Speicherung des Lernfortschritts via IndexedDB
- ⚡ **60fps Performance**: Flüssige Animationen und Interaktionen

## 🎓 Lernmodule

### 1. Gelenklehre (Schwierigkeit: ★)
- Unterscheidung echter und unechter Gelenke
- Aufbau von Diarthrosen
- Gelenkkomponenten (Knorpel, Kapsel, Synovia)

### 2. Wirbelsäule (Schwierigkeit: ★★)
- **Spine-Runner**: Interaktives Wirbel-Zählen
- Abschnitte: HWS, BWS, LWS, Kreuzbein, Steißbein
- Aufbau von Wirbeln und Bandscheiben

### 3. Becken & Schädel (Schwierigkeit: ★★★)
- Beckengürtel (Os ilium, Os ischii, Os pubis)
- Schädelknochen (Frontale, Parietale, Mandibula, etc.)

### 4. Muskulatur (Schwierigkeit: ★★★★)
- **Color-Match Game**: Muskeln identifizieren und einfärben
- Deutsche und lateinische Bezeichnungen
- Hauptmuskeln des Bewegungsapparates

### 5. Gelenk-Baukasten (Bonus)
- Interaktives Zusammenbauen von Gelenken
- Richtige Schichtreihenfolge erforderlich

## 🚀 Installation & Start

### Voraussetzungen
- Node.js (v18 oder höher)
- npm oder yarn

### Entwicklung

\`\`\`bash
# Dependencies installieren
npm install

# Entwicklungsserver starten
npm run dev

# App öffnet sich auf http://localhost:5173
\`\`\`

### Production Build

\`\`\`bash
# Production Build erstellen
npm run build

# Build-Vorschau
npm run preview
\`\`\`

### Als PWA installieren (auf iPad)

1. Öffne die App im Safari-Browser
2. Tippe auf das "Teilen"-Symbol
3. Wähle "Zum Home-Bildschirm"
4. Die App kann nun offline verwendet werden

## 🎮 Spielmodi

### Speed Drag
- Ziehe Begriffe schnell auf die richtigen Positionen
- Zeitbasiertes Gameplay
- Streak-System für Bonuspunkte

### Type to Kill
- Tippe die Anfangsbuchstaben für Autovervollständigung
- Schnelles Lernen durch Typing
- Ideal für Tastatur-Nutzer

## 🛠️ Technologie-Stack

- **Framework**: React 19 mit TypeScript
- **3D Engine**: Three.js mit React Three Fiber
- **UI Library**: @react-three/drei
- **Styling**: Custom CSS mit CSS Variables
- **PWA**: vite-plugin-pwa mit Workbox
- **State Management**: React Hooks
- **Persistence**: IndexedDB für Fortschrittstracking
- **Build Tool**: Vite 7

## 📊 Fortschrittsverfolgung

Das System speichert für jedes Modul:
- **Status**: unknown, started, mastered
- **Genauigkeit**: Prozentuale Richtigkeit
- **Best Score**: Höchstpunktzahl
- **Versuche**: Anzahl der Durchläufe
- **Letzter Versuch**: Datum/Zeit

## 🎯 Erfolgskriterien

- **Mastered**: ≥90% Genauigkeit
- **Started**: ≥50% Genauigkeit
- **Unknown**: <50% Genauigkeit

## 📝 Lizenz

Dieses Projekt wurde für Bildungszwecke erstellt.

---

**Version**: 1.0.0  
**Platform**: Web (PWA)  
**Target Devices**: iPad Pro, Android Tablets, Desktop (Fallback)
