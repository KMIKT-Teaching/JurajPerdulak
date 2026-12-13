# Zadanie semestrálnej práce TMWS

Vytvorte statickú webovú stránku pomocou technológií **HTML, CSS a JavaScript**. Vyberte si ľubovoľnú tému, ktorá je vám blízka, a spracujte ju formou webovej stránky.

Pri tvorbe môžete použiť CSS frameworky, napríklad Bootstrap, a knižnice tretích strán, napríklad jQuery alebo Chart.js. Skúste sa predviesť a vytvoriť vizuálne pútavý a funkčný projekt.

## Minimálne požiadavky

- Návrh webovej stránky vo Figme vrátane flow ukážky navigácie medzi stránkami.
- Hlavná domovská stránka a minimálne tri ďalšie podstránky, medzi ktorými sa dá navigovať.
- Navigačné menu na stránkach.
- Pätička (footer) s informáciami o autorských právach.
- Vizuálne pútavá stránka s rôznymi efektmi.
- Responzívny dizajn aspoň pre mobilné zariadenia a desktop.
- Aspoň jeden formulár, napríklad kontaktný formulár. Po odoslaní sa majú zadané údaje dočasne zobraziť na stránke pomocou JavaScriptu.
- Manipulácia s DOM pomocou JavaScriptu.
- Dynamické vyhľadávanie v zozname pomocou JavaScriptu.
- Priradenie event listenerov aspoň k trom rôznym prvkom a vykonanie akcie, napríklad zobrazenie podrobností po kliknutí alebo skrytie či zobrazenie časti stránky.
- Unikátne spracovanie témy.

## Odovzdanie

Zadanie prijmite cez odkaz na **GitHub Classroom**. Po prijatí sa vám vytvorí vlastný Git repozitár v triede, ktorý slúži na vypracovanie aj odovzdanie práce.

Do svojho repozitára priebežne ukladajte a pushujte všetky súčasti projektu:

- exportovaný projekt z Figmy,
- PNG návrh domovskej stránky,
- kompletný zdrojový kód projektu vrátane použitých obrázkov.

Odovzdaním je obsah vášho Classroom repozitára. Pred termínom skontrolujte, že ste všetky zmeny commitli a pushli na GitHub. Neposielajte ZIP súbor cez MS Teams. Obrázky optimalizujte a primerane zmenšite, aby repozitár zbytočne nenarastal.

## Hodnotenie

Za splnenie minimálnych požiadaviek získate **15 bodov**. Ďalšie body môžete získať za:

- kvalitu dizajnu, funkčnosť a zložitosť projektu,
- responzivitu,
- zaujímavé spracovanie,
- originalitu riešenia,
- subjektívne hodnotenie vyučujúceho.

## Spustenie webu TJ Slovan Smižany

Otvor [index.html](index.html) v prehliadači. Web používa lokálne súbory a nepotrebuje server ani inštaláciu. Štyri stránky prepája hlavné menu.

- Vyhľadávanie na stránke A-mužstva filtruje súpisku podľa mena a pozície aj bez diakritiky.
- Vo formulári sa zadané údaje zobrazujú dočasne na stránke. Obnovením stránky alebo tlačidlom Skryť správu sa odstránia.
- Na domovskej stránke sa prehráva optimalizované video `klub.mp4`. Pôvodný 149 MB súbor je lokálny podklad a je vynechaný z verziovania.
- Tabuľky zobrazujú jesennú bilanciu sezóny 2026/2027.

## Návrh vo Figme

Importuj [tj-slovan-smizany.fig](navrh/tj-slovan-smizany.fig) cez **Import file** vo Figma Design. Otvor rám **Domov** v režime **Present** a vyskúšaj navigáciu v hornej lište aj tlačidlá na domovskej stránke. Prototyp používa snímky štyroch stránok s klikateľnými oblasťami. [PNG návrh domovskej stránky](navrh/domov.png) je uložený vedľa súboru Figmy.