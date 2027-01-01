# Kości Zostały Rzucone – Responsywny Sklep i Blog z Grami Planszowymi oraz RPG

Projekt zaliczeniowy serwisu internetowego typu **e-commerce + blog tematyczny** dla fikcyjnej marki **„Kości Zostały Rzucone”** (sklep stacjonarny i sala gier przy ul. Planszowej 14/2 w Gliwicach oraz sprzedaż internetowa). Asortyment i publicystyka skupiają się wokół kultowego postapokaliptycznego uniwersum *Neuroshima* (gry planszowe z serii *Neuroshima Hex! 3.0*, edycja jubileuszowa *Rok Molocha*, dodatki armijne, podręczniki *Neuroshima: Ostatnia Era* oraz akcesoria).

🔗 **Wersja opublikowana (GitHub Pages):** `https://github.io`

---

## Struktura serwisu (11 podstron)

* **`index.html`** – Strona główna z sekcją Hero (*Miesiąc Neuroshimy*), bestsellerami sklepu oraz najnowszymi wpisami z bloga.
* **`sklep.html`** – Katalog 12 produktów z działającym filtrowaniem po kategoriach (*Gry planszowe*, *Gry fabularne*, *Akcesoria*) oraz wyszukiwarką tekstową.
* **`produkt.html`** – Dynamiczna karta szczegółów produktu (`?id=1` – `?id=12`) ze specyfikacją, danymi strukturalnymi `Product` (JSON-LD) oraz powiązanym artykułem.
* **`koszyk.html`** – Interaktywny koszyk zakupowy oparty na `localStorage` z przeliczaniem sztuk, usuwaniem pozycji i progiem darmowej dostawy od 150,00 zł.
* **`zamowienie.html`** – Formularz finalizacji zamówienia z dostępnymi etykietami pól oraz dynamicznym przeliczaniem kosztów dostawy (Paczkomat, Kurier, Odbiór osobisty).
* **`blog.html`** – Lista 4 artykułów tematycznych (recenzje, poradnik, zapowiedź turnieju) z filtrowaniem kategorii.
* **`single.html`** – Szablon pełnego artykułu (`?id=1` – `?id=4`) z danymi strukturalnymi `BlogPosting` (JSON-LD) i panelem polecanych produktów.
* **`kontakt.html`** – Formularz kontaktowy oraz dane teleadresowe i godziny otwarcia sklepu stacjonarnego w Gliwicach.
* **`konto.html`** – Panel klienta (logowanie, rejestracja oraz tabela historii zamówień).
* **`polityka-prywatnosci.html`** – Informacje o przetwarzaniu danych osobowych (RODO) i plikach cookies.
* **`404.html`** – Dedykowana strona błędu z nawigacją powrotną do głównych sekcji serwisu.

---

## Zastosowane technologie i standardy

* **Technologie:** HTML5, CSS3 (`style.css`), Bootstrap 5.3 (siatka RWD, komponenty nawigacji i formularzy), Vanilla JavaScript (`koszyk.js`).
* **Responsywność (RWD):** Layout przetestowany na szerokościach **360 px** (smartfon), **768 px** (tablet) oraz **1280 px** (desktop) bez poziomego przewijania.
* **Dostępność (WCAG 2.1 AA):** Semantyczne znaczniki HTML5, zachowana hierarchia nagłówków (`h1` -> `h2` -> `h3`), kontrast tekstu powyżej `4.5:1` (paleta `#1E3A5F`, `#F4F1EA`, `#C0392B`, `#1C1E21`), opisy `alt` przy grafikach oraz etykiety `<label for="...">` przy polach formularzy.
* **Techniczne SEO:** Unikalne tagi `<title>` i `<meta name="description">`, linki kanoniczne (`rel="canonical"`), znaczniki Open Graph, plik `sitemap.xml`, `robots.txt` oraz dane strukturalne Schema.org (`Organization`, `Product`, `BlogPosting`).
