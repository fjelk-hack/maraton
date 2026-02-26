# Maratonplan 2026 📱

Personlig träningsapp för Stockholm Marathon (sub 3:20, 30 maj) och Frankfurt Marathon (sub 3:00, 25 okt).

## Driftsätta på GitHub Pages

1. **Skapa ett nytt repo** på GitHub (t.ex. `maratonplan-2026`)
2. **Ladda upp alla filer** i den här mappen till repot
3. **Aktivera GitHub Pages:**
   - Gå till *Settings → Pages*
   - Under *Source*, välj **GitHub Actions**
4. **Vänta ~1 minut** – appen är live på `https://DITTNAMN.github.io/maratonplan-2026/`

## Installera på hemskärmen

### iPhone (Safari)
1. Öppna appen i Safari
2. Tryck på dela-ikonen (□↑)
3. Välj **"Lägg till på hemskärmen"**
4. Tryck **"Lägg till"**

### Android (Chrome)
1. Öppna appen i Chrome
2. Tryck på menyn (⋮)
3. Välj **"Lägg till på startskärmen"**
4. Tryck **"Lägg till"**

Appen fungerar offline efter första besöket.

## Funktioner

- 📅 **Veckovy** – dagens pass med fullständig info
- 📋 **Alla veckor** – snabbnavigering i hela planen
- 📊 **Statistik** – nedräkning till loppen, vikt, km
- 🟡 **Gelprotokoll** – på rätt pass
- 📋 **Coachingnoter** – hur + varför för varje pass
- 💾 **Offline-stöd** – fungerar utan internet
- 📍 **Hoppa till idag** – en knapptryckning

## Filer

| Fil | Beskrivning |
|-----|-------------|
| `index.html` | App-skalet |
| `app.js` | All logik |
| `styles.css` | Design |
| `manifest.json` | PWA-konfiguration |
| `sw.js` | Service worker (offline) |
| `plan_data.json` | Träningsdata (genererad från Excel) |
| `icon-192.png` | App-ikon |
| `icon-512.png` | App-ikon (stor) |
