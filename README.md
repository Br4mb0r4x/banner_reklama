# The Lord of the Rings: Legolas — reklamní kampaň

Školní reklamní koncept se dvěma rozměrově odlišnými bannery. Vizuál v projektu vychází z obrázku dodaného uživatelem.

## Struktura
- `index.html` – ukázková magazínová stránka
- `styles.css` – vzhled stránky
- `assets/banner-static.jpg` – statický banner 728 × 90 px
- `banner.html` – animovaný banner 300 × 250 px
- `banner.css` – animace zoomu, světelného paprsku, částic a šípu
- `banner.js` – interakce při pohybu kurzoru
- `assets/legolas-scene.jpg` – optimalizovaný podklad z dodaného obrázku

## Kliknutí a cílová stránka
Statický i animovaný banner vedou na oficiální web studia Crystal Dynamics:
https://crystaldynamics.com/studio/

V odkazech jsou UTM parametry; varianty odlišuje `utm_content=static` a `utm_content=animated`.

## Cílová skupina
Fanoušci fantasy, Středozemě a akčních adventur, zejména hráči přibližně 15–35 let.

## Co je známo o hře
Podle tiskové zprávy vydané při oznámení jde o akční adventuru z pohledu třetí osoby, která vypráví původní příběh Legolase před jeho připojením ke Společenstvu. Hra je ve vývoji v Crystal Dynamics a je postavena na Unreal Engine. Datum vydání a platformy v oznámení uvedeny nebyly.

## Zdroje ověření
- Oficiální studio Crystal Dynamics: https://crystaldynamics.com/studio/
- Tisková zpráva k oznámení hry (Games Press, 11. 12. 2026): https://www.gamespress.com/en-US/CRYSTAL-DYNAMICS-MIDDLE-EARTH-ENTERPRISES-REVEAL-THE-LORD-OF-THE-RINGS
- Oficiální teaser na YouTube kanálu Crystal Dynamics: https://www.youtube.com/watch?v=2sZhRgkTGhc

## Spuštění
Otevři `index.html` v prohlížeči. Pokud prohlížeč omezuje lokální iframe nebo cesty, spusť v adresáři projektu:
`python -m http.server 8000`
a otevři `http://localhost:8000`.

## Porovnání formátů
Statický banner se rychle načítá a funguje i v prostředích s omezením animací. Animovaný banner má výraznější pohyb a může lépe upoutat pozornost; respektuje nastavení `prefers-reduced-motion`.

## Poznámka
Jde o neoficiální školní koncept, nikoli oficiální reklamu Crystal Dynamics nebo držitelů práv k Pánovi prstenů.
