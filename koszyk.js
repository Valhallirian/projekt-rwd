const KATALOG = {
  '1': { nazwa: 'Neuroshima Hex! 3.0', kat: 'Gry planszowe', cena: 199.95, img: 'img/produkt-1.jpg' },
  '2': { nazwa: 'Neuroshima Hex! 3.0: Rok Molocha', kat: 'Gry planszowe', cena: 349.95, img: 'img/produkt-2.jpg' },
  '3': { nazwa: 'Neuroshima Hex! 3.0: Pirates', kat: 'Gry planszowe', cena: 39.95, img: 'img/produkt-3.jpg' },
  '4': { nazwa: 'Neuroshima Hex! 3.0: Desert Tribes', kat: 'Gry planszowe', cena: 39.95, img: 'img/produkt-4.jpg' },
  '5': { nazwa: 'Neuroshima Hex! 3.0: Troglodytes', kat: 'Gry planszowe', cena: 39.95, img: 'img/produkt-5.jpg' },
  '6': { nazwa: 'Neuroshima Hex! 3.0: Dancer', kat: 'Gry planszowe', cena: 39.95, img: 'img/produkt-6.jpg' },
  '7': { nazwa: 'Neuroshima Hex! 3.0: Mississippi', kat: 'Gry planszowe', cena: 39.95, img: 'img/produkt-7.jpg' },
  '8': { nazwa: 'Zestaw kości Neuroshima Ostatnia Era', kat: 'Akcesoria', cena: 34.90, img: 'img/produkt-8.jpg' },
  '9': { nazwa: 'Ekran Mistrza Gry – Neuroshima', kat: 'Akcesoria', cena: 69.90, img: 'img/produkt-9.jpg' },
  '10': { nazwa: 'Neuroshima Ostatnia Era – Podręcznik Główny', kat: 'Gry fabularne', cena: 169.00, img: 'img/produkt-10.jpg' },
  '11': { nazwa: 'Neuroshima RPG: Miami', kat: 'Gry fabularne', cena: 79.00, img: 'img/produkt-11.jpg' },
  '12': { nazwa: 'Neuroshima RPG: Nowy Jork', kat: 'Gry fabularne', cena: 79.00, img: 'img/produkt-12.jpg' }
};
function pobierzKoszyk() {
  const zapisany = localStorage.getItem('kzr_koszyk');
  if (zapisany) return JSON.parse(zapisany);
  return { '4': 1, '7': 1 };
}
function zapiszKoszyk(koszyk) {
  localStorage.setItem('kzr_koszyk', JSON.stringify(koszyk));
  aktualizujLicznikMenu(koszyk);
}
function formatPLN(kwota) {
  return kwota.toFixed(2).replace('.', ',') + ' zł';
}
function aktualizujLicznikMenu(koszyk = pobierzKoszyk()) {
  const sumaSztuk = Object.values(koszyk).reduce((a, b) => a + b, 0);
  const link = document.querySelector('.navbar-nav a[href="koszyk.html"]');
  if (link) link.textContent = 'Koszyk (' + sumaSztuk + ')';
}
function dodajDoKoszyka(id, ilosc = 1) {
  const koszyk = pobierzKoszyk();
  koszyk[id] = (koszyk[id] || 0) + ilosc;
  zapiszKoszyk(koszyk);
}
document.addEventListener('DOMContentLoaded', () => {
  aktualizujLicznikMenu();
  
  // 1. Obsługa przycisków "Dodaj do koszyka" na kartach (index.html i sklep.html)
  document.querySelectorAll('.card a[href="koszyk.html"]').forEach(btn => {
    btn.addEventListener('click', e => {
      e.preventDefault();
      const karta = btn.closest('.card');
      const linkSzczegoly = karta.querySelector('a[href*="produkt.html"]');
      const id = new URLSearchParams(linkSzczegoly.search).get('id') || '1';
      dodajDoKoszyka(id, 1);
      const staryTekst = btn.textContent;
      btn.textContent = 'Dodano do koszyka!';
      setTimeout(() => { btn.textContent = staryTekst; }, 1200);
    });
  });
  
  // 2. Obsługa formularza na karcie produktu (produkt.html)
  const formProdukt = document.querySelector('form[action="koszyk.html"]');
  if (formProdukt) {
    formProdukt.addEventListener('submit', e => {
      e.preventDefault();
      const id = new URLSearchParams(window.location.search).get('id') || '1';
      const ilosc = Math.max(1, parseInt(document.getElementById('ilosc-produktu').value) || 1);
      dodajDoKoszyka(id, ilosc);
      window.location.href = 'koszyk.html';
    });
  }
  
  // 3. Renderowanie tabeli na stronie koszyk.html
  const tbody = document.querySelector('section[aria-label="Produkty w koszyku"] tbody');
  if (tbody) {
    function renderujKoszyk() {
      const koszyk = pobierzKoszyk();
      const klucze = Object.keys(koszyk).filter(k => KATALOG[k] && koszyk[k] > 0);
      tbody.innerHTML = '';
      let sumaProduktow = 0;
      klucze.forEach(id => {
        const p = KATALOG[id];
        const ilosc = koszyk[id];
        const wartosc = p.cena * ilosc;
        sumaProduktow += wartosc;
        const tr = document.createElement('tr');
        tr.innerHTML = `
          <td>
            <div class="d-flex align-items-center gap-3">
              <img src="${p.img}" alt="${p.nazwa}" width="64" height="64" class="rounded border">
              <div>
                <a href="produkt.html?id=${id}" class="fw-bold text-decoration-none">${p.nazwa}</a>
                <p class="small mb-0">${p.kat}</p>
              </div>
            </div>
          </td>
          <td>${formatPLN(p.cena)}</td>
          <td>
            <label for="ilosc-${id}" class="visually-hidden">Liczba sztuk: ${p.nazwa}</label>
            <input type="number" id="ilosc-${id}" class="form-control" value="${ilosc}" min="1" max="10">
          </td>
          <td class="fw-bold">${formatPLN(wartosc)}</td>
          <td><button type="button" class="btn btn-sm btn-outline-danger">Usuń</button></td>
        `;
        tr.querySelector('input').addEventListener('change', ev => {
          koszyk[id] = Math.max(1, parseInt(ev.target.value) || 1);
          zapiszKoszyk(koszyk);
          renderujKoszyk();
        });
        tr.querySelector('button').addEventListener('click', () => {
          delete koszyk[id];
          zapiszKoszyk(koszyk);
          renderujKoszyk();
        });
        tbody.appendChild(tr);
      });
      const dostawa = (sumaProduktow === 0 || sumaProduktow >= 150) ? 0 : 14.99;
      const podsumowanie = document.querySelectorAll('#podsumowanie-koszyka ~ div .fw-semibold');
      if (podsumowanie.length >= 2) {
        podsumowanie[0].textContent = formatPLN(sumaProduktow);
        podsumowanie[1].textContent = formatPLN(dostawa);
        document.querySelector('.price-tag').textContent = formatPLN(sumaProduktow + dostawa);
      }
      if (klucze.length === 0) {
        tbody.innerHTML = '<tr><td colspan="5" class="text-center py-4">Twój koszyk jest pusty. <a href="sklep.html">Przejdź do sklepu</a></td></tr>';
      }
    }
    renderujKoszyk();
  }
  
  // 4. Renderowanie i przeliczanie podsumowania na stronie zamowienie.html
  const listaZam = document.querySelector('aside[aria-labelledby="twoje-zamowienie-heading"] ul');
  if (listaZam) {
    function renderujZamowienie() {
      const koszyk = pobierzKoszyk();
      const klucze = Object.keys(koszyk).filter(k => KATALOG[k] && koszyk[k] > 0);
      listaZam.innerHTML = '';
      let sumaProduktow = 0;
      klucze.forEach(id => {
        const p = KATALOG[id];
        const ilosc = koszyk[id];
        const wartosc = p.cena * ilosc;
        sumaProduktow += wartosc;
        const li = document.createElement('li');
        li.className = 'd-flex justify-content-between mb-2';
        li.innerHTML = `<span>${p.nazwa} &times; ${ilosc}</span><span class="fw-semibold">${formatPLN(wartosc)}</span>`;
        listaZam.appendChild(li);
      });
      const wybranaDostawa = document.querySelector('input[name="dostawa"]:checked')?.value || 'paczkomat';
      let kosztDostawy = 0;
      let opisDostawy = 'Dostawa (Odbiór osobisty):';
      if (wybranaDostawa === 'paczkomat') {
        opisDostawy = 'Dostawa (Paczkomat 24/7):';
        kosztDostawy = (sumaProduktow === 0 || sumaProduktow >= 150) ? 0 : 14.99;
      } else if (wybranaDostawa === 'kurier') {
        opisDostawy = 'Dostawa (Kurier):';
        kosztDostawy = (sumaProduktow === 0 || sumaProduktow >= 150) ? 0 : 19.99;
      }
      const liDostawa = document.createElement('li');
      liDostawa.className = 'd-flex justify-content-between';
      liDostawa.innerHTML = `<span>${opisDostawy}</span><span class="fw-semibold">${formatPLN(kosztDostawy)}</span>`;
      listaZam.appendChild(liDostawa);

      document.querySelector('aside[aria-labelledby="twoje-zamowienie-heading"] .price-tag').textContent = formatPLN(sumaProduktow + kosztDostawy);
    }
    renderujZamowienie();
    document.querySelectorAll('input[name="dostawa"]').forEach(radio => {
      radio.addEventListener('change', renderujZamowienie);
    });
  }
});
