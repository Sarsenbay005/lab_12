# Project 2 — Step 5: Styling & Responsive Layouts

**Name:** Avdanov Bigazy 
**Date:** 2026-04-03

## Responsive Design Implementation


### GridLayout
- `useWindowDimensions` арқылы itemWidth динамикалық есептеледі
- Кез келген columns санын қолдайды (default: 2)

### ResponsiveHeader
- `SafeAreaView` notch және home indicator өңдейді
- Android үшін `useSafeAreaInsets` арқылы paddingTop қосылады
- Tablet (≥768px) — headerTitle үлкейеді

### AdaptiveLayout
- Phone portrait: вертикальды баған
- Tablet: 2 бағанды grid
- Landscape: горизонтальды flexDirection

## Packages Used
- `react-native-safe-area-context`