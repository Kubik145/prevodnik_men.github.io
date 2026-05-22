// Načtení prvků z HTML pomocí IDčka
const formular = document.getElementById("formular");
const vysledek = document.getElementById("vysledek");
const datum = document.getElementById("datum");

// Získání dnešního data a jeho výpis do stránky
const dnes = new Date();
datum.innerHTML = "Dnešní datum: " + dnes.toLocaleDateString();

// Objekt s kurzovním lístkem (všechno se přepočítává přes koruny)
const kurzyMen = {
    CZK: 1,
    EUR: 24.5,
    USD: 22.3,
    GBP: 28.7,
    PLN: 5.7,
    HUF: 0.061,
    CHF: 26.1,
    JPY: 0.15,
    CNY: 3.1,
    SEK: 2.2,
    NOK: 2.1,
    DKK: 3.3,
    CAD: 16.4,
    AUD: 14.8,
    NZD: 13.7,
    TRY: 0.69,
    UAH: 0.54,
    RON: 4.9,
    BGN: 12.5,
    INR: 0.27
};

// Hlavní funkce, která se spustí při kliknutí na tlačítko "Převést"
formular.addEventListener("submit", function(udalost) {
    // Stopne výchozí chování formuláře, aby se nám nepřenačítala stránka
    udalost.preventDefault();

    try {
        // Vytáhneme si hodnoty, které uživatel zadal a vybral
        const castka = parseFloat(document.getElementById("castka").value);
        const menaOdkud = document.getElementById("menaOdkud").value;
        const menaKam = document.getElementById("menaKam").value;

        // Kontrola, jestli uživatel nezadal text nebo nenechal pole prázdné
        if (isNaN(castka)) {
            throw "Zadejte částku.";
        }

        // Ošetření, aby se nezadávaly záporné hodnoty nebo nula
        if (castka <= 0) {
            throw "Částka musí být větší než 0.";
        }

        // Krok 1: Přepočítáme zadanou měnu na české koruny
        const castkaVCZK = castka * kurzyMen[menaOdkud];

        // Krok 2: Z českých korun to přepočítáme na výslednou měnu
        const prevedenaCastka = castkaVCZK / kurzyMen[menaKam];

        // Zaokrouhlíme výsledek matematicky na dvě desetinná místa
        const zaokrouhlenaCastka = Math.round(prevedenaCastka * 100) / 100;

        // Vepíšeme hotový text s výsledkem do HTML stránky
        vysledek.innerHTML = castka + " " + menaOdkud + " = " + zaokrouhlenaCastka + " " + menaKam;
    }
        // Pokud nahoře nastala chyba (špatný vstup), skočí to sem a vypíše ji to
    catch(chyba) {
        vysledek.innerHTML = "Chyba: " + chyba;
    }
        // Tohle se provede vždycky, slouží to pro kontrolu v konzoli prohlížeče
    finally {
        console.log("Převod byl dokončen.");
    }
});
