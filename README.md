# WWW-Technologies-Project

Projekt indywidualny - Techniki WWW - Strona internetowa pracowni jubilerskiej. Zawiera informacje o pracowni, prezentacje oferty, formularz kontaktowy

Podgląd strony: https://kacpermajdagfx.github.io/WWW-Technologies-Project/

Mockupy strony znajdują się w folderze mockups

## Podstrony

| Plik           | Zawartość                                                 |
| -------------- | --------------------------------------------------------- |
| `index.html`   | strona główna: hero, o nas, skrót oferty, opinie, kontakt |
| `oferta.html`  | wszystkie kategorie biżuterii, sekcja naprawy             |
| `kontakt.html` | dane kontaktowe i formularz                               |

## Struktura plików

```
├── index.html
├── oferta.html
├── kontakt.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── img/
│   ├── logo/
│   ├── animacja-hero/
│   ├── animacja-naprawa/
│   ├── o-nas/
│   └── oferta/
└── mockups/
```

## Realizacja wymagań projektu

- **Spójność:** 3 podstrony z tym samym nagłówkiem, stopką, przyciskami i kartami
- **Responsywność:** menu zwijane w hamburger, siatka oferty 3 → 2 → 1 kolumna, układ hero i stopki w kolumnie na telefonie
- **Flexbox i Grid:** Flexbox w hero i przyciskach, Grid w siatce oferty i stopce
- **Dostępność:**
  - link „Przejdź do treści”
  - opisy `alt` przy zdjęciach
  - atrybuty `aria-label`, `aria-current`, `aria-pressed`
  - etykiety `<label>` w formularzu
  - widoczny fokus przy obsłudze klawiaturą
  - przełącznik rozmiaru tekstu A / A+ / A++
  - wyłączenie animacji przy `prefers-reduced-motion`
  - ciemniejszy odcień złota na jasnym tle dla lepszego kontrastu
- **HTML:** hierarchia nagłówków `h1` → `h2` → `h3`, znaczniki `header`, `nav`, `main`, `section`, `article`, `footer`, `address`, `figure`, `blockquote`
- **CSS:** dziedziczenie z `body`, różne selektory (potomka, dziecka `>`, atrybutu, `:nth-child`, `:not()`), spójna paleta kolorów w zmiennych, `:hover` / `:focus` z `transition`, różne czcionki, grubości i rozmiary tekstu
- **Bootstrap:** navbar, karuzela opinii, modal oferty, formularz kontaktowy z walidacją
- **Pseudoelementy:** `::before` (złota poświata za pierścionkiem, romby w liście napraw)

## Uruchomienie

Otworzenie index.html w przeglądarce, Live Server w VS Code lub przez link https://kacpermajdagfx.github.io/WWW-Technologies-Project/

Autor: **Kacper Majda**
