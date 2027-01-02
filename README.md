# Team Tips V2 – telepíthető iPhone PWA

## Mi van ebben a csomagban?
- Reszponzív Team Tips felület a korábban kialakított arculattal
- Sötét/világos téma, magyar/angol/német nyelv, beállítás első indításkor
- Játékosok hozzáadása és eltávolítása, avatarok
- Tartozások rögzítése és utolsó tartozás visszavonása
- HUF/EUR/USD/GBP pénznem, tartozásonként egyedi összeg, teljes nullázás
- Korábbi tartozások megőrzik az eredeti összeget és pénznemet
- Helyi mentés a böngészőben, előzmények
- JSON biztonsági mentés export/import
- PWA manifest és offline service worker

## Fontos
Ez egy egyszemélyes, egy eszközön használható első PWA-verzió. Az adatok az adott böngésző helyi tárhelyén maradnak. Böngészőadatok törlése előtt készíts biztonsági mentést. Nincs felhős szinkronizálás vagy felhasználói fiók.

## Közzététel
A PWA telepítéséhez HTTPS-en kell elérhetővé tenni a mappát. Töltsd fel például GitHub Pages vagy Netlify szolgáltatásra. A `index.html` legyen a webhely gyökérfájlja.

## Telepítés iPhone-ra
1. Nyisd meg a közzétett HTTPS webcímet Safariban.
2. Nyomd meg a Megosztás ikont.
3. Válaszd a „Főképernyőhöz adás” lehetőséget.
4. Ha megjelenik, kapcsold be a „Megnyitás webalkalmazásként” opciót.
5. Koppints a Hozzáadás gombra.

## Fejlesztői előnézet
A PWA service worker működéséhez localhost vagy HTTPS szükséges. A fájl közvetlen megnyitása (`file://`) csak részleges előnézetre jó.
