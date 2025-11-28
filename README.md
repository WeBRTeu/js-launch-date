# js-launch-date
Javascript Launch Date Popup

Description:
--------------
js-launch-date este un popup JavaScript care afișează un contor invers (countdown) până la o dată specificată.
Popup-ul apare centrat pe ecran cu overlay, afișând zile, ore, minute și secunde în timp real.
Poți personaliza titlul, descrierea și data țintă.

Installation:
--------------
Include fișierul JS în pagina ta HTML:

<script src="countdown-popup.js"></script>

Usage:
--------------
Scriptul se inițiază automat la încărcarea paginii.
Pentru configurare personalizată:

new CountdownPopup({
    targetDate: "2025-01-01T00:00:00",
    title: "Countdown până la 2025",
    description: "Rămâneți aproape pentru eveniment!"
});

Features:
--------------
- Pure JavaScript, fără dependențe
- Overlay centrat
- Contor invers cu zile, ore, minute, secunde
- Personalizare ușoară (titlu, descriere, data țintă)
- Demo live imediat după includere

License:
--------------
MIT License
