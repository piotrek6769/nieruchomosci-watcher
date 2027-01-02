# Run log

## 2026-12-24 11:20 CET

Orchestracja: koordynator sam pobierał strony wyszukiwania przez agenty
web-fetch (po jednym na źródło), następnie pobierał strony szczegółów
nowych ogłoszeń w paczkach po 5-6 URL na agenta, a wszystkie zapisy do
offers.json wykonywał sam przez `wh.py add`.

- otodom + olx: ok. otodom 36 linków własnych (33 zweryfikowane + 3 z
  podsumowania modelu), olx 41 linków (40 lustrzanych otodom.pl + 1
  olx.pl natywny, już znany), po globalnym oddedupowaniu wg ID 10 nowych
  kandydatów, 1 martwy (`/hpr/` ścieżka, HTTP 410, jak zwykle), 9 nowych
  dodanych pod kluczem "otodom", wszystkie pod limitem (833k-1,49M zł).
- nieruchomosci-online: ok. 41 linków (14 główne + 27 "polecane"), 3
  nowe — 2 pod limitem (Legionowo, 1 249 000 zł i 1 059 000 zł), 1 ponad
  limit (Legionowo ul. Mireckiego, 1 550 000 zł).
- domiporta: ok. 36 linków, 18 nowych, **wszystkie 18 ponad limit**
  (1 540 000-6 500 000 zł, w tym 760m² dom+lokal usługowy w Łomiankach za
  6,5M) — zgodnie ze znanym wzorcem niemal stałego przekraczania limitu
  przez tę stronę.
- adresowo: ok, 39 znalezionych, 5 nowych, wszystkie pod limitem
  (Chotomów 1,199M, Legionowo 950k/899k/899,9k, Nieporęt 1,35M).
- gethome: ok, 1 znaleziony, już znany — 0 nowych.
- morizon: ok, 24 znalezionych, wszystkie już znane — 0 nowych.
- rynekpierwotny: zablokowane — HTTP 403 (jak zwykle).
- oferty-net: zablokowane ("unable to fetch", jak zwykle; wciąż brak
  klucza "oferty-net" w offers.json).

Liczba ofert odrzuconych z powodu limitu budżetu (>1 500 000 zł) per
źródło: nieruchomosci-online: 1, domiporta: 18.

Nowe ogłoszenia dodane do offers.json ogółem: 16 (9 otodom + 2
nieruchomosci-online + 5 adresowo), wszystkie genuinie nowe i
powiadomione push.
offers.json: rozbudowany z 817 do 833 ofert, brak duplikatów URL
zweryfikowany (833 unikalnych na 833 łącznie).
geocode.py: ok, dogeokodowano 11 nowych adresów (cache 530 wpisów).
check_inactive.py: checked 833: newly inactive 13, reactivated 0,
unknown 36, inactive total 190.
index.html: zregenerowany w pełni z aktualnego offers.json (przez
generate_index.py), pogrupowany wg daty first_seen (76 sekcji), sekcja
2026-12-24 na górze z wyróżnieniem (17 ofert).

## 2026-12-18 10:49 CET

Orchestracja: jeden świeży agent ogólnego przeznaczenia na źródło (otodom+olx
połączone w jednego agenta ze względu na duże nakładanie się wyników), tryb
tylko-badawczy — agenci zgłaszali ustrukturyzowane linie NEW/DEAD/SUMMARY,
a koordynator sam wykonywał wszystkie `wh.py add`.

- otodom + olx: ok. otodom 36 linków, olx 42 linków, 8 nowych po globalnym
  oddedupowaniu (wliczając usunięcie fałszywych "nowych" po tym samym ID z
  innym sluggiem), 2 martwe (HTTP 410, ścieżka `/hpr/`, jak zwykle). 6 nowych
  dodanych pod kluczem "otodom", wszystkie pod limitem.
- nieruchomosci-online: ok. 41 linków (główne + widget "polecane"), 5
  nowych — 1 pod limitem (Jabłonna, 1 265 000 zł), 4 ponad limit
  (1 549 000–1 649 000 zł).
- domiporta: ok. 36 linków, 18 nowych, **wszystkie 18 ponad limit**
  (1 540 000–6 500 000 zł) — zgodnie ze znanym wzorcem niemal stałego
  przekraczania limitu przez tę stronę.
- adresowo: ok, 39 znalezionych, wszystkie już znane (w tym 1 odfiltrowany
  wariant sluggu tego samego ogłoszenia) — 0 nowych.
- gethome: ok, 1 znaleziony, już znany — 0 nowych.
- morizon: ok, 24 znalezionych, wszystkie już znane — 0 nowych.
- rynekpierwotny: zablokowane — HTTP 403 (jak zwykle, próbowano dwukrotnie).
- oferty-net: zablokowane ("unable to fetch", jak zwykle; wciąż brak klucza
  "oferty-net" w offers.json).

Liczba ofert odrzuconych z powodu limitu budżetu (>1 500 000 zł) per źródło:
nieruchomosci-online: 4, domiporta: 18.

Nowe ogłoszenia dodane do offers.json ogółem: 7 (6 otodom + 1
nieruchomosci-online), wszystkie genuinie nowe i powiadomione push.
offers.json: rozbudowany z 795 do 802 ofert, brak duplikatów URL
zweryfikowany (802 unikalnych na 802 łącznie).
geocode.py: ok, dogeokodowano 2 nowe adresy (cache 512 wpisów).
check_inactive.py: checked 802: newly inactive 14, reactivated 4, unknown 35,
inactive total 157.
index.html: zregenerowany w pełni z aktualnego offers.json (przez skrypt
generate_index.py), pogrupowany wg daty first_seen (72 sekcje), sekcja
2026-12-18 na górze z wyróżnieniem (7 ofert).

Nowe ogłoszenia z powiadomieniem push (7):
1. otodom - ul. Granitowa, Trzciany, Jabłonna, legionowski, mazowieckie - 970 000 zł - dom 166m2 / dzialka 450m2
2. otodom - Łomianki, lok. 14a - 1 260 000 zł - dom 130,64m2 / dzialka 344m2
3. otodom - Łomianki, lok. 14b - 1 270 000 zł - dom 130,64m2 / dzialka 414m2
4. otodom - Łomianki, lok. 15b - 1 250 000 zł - dom 130,64m2 / dzialka 352m2
5. otodom - ul. Marii Curie-Skłodowskiej, Nowy Dwór Mazowiecki - 759 000 zł - dom 98,27m2 / dzialka 88m2
6. otodom - ul. Mochtyńska, Kobiałka, Białołęka, Warszawa - 1 490 000 zł - dom 171,67m2 / dzialka 1226m2
7. nieruchomosci-online - Jabłonna, legionowski, mazowieckie - 1 265 000 zł - dom 113,24m2 / dzialka 321m2

Push notification wysłany (desktop, mobile pominięty — Remote Control
nieaktywne, zgodnie z oczekiwaniami).

## 2026-08-09 06:15 UTC

Wynik: BŁĄD KRYTYCZNY — brak dostępu do sieci zewnętrznej w tym środowisku.

WebFetch zwracał `EGRESS_BLOCKED` dla wszystkich prób, włącznie z domeną kontrolną
`example.com` (nie tylko dla portali nieruchomości) — sesja nie ma żadnego dostępu
do internetu wychodzącego. To ograniczenie środowiska (network egress policy), nie
błąd konkretnego źródła.

Status per źródło:
- otodom: error — EGRESS_BLOCKED, 0 found, 0 new
- nieruchomosci-online: error — EGRESS_BLOCKED, 0 found, 0 new
- olx: error — EGRESS_BLOCKED, 0 found, 0 new
- morizon: error — fetch unavailable, 0 found, 0 new
- domiporta: error — EGRESS_BLOCKED, 0 found, 0 new
- adresowo: error — EGRESS_BLOCKED, 0 found, 0 new
- gethome: error — EGRESS_BLOCKED, 0 found, 0 new
- rynekpierwotny: error — EGRESS_BLOCKED, 0 found, 0 new
- oferty-net: error — fetch unavailable, 0 found, 0 new

Nowe ogłoszenia: brak (żadne źródło nie zostało odczytane).
Powiadomienie push: wysłane — zgłoszenie awarii środowiska (brak sieci wychodzącej),
nie lista ogłoszeń.
offers.json: bez zmian (nadal `{}`).
index.html: zregenerowany (placeholder "brak danych jeszcze", timestamp zaktualizowany).

## 2026-08-09 06:53 UTC

Wynik: BŁĄD KRYTYCZNY — brak dostępu do sieci zewnętrznej w tym środowisku (potwierdzone
drugi raz z rzędu).

WebFetch zwrócił `EGRESS_BLOCKED` dla otodom.pl oraz dla domeny kontrolnej `example.com` —
sesja nadal nie ma żadnego dostępu do internetu wychodzącego. To ograniczenie środowiska
(network egress policy), nie błąd konkretnego źródła. Pozostałe źródła pominięto bez
osobnych prób fetch, ponieważ blokada jest potwierdzona jako całościowa (dotyczy nawet
neutralnej domeny testowej).

Status per źródło:
- otodom: error — EGRESS_BLOCKED, 0 found, 0 new
- nieruchomosci-online: error — EGRESS_BLOCKED (blokada całościowa), 0 found, 0 new
- olx: error — EGRESS_BLOCKED (blokada całościowa), 0 found, 0 new
- morizon: error — EGRESS_BLOCKED (blokada całościowa), 0 found, 0 new
- domiporta: error — EGRESS_BLOCKED (blokada całościowa), 0 found, 0 new
- adresowo: error — EGRESS_BLOCKED (blokada całościowa), 0 found, 0 new
- gethome: error — EGRESS_BLOCKED (blokada całościowa), 0 found, 0 new
- rynekpierwotny: error — EGRESS_BLOCKED (blokada całościowa), 0 found, 0 new
- oferty-net: error — EGRESS_BLOCKED (blokada całościowa), 0 found, 0 new

Nowe ogłoszenia: brak (żadne źródło nie zostało odczytane).
Powiadomienie push: wysłane — druga awaria z rzędu, użytkownik powiadomiony, że routine
nie może działać dopóki nie zostanie przyznany dostęp do sieci wychodzącej w tym środowisku.
offers.json: bez zmian (nadal `{}`).
index.html: zregenerowany (placeholder "brak danych jeszcze", timestamp zaktualizowany).

## 2026-08-10 06:14 UTC

Wynik: BŁĄD KRYTYCZNY — brak dostępu do sieci zewnętrznej w tym środowisku (potwierdzone
trzeci raz z rzędu, dzień po dniu).

WebFetch zwrócił `EGRESS_BLOCKED` dla domeny kontrolnej `example.com`. Diagnostyka
dodatkowa: `curl` na poziomie powłoki do `https://example.com` zwrócił `CONNECT tunnel
failed, response 403`, a status proxy (`$HTTPS_PROXY/__agentproxy/status`) potwierdza
`recentRelayFailures` z `kind: connect_rejected`, `detail: gateway answered 403 to
CONNECT (policy denial or upstream failure)`. To jest blokada na poziomie polityki
egress całego środowiska (network egress policy skonfigurowana przy tworzeniu tego
środowiska Claude Code Remote), a nie problem z konkretnym źródłem czy z narzędziem
WebFetch. Wszystkie źródła pominięto bez osobnych prób, ponieważ blokada jest
potwierdzona jako całościowa.

Status per źródło:
- otodom: error — EGRESS_BLOCKED (blokada całościowa), 0 found, 0 new
- nieruchomosci-online: error — EGRESS_BLOCKED (blokada całościowa), 0 found, 0 new
- olx: error — EGRESS_BLOCKED (blokada całościowa), 0 found, 0 new
- morizon: error — EGRESS_BLOCKED (blokada całościowa), 0 found, 0 new
- domiporta: error — EGRESS_BLOCKED (blokada całościowa), 0 found, 0 new
- adresowo: error — EGRESS_BLOCKED (blokada całościowa), 0 found, 0 new
- gethome: error — EGRESS_BLOCKED (blokada całościowa), 0 found, 0 new
- rynekpierwotny: error — EGRESS_BLOCKED (blokada całościowa), 0 found, 0 new
- oferty-net: error — EGRESS_BLOCKED (blokada całościowa), 0 found, 0 new

Nowe ogłoszenia: brak (żadne źródło nie zostało odczytane).
Powiadomienie push: wysłane — trzecia awaria z rzędu; użytkownik ponownie poinformowany,
że routine wymaga zmiany polityki sieciowej (network egress policy) tego środowiska w
ustawieniach, aby móc kiedykolwiek zadziałać.
offers.json: bez zmian (nadal `{}`).
index.html: zregenerowany (placeholder "brak danych jeszcze", timestamp zaktualizowany).

## 2026-08-11 06:14 UTC

Wynik: BŁĄD KRYTYCZNY — brak dostępu do sieci zewnętrznej w tym środowisku (potwierdzone
czwarty raz z rzędu, dzień po dniu, od 2026-08-09).

WebFetch zwrócił `EGRESS_BLOCKED` zarówno dla domeny kontrolnej `example.com`, jak i
bezpośrednio dla `www.otodom.pl` (próba na realnym źródle, nie tylko na domenie
testowej). Diagnostyka na poziomie powłoki: `curl` do `https://example.com` zwrócił
`CONNECT tunnel failed, response 403`; status proxy (`$HTTPS_PROXY/__agentproxy/status`)
potwierdza `recentRelayFailures` z `kind: connect_rejected`, `detail: gateway answered
403 to CONNECT (policy denial or upstream failure)`. Blokada jest identyczna jak w
poprzednich trzech uruchomieniach — to nadal ograniczenie polityki egress całego
środowiska, niezmienione od czterech dni. Pozostałe źródła pominięto bez osobnych prób,
ponieważ blokada jest potwierdzona jako całościowa.

Status per źródło:
- otodom: error — EGRESS_BLOCKED (potwierdzone bezpośrednim fetchem), 0 found, 0 new
- nieruchomosci-online: error — EGRESS_BLOCKED (blokada całościowa), 0 found, 0 new
- olx: error — EGRESS_BLOCKED (blokada całościowa), 0 found, 0 new
- morizon: error — EGRESS_BLOCKED (blokada całościowa), 0 found, 0 new
- domiporta: error — EGRESS_BLOCKED (blokada całościowa), 0 found, 0 new
- adresowo: error — EGRESS_BLOCKED (blokada całościowa), 0 found, 0 new
- gethome: error — EGRESS_BLOCKED (blokada całościowa), 0 found, 0 new
- rynekpierwotny: error — EGRESS_BLOCKED (blokada całościowa), 0 found, 0 new
- oferty-net: error — EGRESS_BLOCKED (blokada całościowa), 0 found, 0 new

Nowe ogłoszenia: brak (żadne źródło nie zostało odczytane).
Powiadomienie push: wysłane — czwarta awaria z rzędu bez żadnej zmiany od poprzedniego
dnia; użytkownik ponownie poinformowany, że problem wymaga ręcznej zmiany network egress
policy tego środowiska (nie naprawi się sam, dopóki ktoś nie zmieni ustawień).
offers.json: bez zmian (nadal `{}`).
index.html: zregenerowany (placeholder "brak danych jeszcze", timestamp zaktualizowany).

## 2026-08-12 06:14 UTC

Wynik: BŁĄD KRYTYCZNY — brak dostępu do sieci zewnętrznej w tym środowisku (potwierdzone
piąty raz z rzędu, dzień po dniu, bez żadnej zmiany od 2026-08-09).

WebFetch zwrócił `EGRESS_BLOCKED` zarówno dla domeny kontrolnej `example.com`, jak i
bezpośrednio dla `www.otodom.pl`. Diagnostyka powłoki: `curl` do `https://example.com`
zwrócił `CONNECT tunnel failed, response 403`. Status proxy (`$HTTPS_PROXY/__agentproxy/status`)
tym razem nie pokazuje wpisów w `recentRelayFailures` (pusta lista), ale sam fetch nadal
kończy się 403 na CONNECT — blokada jest identyczna funkcjonalnie jak w poprzednich
czterech uruchomieniach. To nadal ograniczenie polityki egress całego środowiska, nie
błąd konkretnego źródła ani narzędzia. Pozostałe źródła pominięto bez osobnych prób,
ponieważ blokada jest potwierdzona jako całościowa (dotyczy nawet neutralnej domeny
testowej).

Status per źródło:
- otodom: error — EGRESS_BLOCKED (potwierdzone bezpośrednim fetchem), 0 found, 0 new
- nieruchomosci-online: error — EGRESS_BLOCKED (blokada całościowa), 0 found, 0 new
- olx: error — EGRESS_BLOCKED (blokada całościowa), 0 found, 0 new
- morizon: error — EGRESS_BLOCKED (blokada całościowa), 0 found, 0 new
- domiporta: error — EGRESS_BLOCKED (blokada całościowa), 0 found, 0 new
- adresowo: error — EGRESS_BLOCKED (blokada całościowa), 0 found, 0 new
- gethome: error — EGRESS_BLOCKED (blokada całościowa), 0 found, 0 new
- rynekpierwotny: error — EGRESS_BLOCKED (blokada całościowa), 0 found, 0 new
- oferty-net: error — EGRESS_BLOCKED (blokada całościowa), 0 found, 0 new

Nowe ogłoszenia: brak (żadne źródło nie zostało odczytane).
Powiadomienie push: NIE wysłane tym razem. Sytuacja jest identyczna i niezmieniona
względem czterech poprzednich uruchomień (2026-08-09 x2, 2026-08-10, 2026-08-11), o
których użytkownik już był informowany push notification za każdym razem. Wysyłanie
piątego identycznego alertu o tym samym, wciąż nierozwiązanym problemie środowiska
byłoby powtórzeniem bez nowej informacji — ocena: cisza jest tu właściwsza niż spam.
Jeśli problem utrzyma się kolejny dzień bez zmiany, warto rozważyć wznowienie alertów
z niższą częstotliwością (np. co 3-4 dni) zamiast przy każdym uruchomieniu.
offers.json: bez zmian (nadal `{}`).
index.html: zregenerowany (placeholder "brak danych jeszcze", timestamp zaktualizowany).

## 2026-08-12 11:51 UTC

Wynik: BŁĄD KRYTYCZNY — brak dostępu do sieci zewnętrznej w tym środowisku (potwierdzone
szósty raz z rzędu, dzień po dniu / w ramach tego samego dnia, bez żadnej zmiany od
2026-08-09). To drugie uruchomienie dzisiaj (poprzednie: 06:14 UTC, ten sam wynik).

WebFetch zwrócił `EGRESS_BLOCKED` zarówno dla domeny kontrolnej `example.com`, jak i
bezpośrednio dla `www.otodom.pl`. Status proxy (`$HTTPS_PROXY/__agentproxy/status`)
pokazuje `enabled: true`, `selective: false`, `recentRelayFailures: []` — blokada jest
nadal ograniczeniem polityki egress całego środowiska, nie błędem konkretnego źródła.
Pozostałe 7 źródeł pominięto bez osobnych prób, ponieważ blokada jest potwierdzona jako
całościowa (dotyczy nawet neutralnej domeny testowej).

Status per źródło:
- otodom: error — EGRESS_BLOCKED (potwierdzone bezpośrednim fetchem), 0 found, 0 new
- nieruchomosci-online: error — EGRESS_BLOCKED (blokada całościowa), 0 found, 0 new
- olx: error — EGRESS_BLOCKED (blokada całościowa), 0 found, 0 new
- morizon: error — EGRESS_BLOCKED (blokada całościowa), 0 found, 0 new
- domiporta: error — EGRESS_BLOCKED (blokada całościowa), 0 found, 0 new
- adresowo: error — EGRESS_BLOCKED (blokada całościowa), 0 found, 0 new
- gethome: error — EGRESS_BLOCKED (blokada całościowa), 0 found, 0 new
- rynekpierwotny: error — EGRESS_BLOCKED (blokada całościowa), 0 found, 0 new
- oferty-net: error — EGRESS_BLOCKED (blokada całościowa), 0 found, 0 new

Nowe ogłoszenia: brak (żadne źródło nie zostało odczytane).
Powiadomienie push: NIE wysłane. Identyczna, niezmieniona sytuacja względem uruchomienia
sprzed ~5.5h (dzisiaj 06:14 UTC), o którym decyzja była już podjęta (cisza, bo problem
nierozwiązany i niezmienny). Wysłanie kolejnego identycznego alertu nie niosłoby nowej
informacji.
offers.json: bez zmian (nadal `{}`).
index.html: zregenerowany (placeholder "brak danych jeszcze", timestamp zaktualizowany,
licznik uruchomień zaktualizowany do sześciu).

## 2026-08-12 12:29 UTC

Wynik: BŁĄD KRYTYCZNY — brak dostępu do sieci zewnętrznej w tym środowisku (potwierdzone
siódmy raz z rzędu, trzecie uruchomienie dzisiaj: 06:14, 11:51, teraz 12:29 UTC), bez
żadnej zmiany od 2026-08-09.

WebFetch zwrócił `EGRESS_BLOCKED` zarówno dla domeny kontrolnej `example.com`, jak i
bezpośrednio dla `www.otodom.pl`. Status proxy (`$HTTPS_PROXY/__agentproxy/status`)
pokazuje `enabled: true`, `selective: false`, `recentRelayFailures: []` — blokada jest
nadal ograniczeniem polityki egress całego środowiska, nie błędem konkretnego źródła.
Pozostałe 7 źródeł pominięto bez osobnych prób, ponieważ blokada jest potwierdzona jako
całościowa (dotyczy nawet neutralnej domeny testowej).

Status per źródło:
- otodom: error — EGRESS_BLOCKED (potwierdzone bezpośrednim fetchem), 0 found, 0 new
- nieruchomosci-online: error — EGRESS_BLOCKED (blokada całościowa), 0 found, 0 new
- olx: error — EGRESS_BLOCKED (blokada całościowa), 0 found, 0 new
- morizon: error — EGRESS_BLOCKED (blokada całościowa), 0 found, 0 new
- domiporta: error — EGRESS_BLOCKED (blokada całościowa), 0 found, 0 new
- adresowo: error — EGRESS_BLOCKED (blokada całościowa), 0 found, 0 new
- gethome: error — EGRESS_BLOCKED (blokada całościowa), 0 found, 0 new
- rynekpierwotny: error — EGRESS_BLOCKED (blokada całościowa), 0 found, 0 new
- oferty-net: error — EGRESS_BLOCKED (blokada całościowa), 0 found, 0 new

Nowe ogłoszenia: brak (żadne źródło nie zostało odczytane).
Powiadomienie push: NIE wysłane. Identyczna, niezmieniona sytuacja względem dwóch
poprzednich uruchomień dzisiaj (06:14 i 11:51 UTC), o których decyzja o ciszy była już
podjęta. Problem trwa nieprzerwanie od 2026-08-09 (7 uruchomień) i wymaga ręcznej zmiany
network egress policy tego środowiska — kolejny identyczny alert nie niósłby nowej
informacji.
offers.json: bez zmian (nadal `{}`).
index.html: zregenerowany (timestamp zaktualizowany, licznik uruchomień zaktualizowany
do siedmiu).

## 2026-08-12 (uruchomienie watchera, dostęp do sieci przywrócony)

Wynik: SUKCES CZĘŚCIOWY — dostęp do sieci wychodzącej działa (pierwszy raz od 2026-08-09).
To jest bootstrap: offers.json był całkowicie pusty (`{}`) dla wszystkich źródeł, więc
zgodnie z regułą bootstrapu żadne znalezione ogłoszenie nie liczy się jako "nowe" i nie
wysłano powiadomienia push, mimo że dodano 84 oferty do bazy.

Status per źródło:
- otodom: blocked — HTTP 403 Forbidden (strona blokuje WebFetch), 0 found, 0 new
- nieruchomosci-online: ok, 7 found, 7 new (bootstrap, brak powiadomienia)
- olx: ok (częściowo), 30 linków znalezionych na stronie wyników; 2 to oferty olx.pl
  (pobrane, 2 new bootstrap), pozostałe 28 to przekierowania do ofert otodom.pl,
  których strony szczegółowe zwracają HTTP 403 tak jak samo otodom.pl — pominięte,
  nie dodane do offers.json (będą ponownie widoczne przy kolejnym uruchomieniu)
- morizon: error — "Claude Code is unable to fetch from www.morizon.pl", 0 found, 0 new
- domiporta: ok, 36 found, 36 new (bootstrap, brak powiadomienia)
- adresowo: ok, 39 found, 39 new (bootstrap, brak powiadomienia) — uwaga: wyszukiwarka
  adresowo.pl dla "gmina-jablonna-2" zwraca dużo ofert spoza powiatu legionowskiego
  (Warszawa, Marki, Ząbki, Kobyłka, Zielonka, Radzymin, Stare Babice, Nowy Dwór Maz.);
  pobrano je zgodnie z zawartością strony wyników, bez własnego filtrowania
- gethome: ok, 0 found ("Nie znaleźliśmy ofert spełniających wybrane kryteria"), 0 new
- rynekpierwotny: ok, 0 found ("Nie znaleźliśmy ofert spełniających wybrane kryteria"), 0 new
- oferty-net: error — "Claude Code is unable to fetch from www.oferty.net", 0 found, 0 new

Nowe ogłoszenia: 84 dodane do offers.json (bootstrap dla wszystkich 6 źródeł, które
zwróciły dane), 0 zakwalifikowanych jako "genuinely new" — więc 0 wysłanych powiadomień
push, zgodnie z regułą bootstrapu z instrukcji.
Powiadomienie push: NIE wysłane (bootstrap).
offers.json: rozbudowany z `{}` do 84 ofert w 6 źródłach (otodom, morizon i oferty-net
nadal bez klucza — zostaną potraktowane jako bootstrap ponownie, gdy uda się je odczytać).
index.html: zregenerowany w pełni z aktualnego offers.json (84 wierszy, bez oznaczeń
"NOWA" bo to bootstrap).

## 2026-08-12 14:41 UTC

Wynik: SUKCES CZĘŚCIOWY — sieć dostępna, ale bez nowych ogłoszeń. Wszystkie źródła
z istniejącym kluczem w offers.json zwróciły wyłącznie oferty już znane; źródła bez
klucza (otodom, morizon, oferty-net) pozostały niedostępne z powodu blokad.

Status per źródło:
- otodom: blocked — HTTP 403 Forbidden na stronie wyników, 0 found, 0 new (nadal bez
  klucza w offers.json, bootstrap przy pierwszym udanym odczycie)
- nieruchomosci-online: ok, 7 found, 0 new — jedna oferta (ID 26338532) pojawiła się
  pod innym sluggiem URL ("dom,na-sprzedaz" zamiast zapisanego "dom-wolnostojacy,do-remontu"),
  ten sam numeryczny ID co już zapisana oferta -> potraktowana jako duplikat, nie dodana
  ponownie
- olx: ok (częściowo), strona wyników zawiera mieszankę linków olx.pl (2, oba już znane,
  0 new) i przekierowań do ofert otodom.pl (28, pominięte jak w poprzednich uruchomieniach
  — szczegóły otodom nadal blokowane HTTP 403)
- morizon: error — "Claude Code is unable to fetch from www.morizon.pl", 0 found, 0 new
- domiporta: ok, 36 found, 0 new (wszystkie już znane)
- adresowo: ok, 39 found, 0 new (wszystkie już znane)
- gethome: ok, 0 found ("Nie znaleźliśmy ofert spełniających wybrane kryteria"), 0 new
- rynekpierwotny: ok, 0 found ("Nie znaleźliśmy ofert spełniających wybrane kryteria"), 0 new
- oferty-net: error — "Claude Code is unable to fetch from www.oferty.net", 0 found, 0 new

Nowe ogłoszenia: brak. Powiadomienie push: NIE wysłane (brak genuinely-new listingów).
offers.json: bez zmian (nadal 84 oferty w 6 źródłach: nieruchomosci-online, olx,
domiporta, adresowo, gethome, rynekpierwotny; otodom/morizon/oferty-net nadal bez klucza).
index.html: zregenerowany w pełni z aktualnego offers.json (84 wierszy, bez znaczników
"NOWA"), zaktualizowano tylko znacznik czasu.

## Reczna korekta (poza standardowym uruchomieniem watchera)

Uzytkownik zglosil oferty powyzej budzetu (>1 200 000 zl) na stronie. Przyczyna:
zapisany link do domiporta.pl (`?Distance=5`) nie zawiera filtra ceny po stronie
portalu, wiec zwracal wszystkie domy w promieniu 5km niezaleznie od ceny (do
3 800 000 zl). Dodatkowo 2 oferty z nieruchomosci-online nieznacznie przekraczaly
limit mimo filtra w URL.

Dzialania:
- Usunieto 28 ofert powyzej 1 200 000 zl z offers.json (26 z domiporta, 2 z
  nieruchomosci-online) - z 84 zostalo 56.
- index.html zregenerowany z wyczyszczonych danych.
- Dodano twardy limit ceny (HARD BUDGET CAP) do instrukcji watchera - od teraz
  kazda oferta powyzej 1 200 000 zl jest odrzucana na etapie zapisu do offers.json,
  niezaleznie od tego czy filtr danego portalu dziala poprawnie. Usuniete URL-e
  ponownie pojawia sie przy nastepnym uruchomieniu jako "nowe", ale zostana wtedy
  poprawnie odrzucone przez nowa regule.

## 2026-08-15 13:06 CEST

Wynik: SUKCES CZĘŚCIOWY — 4 źródła zablokowane, ale 5 aktywnych źródeł zwróciły dużo
nowych ofert (nieruchomosci-online poszerzył promień wyszukiwania i objął sąsiednie
miejscowości: Legionowo, Chotomów, Kiełpin, Łomianki Dolne, Kępa Kielpińska).

Status per źródło:
- otodom: blocked — HTTP 403 Forbidden na stronie wyników, 0 found, 0 new (nadal bez
  klucza w offers.json)
- nieruchomosci-online: ok, 41 found, 36 nowych URL-i (27 dodanych, 9 odrzuconych z
  powodu limitu budżetu >1 200 000 zł)
- olx: ok (częściowo), 6 linków olx.pl (2 znane + 4 nowe, wszystkie dodane), reszta
  wyników to przekierowania do otodom.pl (ok. 62 linków, pominięte — otodom nadal
  zablokowane)
- morizon: error — "Claude Code is unable to fetch from www.morizon.pl", 0 found, 0 new
- domiporta: ok, 35 found, 27 nowych URL-i, wszystkie 27 odrzucone — przekroczyły limit
  1 200 000 zł (potwierdza znany problem: link domiporty nie filtruje po cenie po
  stronie portalu)
- adresowo: ok, 39 found, 2 nowe (oba pod limitem, dodane)
- gethome: ok, 0 found ("Nie znaleźliśmy ofert spełniających wybrane kryteria"), 0 new
- rynekpierwotny: ok, 0 found ("Nie znaleźliśmy ofert spełniających wybrane kryteria"), 0 new
- oferty-net: error — "Claude Code is unable to fetch from www.oferty.net", 0 found, 0 new

Liczba ofert odrzuconych z powodu limitu budżetu (>1 200 000 zł) per źródło:
nieruchomosci-online: 9, domiporta: 27, olx: 0, adresowo: 0.

Nowe ogłoszenia dodane do offers.json: 33 (27 nieruchomosci-online, 4 olx, 2 adresowo).
Powiadomienie push: WYSŁANE (33 genuinely-new ogłoszenia, żadne źródło nie było
bootstrapem tym razem).
offers.json: rozbudowany z 56 do 89 ofert.
index.html: zregenerowany w pełni z aktualnego offers.json, pogrupowany wg daty
first_seen, sekcja 2026-08-15 na górze z wyróżnieniem.

## Watcher run 2026-08-16

Lokalny czas: 2026-08-16 10:09 CEST

Status per źródło:
- otodom: blocked — HTTP 403 Forbidden na stronie wyników, 0 found, 0 new
- nieruchomosci-online: ok, 6 found, 1 nowy URL, odrzucony — przekroczył limit
  1 200 000 zł (1 250 000 zł)
- olx: ok (częściowo), 2 linki olx.pl (oba już znane, 0 nowych), reszta wyników to
  linki do otodom.pl (ok. 28 linków, pominięte — otodom nadal zablokowane)
- morizon: error — "Claude Code is unable to fetch from www.morizon.pl", 0 found, 0 new
- domiporta: ok, 36 found, 27 nowych URL-i, wszystkie 27 odrzucone — przekroczyły limit
  1 200 000 zł (ceny od 1 248 900 zł do 2 890 000 zł)
- adresowo: ok, 39 found, 0 nowych (wszystkie już znane)
- gethome: ok, 0 found ("Nie znaleźliśmy ofert spełniających wybrane kryteria"), 0 new
- rynekpierwotny: ok, 0 found ("Nie znaleźliśmy ofert spełniających wybrane kryteria"), 0 new
- oferty-net: error — "Claude Code is unable to fetch from www.oferty.net", 0 found, 0 new

Liczba ofert odrzuconych z powodu limitu budżetu (>1 200 000 zł) per źródło:
nieruchomosci-online: 1, domiporta: 27.

Nowe ogłoszenia dodane do offers.json: 0.
Powiadomienie push: BRAK (żadna nowa oferta pod limitem budżetu).
offers.json: bez zmian, 89 ofert.
index.html: zregenerowany w pełni z aktualnego offers.json (bez zmian w treści poza
znacznikiem czasu aktualizacji).

## Watcher run 2026-08-24

Lokalny czas: 2026-08-24 (patrz znacznik czasu w commicie)

Status per źródło:
- otodom: blocked — HTTP 403 Forbidden na stronie wyników, 0 found, 0 new
- nieruchomosci-online: ok, 5 found, 1 nowy URL, odrzucony — przekroczył limit
  1 200 000 zł (1 250 000 zł, Dereniowa, Jabłonna)
- olx: ok (częściowo), 0 linków olx.pl w wynikach tym razem, reszta (34 linki) to
  otodom.pl — pominięte, otodom nadal zablokowane
- morizon: error — "Claude Code is unable to fetch from www.morizon.pl", 0 found, 0 new
- domiporta: ok, 35 found, 27 nowych URL-i, wszystkie 27 odrzucone — przekroczyły limit
  1 200 000 zł (ceny od 1 248 900 zł do 2 890 000 zł)
- adresowo: ok, 39 found, 7 nowych URL-i; 1 odrzucony jako podejrzana literówka
  ekstrakcji (slug "l7p5p5" wskazywał na zupełnie niepowiązaną ofertę działki w
  powiecie wąbrzeskim — bardzo podobny do istniejącego "l7v5p5", pominięty jako
  najpewniej błąd odczytu strony wyników, nie prawdziwe nowe ogłoszenie), 6 dodanych,
  wszystkie pod limitem budżetu
- gethome: ok, 0 found ("Nie znaleźliśmy ofert spełniających wybrane kryteria"), 0 new
- rynekpierwotny: ok, 0 found ("Nie znaleźliśmy ofert spełniających wybrane kryteria"), 0 new
- oferty-net: error — "Claude Code is unable to fetch from www.oferty.net", 0 found, 0 new

Liczba ofert odrzuconych z powodu limitu budżetu (>1 200 000 zł) per źródło:
nieruchomosci-online: 1, domiporta: 27, adresowo: 0.

Nowe ogłoszenia dodane do offers.json: 6 (wszystkie adresowo).
Powiadomienie push: WYSŁANE (6 genuinie nowych ogłoszeń, adresowo nie było
bootstrapem).
offers.json: rozbudowany z 89 do 95 ofert.
index.html: zregenerowany w pełni z aktualnego offers.json, pogrupowany wg daty
first_seen, sekcja 2026-08-24 na górze z wyróżnieniem.

## Watcher run 2026-08-25

Lokalny czas: 2026-08-25 08:13 CEST

Status per źródło:
- otodom: blocked — HTTP 403 Forbidden na stronie wyników, 0 found, 0 new
- nieruchomosci-online: ok, 41 found (szeroki promień, Legionowo/Chotomów/Kiełpin/
  Łomianki Dolne/Kępa Kiełpińska/Stanisławów Drugi), 19 nowych URL-i, 5 odrzuconych —
  przekroczyły limit 1 200 000 zł (1 235 000 – 1 345 000 zł), 14 dodanych
- olx: ok (częściowo), 0 linków olx.pl w wynikach tym razem, reszta (69 linków) to
  otodom.pl — pominięte, otodom nadal zablokowane
- morizon: error — "Claude Code is unable to fetch from www.morizon.pl", 0 found, 0 new
- domiporta: ok, 35 found, 26 nowych URL-i, wszystkie 26 odrzucone — przekroczyły limit
  1 200 000 zł (ceny od 1 248 900 zł do 2 890 000 zł)
- adresowo: ok, 39 found, 0 nowych (wszystkie już znane); 1 URL wyglądał na nowy
  ("dom-radzymin-rondo-generala-jozefa-hallera-l7p5") ale to kolejny przypadek
  ucinania sluga przez ekstrakcję markdown znanego "l7v5p5" (patrz pamięć źródeł) —
  pominięty jako artefakt, nie prawdziwe nowe ogłoszenie
- gethome: ok, 0 found ("Nie znaleźliśmy ofert spełniających wybrane kryteria"), 0 new
- rynekpierwotny: ok, 0 found ("Nie znaleźliśmy ofert spełniających wybrane kryteria"), 0 new
- oferty-net: error — "Claude Code is unable to fetch from www.oferty.net", 0 found, 0 new

Liczba ofert odrzuconych z powodu limitu budżetu (>1 200 000 zł) per źródło:
nieruchomosci-online: 5, domiporta: 26, adresowo: 0.

Nowe ogłoszenia dodane do offers.json: 14 (wszystkie nieruchomosci-online).
Powiadomienie push: WYSŁANE (14 genuinie nowych ogłoszeń, nieruchomosci-online nie
było bootstrapem).
offers.json: rozbudowany z 95 do 109 ofert.
index.html: zregenerowany w pełni z aktualnego offers.json, pogrupowany wg daty
first_seen, sekcja 2026-08-25 na górze z wyróżnieniem.

## Watcher run 2026-08-30

Lokalny czas: 2026-08-30 08:35 CEST

Status per źródło:
- otodom: blocked — HTTP 403 Forbidden na stronie wyników, 0 found, 0 new
- nieruchomosci-online: ok, 41 found (szeroki promień, Legionowo/Chotomów/Kiełpin/
  Kępa Kiełpińska/Łomianki Dolne/Stanisławów Drugi), 14 nowych URL-i, 8 odrzuconych —
  przekroczyły limit 1 200 000 zł (1 215 000 – 1 350 000 zł), 6 dodanych
- olx: ok (częściowo), 0 linków olx.pl w wynikach tym razem, reszta (65 linków) to
  otodom.pl — pominięte, otodom nadal zablokowane
- morizon: error — "Claude Code is unable to fetch from www.morizon.pl", 0 found, 0 new
- domiporta: ok, 36 found, 27 nowych URL-i, 26 odrzuconych — przekroczyły limit
  1 200 000 zł (ceny od 1 248 900 zł do 2 890 000 zł), 1 dodany (Legionowo, Krakusa,
  790 000 zł)
- adresowo: ok, 39 found, 4 nowe URL-e, wszystkie 4 dodane pod limitem budżetu
  (Pomiechówek, Czosnów x2, Warszawa-Wesoła)
- gethome: ok, 0 found ("Nie znaleźliśmy ofert spełniających wybrane kryteria"), 0 new
- rynekpierwotny: ok, 0 found ("Nie znaleźliśmy ofert spełniających wybrane kryteria"), 0 new
- oferty-net: error — "Claude Code is unable to fetch from www.oferty.net", 0 found, 0 new

Liczba ofert odrzuconych z powodu limitu budżetu (>1 200 000 zł) per źródło:
nieruchomosci-online: 8, domiporta: 26.

Nowe ogłoszenia dodane do offers.json: 11 (6 nieruchomosci-online, 4 adresowo, 1 domiporta).
Powiadomienie push: WYSŁANE (11 genuinie nowych ogłoszeń, żadne źródło nie było
bootstrapem).
offers.json: rozbudowany z 109 do 120 ofert.
index.html: zregenerowany w pełni z aktualnego offers.json, pogrupowany wg daty
first_seen, sekcja 2026-08-30 na górze z wyróżnieniem.

## 2026-09-01 08:48 CEST

Status per źródło:
- otodom: error — HTTP 403 Forbidden (nadal zablokowane), 0 found, 0 new
- nieruchomosci-online: ok, 6 found, 2 nowe URL-e, oba odrzucone — przekroczyły limit
  1 200 000 zł (Dereniowa Jabłonna 1 250 000 zł, Szkolna Jabłonna 1 270 000 zł), 0 dodanych
- olx: ok, 31 found, wszystkie 31 to mirrory otodom.pl (zablokowane) — pominięte, 0 new
- morizon: error — "Claude Code is unable to fetch from www.morizon.pl", 0 found, 0 new
- domiporta: ok, 35 found, 27 nowych URL-i, 26 odrzuconych — przekroczyły limit
  1 200 000 zł (ceny od 1 248 900 zł do 2 890 000 zł, w tym dwie oferty "Osiedle Słoneczna
  27-29" po 2 000 000 zł ze znanym błędem danych cena/m2), 1 dodany (Warszawa Białołęka,
  Dębowa, 900 000 zł)
- adresowo: ok, 7 found, 0 nowych URL-i (wszystkie już znane)
- gethome: ok, 0 found ("Nie znaleźliśmy ofert spełniających wybrane kryteria"), 0 new
- rynekpierwotny: ok, 0 found ("Nie znaleźliśmy ofert w podanych przez Ciebie kryteriach"), 0 new
- oferty-net: error — "Claude Code is unable to fetch from www.oferty.net", 0 found, 0 new

Liczba ofert odrzuconych z powodu limitu budżetu (>1 200 000 zł) per źródło:
nieruchomosci-online: 2, domiporta: 26.

Nowe ogłoszenia dodane do offers.json: 1 (domiporta).
Powiadomienie push: WYSŁANE (1 genuinie nowe ogłoszenie, żadne źródło nie było bootstrapem).
offers.json: rozbudowany z 120 do 121 ofert.
index.html: zregenerowany w pełni z aktualnego offers.json, pogrupowany wg daty
first_seen, sekcja 2026-09-01 na górze z wyróżnieniem.

## 2026-09-04 10:38 CEST

Status per źródło:
- otodom: error — HTTP 403 Forbidden (nadal zablokowane), 0 found, 0 new
- nieruchomosci-online: ok, 41 found, 12 nowych URL-i, 5 dodanych, 7 odrzuconych —
  przekroczyły limit 1 200 000 zł (Kiełpin/Brzegowa 1 235 000 zł, Kępa Kiełpińska
  1 345 000 zł, Dereniowa Jabłonna 1 250 000 zł, Kiełpin 1 225 000 zł, Kiełpin
  Poduchowny 1 215 000 zł, Kochanowskiego Legionowo 1 299 000 zł, Kępa Kiełpińska
  1 250 000 zł)
- olx: ok, 29 found, wszystkie 29 to mirrory otodom.pl (zablokowane) — pominięte, 0 new
- morizon: error — "Claude Code is unable to fetch from www.morizon.pl", 0 found, 0 new
- domiporta: ok, 3 found, 2 nowe URL-e, oba odrzucone — przekroczyły limit 1 200 000 zł
  (Jabłonna 170m2 1 420 000 zł, Jabłonna 221m2 1 990 000 zł), 0 dodanych
- adresowo: ok, 39 found, 1 nowy URL, dodany (Wieliszew, Skrzeszew, ul. Kościelna,
  1 199 000 zł — tuż pod limitem)
- gethome: ok, 0 found ("Nie znaleźliśmy ofert w podanych przez Ciebie kryteriach"), 0 new
- rynekpierwotny: ok, 1 found, dodany (inwestycja PK Development, ul. Złotej Renaty
  Jabłonna, 23 lokale 404 718–1 159 930 zł, oferta oznaczona jako nieaktywna — pod
  limitem, dodana mimo statusu nieaktywnej dla kompletności rejestru)
- oferty-net: error — "Claude Code is unable to fetch from www.oferty.net", 0 found, 0 new

Liczba ofert odrzuconych z powodu limitu budżetu (>1 200 000 zł) per źródło:
nieruchomosci-online: 7, domiporta: 2.

Nowe ogłoszenia dodane do offers.json: 7 (5 nieruchomosci-online, 1 adresowo,
1 rynekpierwotny).
Powiadomienie push: WYSŁANE (7 genuinie nowych ogłoszeń, żadne źródło nie było
bootstrapem).
offers.json: rozbudowany z 121 do 128 ofert.
index.html: zregenerowany w pełni z aktualnego offers.json, pogrupowany wg daty
first_seen, sekcja 2026-09-04 na górze z wyróżnieniem.

## 2026-09-07 08:40 CEST

Status per źródło:
- otodom: error — HTTP 403 Forbidden (nadal zablokowane), 0 found, 0 new
- nieruchomosci-online: ok, 41 found, 6 nowych URL-i, wszystkie 6 odrzucone —
  przekroczyły limit 1 200 000 zł (Kiełpin/Brzegowa 1 235 000 zł, Jabłonna/Szkolna
  1 270 000 zł, Jabłonna/Dereniowa 1 250 000 zł, Kępa Kiełpińska/Gajowa 1 345 000 zł,
  Łomianki Dolne/Kościelna Droga 1 350 000 zł, Legionowo/Grudzie 1 250 000 zł),
  0 dodanych
- olx: ok, 69 found, wszystkie to mirrory otodom.pl (zablokowane) — pominięte, 0 new
- morizon: error — "Claude Code is unable to fetch from www.morizon.pl", 0 found, 0 new
- domiporta: ok, 35 found, 26 nowych URL-i, wszystkie 26 odrzucone — przekroczyły
  limit 1 200 000 zł (ceny od 1 248 500 zł do 2 890 000 zł, w tym ponownie dwie
  oferty "Osiedle Słoneczna 27-29" po 2 000 000 zł / 999 zł/m2), 0 dodanych
- adresowo: ok, 39 found, 2 nowe URL-e, oba pod limitem — dodane (Stanisławów
  Pierwszy/Konwaliowa 1 130 000 zł; Warszawa Wawer/Panoramy 690 000 zł)
- gethome: ok, 0 found ("Nie znaleźliśmy ofert w podanych przez Ciebie kryteriach"), 0 new
- rynekpierwotny: ok, 1 found (ta sama inwestycja PK Development co poprzednio), 0 new
- oferty-net: error — "Claude Code is unable to fetch from www.oferty.net", 0 found, 0 new

Liczba ofert odrzuconych z powodu limitu budżetu (>1 200 000 zł) per źródło:
nieruchomosci-online: 6, domiporta: 26.

Nowe ogłoszenia dodane do offers.json: 2 (adresowo: Stanisławów Pierwszy/Konwaliowa,
Warszawa Wawer/Panoramy).
Powiadomienie push: WYSŁANE (2 genuinie nowe ogłoszenia, adresowo nie było
bootstrapem).
offers.json: rozbudowany z 128 do 130 ofert.
index.html: zregenerowany w pełni z aktualnego offers.json, pogrupowany wg daty
first_seen, sekcja 2026-09-07 na górze z wyróżnieniem.

## 2026-09-08 09:00 CEST

Status per źródło:
- otodom: error — HTTP 403 Forbidden (nadal zablokowane), 0 found, 0 new
- nieruchomosci-online: ok, 41 found, 9 nowych URL-i, 2 dodane (Legionowo
  26950292 i 26949640, oba 799 000 zł / 118,43 m2 — najwyraźniej duplikat tej
  samej nieruchomości pod dwoma ID), 7 odrzuconych — przekroczyły limit
  1 200 000 zł (Kiełpin/Brzegowa 1 235 000 zł, Kępa Kiełpińska/umeblowany
  1 345 000 zł, Jabłonna/Szkolna 1 270 000 zł, Jabłonna/Dereniowa 1 250 000 zł,
  Kępa Kiełpińska/parking 1 250 000 zł, Kępa Kiełpińska/Gajowa 1 345 000 zł,
  Kiełpin Poduchowny/Brzegowa 1 215 000 zł)
- olx: ok, 69 found, wszystkie to mirrory otodom.pl (zablokowane) — pominięte, 0 new
- morizon: error — "Claude Code is unable to fetch from www.morizon.pl", 0 found, 0 new
- domiporta: ok, 36 found, 27 nowych URL-i, wszystkie 27 odrzucone — przekroczyły
  limit 1 200 000 zł (ceny od 1 350 000 zł do 2 890 000 zł, w tym ponownie dwie
  oferty "Osiedle Słoneczna 27-29" po 2 000 000 zł / 999 zł/m2), 0 dodanych
- adresowo: ok, 39 found, 5 nowych URL-i, wszystkie pod limitem — dodane
  (Kiełpin/Łomianki 1 180 000 zł; Legionowo/Zbigniewa Herberta 899 000 zł;
  Warszawa Wawer/Wodniaków 1 100 000 zł; Marki/Leopolda Lisa-Kuli 1 090 000 zł;
  Kobyłka Zalasek/Radzymińska 1 050 000 zł)
- gethome: ok, 0 found ("Nie znaleźliśmy ofert w podanych przez Ciebie kryteriach"), 0 new
- rynekpierwotny: ok, 1 found (ta sama inwestycja PK Development co poprzednio), 0 new
- oferty-net: error — "Claude Code is unable to fetch from www.oferty.net", 0 found, 0 new

Liczba ofert odrzuconych z powodu limitu budżetu (>1 200 000 zł) per źródło:
nieruchomosci-online: 7, domiporta: 27.

Nowe ogłoszenia dodane do offers.json: 7 (2 nieruchomosci-online, 5 adresowo).
Powiadomienie push: WYSŁANE (7 genuinie nowych ogłoszeń, żadne źródło nie było
bootstrapem).
offers.json: rozbudowany z 130 do 137 ofert.
index.html: zregenerowany w pełni z aktualnego offers.json, pogrupowany wg daty
first_seen, sekcja 2026-09-08 na górze z wyróżnieniem.

## 2026-09-09 08:21 CEST

Status per źródło:
- otodom: error — HTTP 403 Forbidden (nadal zablokowane), 0 found, 0 new
- nieruchomosci-online: ok, 6 found (wąski promień, tylko Jabłonna), 2 nowych URL-i,
  oba odrzucone — przekroczyły limit 1 200 000 zł (Jabłonna/Szkolna 1 270 000 zł,
  Jabłonna/Dereniowa 1 250 000 zł), 0 dodanych
- olx: ok, 69 found, wszystkie to mirrory otodom.pl (zablokowane) — pominięte, 0 new
- morizon: error — "Claude Code is unable to fetch from www.morizon.pl", 0 found, 0 new
- domiporta: ok, 36 found, 27 nowych URL-i, wszystkie 27 odrzucone — przekroczyły
  limit 1 200 000 zł (ceny od 1 250 000 zł do 2 890 000 zł, w tym ponownie dwie
  oferty "Osiedle Słoneczna 27-29" po 2 000 000 zł / 999 zł/m2), 0 dodanych
- adresowo: ok, 39 found, 0 nowych URL-i (wszystkie już znane)
- gethome: ok, 0 found ("Nie znaleźliśmy ofert w podanych przez Ciebie kryteriach"), 0 new
- rynekpierwotny: ok, 1 found (ta sama inwestycja PK Development co poprzednio), 0 new
- oferty-net: error — "Claude Code is unable to fetch from www.oferty.net", 0 found, 0 new

Liczba ofert odrzuconych z powodu limitu budżetu (>1 200 000 zł) per źródło:
nieruchomosci-online: 2, domiporta: 27.

Nowe ogłoszenia dodane do offers.json: 0.
Powiadomienie push: BRAK (żadna nowa oferta pod limitem budżetu).
offers.json: bez zmian, 137 ofert.
index.html: zregenerowany w pełni z aktualnego offers.json (bez zmian w treści poza
znacznikiem czasu aktualizacji), sekcja 2026-09-08 nadal na górze z wyróżnieniem.

## 2026-09-14 (uruchomienie watchera)

Status per źródło:
- otodom: error — HTTP 403 Forbidden (nadal zablokowane), 0 found, 0 new
- nieruchomosci-online: ok, 39 found, 12 nowych URL-i, 4 dodane (Aleja Legionów
  Legionowo 899 000 zł; Kiełpin/Krzyczkowskiego 999 000 zł; Legionowo 26951527 i
  26951506, oba 799 000 zł / 118,43 m2 — kolejny przypadek prawdopodobnego
  duplikatu tej samej nieruchomości pod dwoma ID), 8 odrzuconych — przekroczyły
  limit 1 200 000 zł (Legionowo/Projektowana 1 289 000 zł, Kiełpin Poduchowny/
  Brzegowa 1 235 000 zł, Jabłonna/Dereniowa 1 250 000 zł, Łomianki Dolne/Kościelna
  Droga 1 298 000 zł x2, Legionowo/Grudzie 1 250 000 zł, Kiełpin/Brzegowa
  1 225 000 zł, Kępa Kiełpińska 1 345 000 zł)
- olx: blocked — HTTP 403 Forbidden na stronie wyników (pierwszy raz zablokowana
  cała strona wyników, nie tylko mirrory otodom), 0 found, 0 new
- morizon: error — "Claude Code is unable to fetch from www.morizon.pl", 0 found, 0 new
- domiporta: ok, 36 found, 27 nowych URL-i, wszystkie 27 odrzucone — przekroczyły
  limit 1 200 000 zł (ceny od 1 350 000 zł do 2 890 000 zł, w tym ponownie dwie
  oferty "Osiedle Słoneczna 27-29" po 2 000 000 zł / 999 zł/m2), 0 dodanych
- adresowo: ok, 39 found, 5 nowych URL-i, wszystkie pod limitem — dodane
  (Warszawa Rembertów/Poświętna 890 000 zł; Marki Struga/Długa 925 000 zł;
  Topolina/Żabi Chór 750 000 zł; Stare Załubice 280 000 zł; Cybulice/Borkowa
  599 999 zł)
- gethome: ok, 0 found ("Nie znaleźliśmy ofert w podanych przez Ciebie kryteriach"), 0 new
- rynekpierwotny: ok, 1 found (ta sama inwestycja PK Development co poprzednio), 0 new
- oferty-net: error — "Claude Code is unable to fetch from www.oferty.net", 0 found, 0 new

Liczba ofert odrzuconych z powodu limitu budżetu (>1 200 000 zł) per źródło:
nieruchomosci-online: 8, domiporta: 27.

Nowe ogłoszenia dodane do offers.json: 9 (4 nieruchomosci-online, 5 adresowo).
Powiadomienie push: WYSŁANE (9 genuinie nowych ogłoszeń, żadne źródło nie było
bootstrapem).
offers.json: rozbudowany z 137 do 146 ofert.
index.html: zregenerowany w pełni z aktualnego offers.json, pogrupowany wg daty
first_seen, sekcja 2026-09-14 na górze z wyróżnieniem.

## 2026-09-17 09:57 UTC

Status per źródło:
- otodom: blocked — HTTP 403 na stronie wyszukiwania, 0 found, 0 new
- nieruchomosci-online: ok — 39 found (mid-range broad-radius), 8 new URLs, 3 pod cap dodane, 5 ponad cap odrzucone (1.289M, 1.235M, 1.27M, 1.298M x2 — dwa ostatnie to znów duplikat tej samej nieruchomości Kościelna Droga/Łomianki Dolne pod dwoma ID)
- olx: blocked (effectively) — 65 linków znalezionych na stronie wyszukiwania, 100% to mirrory otodom.pl (0 natywnych olx.pl), więc niemożliwe do pobrania szczegółów — pominięte, 0 new
- morizon: blocked — "unable to fetch from www.morizon.pl", 0 found, 0 new
- domiporta: ok — 36 found, 27 new URLs, 0 pod cap dodane (wszystkie 27 ponad cap, 1.35M–2.89M; w tym ponownie "Osiedle Słoneczna 27-29" za 2.35M)
- adresowo: ok — 38 found, 0 new (wszystkie już znane — kolejny "cichy dzień" jak 09-09)
- gethome: ok — 0 found (brak ofert spełniających kryteria), 0 new
- rynekpierwotny: ok — 1 found (ta sama inwestycja PK Development co poprzednio), 0 new
- oferty-net: blocked — "unable to fetch from www.oferty.net", 0 found, 0 new

Liczba ofert odrzuconych z powodu przekroczenia budżetu (>1.2M zł) per źródło:
- nieruchomosci-online: 5
- domiporta: 27

Nowe ogłoszenia dodane i zgłoszone push: 3 (wszystkie nieruchomosci-online)
1. Warszawska, Legionowo — 670000 zl — dom 260m2 / dzialka 525m2
2. Graniczna, Legionowo — 1199000 zl — dom 96.25m2 / dzialka 110m2
3. Arena, Legionowo — 999000 zl — dom 131m2 / dzialka 450m2

offers.json: zaktualizowany (+3 wpisy, nieruchomosci-online: 63→66). Łącznie ofert: 149.
index.html: zregenerowany (11 sekcji dat, najnowsza 17 września 2026 wyróżniona).

## 2026-09-18 (lokalny czas uruchomienia)

Status per źródło:
- otodom: blocked — HTTP 403 na stronie wyszukiwania, 0 found, 0 new
- nieruchomosci-online: ok — 40 found (mid-range broad-radius), 5 new URLs, 1 pod cap dodany, 4 ponad cap odrzucone (1.289M Projektowana Legionowo, 1.345M Kępa Kiełpińska, 1.235M Brzegowa Kiełpin Poduchowny, 1.25M Dereniowa Jabłonna)
- olx: blocked (effectively) — 35 linków znalezionych na stronie wyszukiwania, 100% to mirrory otodom.pl (0 natywnych olx.pl), niemożliwe do pobrania szczegółów — pominięte, 0 new
- morizon: blocked — "unable to fetch from www.morizon.pl", 0 found, 0 new
- domiporta: ok — 36 found, 27 new URLs, 1 pod cap dodany, 26 ponad cap odrzucone (1.199M–2.89M, w tym ponownie "Osiedle Słoneczna 27-29" za 2.35M pod nowym ID 682936)
- adresowo: ok — 39 found, 0 new (wszystkie już znane — kolejny "cichy dzień")
- gethome: ok — 0 found (brak ofert spełniających kryteria), 0 new
- rynekpierwotny: ok — 1 found (ta sama inwestycja PK Development co poprzednio), 0 new
- oferty-net: blocked — "unable to fetch from www.oferty.net", 0 found, 0 new

Liczba ofert odrzuconych z powodu przekroczenia budżetu (>1.2M zł) per źródło:
- nieruchomosci-online: 4
- domiporta: 26

Nowe ogłoszenia dodane i zgłoszone push: 2
1. Różana, Kiełpin, Łomianki (nieruchomosci-online) — 1099000 zl — dom 80.98m2 / dzialka 400m2
2. Łomianki (domiporta) — 1199000 zl — dom 172m2 / dzialka 180m2

offers.json: zaktualizowany (+2 wpisy: nieruchomosci-online 66→67, domiporta 12→13). Łącznie ofert: 151.
index.html: zregenerowany (12 sekcji dat, najnowsza 18 września 2026 wyróżniona).

## 2026-09-21 (lokalny czas uruchomienia)

Status per źródło:
- otodom: blocked — HTTP 403 na stronie wyszukiwania, 0 found, 0 new
- nieruchomosci-online: ok — 41 found (mid-range broad-radius), 10 new URLs, 2 pod cap dodane, 8 ponad cap odrzucone (1.289M Projektowana Legionowo, 1.298M Kościelna Droga Łomianki Dolne, 1.25M Dereniowa Jabłonna, 1.235M Brzegowa Kiełpin Poduchowny, 1.35M Kościelna Droga Łomianki Dolne, 1.25M Kępa Kiełpińska, 1.225M Brzegowa Kiełpin, 1.27M Szkolna Jabłonna)
- olx: blocked (effectively) — 72 linki znalezione na stronie wyszukiwania, 100% to mirrory otodom.pl (0 natywnych olx.pl), niemożliwe do pobrania szczegółów — pominięte, 0 new
- morizon: blocked — "unable to fetch from www.morizon.pl", 0 found, 0 new
- domiporta: ok — 36 found, 26 new URLs, 1 pod cap dodany, 25 ponad cap odrzucone (1.199M–2.89M, w tym ponownie "Osiedle Słoneczna 27-29" za 2.35M pod ID 682936)
- adresowo: ok — 39 found, 2 new URLs, 2 pod cap dodane (Pomiechówek/Młodości 740k, Kobyłka 999k)
- gethome: ok — 0 found (brak ofert spełniających kryteria), 0 new
- rynekpierwotny: ok — 1 found (ta sama inwestycja PK Development co poprzednio), 0 new
- oferty-net: blocked — "unable to fetch from www.oferty.net", 0 found, 0 new

Liczba ofert odrzuconych z powodu przekroczenia budżetu (>1.2M zł) per źródło:
- nieruchomosci-online: 8
- domiporta: 25

Nowe ogłoszenia dodane i zgłoszone push: 5
1. Kiełpin, Łomianki (nieruchomosci-online) — 880000 zl — dom 126m2 / dzialka 470m2
2. Warszawska, Legionowo (nieruchomosci-online) — 1180000 zl — dom 170m2 / dzialka 708m2
3. Łomianki (domiporta, nowe ID 156846384 — powtórka istniejącej oferty 156823315) — 1199000 zl — dom 172m2 / dzialka 180m2
4. ul. Młodości 5, Pomiechówek (adresowo) — 740000 zl — dom 120m2 / dzialka 705m2
5. Kobyłka (adresowo) — 999000 zl — dom 105m2 / dzialka 460m2

offers.json: zaktualizowany (+5 wpisów: nieruchomosci-online 67→69, domiporta 13→14, adresowo 64→66). Łącznie ofert: 156.
index.html: zregenerowany (13 sekcji dat, najnowsza 21 września 2026 wyróżniona).

## 2026-09-22 (lokalny czas uruchomienia)

Status per źródło:
- otodom: blocked — HTTP 403 na stronie wyszukiwania, 0 found, 0 new
- nieruchomosci-online: ok — pierwsza próba timeout (60s), retry udany — 5 found (wąski, ciasny promień jak 09-01/09-09), 1 new URL, 0 pod cap dodanych, 1 ponad cap odrzucony (1.25M, Dereniowa Jabłonna)
- olx: blocked (effectively) — 72 linki znalezione na stronie wyszukiwania, 100% to mirrory otodom.pl (0 natywnych olx.pl), niemożliwe do pobrania szczegółów — pominięte, 0 new
- morizon: blocked — "unable to fetch from www.morizon.pl", 0 found, 0 new
- domiporta: ok — 35 found, 25 new URLs, 0 pod cap dodanych, 25 ponad cap odrzuconych (1.35M–2.89M, w tym ponownie "Osiedle Słoneczna 27-29" za 2.35M pod ID 682936)
- adresowo: ok — 39 found, 3 new URLs, 3 pod cap dodane (Warszawa Rembertów 850k, Serock/Włoska 590k, Legionowo/Skorupki 849k)
- gethome: ok — 0 found (brak ofert spełniających kryteria), 0 new
- rynekpierwotny: ok — 1 found (ta sama inwestycja PK Development co poprzednio), 0 new
- oferty-net: blocked — "unable to fetch from www.oferty.net", 0 found, 0 new

Liczba ofert odrzuconych z powodu przekroczenia budżetu (>1.2M zł) per źródło:
- nieruchomosci-online: 1
- domiporta: 25

Nowe ogłoszenia dodane i zgłoszone push: 3
1. Rembertów, Warszawa (adresowo) — 850000 zl — dom 90m2 / dzialka 498m2
2. ul. Włoska, Serock (adresowo) — 590000 zl — dom 50.2m2 / dzialka 1950m2
3. ul. ks. Jana Ignacego Skorupki, Legionowo (adresowo) — 849000 zl — dom 110m2 / dzialka 888m2

offers.json: zaktualizowany (+3 wpisy: adresowo 66→69). Łącznie ofert: 159.
index.html: zregenerowany (14 sekcji dat, najnowsza 22 września 2026 wyróżniona).

## 2026-09-23 08:28 (lokalny czas uruchomienia)

Status per źródło:
- otodom: blocked — HTTP 403 na stronie wyszukiwania, 0 found, 0 new
- nieruchomosci-online: ok — 39 found (ciasny promień), 5 new URLs, 2 pod cap dodane, 3 ponad cap odrzucone (1.289M Projektowana/Legionowo, 1.25M Kępa Kiełpińska, 1.27M Szkolna/Jabłonna)
- olx: ok — strona wyszukiwania zadziałała, znaleziono linki głównie mirrory otodom.pl (zablokowane, pominięte) + 1 natywny link olx.pl/d/oferta — pod cap, dodany
- morizon: blocked — "unable to fetch from www.morizon.pl", 0 found, 0 new
- domiporta: ok — 35 found, 25 new URLs, 0 pod cap dodanych, 25 ponad cap odrzuconych (1.25M–2.89M, w tym ponownie "Osiedle Słoneczna 27-29" za 2.35M pod ID 682936)
- adresowo: ok — 39 found, 3 new URLs, 3 pod cap dodane (Wieliszew 285k, Radzymin/Weteranów 950k, Pomiechówek/Czarnowo 850k)
- gethome: ok — 0 found (brak ofert spełniających kryteria), 0 new
- rynekpierwotny: ok — 1 found (ta sama inwestycja PK Development co poprzednio), 0 new
- oferty-net: blocked — "unable to fetch from www.oferty.net", 0 found, 0 new

Liczba ofert odrzuconych z powodu przekroczenia budżetu (>1.2M zł) per źródło:
- nieruchomosci-online: 3
- domiporta: 25

Nowe ogłoszenia dodane i zgłoszone push: 6
1. Skorupki, Legionowo (nieruchomosci-online) — 849000 zl — dom 110m2 / dzialka 888m2
2. Legionowo, legionowski (nieruchomosci-online) — 1090000 zl — dom 148m2 / dzialka 200m2 (powtórka istniejącej oferty 26612946)
3. Łomianki, Dąbrowa (olx) — 1095000 zl — dom 117m2 / dzialka 250m2
4. Wieliszew (adresowo) — 285000 zl — dom 108m2 / dzialka 1000m2
5. ul. Weteranów, Radzymin (adresowo) — 950000 zl — dom 111.3m2 / dzialka 1541m2
6. Czarnowo, gmina Pomiechówek (adresowo) — 850000 zl — dom 131m2 / dzialka 723m2

offers.json: zaktualizowany (+6 wpisów: nieruchomosci-online 69→71, olx 6→7, adresowo 69→72). Łącznie ofert: 165.
index.html: zregenerowany (15 sekcji dat, najnowsza 23 września 2026 wyróżniona).

## 2026-09-24 10:29 (lokalny czas uruchomienia)

Status per źródło:
- otodom: blocked — HTTP 403 na stronie wyszukiwania, 0 found, 0 new
- nieruchomosci-online: ok — 41 found (timeout na 1. próbie, sukces po retry), 7 new URLs, 0 pod cap dodanych, 7 ponad cap odrzuconych (1.225M–1.298M, ciasny klaster tuż nad limitem)
- olx: error — timeout (60s) na obu próbach, pominięto na ten run
- morizon: blocked — "unable to fetch from www.morizon.pl", 0 found, 0 new
- domiporta: ok — 36 found, 25 new URLs, 0 pod cap dodanych, 25 ponad cap odrzuconych (1.3M–2.89M, w tym ponownie "Osiedle Słoneczna 27-29" za 2.35M pod ID 682936)
- adresowo: ok — 39 found, 0 new URLs (wszystkie już znane)
- gethome: ok — 0 found (brak ofert spełniających kryteria), 0 new
- rynekpierwotny: ok — 1 found (ta sama inwestycja PK Development co poprzednio), 0 new
- oferty-net: blocked — "unable to fetch from www.oferty.net", 0 found, 0 new

Liczba ofert odrzuconych z powodu przekroczenia budżetu (>1.2M zł) per źródło:
- nieruchomosci-online: 7
- domiporta: 25

Nowe ogłoszenia dodane i zgłoszone push: 0 (rzadki w pełni pusty run — wszystkie nowo znalezione URL-e ponad cap)

offers.json: bez zmian (0 dodanych). Łącznie ofert: 165.
index.html: zregenerowany (15 sekcji dat, znacznik czasu zaktualizowany, najnowsza 23 września 2026 nadal wyróżniona jako najświeższa).

## 2026-09-28 08:38 (lokalny czas uruchomienia)

Uwaga: offers.json zawierał 2 nieskomitowane wpisy sprzed tego runu (domiporta 156826475 Kiełpin/Różana i adresowo o6w6y8 Warszawa 72m2, oba first_seen 2026-09-25) — najwyraźniej z przerwanego/niedokończonego runu 09-25, którego nie było w historii commitów. Zachowano je i uwzględniono w porównaniu z nowymi URL-ami, dołączone do commita tego runu.

Status per źródło:
- otodom: blocked — HTTP 403 na stronie wyszukiwania, 0 found, 0 new
- nieruchomosci-online: ok — 5 found, 1 new URL, 0 pod cap dodanych, 1 ponad cap odrzucony (1.25M)
- olx: ok — 39 links, 38 otodom.pl mirrors (pominięte, zablokowane) + 1 olx.pl-native (już znany), 0 new
- morizon: blocked — "unable to fetch from www.morizon.pl", 0 found, 0 new
- domiporta: ok — 35 found, 24 new URLs, 1 pod cap dodany, 23 ponad cap odrzucone (1.299M–2.99M, w tym ponownie "Osiedle Słoneczna 27-29" za 2.35M pod ID 682936)
- adresowo: ok — 39 found, 0 new URLs (wszystkie już znane; jeden wpis miał zniekształcony slug "konwaliowej" vs "konwaliowa" dla tego samego sufiksu u0f7c7 — potraktowano jako znany, nie nowy)
- gethome: ok — 0 found (brak ofert spełniających kryteria), 0 new
- rynekpierwotny: ok — 1 found (ta sama inwestycja PK Development co poprzednio), 0 new
- oferty-net: blocked — "unable to fetch from www.oferty.net", 0 found, 0 new

Liczba ofert odrzuconych z powodu przekroczenia budżetu (>1.2M zł) per źródło:
- nieruchomosci-online: 1
- domiporta: 23

Nowe ogłoszenia dodane i zgłoszone push: 1
1. Józefów, Orzechowa (domiporta) — 799000 zl — dom 113.9m2 / dzialka 170m2

offers.json: zaktualizowany (+1 wpis tego runu, +2 wpisy z niedokończonego runu 09-25: domiporta 15→16, adresowo 72→73). Łącznie ofert: 168.
index.html: zregenerowany (17 sekcji dat, najnowsza 28 września 2026 wyróżniona).

## 2026-09-29 09:37 (lokalny czas uruchomienia)

Status per źródło:
- otodom: blocked — HTTP 403 na stronie wyszukiwania, 0 found, 0 new
- nieruchomosci-online: ok — 41 found, 6 new URLs, 1 pod cap dodany (Kolejowa, Legionowo, 899.9k), 5 ponad cap odrzuconych (1.235M–1.289M)
- olx: ok — 39 links, 30 otodom.pl mirrors (pominięte) + 9 olx.pl-native, wszystkie 9 nowe i wszystkie 9 pod cap dodane — najlepszy haul olx.pl-native od dawna
- morizon: blocked — "unable to fetch from www.morizon.pl", 0 found, 0 new
- domiporta: ok — 36 found, 23 new URLs, 0 pod cap dodanych, 23 ponad cap odrzucone (1.299M–2.99M, w tym ponownie "Osiedle Słoneczna 27-29" za 2.35M pod ID 682936)
- adresowo: ok — 39 found, 1 new URL, pod cap dodany (Borzęcin Duży/Ukośna, 1.15M)
- gethome: ok — 0 found (brak ofert spełniających kryteria), 0 new
- rynekpierwotny: ok — 1 found (ta sama inwestycja PK Development co poprzednio), 0 new
- oferty-net: blocked — "unable to fetch from www.oferty.net", 0 found, 0 new

Liczba ofert odrzuconych z powodu przekroczenia budżetu (>1.2M zł) per źródło:
- nieruchomosci-online: 5
- domiporta: 23

Nowe ogłoszenia dodane i zgłoszone push: 10
1. Kolejowa, Legionowo (nieruchomosci-online) — 899900 zl — dom 105.60m2 / dzialka 25m2
2. ul. Parkowa, Legionowo (olx) — 830000 zl — dom 70m2 / dzialka 780m2
3. Bukowiec, Legionowo (olx) — 880000 zl — dom 140m2 / dzialka 536m2
4. ul. 1 Maja, Jabłonna (olx) — 1190000 zl — dom 119m2 / dzialka 410m2
5. ul. Zbigniewa Herberta, Legionowo (olx) — 899000 zl — dom 65m2 / dzialka 90m2
6. Równe, gmina Strachówka (olx) — 350000 zl — dom 70m2 / dzialka 900m2
7. Warszawa, Białołęka - dom kontenerowy (olx) — 140000 zl — dom 72m2 / dzialka -
8. Warszawa, Białołęka (olx) — 980000 zl — dom 120m2 / dzialka 200m2
9. Izabelin-Dziekanówek (olx) — 749000 zl — dom 100m2 / dzialka 3600m2
10. ul. Ukośna, Borzęcin Duży (adresowo) — 1150000 zl — dom 130.8m2 / dzialka 414m2

offers.json: zaktualizowany (+10 wpisów: nieruchomosci-online 71→72, olx 7→15, adresowo 73→74). Łącznie ofert: 178.
index.html: zregenerowany (18 sekcji dat, najnowsza 29 września 2026 wyróżniona).

## 2026-09-30 08:07 (lokalny czas uruchomienia)

Status per źródło:
- otodom: blocked — HTTP 403 na stronie wyszukiwania, 0 found, 0 new
- nieruchomosci-online: ok — 41 found, 7 new URLs, 0 pod cap dodanych, 7 ponad cap odrzuconych (1.235M–1.289M) — w tym kolejny duplikat tej samej nieruchomości (Brzegowa, Kiełpin/Kiełpin Poduchowny, 1.235M/151m2) pod dwoma różnymi ID (26964356 i 25899131)
- olx: ok — 71 links, wszystkie 71 to otodom.pl mirrors (pominięte, zablokowane), 0 olx.pl-native, 0 new
- morizon: blocked — "unable to fetch from www.morizon.pl", 0 found, 0 new
- domiporta: ok — 36 found, 23 new URLs, 0 pod cap dodanych, 23 ponad cap odrzucone (1.299M–2.99M, w tym ponownie "Osiedle Słoneczna 27-29" za 2.35M pod ID 682936)
- adresowo: ok — 39 found, 0 new URLs (wszystkie już znane)
- gethome: ok — 0 found (brak ofert spełniających kryteria), 0 new
- rynekpierwotny: ok — 1 found (ta sama inwestycja PK Development co poprzednio), 0 new
- oferty-net: blocked — "unable to fetch from www.oferty.net", 0 found, 0 new

Liczba ofert odrzuconych z powodu przekroczenia budżetu (>1.2M zł) per źródło:
- nieruchomosci-online: 7
- domiporta: 23

Nowe ogłoszenia dodane i zgłoszone push: 0 (brak nowych ofert pod cap — rzadki "cichy" run, podobnie jak 09-09 i 09-24)

offers.json: bez zmian (0 nowych wpisów). Łącznie ofert: 178.
index.html: zregenerowany (18 sekcji dat, najnowsza 29 września 2026 wyróżniona, sama aktualizacja znacznika czasu).

## 2026-10-01 18:58 (lokalny czas uruchomienia)

Status per źródło:
- otodom: blocked — HTTP 403 na stronie wyszukiwania, 0 found, 0 new
- nieruchomosci-online: ok — 5 found, 1 new URL, 0 pod cap dodanych, 1 ponad cap odrzucony (1.25M, Dereniowa, Jabłonna)
- olx: ok — wszystkie znalezione linki to otodom.pl mirrors (pominięte, zablokowane), 0 olx.pl-native, 0 new
- morizon: blocked — "unable to fetch from www.morizon.pl", 0 found, 0 new
- domiporta: ok — 35 found, 25 new URLs, 1 pod cap dodany (Józefów, Złota, 1.07M), 24 ponad cap odrzucone (1.299M–2.99M, w tym ponownie "Osiedle Słoneczna 27-29" za 2.35M pod ID 682936)
- adresowo: ok — 38 found, 2 new URLs, 2 pod cap dodane (Chotomów 1.11M, ul. Parkowa/Legionowo 830k)
- gethome: ok — 0 found (brak ofert spełniających kryteria), 0 new
- rynekpierwotny: ok — 1 found (ta sama inwestycja PK Development co poprzednio), 0 new
- oferty-net: blocked — "unable to fetch from www.oferty.net", 0 found, 0 new

Liczba ofert odrzuconych z powodu przekroczenia budżetu (>1.2M zł) per źródło:
- nieruchomosci-online: 1
- domiporta: 24

Nowe ogłoszenia dodane i zgłoszone push: 3
1. Józefów, Złota (domiporta) — 1070000 zl — dom 115.19m2 / dzialka 375m2
2. Chotomów, gmina Jabłonna (adresowo) — 1110000 zl — dom 116.8m2 / dzialka 500m2
3. ul. Parkowa, Legionowo (adresowo) — 830000 zl — dom 70m2 / dzialka 780m2

offers.json: zaktualizowany (+3 wpisy: domiporta 16→17, adresowo 74→76). Łącznie ofert: 181.
index.html: zregenerowany (19 sekcji dat, najnowsza 1 października 2026 wyróżniona).

## 2026-10-02 (lokalny czas uruchomienia)

Status per źródło:
- otodom: blocked — HTTP 403 na stronie wyszukiwania, 0 found, 0 new
- nieruchomosci-online: ok — 41 found, 12 new URLs, 1 pod cap dodany (Legionowo, 899k/127m2, duplikat adresowy "Aleja Legionów" pod kolejnym nowym ID), 11 ponad cap odrzuconych (1.215M–1.35M, w tym duplikat-para Brzegowa/Kiełpin Poduchowny IDs 26964356+25899131 znana z 09-30, oba ponad cap)
- olx: ok — strona wyszukiwania działała, 38 linków, 100% otodom.pl mirrors (0 olx.pl-native) — pominięte jako zablokowane, 0 new
- morizon: blocked — "unable to fetch from www.morizon.pl", 0 found, 0 new
- domiporta: ok — 36 found, 27 new URLs, 2 pod cap dodane (Skrzeszew/Modlińska, 965k/163m2, dwa różne ID dla tej samej nieruchomości), 25 ponad cap odrzuconych (1.225M–2.99M, w tym ponownie "Osiedle Słoneczna 27-29" za 2.35M pod ID 682936)
- adresowo: ok — 39 found, 1 new URL znaleziony ale to kolejny slug-drift wariant znanego "dom-zielonka-220-m2-n8f2s4" (sufiks n8f2s4), nie liczony jako nowa oferta, 0 new
- gethome: ok — 0 found (brak ofert spełniających kryteria), 0 new
- rynekpierwotny: ok — 1 found (ta sama inwestycja PK Development co poprzednio), 0 new
- oferty-net: blocked — "unable to fetch from www.oferty.net", 0 found, 0 new

Liczba ofert odrzuconych z powodu przekroczenia budżetu (>1.2M zł) per źródło:
- nieruchomosci-online: 11
- domiporta: 25

Nowe ogłoszenia dodane i zgłoszone push: 3
1. Legionowo (nieruchomosci-online) — 899000 zl — dom 127m2 / dzialka 25m2
2. Skrzeszew (domiporta) — 965000 zl — dom 163m2 / dzialka 450m2
3. Skrzeszew, Modlińska (domiporta) — 965000 zl — dom 163m2 / dzialka 450m2

offers.json: zaktualizowany (+3 wpisy: nieruchomosci-online 72→73, domiporta 17→19). Łącznie ofert: 184.
index.html: zregenerowany (20 sekcji dat, najnowsza 2 października 2026 wyróżniona).

## 2026-10-03 12:34 (lokalny czas uruchomienia)

Status per źródło:
- otodom: blocked — HTTP 403 na stronie wyszukiwania, 0 found, 0 new
- nieruchomosci-online: ok — 7 found, 3 new URLs, 0 pod cap, 3 ponad cap odrzucone (1.25M–1.27M)
- olx: ok — pierwsza próba błąd API (DNS), ponowienie ok; 15 linków, wszystkie otodom.pl mirrors (0 olx.pl-native) — pominięte jako zablokowane, 0 new
- morizon: blocked — "unable to fetch from www.morizon.pl", 0 found, 0 new
- domiporta: ok — 36 found, 27 new URLs, 1 pod cap dodane (Łomianki/Brzezińskiego, 899999 zł, 101.70 m2), 26 ponad cap odrzucone (1.299M–2.99M, w tym ponownie "Osiedle Słoneczna 27-29" za 2.35M pod ID 682936)
- adresowo: ok — 39 found (dwie nieudane próby: błąd API i uśpienie komputera, trzecia ok), 3 new URLs: 2 dodane (Pomiechówek x1e0i2, 999k; Kobyłka/Skrzetuskiego j6x4f6, 850k), 1 slug-drift (dom-zielonka-ul-wiejska-n8f2s4 vs znane n8f2s4) — nie liczony jako nowa oferta
- gethome: ok — 0 found, 0 new
- rynekpierwotny: ok — 1 found (ta sama PK Development "Złota Jabłonna", nieaktywna), 0 new
- oferty-net: blocked — "unable to fetch from www.oferty.net", 0 found, 0 new

Liczba ofert odrzuconych z powodu przekroczenia budżetu (>1.2M zł) per źródło:
- nieruchomosci-online: 3
- domiporta: 26

Nowe ogłoszenia dodane: 3
1. Pomiechówek (adresowo) — 999000 zl — dom 144m2 / dzialka 170m2
2. Kobyłka, ul. Skrzetuskiego (adresowo) — 850000 zl — dom 67.23m2 / dzialka 200m2
3. Łomianki, Brzezińskiego (domiporta) — 899999 zl — dom 101.70m2 / dzialka 290m2

Push: wysłanie nieudane — PushNotification zwróciło "Remote Control inactive" (brak połączenia z telefonem), treść: 3 nowe oferty + link do strony.

offers.json: zaktualizowany (+3 wpisy: domiporta 19→20, adresowo 76→78). Łącznie ofert: 187.
index.html: zregenerowany (21 sekcji dat, najnowsza 3 października 2026 wyróżniona).

## 2026-10-04 08:44 CEST

- otodom: blocked (HTTP 403), skipped
- nieruchomosci-online: ok, 41 found, 7 new, 0 under cap
- olx: ok, 40 found (100% otodom.pl mirrors, 0 native), 0 new
- morizon: blocked (unable to fetch), skipped
- domiporta: ok, 36 found, 26 new, 0 under cap (skipped-over-cap count: 26)
- adresowo: ok, 39 found, 2 new (1 was slug-drift variant of known dom-zielonka-220-m2-n8f2s4, not counted), 1 under cap -> added
- gethome: ok, 0 found (no matching offers)
- rynekpierwotny: ok, 1 found (already known PK Development listing), 0 new
- oferty-net: blocked (unable to fetch), skipped

Nowe oferty z powiadomieniem:
- ul. Mieszka I, Kobyłka Zalasek, powiat wołomiński - 1 050 000 zł - dom 85m2 / dzialka 87m2 - https://adresowo.pl/o/dom-kobylka-ul-mieszka-i-b6g4q7

## 2026-10-06 10:36 CEST

- otodom: blocked (HTTP 403), skipped
- nieruchomosci-online: ok, 7 found, 3 new, 0 under cap (over-cap count: 3; 1.25M-1.27M)
- olx: ok, search page loaded, all links were otodom.pl mirrors (blocked), 0 olx.pl-native, 0 new
- morizon: blocked (unable to fetch), skipped
- domiporta: ok, 36 found, 26 new, 0 under cap (over-cap count: 26; 1.25M-2.99M)
- adresowo: ok, 39 found, 1 "new" URL = slug-drift of known dom-zielonka-220-m2-n8f2s4 (n8f2s4), not counted, 0 new
- gethome: ok, 0 found, 0 new
- rynekpierwotny: ok, 1 found (known inactive PK Development listing), 0 new
- oferty-net: blocked (unable to fetch), skipped

Liczba ofert odrzuconych z powodu przekroczenia budzetu (>1.2M zl) per zrodlo:
- nieruchomosci-online: 3
- domiporta: 26

Nowe ogloszenia dodane: 0. Push: nie wysylano (brak nowych ofert).

offers.json: bez zmian (188 ofert lacznie). index.html: zregenerowany (22 sekcje dat).

## 2026-10-07 (local run)

- otodom: blocked (HTTP 403), skipped
- nieruchomosci-online: ok, 6 found, 2 new, 0 under cap (over-cap count: 2; 1.26M-1.27M)
- olx: ok, search page loaded, 69 links, 100% otodom.pl mirrors (0 native), 0 new
- morizon: blocked (unable to fetch), skipped
- domiporta: ok, 35 found, 28 new, 2 under cap -> added (over-cap count: 26; recurring "Osiedle Sloneczna 27-29" ID 682936 recurred again at 2.35M, still over cap)
- adresowo: ok, 39 found, 1 "new" URL = slug-drift of known dom-zielonka-220-m2-n8f2s4 (now dom-zielonka-ul-wiejska-n8f2s4), not counted, 0 new
- gethome: ok, 0 found, 0 new
- rynekpierwotny: ok, 1 found (known inactive PK Development listing), 0 new
- oferty-net: blocked (unable to fetch), skipped

Liczba ofert odrzuconych z powodu przekroczenia budzetu (>1.2M zl) per zrodlo:
- nieruchomosci-online: 2
- domiporta: 26

Nowe oferty z powiadomieniem (duplikat tej samej nieruchomosci pod 2 ID, znany wzorzec powtarzania ofert domiporta):
- Łomianki, Brzezińskiego - 899999 zl - dom 134.94m2 / dzialka 290m2 - https://www.domiporta.pl/nieruchomosci/sprzedam-dom-lomianki-brzezinskiego-135m2/156947552
- Łomianki, Brzezińskiego - 949000 zl - dom 134.94m2 / dzialka 318m2 - https://www.domiporta.pl/nieruchomosci/sprzedam-dom-lomianki-brzezinskiego-135m2/156947551

offers.json: zaktualizowany (+2 wpisy: domiporta 20->22). Łącznie ofert: 190.
index.html: zregenerowany (23 sekcje dat, najnowsza 7 pazdziernika 2026 wyróżniona).

## 2026-10-09 10:54 CEST (local run)

- otodom: blocked (HTTP 403), skipped
- nieruchomosci-online: ok, 40 found, 11 new, 3 under cap -> added (over-cap count: 8; 1.225M-1.289M; includes known Kielpin Poduchowny/Brzegowa duplicate ID 26964356, pair partner 25899131, still over cap)
- olx: ok, search page loaded, 100% otodom.pl mirrors (0 native), 0 new
- morizon: blocked (unable to fetch), skipped
- domiporta: ok, 35 found (first attempt failed with transient "computer went to sleep" error, succeeded on retry), 28 new, 0 under cap (over-cap count: 28; 1.299M-2.99M, driven by a batch of large Lomianki/Bialoleka houses 110-503m2; recurring "Osiedle Sloneczna 27-29" ID 682936 recurred again at 2.35M, still over cap)
- adresowo: ok, 39 found, 2 genuinely new (both under cap, added); 1 other "new" slug was the familiar dom-zielonka-ul-wiejska-n8f2s4 drift of dom-zielonka-220-m2-n8f2s4, not counted
- gethome: ok, 0 found ("Nie znalezlismy ofert..."), 0 new
- rynekpierwotny: ok, 1 found (known inactive PK Development listing), 0 new
- oferty-net: blocked (unable to fetch), skipped

Liczba ofert odrzuconych z powodu przekroczenia budzetu (>1.2M zl) per zrodlo:
- nieruchomosci-online: 8
- domiporta: 28

Nowe ogloszenia z powiadomieniem:
- Jablonna, legionowski, mazowieckie - 1150000 zl - dom 138m2 / dzialka 372m2 - https://jablonna.nieruchomosci-online.pl/dom,na-sprzedaz/27026930.html
- Legionowo, legionowski, mazowieckie - 899000 zl - dom 127m2 / dzialka 25m2 - https://legionowo.nieruchomosci-online.pl/dom,na-sprzedaz/27026748.html (duplikat znanego wzorca "Aleja Legionow" 899k/127m2, kolejne ID)
- Ludwisin, Legionowo, mazowieckie - 999000 zl - dom 140m2 / dzialka 500m2 - https://legionowo.nieruchomosci-online.pl/dom,na-sprzedaz/27020458.html
- ul. Okolna, Chotomow, gmina Jablonna - 1100000 zl - dom 150m2 / dzialka 1200m2 - https://adresowo.pl/o/dom-jablonna-chotomow-ul-okolna-k3e4h5
- Stasi Las, gmina Serock - 988000 zl - dom 254m2 / dzialka 863m2 - https://adresowo.pl/o/dom-serock-stasi-las-254-m2-t1r6d1

offers.json: zaktualizowany (+5 wpisy: nieruchomosci-online 73->76, adresowo 79->81). Lacznie ofert: 195.
index.html: zregenerowany (24 sekcje dat, najnowsza 9 pazdziernika 2026 wyrozniona).

## 2026-10-10 12:37 CEST (local run)

- otodom: blocked (HTTP 403), skipped
- nieruchomosci-online: ok, 41 found, 8 new, 0 under cap (over-cap count: 8; 1.225M-1.298M; includes known Kielpin Poduchowny/Brzegowa duplicate ID 26964356, pair partner 25899131, still over cap)
- olx: ok, search page loaded, 100% otodom.pl mirrors (0 native), 0 new
- morizon: blocked (unable to fetch), skipped
- domiporta: ok, 36 found, 28 new, 0 under cap (over-cap count: 28; 1.3M-2.99M; driven by a batch of large Chotomow/Kielpin/Lomianki/Legionowo/Warszawa Bialoleka houses 110-503m2; includes triple-posted Mehoffera 133m2 under 3 IDs 156201384/156201390/156201399 at 3 different prices 1.57M-1.66M; recurring "Osiedle Sloneczna 27-29" ID 682936 recurred again at 2.35M, still over cap, still never added)
- adresowo: ok, 38 found, 0 genuinely new (1 "new" slug was the familiar dom-zielonka-ul-wiejska-n8f2s4 drift of dom-zielonka-220-m2-n8f2s4, not counted)
- gethome: ok, 0 found ("Nie znalezlismy ofert..."), 0 new
- rynekpierwotny: ok, 1 found (known inactive PK Development listing, same URL as on file), 0 new
- oferty-net: blocked (unable to fetch), skipped

Liczba ofert odrzuconych z powodu przekroczenia budzetu (>1.2M zl) per zrodlo:
- nieruchomosci-online: 8
- domiporta: 28

Nowe ogloszenia z powiadomieniem: brak (wszystkie nowo znalezione oferty przekroczyly budzet lub nie byly rzeczywiscie nowe).

offers.json: bez zmian (0 nowych wpisow). Lacznie ofert: 195.
index.html: zregenerowany (24 sekcje dat, najnowsza 9 pazdziernika 2026 wyrozniona, bez zmian w danych - tylko timestamp).

## 2026-10-11 10:31 CEST (local run)

- otodom: blocked (HTTP 403), skipped
- nieruchomosci-online: ok, first attempt failed with transient "computer went to sleep mid-response" error, succeeded on retry; 41 found, 11 new, 0 under cap (over-cap count: 11; 1.215M-1.35M; includes known Kielpin Poduchowny/Brzegowa duplicate pattern again under new ID 26892344 alongside the already-known 26964356, both still over cap)
- olx: ok, search page loaded, 40 links returned, 100% otodom.pl mirrors (0 native) - confirmed blocked via a direct fetch retry on one mirror link, all 40 skipped as unfetchable, 0 new
- morizon: blocked (unable to fetch), skipped
- domiporta: ok, 36 found, 28 new, 0 under cap (over-cap count: 28; 1.3M-2.99M; driven by a large batch of Lomianki/Chotomow/Kielpin Poduchowny/Warszawa Bialoleka/Legionowo/Jozefow houses 110-503m2; includes triple-posted Mehoffera 133m2 again under 3 IDs 156201384/156201390/156201399 at 3 different prices 1.57M-1.66M; recurring "Osiedle Sloneczna 27-29" ID 682936 recurred again at 2.35M, still over cap, still never added)
- adresowo: ok, 39 found, 0 genuinely new (all already known)
- gethome: ok, 0 found ("Nie znalezlismy ofert..."), 0 new
- rynekpierwotny: ok, 1 found (known inactive PK Development listing, same URL as on file), 0 new
- oferty-net: blocked (unable to fetch), skipped

Liczba ofert odrzuconych z powodu przekroczenia budzetu (>1.2M zl) per zrodlo:
- nieruchomosci-online: 11
- domiporta: 28

Nowe ogloszenia z powiadomieniem: brak (wszystkie nowo znalezione oferty przekroczyly budzet lub nie byly rzeczywiscie nowe).

offers.json: bez zmian (0 nowych wpisow). Lacznie ofert: 195.
index.html: zregenerowany (24 sekcje dat, najnowsza 9 pazdziernika 2026 wyrozniona, bez zmian w danych - tylko timestamp).

## 2026-10-12 08:40 CEST

Status per zrodlo:
- otodom: blocked - HTTP 403 Forbidden (nadal zablokowane), 0 found, 0 new
- nieruchomosci-online: ok, 41 found, 8 nowych URL-i, wszystkie 8 odrzucone -
  przekroczyly limit 1 200 000 zl (Legionowo/Projektowana 1 289 000 zl, Kielpin
  Poduchowny/Brzegowa 1 235 000 zl [ID 26964356, kolejna odslona znanej pary
  duplikatow z partnerem 25899131], Legionowo 1 259 000 zl, Jablonna 1 260 000 zl,
  Kepa Kielpinska 1 250 000 zl, Chotomow/Jablonna 1 300 000 zl, Jablonna/Szkolna
  1 270 000 zl, Lomianki Dolne/Koscielna Droga 1 350 000 zl), 0 dodanych
- olx: ok, 80 linkow znalezionych, 73 to mirrory otodom.pl (zablokowane, pominiete),
  7 olx.pl-native; z tych 7 jeden ("chotomow-dom-blizniaczy-...-ul-cisowa-14",
  ID12g9iE) to slug-drift wariant juz znanego URL pod tym samym ID olx (znany jako
  "...-tulipanowa-promocja-ID12g9iE") - potraktowany jako znany, nie nowy, zgodnie
  z ustalonym wzorcem dryfu sluga; pozostale 6 juz znane. 0 new.
- morizon: error - "Claude Code is unable to fetch from www.morizon.pl", 0 found, 0 new
- domiporta: ok, 36 found, 28 nowych URL-i, wszystkie 28 odrzucone - przekroczyly
  limit 1 200 000 zl (ceny od 1 299 000 zl do 2 990 000 zl, w tym duzy pakiet
  wiekszych/drozszych domow w Lomiankach/Chotomowie/Kielpinie Poduchownym/Warszawie
  Bialolece oraz ponownie "Osiedle Sloneczna 27-29" za 2 350 000 zl pod ID 682936 -
  nigdy jeszcze nie dodana), 0 dodanych
- adresowo: ok, 39 found, 0 nowych (wszystkie juz znane)
- gethome: ok, 0 found ("Nie znalezlismy ofert w podanych przez Ciebie kryteriach"), 0 new
- rynekpierwotny: ok, 1 found (ta sama inwestycja PK Development co poprzednio, nadal
  nieaktywna), 0 new
- oferty-net: error - "Claude Code is unable to fetch from www.oferty.net", 0 found, 0 new

Liczba ofert odrzuconych z powodu limitu budzetu (>1 200 000 zl) per zrodlo:
nieruchomosci-online: 8, domiporta: 28.

Nowe ogloszenia z powiadomieniem: brak (wszystkie nowo znalezione oferty przekroczyly
budzet, a jedyny "nowy" URL z olx byl artefaktem dryfu sluga znanej oferty).

offers.json: bez zmian (0 nowych wpisow). Lacznie ofert: 195.
index.html: zregenerowany (bez zmian w danych - tylko timestamp).

## 2026-10-13 08:04 CEST

Status per zrodlo:
- otodom: blocked - HTTP 403 Forbidden (nadal zablokowane), 0 found, 0 new
- nieruchomosci-online: ok, 41 found, 7 nowych URL-i, 1 dodany (Legionowo, 965 000 zl,
  163 m2 / 435 m2, ID 27037636), 6 odrzuconych - przekroczyly limit 1 200 000 zl
  (Legionowo/Projektowana 1 289 000 zl, Legionowo 1 259 000 zl, Kielpin Poduchowny/
  Brzegowa 1 235 000 zl [ID 26964356, kolejna odslona znanej pary duplikatow z
  partnerem 25899131], Kepa Kielpinska 1 250 000 zl, Jablonna 1 260 000 zl,
  Kielpin/Brzegowa 1 225 000 zl)
- olx: ok, 79 linkow znalezionych (strona ucieta przez dlugosc), wiekszosc to mirrory
  otodom.pl (zablokowane, pominiete), kilka olx.pl-native; 1 genuinie nowy i pod
  limitem - "dom prefabrykowany zelbetowy 144 m" w Warszawie/Bialolece, 440 000 zl,
  144 m2 / 1000 m2 (ID1cJPWg) - dodany
- morizon: error - "Claude Code is unable to fetch from www.morizon.pl", 0 found, 0 new
- domiporta: ok, 36 found, 28 nowych URL-i, wszystkie 28 odrzucone - przekroczyly
  limit 1 200 000 zl (ceny od 1 299 000 zl do 2 990 000 zl - najgorszy dotychczasowy
  wynik, 0% pod limitem; duzy pakiet wiekszych/drozszych domow w Lomiankach/
  Chotomowie/Kielpinie Poduchownym/Warszawie Bialolece/Legionowie/Jozefowie, w tym
  potrojnie wystawiony dom Mehoffera 133 m2 pod 3 ID [156201384/156201390/156201399]
  w 3 roznych cenach 1 570 000-1 660 000 zl, oraz ponownie "Osiedle Sloneczna 27-29"
  za 2 350 000 zl pod ID 682936 - nigdy jeszcze nie dodana), 0 dodanych
- adresowo: ok, 39 found, 2 nowe, oba pod limitem - dodane (Trzciany/ul. Bursztynowa,
  gmina Jablonna, 815 000 zl, 112 m2 / 600 m2; Legionowo/ul. Topolowa, 1 150 000 zl,
  167 m2 / 1492 m2)
- gethome: ok, 0 found ("Nie znalezlismy ofert w podanych przez Ciebie kryteriach"), 0 new
- rynekpierwotny: ok, 1 found (ta sama inwestycja PK Development co poprzednio, nadal
  nieaktywna), 0 new
- oferty-net: error - "Claude Code is unable to fetch from www.oferty.net", 0 found, 0 new

Liczba ofert odrzuconych z powodu limitu budzetu (>1 200 000 zl) per zrodlo:
nieruchomosci-online: 6, domiporta: 28.

Nowe ogloszenia z powiadomieniem (4):
- Legionowo, legionowski, mazowieckie - 965000 zl - dom 163m2 / dzialka 435m2 -
  https://legionowo.nieruchomosci-online.pl/dom,na-sprzedaz/27037636.html
- ul. Bursztynowa, Trzciany, gmina Jablonna, powiat legionowski - 815000 zl -
  dom 112m2 / dzialka 600m2 -
  https://adresowo.pl/o/dom-jablonna-trzciany-ul-bursztynowa-l3g0c5
- ul. Topolowa, Legionowo, powiat legionowski - 1150000 zl - dom 167m2 /
  dzialka 1492m2 - https://adresowo.pl/o/dom-legionowo-ul-topolowa-x1a8g8
- Warszawa, Bialoleka, mazowieckie - 440000 zl - dom 144m2 / dzialka 1000m2 -
  https://www.olx.pl/d/oferta/dom-prefabkrykowany-zelbetowy-144-m-440-000-zl-CID3-ID1cJPWg.html

offers.json: 4 nowe wpisy. Lacznie ofert: 199.
index.html: zregenerowany (25 sekcji dat, najnowsza 13 pazdziernika 2026 wyrozniona).

## 2026-10-14 11:18 CEST

- otodom: error - HTTP 403 Forbidden, 0 found, 0 new
- nieruchomosci-online: ok, 42 found (truncated list of 40 unique parsed), 9 new URLi,
  wszystkie 9 odrzucone - jeden byl martwym linkiem (ID 26464969 pod subdomena
  legionowo.*, strona 404 "oferta nie istnieje" - ten sam ID jest juz znany pod
  subdomena lomianki-dolne.*, wiec to najwyrazniej blad ekstrakcji/duplikat
  subdomeny, pominieto bez liczenia), pozostale 8 przekroczyly limit 1 200 000 zl
  (1 225 000-1 289 000 zl, w tym kolejna odslona znanej pary duplikatow Kielpin
  Poduchowny/Brzegowa ID 26964356, partner 25899131)
- olx: ok, ~40-42 linkow znalezionych, 100% to mirrory otodom.pl (zablokowane,
  pominiete), 0 linkow olx.pl-native w tym przebiegu
- morizon: error - "Claude Code is unable to fetch from www.morizon.pl", 0 found, 0 new
- domiporta: ok, 36 found, 28 nowych URL-i, wszystkie 28 odrzucone - przekroczyly
  limit 1 200 000 zl (ceny od 1 299 000 zl do 2 990 000 zl), w tym ponownie potrojnie
  wystawiony dom Mehoffera 133 m2 pod 3 ID [156201384/156201390/156201399] w 3
  roznych cenach (1 570 000-1 660 000 zl) oraz "Osiedle Sloneczna 27-29" za
  2 350 000 zl pod ID 682936 (nigdy jeszcze nie dodana) - 0 dodanych
- adresowo: ok, 39 found, 1 nowy URL, pod limitem - dodany (Zabki Centrum,
  ul. Zakopianska, 920 000 zl, 90.05 m2 / 464 m2)
- gethome: ok (po jednym retry po timeout), 0 found ("Nie znalezlismy ofert w
  podanych przez Ciebie kryteriach"), 0 new
- rynekpierwotny: ok, 1 found (ta sama inwestycja PK Development co poprzednio,
  nadal nieaktywna), 0 new
- oferty-net: error - "Claude Code is unable to fetch from www.oferty.net", 0 found, 0 new

Liczba ofert odrzuconych z powodu limitu budzetu (>1 200 000 zl) per zrodlo:
nieruchomosci-online: 8, domiporta: 28.

Nowe ogloszenia z powiadomieniem (1):
- ul. Zakopianska, Zabki Centrum, powiat wolominski - 920000 zl - dom 90.05m2 /
  dzialka 464m2 - https://adresowo.pl/o/dom-zabki-ul-zakopianska-g3c4h7

offers.json: 1 nowy wpis. Lacznie ofert: 200.
index.html: zregenerowany (26 sekcji dat, najnowsza 14 pazdziernika 2026 wyrozniona).

## 2026-10-15 (uruchomienie watchera)

Status per zrodlo:
- otodom: blocked - HTTP 403 Forbidden (nadal zablokowane), 0 found, 0 new
- nieruchomosci-online: ok, 39 found, 10 nowych URL-i, 2 dodane (Aleja Legionow
  Legionowo 899 000 zl/127m2/25m2 ID 27042176 - kolejna odslona dlugotrwalego
  duplikatu "Aleja Legionow" 899k/127m2; Legionowo 950 000 zl/85,56m2/30m2
  ID 27044876), 8 odrzuconych - przekroczyly limit 1 200 000 zl (Jablonna x2
  1 260 000 zl, Jablonna/Dereniowa 1 250 000 zl, Kepa Kielpinska 1 250 000 zl,
  Kielpin Poduchowny/Brzegowa 1 215 000 zl i 1 235 000 zl - znany duplikat-para
  ID 26892344/26964356, Legionowo/Projektowana 1 289 000 zl, Legionowo 1 259 000 zl)
- olx: ok, ~80 linkow, 73 to mirrory otodom.pl (zablokowane); z 7 natywnych
  olx.pl 1 "nowy" ale okazal sie slug-driftem znanego ID12g9iE (Chotomow/
  Tulipanowa, inny opis slugu, ten sam ID olx) - pominiety jako duplikat,
  0 genuinie nowych
- morizon: error - "Claude Code is unable to fetch from www.morizon.pl", 0 found, 0 new
- domiporta: ok, 36 found, 28 nowych URL-i, 1 dodany (Legionowo 950 000 zl/
  85,56m2/30m2 ID 156959218 - identyczna cena/metraz jak nowy wpis z
  nieruchomosci-online dzisiaj, najwyrazniej ta sama nieruchomosc na dwoch
  portalach), 27 odrzuconych - przekroczyly limit 1 200 000 zl (1 300 000 zl -
  2 990 000 zl, duzy pakiet Lomianki/Dabrowa/Bialoleka-Mehoffera w tym znany
  potrojny duplikat Mehoffera 133m2 pod ID 156201384/156201390/156201399 oraz
  "Osiedle Sloneczna 27-29" ponownie przy ID 682936, 2 350 000 zl, nadal nigdy
  nie dodane)
- adresowo: ok, 39 found, 2 nowe URL-e, obie dodane pod limitem (ul. Kwiatowa,
  Cybulice Male, gmina Czosnow 689 999 zl/162m2/1015m2; ul. Szkolna, Skrzeszew,
  gmina Wieliszew 990 000 zl/120m2/798m2)
- gethome: ok, 0 found ("Nie znalezlismy ofert w podanych przez Ciebie kryteriach"), 0 new
- rynekpierwotny: ok, 1 found (ta sama inwestycja PK Development co poprzednio,
  nadal nieaktywna), 0 new
- oferty-net: error - "Claude Code is unable to fetch from www.oferty.net", 0 found, 0 new

Liczba ofert odrzuconych z powodu limitu budzetu (>1 200 000 zl) per zrodlo:
nieruchomosci-online: 8, domiporta: 27.

Nowe ogloszenia dodane do offers.json: 5 (2 nieruchomosci-online, 1 domiporta,
2 adresowo).
Powiadomienie push: WYSLANE (5 genuinie nowych ogloszen, zadne zrodlo nie bylo
bootstrapem); dostarczenie na telefon nie powiodlo sie (Remote Control
nieaktywne) - oczekiwane/normalne.
Lista powiadomionych nowych ogloszen:
- Aleja Legionow, Legionowo - 899000 zl - dom 127m2 / dzialka 25m2 -
  https://legionowo.nieruchomosci-online.pl/dom,na-sprzedaz/27042176.html
- Legionowo - 950000 zl - dom 85.56m2 / dzialka 30m2 -
  https://legionowo.nieruchomosci-online.pl/dom,na-sprzedaz/27044876.html
- Legionowo - 950000 zl - dom 85.56m2 / dzialka 30m2 -
  https://www.domiporta.pl/nieruchomosci/sprzedam-dom-legionowo-86m2/156959218
- ul. Kwiatowa, Cybulice Male, gmina Czosnow - 689999 zl - dom 162m2 /
  dzialka 1015m2 - https://adresowo.pl/o/dom-czosnow-cybulice-male-ul-kwiatowa-w6n6y3
- ul. Szkolna, Skrzeszew, gmina Wieliszew - 990000 zl - dom 120m2 /
  dzialka 798m2 - https://adresowo.pl/o/dom-wieliszew-skrzeszew-ul-szkolna-a5t9v6

offers.json: rozbudowany z 200 do 205 ofert.
index.html: zregenerowany w pelni z aktualnego offers.json, pogrupowany wg daty
first_seen, sekcja 2026-10-15 na gorze z wyroznieniem.

## 2026-10-16 09:14 CEST (local run)

Status per zrodlo:
- otodom: error - HTTP 403 Forbidden, 0 found, 0 new (nadal pelna blokada)
- nieruchomosci-online: ok, 39 found, 10 nowych URL-i, 1 dodany pod limitem
  (Lomianki Dolne, Koscielna Droga 1 090 000 zl/98m2/175m2, ID 27047549),
  9 odrzuconych - przekroczyly limit 1 200 000 zl (1 235 000 zl - 1 350 000 zl),
  w tym znany duplikat Kielpin Poduchowny/Brzegowa (ID 26964356) ponownie nad
  limitem
- olx: ok, search dziala, 40 linkow, 100% mirrory otodom.pl (0 natywnych
  olx.pl), 0 new - jak ostatnio
- morizon: error - "Claude Code is unable to fetch from www.morizon.pl",
  0 found, 0 new
- domiporta: ok, 36 found, 28 nowych URL-i, 2 dodane pod limitem (Lomianki
  Dolne, Koscielna Droga 1 090 000 zl/98m2/175m2 ID 156960540 - identyczna
  cena/metraz jak nowy wpis nieruchomosci-online dzisiaj, najwyrazniej ta sama
  nieruchomosc na dwoch portalach; Lajski, Lesna 920 000 zl/118,43m2/248m2 ID
  156960467), 26 odrzuconych - przekroczyly limit (1 299 000 zl - 2 990 000 zl,
  duzy pakiet Lomianki/Dabrowa/Chotomow/Bialoleka-Mehoffera/Jozefow/Kielpin
  Poduchowny, w tym znany potrojny duplikat Mehoffera 133m2 pod ID
  156201384/156201390/156201399 oraz "Osiedle Sloneczna 27-29" ponownie przy
  ID 682936, 2 350 000 zl, nadal nigdy nie dodane)
- adresowo: ok, 39 found, 1 nowy URL, dodany pod limitem (ul. Pultuska, Serock
  1 190 000 zl/96,8m2/182m2)
- gethome: ok (po jednym timeoucie, powtorzone), 0 found, 0 new
- rynekpierwotny: ok (po jednym timeoucie, powtorzone), 1 found (ta sama
  inwestycja PK Development, nadal nieaktywna), 0 new
- oferty-net: error - "Claude Code is unable to fetch from www.oferty.net",
  0 found, 0 new

Liczba ofert odrzuconych z powodu limitu budzetu (>1 200 000 zl) per zrodlo:
nieruchomosci-online: 9, domiporta: 26.

Nowe ogloszenia dodane do offers.json: 4 (1 nieruchomosci-online, 2 domiporta,
1 adresowo).
Powiadomienie push: WYSLANE (4 genuinie nowych ogloszen, zadne zrodlo nie bylo
bootstrapem).
Lista powiadomionych nowych ogloszen:
- Koscielna Droga, Lomianki Dolne - 1090000 zl - dom 98m2 / dzialka 175m2 -
  https://lomianki-dolne.nieruchomosci-online.pl/dom,na-sprzedaz/27047549.html
- Lomianki Dolne, Koscielna Droga - 1090000 zl - dom 98m2 / dzialka 175m2 -
  https://www.domiporta.pl/nieruchomosci/sprzedam-dom-lomianki-dolne-koscielna-droga-98m2/156960540
- Lajski, Lesna - 920000 zl - dom 118.43m2 / dzialka 248m2 -
  https://www.domiporta.pl/nieruchomosci/sprzedam-dom-lajski-lesna-118m2/156960467
- ul. Pultuska, Serock - 1190000 zl - dom 96.8m2 / dzialka 182m2 -
  https://adresowo.pl/o/dom-serock-ul-pultuska-b5p5i4

offers.json: rozbudowany z 205 do 209 ofert.
index.html: zregenerowany w pelni z aktualnego offers.json, pogrupowany wg
daty first_seen, sekcja 2026-10-16 na gorze z wyroznieniem.

## 2026-10-18 (lokalny czas startu run-a)

Status per zrodlo:
- otodom: error - HTTP 403 Forbidden, 0 found, 0 new (jak zawsze)
- nieruchomosci-online: ok (po jednym bledzie "computer went to sleep
  mid-response", powtorzone), 41 found, 8 nowych URL-i, 0 dodanych - wszystkie
  8 przekroczyly limit (1 235 000 - 1 349 000 zl), w tym znany duplikat
  Kielpin Poduchowny/Brzegowa (ID 26964356 + partner 25899131, nadal nad
  limitem) oraz para identycznych ogloszen Legionowo/Projektowana 1 259 000
  zl/142m2/341m2 pod ID 27033791 i 26996662
- olx: ok, 40 linkow, 100% mirrory otodom.pl (0 natywnych), 0 new mozliwych
  do pobrania - wszystkie zablokowane jak zazwyczaj
- morizon: error - "Claude Code is unable to fetch from www.morizon.pl",
  0 found, 0 new
- domiporta: ok (po dwoch bledach "computer went to sleep mid-response",
  udane na trzeciej probie), 36 found, 29 nowych URL-i, 2 dodane pod limitem
  (Legionowo, Mazowiecka 1 059 000 zl/157,2m2/40m2 ID 156545426 - identyczna
  cena/metraz/adres jak znany wpis nieruchomosci-online z 08-15, ID 26778487,
  najwyrazniej ta sama nieruchomosc na dwoch portalach; Legionowo, Kolejowa
  885 000 zl/109,78m2/38m2 ID 156962222), 27 odrzuconych - przekroczyly limit
  (1 299 000 zl - 2 990 000 zl, duzy pakiet Lomianki/Dabrowa/Kielpin
  Poduchowny/Bialoleka-Mehoffera/Jozefow/Dziekanow Polski, w tym znany
  potrojny duplikat Mehoffera 133m2 pod ID 156201384/156201390/156201399 oraz
  "Osiedle Sloneczna 27-29" ponownie przy ID 682936, 2 350 000 zl, nadal
  nigdy nie dodane)
- adresowo: ok (po jednym bledzie "computer went to sleep mid-response",
  powtorzone), 39 found, 5 nowych URL-i, wszystkie 5 dodane pod limitem
  (Lomianki Dolne, Koscielna Droga 1 090 000 zl/87,9m2/175m2 - cena i dzialka
  identyczne jak cross-post nieruchomosci-online/domiporta z 10-16, choc
  dom_m2 inny, 98 vs 87,9 - mozliwy trzeci cross-post tej samej nieruchomosci
  lub inny dom na tej samej ulicy; Rynia, ul. Glowna 590 000 zl; Skrzeszew,
  ul. Slowackiego 350 000 zl; Wola Smolana 800 000 zl; Kobylka Jedrzejek,
  ul. Jesionowa 999 000 zl)
- gethome: ok, 0 found, 0 new
- rynekpierwotny: ok, 1 found (ta sama inwestycja PK Development, nadal
  nieaktywna), 0 new
- oferty-net: error - "Claude Code is unable to fetch from www.oferty.net",
  0 found, 0 new

Liczba ofert odrzuconych z powodu limitu budzetu (>1 200 000 zl) per zrodlo:
nieruchomosci-online: 8, domiporta: 27.

Nowe ogloszenia dodane do offers.json: 7 (2 domiporta, 5 adresowo).
Powiadomienie push: WYSLANE (7 genuinie nowych ogloszen, zadne zrodlo nie
bylo bootstrapem).
Lista powiadomionych nowych ogloszen:
- Legionowo, Mazowiecka - 1059000 zl - dom 157.2m2 / dzialka 40m2 -
  https://www.domiporta.pl/nieruchomosci/sprzedam-dom-legionowo-mazowiecka-157m2/156545426
- Legionowo, Kolejowa - 885000 zl - dom 109.78m2 / dzialka 38m2 -
  https://www.domiporta.pl/nieruchomosci/sprzedam-dom-legionowo-kolejowa-110m2/156962222
- ul. Koscielna Droga, Lomianki Dolne - 1090000 zl - dom 87.9m2 / dzialka 175m2 -
  https://adresowo.pl/o/dom-lomianki-lomianki-dolne-ul-koscielna-droga-b0w3q4
- ul. Glowna, Rynia - 590000 zl - dom 120m2 / dzialka 792m2 -
  https://adresowo.pl/o/dom-nieporet-rynia-ul-glowna-n7z9c9
- ul. Juliusza Slowackiego, Skrzeszew - 350000 zl - dom 48m2 / dzialka 1132m2 -
  https://adresowo.pl/o/dom-wieliszew-skrzeszew-ul-juliusza-slowackiego-d4d8e8
- Wola Smolana - 800000 zl - dom 130m2 / dzialka 1500m2 -
  https://adresowo.pl/o/dom-serock-wola-smolana-130-m2-y1e3c7
- ul. Jesionowa, Kobylka Jedrzejek - 999000 zl - dom 105m2 / dzialka 460m2 -
  https://adresowo.pl/o/dom-kobylka-ul-jesionowa-u9j0s5

offers.json: rozbudowany z 209 do 216 ofert.
index.html: zregenerowany w pelni z aktualnego offers.json, pogrupowany wg
daty first_seen, sekcja 2026-10-18 na gorze z wyroznieniem.

## 2026-10-19

- otodom: blocked - HTTP 403, 0 found, 0 new
- nieruchomosci-online: ok, 41 found, 9 nowych URL-i, 1 dodany pod limitem
  (Legionowo, ul. Jana Kochanowskiego, 1 190 000 zl/142m2/341m2, ID 26996662)
  - pozostale 8 nad limitem (1 215 000-1 289 000 zl), w tym znany duplikat
  Kielpin Poduchowny/Brzegowa (ID 26964356 + 25899131, 1 235 000 zl) oraz
  para Legionowo/Projektowana (ID 27033791 @ 1 259 000 zl, ten sam
  142m2/341m2 co dodany dzis 26996662, ale wyzsza cena - prawdopodobnie ta
  sama nieruchomosc wystawiona dwa razy)
- olx: ok, zwrocil liczne linki otodom.pl (zablokowane) ale 2 natywne
  olx.pl, obie nowe i pod limitem - dodane: Legionowo, ul. Jana
  Kochanowskiego 1 199 000 zl/142m2/341m2 (ID1cgem2 - ten sam adres/metraz
  co nieruchomosci-online 26996662 powyzej, kolejny cross-source duplikat
  tej samej nieruchomosci) oraz ul. Barwna, Serock 999 900 zl/106m2/90m2
  (ID1cNPW5)
- morizon: blocked - "unable to fetch", 0 found, 0 new
- domiporta: ok, 36 found (strona 1 z kilku), 27 nowych URL-i, wszystkie 27
  nad limitem (1 299 000-2 990 000 zl) - duza partia wiekszych/drozszych
  domow w Lomiankach/Dabrowie/Kielpinie Poduchownym/Warszawie Bialolece
  (110-503m2), w tym potrojnie wystawiony Mehoffera 133m2 ponownie pod 3
  ID (156201384/156201390/156201399, 1 570 000-1 660 000 zl) oraz
  powracajace "Osiedle Sloneczna 27-29" (ID 682936, 2 350 000 zl, nigdy
  nie dodane)
- adresowo: ok, 39 found, 0 nowych URL-i (wszystkie juz znane)
- gethome: ok, 0 found, 0 new
- rynekpierwotny: ok, 1 found (ta sama inwestycja PK Development, nadal
  nieaktywna), 0 new
- oferty-net: blocked - "unable to fetch from www.oferty.net", 0 found, 0 new

Liczba ofert odrzuconych z powodu limitu budzetu (>1 200 000 zl) per zrodlo:
nieruchomosci-online: 8, domiporta: 27.

Nowe ogloszenia dodane do offers.json: 3 (1 nieruchomosci-online + 2 olx).
Powiadomienie push: WYSLANE (3 genuinie nowe ogloszenia, zadne zrodlo nie
bylo bootstrapem).
Lista powiadomionych nowych ogloszen:
- Legionowo, ul. Jana Kochanowskiego - 1190000 zl - dom 142m2 / dzialka 341m2 -
  https://legionowo.nieruchomosci-online.pl/dom,na-sprzedaz/26996662.html
- Legionowo, ul. Jana Kochanowskiego - 1199000 zl - dom 142m2 / dzialka 341m2 -
  https://www.olx.pl/d/oferta/sprzedam-bezposrednio-dom-w-legionowie-142m2-dzialka-341-CID3-ID1cgem2.html
- ul. Barwna, Serock - 999900 zl - dom 106m2 / dzialka 90m2 -
  https://www.olx.pl/d/oferta/sprzedam-segment-w-serocku-ul-barwna-CID3-ID1cNPW5.html

offers.json: rozbudowany z 216 do 219 ofert.
index.html: zregenerowany w pelni z aktualnego offers.json, pogrupowany wg
daty first_seen, sekcja 2026-10-19 na gorze z wyroznieniem.

## 2026-10-20

Status per zrodlo:
- otodom: blocked - HTTP 403, 0 found, 0 new
- nieruchomosci-online: ok, 41 found, 6 nowych URL-i, 1 pod limitem dodany -
  Legionowo 1 199 000 zl/142m2/341m2 (ID 27033791) - ten sam adres/metraz co
  istniejacy wpis 26996662 z 2026-10-19, prawdopodobnie ta sama
  nieruchomosc ponownie wystawiona, teraz po zbieznej cenie (byla
  1 259 000 zl 10-19, teraz 1 199 000 zl) - zapisana jako wlasny wiersz wg
  reguly jeden-URL-jeden-wpis. Pozostale 5 nad limitem (1 235 000-1 289 000
  zl), w tym znany duplikat Kielpin Poduchowny/Brzegowa (ID 26964356, nadal
  nad limitem).
- olx: ok, 9 linkow natywnych olx.pl (bez mirrorow otodom w tym zbiorze), 1
  "nowy" URL ale to potwierdzony drift slugu tego samego ID12g9iE
  (Chotomow/Tulipanowa, znany od 2026-08-15) - wylaczony jako nie-nowy, 0
  genuinie nowych.
- morizon: blocked - "unable to fetch from www.morizon.pl", 0 found, 0 new
- domiporta: ok, 36 found, 27 nowych URL-i, wszystkie 27 nad limitem
  (1 299 000-2 990 000 zl) - duza partia wiekszych/drozszych domow w
  Lomiankach/Dabrowie/Kielpinie Poduchownym/Warszawie Bialolece-Mehoffera/
  Jozefowie/Legionowie (110-503m2), w tym potrojnie wystawiony Mehoffera
  133m2 ponownie pod 3 ID (156201384/156201390/156201399, 1 570 000-
  1 660 000 zl) oraz powracajace "Osiedle Sloneczna 27-29" (ID 682936,
  2 350 000 zl, nigdy nie dodane).
- adresowo: ok, 39 found, 1 nowy URL, pod limitem, dodany - ul. Barwna,
  Serock 999 900 zl/106m2/90m2 - ten sam adres i cena co istniejacy wpis
  olx ID1cNPW5 z 2026-10-19 (sprzedam-segment-w-serocku-ul-barwna),
  prawdopodobnie ta sama nieruchomosc cross-posted - zapisana jako wlasny
  wiersz wg reguly jeden-URL-jeden-wpis.
- gethome: ok, 0 found ("Nie znalezlismy ofert..."), 0 new
- rynekpierwotny: ok, 1 found (ta sama inwestycja PK Development, nadal
  nieaktywna), 0 new
- oferty-net: blocked - "unable to fetch from www.oferty.net", 0 found, 0 new

Liczba ofert odrzuconych z powodu limitu budzetu (>1 200 000 zl) per zrodlo:
nieruchomosci-online: 5, domiporta: 27.

Nowe ogloszenia dodane do offers.json: 2 (1 nieruchomosci-online + 1
adresowo).
Powiadomienie push: WYSLANE (2 genuinie nowe ogloszenia, zadne zrodlo nie
bylo bootstrapem).
Lista powiadomionych nowych ogloszen:
- Legionowo - 1199000 zl - dom 142m2 / dzialka 341m2 -
  https://legionowo.nieruchomosci-online.pl/dom,na-sprzedaz/27033791.html
- ul. Barwna, Serock - 999900 zl - dom 106m2 / dzialka 90m2 -
  https://adresowo.pl/o/dom-serock-ul-barwna-n4v1g8

offers.json: rozbudowany z 219 do 221 ofert.
index.html: zregenerowany w pelni z aktualnego offers.json, pogrupowany wg
daty first_seen, sekcja 2026-10-20 na gorze z wyroznieniem.

## 2026-10-21 (uruchomienie watchera)

Status per źródło:
- otodom: blocked — HTTP 403 Forbidden na stronie wyników, 0 found, 0 new
- nieruchomosci-online: ok, 39 found, 6 nowych URL-i, wszystkie 6 odrzucone —
  przekroczyły limit 1 200 000 zł (Chotomów/Życzliwa 1 300 000 zł; Jabłonna
  1 260 000 zł; Kępa Kiełpińska 1 250 000 zł; Kiełpin Poduchowny/Brzegowa
  1 235 000 zł — znany powtarzający się duplikat ID 26964356; Legionowo/
  Projektowana 1 289 000 zł; Łomianki Dolne/Kościelna Droga 1 350 000 zł),
  0 dodanych
- olx: ok, 40 linków znalezionych, wszystkie to mirrory otodom.pl (0 natywnych
  olx.pl) — pominięte, otodom nadal zablokowane, 0 new
- morizon: error — "Claude Code is unable to fetch from www.morizon.pl", 0 found, 0 new
- domiporta: ok, 36 found, 28 nowych URL-i, 27 odrzuconych — przekroczyły limit
  1 200 000 zł (ceny od 1 299 000 zł do 2 990 000 zł, w tym znany duży pakiet
  Łomianki/Dąbrowa/Kiełpin Poduchowny/Warszawa Białołęka-Mehoffera — ponownie
  potrójnie wystawiona Mehoffera 133m2 pod ID 156201384/156201390/156201399 —
  oraz "Osiedle Słoneczna 27-29" ponownie przy 2 350 000 zł pod ID 682936,
  wciąż nigdy nie dodana), 1 dodany — Rajszew/Mazowiecka 109,3 m2 dokładnie na
  granicy limitu (1 200 000 zł, nie przekracza — dodany)
- adresowo: ok, 39 found, 2 nowe URL-e, oba pod limitem — dodane (ul.
  Modlińska, Skierdy/gmina Jabłonna, 1 100 000 zł; Izbica/gmina Serock,
  350 000 zł)
- gethome: ok, 0 found ("Nie znaleźliśmy ofert w podanych przez Ciebie
  kryteriach"), 0 new
- rynekpierwotny: ok, 1 found (ta sama inwestycja PK Development co
  poprzednio), 0 new
- oferty-net: error — "Claude Code is unable to fetch from www.oferty.net",
  0 found, 0 new

Liczba ofert odrzuconych z powodu limitu budżetu (>1 200 000 zł) per źródło:
nieruchomosci-online: 6, domiporta: 27.

Nowe ogłoszenia dodane do offers.json: 3 (2 adresowo, 1 domiporta).
Powiadomienie push: WYSŁANE (3 genuinie nowe ogłoszenia, żadne źródło nie było
bootstrapem).
offers.json: rozbudowany z 221 do 224 ofert.
index.html: zregenerowany w pełni z aktualnego offers.json, pogrupowany wg daty
first_seen, sekcja 2026-10-21 na górze z wyróżnieniem.

## 2026-10-22 (uruchomienie watchera)

Status per źródło:
- otodom: blocked — HTTP 403 Forbidden na stronie wyników, 0 found, 0 new
- nieruchomosci-online: ok, 41 found, 12 nowych URL-i, 3 dodane pod limitem
  (Legionowo 950 000 zł/85,56 m2/30 m2 ID 27061073 — ta sama cena/powierzchnia
  co dziś również na domiporta, zob. niżej; Aleja Legionów 899 000 zł/127 m2/
  25 m2 ID 27060645 — kolejna odsłona znanego, wielokrotnie powtarzającego się
  łańcucha duplikatów tego adresu; Kolejowa 899 900 zł/105,66 m2/30 m2
  ID 27060646 — też z dzisiejszym odpowiednikiem na domiporta), 9 odrzuconych
  — przekroczyły limit 1 200 000 zł (Legionowo/Projektowana 1 289 000 zł;
  znana powtarzająca się para duplikatów Kiełpin Poduchowny/Brzegowa ID
  26964356 + 25899131 po 1 235 000 zł; Jabłonna/Dereniowa 1 250 000 zł;
  Jabłonna 1 260 000 zł; Grudzie/Legionowo 1 250 000 zł; Łomianki Dolne/
  Kościelna Droga 1 350 000 zł; Chotomów 1 300 000 zł; Jabłonna 1 349 000 zł)
- olx: ok, 40 linków znalezionych, wszystkie to mirrory otodom.pl (0
  natywnych olx.pl) — pominięte, otodom nadal zablokowane, 0 new
- morizon: error — "Claude Code is unable to fetch from www.morizon.pl", 0
  found, 0 new
- domiporta: ok, 36 found, 28 nowych URL-i, 2 dodane pod limitem (Legionowo
  950 000 zł/85,56 m2/30 m2 ID 156973232 — identyczna cena/powierzchnia jak
  dzisiejsza oferta nieruchomosci-online ID 27061073, kolejny przypadek
  cross-source duplikatu tego samego dnia; Legionowo/Kolejowa 899 900 zł/
  105,66 m2/30 m2 ID 156973060 — identyczna cena/powierzchnia jak dzisiejsza
  oferta nieruchomosci-online ID 27060646), 26 odrzuconych — przekroczyły
  limit 1 200 000 zł (ceny od 1 300 000 zł do 2 990 000 zł, w tym znany duży
  pakiet Łomianki/Dąbrowa/Kiełpin Poduchowny/Warszawa Białołęka-Mehoffera —
  ponownie potrójnie wystawiona Mehoffera 133 m2 pod ID 156201384/156201390/
  156201399 — oraz "Osiedle Słoneczna 27-29" ponownie przy 2 350 000 zł pod
  ID 682936, wciąż nigdy nie dodana)
- adresowo: ok, 39 found, 0 nowych URL-i (wszystkie 39 już znane)
- gethome: ok, 0 found ("Nie znaleźliśmy ofert w podanych przez Ciebie
  kryteriach"), 0 new
- rynekpierwotny: ok, 1 found (ta sama inwestycja PK Development co
  poprzednio), 0 new
- oferty-net: error — "Unable to verify if domain www.oferty.net is safe to
  fetch" (network restriction na WebFetch), 0 found, 0 new

Liczba ofert odrzuconych z powodu limitu budżetu (>1 200 000 zł) per źródło:
nieruchomosci-online: 9, domiporta: 26.

Nowe ogłoszenia dodane do offers.json: 5 (3 nieruchomosci-online + 2
domiporta). Dwie z tych par to ten sam fizyczny dom wystawiony tego samego
dnia na dwóch różnych portalach (Legionowo 950 000 zł/85,56 m2 i Legionowo/
Kolejowa 899 900 zł/105,66 m2) — obie strony zachowane zgodnie z zasadą
jeden wiersz na URL.
Powiadomienie push: WYSŁANE (5 genuinie nowych ogłoszeń, żadne źródło nie było
bootstrapem).
offers.json: rozbudowany z 224 do 229 ofert.
index.html: zregenerowany w pełni z aktualnego offers.json, pogrupowany wg daty
first_seen, sekcja 2026-10-22 na górze z wyróżnieniem.

## Run 2026-10-26

- otodom: error — HTTP 403 Forbidden, 0 found, 0 new (nadal zablokowane)
- nieruchomosci-online: ok, 39 found, 4 nowe URL-e, 1 dodana pod limitem
  (Jabłonna, Aleja Kardynała Stefana Wyszyńskiego, 1 190 000 zł/155,70 m2/
  234 m2, ID 27067814), 3 odrzucone — przekroczyły limit (Legionowo/
  Projektowana 1 289 000 zł ID 26952822; Chotomów 1 300 000 zł ID 27007894;
  znana para duplikatów Kiełpin Poduchowny/Brzegowa — ID 26820802 przy
  1 225 000 zł)
- olx: ok, ~79 linków, większość mirrory otodom.pl (0 natywnych wśród
  znanych) ale 2 nowe natywne olx.pl linki, obie pod limitem i dodane
  (Legionowo, ul. Wardeńskiego, 1 030 000 zł/135 m2/200 m2, ID1cR6jq; dom
  drewniany nad jeziorem w Goreniu Dużym, 560 000 zł/90 m2/500 m2, ID1cXJx4
  — adres daleko poza powiatem legionowskim, ale zgodnie z zasadą
  broad-radius nie filtrujemy)
- morizon: error — "Claude Code is unable to fetch from www.morizon.pl", 0
  found, 0 new
- domiporta: ok, 36 found, 25 nowych URL-i, 1 dodana pod limitem (Legionowo,
  ul. Kolejowa, 899 900 zł/105,60 m2/25 m2, ID 156984905 — inny adres/ID niż
  znana wcześniejsza oferta Legionowo/Kolejowa z 10-18), 24 odrzucone —
  przekroczyły limit 1 200 000 zł (ceny od 1 299 000 zł do 2 990 000 zł, w
  tym znany duży pakiet Łomianki/Dąbrowa/Kiełpin Poduchowny/Warszawa
  Białołęka, ponownie potrójnie wystawiona Mehoffera 133 m2 pod ID
  156201384/156201390/156201399, oraz "Osiedle Słoneczna 27-29" ponownie
  przy 2 350 000 zł pod ID 682936, wciąż nigdy nie dodana)
- adresowo: ok, 39 found, 4 nowe URL-e, wszystkie 4 pod limitem i dodane
  (Marki, ul. Fabryczna, 1 061 000 zł/138 m2/298 m2; Słupno gmina Radzymin,
  al. Jana Pawła II, 1 199 000 zł/110,05 m2/418 m2 — tuż przy granicy
  limitu; Kobyłka, ul. Długa, 1 100 000 zł/93 m2/143 m2; Olszewnica Stara
  gmina Wieliszew, ul. Warszawska, 575 000 zł/56 m2/803 m2)
- gethome: ok, 0 found ("Nie znaleźliśmy ofert w podanych przez Ciebie
  kryteriach"), 0 new
- rynekpierwotny: ok, 1 found (ta sama inwestycja PK Development, nieaktywna),
  0 new
- oferty-net: error — "Claude Code is unable to fetch from www.oferty.net",
  0 found, 0 new

Liczba ofert odrzuconych z powodu limitu budżetu (>1 200 000 zł) per źródło:
nieruchomosci-online: 3, domiporta: 24.

Nowe ogłoszenia dodane do offers.json: 8 (1 nieruchomosci-online + 2 olx + 1
domiporta + 4 adresowo).
Powiadomienie push: WYSŁANE (8 genuinie nowych ogłoszeń, żadne źródło nie było
bootstrapem).
offers.json: rozbudowany z 229 do 237 ofert.
index.html: zregenerowany w pełni z aktualnego offers.json, pogrupowany wg daty
first_seen, sekcja 2026-10-26 na górze z wyróżnieniem.

## 2026-10-27 08:19 CET

- otodom: BLOCKED (HTTP 403, as usual)
- nieruchomosci-online: OK, found 40, 9 new, 3 under cap added, 6 over cap skipped
- olx: OK (search page loaded), 40 links found, 100% otodom.pl mirrors (0 native) — 0 fetchable, 0 new
- morizon: BLOCKED ("unable to fetch", as usual)
- domiporta: BLOCKED this run (HTTP 503 Service Unavailable on 2 retries — transient site outage, not the usual block)
- adresowo: OK, found 39, 1 new, 1 under cap added
- gethome: OK, 0 listings found (no offers matching criteria)
- rynekpierwotny: OK, unchanged (1 known inactive PK Development listing)
- oferty-net: BLOCKED ("unable to fetch", as usual)

Skipped for exceeding 1,200,000 PLN cap: nieruchomosci-online 6, adresowo 0.

Nowe oferty zgloszone w notyfikacji (4):
- Legionowo, legionowski (nol 27069989) - 950 000 zl - dom 85,56m2 / dzialka 30m2
- Kolejowa, Legionowo (nol 27069987) - 899 900 zl - dom 105,60m2 / dzialka 25m2
- Aleja Legionów, Legionowo (nol 27069992) - 899 000 zl - dom 127m2 / dzialka 25m2
- Jachranka, gmina Serock (adresowo p4q8w3) - 1 099 000 zl - dom 200m2 / dzialka 1470m2

## 2026-10-28 10:46 CET

- otodom: BLOCKED ("Unable to verify if domain www.otodom.pl is safe to fetch", as usual)
- nieruchomosci-online: OK, found 40, 3 new, 0 under cap (all 3 over cap: 1.215M-1.289M)
- olx: OK (search page loaded), 41 links found, 100% otodom.pl mirrors (0 native) — 0 fetchable, 0 new
- morizon: BLOCKED ("unable to fetch", as usual)
- domiporta: OK, found 36, 27 new, 0 under cap (all 27 over cap: 1.3M-2.99M, incl. recurring "Osiedle Słoneczna 27-29" at 2.35M, ID 682936, still never added)
- adresowo: OK, found 39, 0 new (all already known)
- gethome: OK, 0 listings found (no offers matching criteria)
- rynekpierwotny: OK, unchanged (1 known inactive PK Development listing)
- oferty-net: BLOCKED ("unable to fetch", as usual)

Skipped for exceeding 1,200,000 PLN cap: nieruchomosci-online 3, domiporta 27.

Nowe oferty zgloszone w notyfikacji: brak (0 nowych ponizej limitu).
Powiadomienie push: NIE WYSLANE (0 genuinie nowych ofert).
offers.json: bez zmian (241 ofert).
index.html: timestamp zaktualizowany, bez zmian w sekcjach danych.

## 2026-10-29 08:30 CET

- otodom: BLOCKED (HTTP 403, fully blocked as usual)
- nieruchomosci-online: OK — found 40, 5 new, 2 under cap added (over-cap skipped: 3)
- olx: OK (needed 1 retry after "computer went to sleep mid-response") — 79 links, 73 otodom.pl mirrors (blocked) + 6 olx.pl-native; both "new" native links (ID1cNPW5, ID12g9iE) were slug-drift of already-known IDs — 0 genuinely new
- morizon: BLOCKED ("unable to fetch from www.morizon.pl")
- domiporta: OK — found 36, 27 new, 2 under cap added (over-cap skipped: 25)
- adresowo: OK — found 39, 0 new (all already known)
- gethome: OK — 0 listings found (no matching offers on site)
- rynekpierwotny: OK — 1 listing found (known inactive PK Development listing), 0 new
- oferty-net: BLOCKED ("unable to fetch from www.oferty.net")

Nowe oferty dodane (4):
- Aleja Kardynała Stefana Wyszyńskiego, Jabłonna - 1199000 zl - dom 155.7m2 / dzialka 234m2 - https://jablonna.nieruchomosci-online.pl/dom,na-sprzedaz/27079277.html
- Gościnna, Stanisławów Drugi, Nieporęt - 1190000 zl - dom 125.93m2 / dzialka 430m2 - https://stanislawow-drugi.nieruchomosci-online.pl/dom,na-sprzedaz/27078768.html
- Brzegowa, Kiełpin - 1195000 zl - dom 155m2 / dzialka 1000m2 - https://www.domiporta.pl/nieruchomosci/sprzedam-dom-kielpin-brzegowa-155m2/156985380
- Różana, Kiełpin - 1049000 zl - dom 80.98m2 / dzialka 400m2 - https://www.domiporta.pl/nieruchomosci/sprzedam-dom-kielpin-rozana-81m2/156929397

Push notification: wysłano (4 nowe oferty).

## Watcher run 2026-11-02

Lokalny czas: 2026-11-02 (patrz znacznik czasu w commicie)

Status per źródło:
- otodom: blocked — HTTP 403 Forbidden na stronie wyników, 0 found, 0 new
- nieruchomosci-online: ok, 41 found (9 w głównych wynikach + 32 w bloku rekomendacji),
  9 nowych URL-i, 4 dodane (Jabłonna/1 Maja 27085247 1 200 000 zł — dokładnie na granicy
  limitu, zaliczone jako pod limitem; Jabłonna/1 Maja 27085201 1 150 000 zł; Jabłonna
  27084730 1 150 000 zł; Kiełpin/Krzyczkowskiego 27085340 930 000 zł), 5 odrzuconych —
  przekroczyły limit 1 200 000 zł (Łajski/Projektowana 1 289 000 zł, Kiełpin/Brzegowa
  26820802 1 225 000 zł — kolejna odsłona znanego duplikatu Kiełpin Poduchowny/Brzegowa,
  Jabłonna/Szkolna 26338532 1 270 000 zł, Jabłonna 26736135 1 270 000 zł, Legionowo/
  Grudzie 26735760 1 250 000 zł)
- olx: ok, 80 linków (40 w głównych wynikach + 40 w bloku szerszej odległości), tylko
  7 olx.pl-native, z czego 1 genuinie nowy i pod limitem — dodany (Warszawa Białołęka/
  Bukowska, "blizniak-75m", 1 150 000 zł); pozostałe 6 native to znane slug-drifty
  (ID1cNPW5 zyskał sufiks "-kanalizacja", ID12g9iE niezmienione), reszta linków to
  mirrory otodom.pl (zablokowane) — pominięte
- morizon: error — "Claude Code is unable to fetch from www.morizon.pl", 0 found, 0 new
- domiporta: ok, 36 found (23 odczytane dosłownie + 13 z podsumowania modelu), 25 nowych
  URL-i, wszystkie 25 odrzucone — przekroczyły limit 1 200 000 zł (ceny od 1 299 000 zł
  do 6 500 000 zł; w tym ponownie "Osiedle Słoneczna 27-29" 2 350 000 zł pod ID 682936,
  oraz nowa duża oferta mieszana dom+lokal usługowy w Łomiankach za 6 500 000 zł/760m2),
  0 dodanych
- adresowo: ok, 39 found, 0 nowych URL-i (wszystkie już znane)
- gethome: ok, 0 found ("Nie znaleźliśmy ofert w podanych przez Ciebie kryteriach"), 0 new
- rynekpierwotny: ok, 1 found (ta sama inwestycja PK Development co poprzednio, nadal
  oznaczona jako nieaktywna), 0 new
- oferty-net: error — "Claude Code is unable to fetch from www.oferty.net", 0 found, 0 new

Liczba ofert odrzuconych z powodu limitu budżetu (>1 200 000 zł) per źródło:
nieruchomosci-online: 5, domiporta: 25.

Nowe ogłoszenia dodane do offers.json: 5 (4 nieruchomosci-online, 1 olx).
Powiadomienie push: WYSŁANE (5 genuinie nowych ogłoszeń, żadne źródło nie było
bootstrapem).
offers.json: rozbudowany z 245 do 250 ofert.
index.html: zregenerowany w pełni z aktualnego offers.json, pogrupowany wg daty
first_seen, sekcja 2026-11-02 na górze z wyróżnieniem.

## Watcher run 2026-11-03

Lokalny czas: 2026-11-03 08:29 CET

Status per źródło:
- otodom: blocked — HTTP 403 Forbidden na stronie wyników, 0 found, 0 new
- nieruchomosci-online: ok, 33 found (9 w głównych wynikach + 24 w bloku rekomendacji),
  7 nowych URL-i, 3 dodane pod limitem (Jabłonna 27089238 1 190 000 zł/119m²/347m²,
  Jabłonna 27089240 1 190 000 zł/119m²/300m² — dwa bliźniacze lokale w tej samej
  inwestycji; Legionowo/Kozietulskiego 27097085 1 150 000 zł/150m²/196m²), 4 odrzucone
  — przekroczyły limit 1 200 000 zł (Łajski/Projektowana 26952822 1 289 000 zł,
  Legionowo/Kozietulskiego 27097086 1 300 000 zł — druga, droższa część tego samego
  bliźniaka co dodana 27097085, Kiełpin Poduchowny/Brzegowa 26892344 1 215 000 zł —
  kolejna odsłona znanego długoletniego duplikatu, Jabłonna/Szkolna 26338532
  1 270 000 zł)
- olx: ok, 40 linków, tylko 1 olx.pl-native (Warszawa Białołęka/Bukowska, "blizniak-75m",
  1 150 000 zł/75m²/400m²) — genuinie nowy i pod limitem, dodany; pozostałe 39 linków to
  mirrory otodom.pl (zablokowane) — pominięte
- morizon: blocked — "Claude Code is unable to fetch from www.morizon.pl"
- domiporta: ok, 36 found (24 odczytane dosłownie + 12 z podsumowania modelu), 26 nowych
  URL-i, wszystkie 26 odrzucone — przekroczyły limit 1 200 000 zł (ceny od 1 299 000 zł
  do 6 500 000 zł; w tym ponownie "Osiedle Słoneczna 27-29" 2 350 000 zł pod ID 682936 i
  ta sama duża oferta dom+lokal usługowy w Łomiankach za 6 500 000 zł/760m² znana z
  2026-11-02), 0 dodanych
- adresowo: ok, 39 found, 0 nowych URL-i (wszystkie już znane)
- gethome: ok, 0 found ("Nie znaleźliśmy ofert w podanych przez Ciebie kryteriach"), 0 new
- rynekpierwotny: ok, 1 found (ta sama inwestycja PK Development co poprzednio, nadal
  oznaczona jako nieaktywna), 0 new
- oferty-net: blocked — "Claude Code is unable to fetch from www.oferty.net"

Liczba ofert odrzuconych z powodu limitu budżetu (>1 200 000 zł) per źródło:
nieruchomosci-online: 4, domiporta: 26.

Nowe ogłoszenia dodane do offers.json (4):
- Jabłonna (27089238) - 1190000 zl - dom 119m2 / dzialka 347m2 - https://jablonna.nieruchomosci-online.pl/dom,na-sprzedaz/27089238.html
- Jabłonna (27089240) - 1190000 zl - dom 119m2 / dzialka 300m2 - https://jablonna.nieruchomosci-online.pl/dom,na-sprzedaz/27089240.html
- ul. Kozietulskiego, Legionowo - 1150000 zl - dom 150m2 / dzialka 196m2 - https://legionowo.nieruchomosci-online.pl/dom,na-sprzedaz/27097085.html
- ul. Bukowska, Warszawa Białołęka - 1150000 zl - dom 75m2 / dzialka 400m2 - https://www.olx.pl/d/oferta/blizniak-75m-garaz-w-bryle-dzialka-400m-taras-30m-blaszak-12m-CID3-ID1d3Bmz.html

Powiadomienie push: WYSŁANE (4 genuinie nowe ogłoszenia, żadne źródło nie było
bootstrapem).
offers.json: rozbudowany z 250 do 254 ofert.
index.html: zregenerowany w pełni z aktualnego offers.json, pogrupowany wg daty
first_seen, sekcja 2026-11-03 na górze z wyróżnieniem.

## 2026-11-05 (lokalny czas uruchomienia)

Status per źródło:
- otodom: blocked — HTTP 403 Forbidden na stronie wyników, 0 found, 0 new
- nieruchomosci-online: ok, 41 found (9 w głównych wynikach + 32 w bloku rekomendacji),
  11 nowych URL-i, 5 dodanych pod limitem (Kiełpin 27106742 870 000 zł/120m²/470m²,
  Legionowo 27106151 899 000 zł/127m²/25m² — kolejna odsłona znanego łańcucha duplikatów
  "Aleja Legionów", Legionowo 27106153 950 000 zł/85,56m²/30m² — kolejna odsłona znanego
  duplikatu, Legionowo 27106154 1 199 000 zł/142m²/341m² — kolejna odsłona znanego
  duplikatu 142m²/341m², Legionowo/Kolejowa 27106155 899 900 zł/105,66m²/30m²), 6
  odrzuconych — przekroczyły limit 1 200 000 zł (Chotomów 27007894 1 300 000 zł, Jabłonna
  26736135 1 270 000 zł, Jabłonna 27106477 1 260 000 zł, Legionowo/Projektowana 26952822
  1 289 000 zł, Legionowo/Kozietulskiego 27097086 1 350 000 zł — druższa druga część
  bliźniaka, Łomianki Dolne/Kościelna Droga 26567300 1 350 000 zł)
- olx: ok, 80 linków (40 w głównych wynikach + 40 w sekcji "większa odległość), tylko 2
  olx.pl-native, ale oba to znane warianty slug-drift już znanych ID (ID12g9iE i
  ID1cNPW5 z dopiskiem "-kanalizacja") — 0 genuinie nowych; pozostałe linki to mirrory
  otodom.pl (zablokowane) — pominięte
- morizon: blocked — "Claude Code is unable to fetch from www.morizon.pl"
- domiporta: ok, 36 found (25 odczytane dosłownie + 11 z podsumowania modelu), 26 nowych
  URL-i, wszystkie 26 odrzucone — przekroczyły limit 1 200 000 zł (ceny od 1 299 000 zł do
  6 500 000 zł; w tym ponownie "Osiedle Słoneczna 27-29" 2 350 000 zł pod ID 682936 i ta
  sama duża oferta dom+lokal usługowy w Łomiankach za 6 500 000 zł/760m² znana z
  2026-11-02/03), 0 dodanych — wyjątkowo duża partia dużych/drogich domów w Łomiankach i
  Łomiankach Dolnych (86-503m², głównie 1,3M-2,99M)
- adresowo: ok, 39 found, 1 nowy URL, pod limitem i dodany (Nowy Dwór Mazowiecki/Kolejowa,
  1 100 000 zł/270m²/760m² — poza powiatem legionowskim, typowe zasięg-szerszy-niż-filtr
  zachowanie tego źródła)
- gethome: ok, 0 found ("Nie znaleźliśmy ofert w podanych przez Ciebie kryteriach"), 0 new
- rynekpierwotny: ok, 1 found (ta sama inwestycja PK Development co poprzednio, nadal
  oznaczona jako nieaktywna), 0 new
- oferty-net: blocked — "Claude Code is unable to fetch from www.oferty.net"

Liczba ofert odrzuconych z powodu limitu budżetu (>1 200 000 zł) per źródło:
nieruchomosci-online: 6, domiporta: 26.

Nowe ogłoszenia dodane do offers.json (6):
- Kiełpin, Łomianki - 870000 zl - dom 120m2 / dzialka 470m2 - https://kielpin.nieruchomosci-online.pl/dom,na-sprzedaz/27106742.html
- Legionowo - 899000 zl - dom 127m2 / dzialka 25m2 - https://legionowo.nieruchomosci-online.pl/dom,na-sprzedaz/27106151.html
- Legionowo - 950000 zl - dom 85.56m2 / dzialka 30m2 - https://legionowo.nieruchomosci-online.pl/dom,na-sprzedaz/27106153.html
- Legionowo - 1199000 zl - dom 142m2 / dzialka 341m2 - https://legionowo.nieruchomosci-online.pl/dom,na-sprzedaz/27106154.html
- Kolejowa, Legionowo - 899900 zl - dom 105.66m2 / dzialka 30m2 - https://legionowo.nieruchomosci-online.pl/dom,na-sprzedaz/27106155.html
- ul. Kolejowa, Nowy Dwór Mazowiecki - 1100000 zl - dom 270m2 / dzialka 760m2 - https://adresowo.pl/o/dom-nowy-dwor-mazowiecki-ul-kolejowa-w9g5m9

Powiadomienie push: WYSŁANE (6 genuinie nowych ogłoszeń, żadne źródło nie było
bootstrapem).
offers.json: rozbudowany z 254 do 260 ofert.
index.html: zregenerowany w pełni z aktualnego offers.json, pogrupowany wg daty
first_seen, sekcja 2026-11-05 na górze z wyróżnieniem.

## 2026-11-06 08:06 CET

- otodom: blocked — HTTP 403 Forbidden
- nieruchomosci-online: ok, 41 found (9 w glownych wynikach + 32 w widgecie "Domy, ktore
  moga Cie zainteresowac"), 8 nowych URL-i, 1 pod limitem i dodany (Legionowo/Warszawska
  26638133, 1 180 000 zl/170m2/708m2), 7 odrzuconych — przekroczyly limit 1 200 000 zl
  (Chotomow 27007894 1 300 000 zl, Jablonna 27011392/27032975/27106477 po 1 260 000 zl,
  Kielpin Poduchowny/Brzegowa 26820802 1 225 000 zl — znany powtarzajacy sie duplikat,
  Legionowo/Projektowana 26952822 1 289 000 zl, Legionowo/Kozietulskiego 27097086
  1 350 000 zl — druzsza polowa bliznia znanej 27097085)
- olx: ok, 40 linkow, 39 to mirrory otodom.pl (zablokowane), 1 olx.pl-native
  (blizniak-75m, Warszawa Bialoleka/Bukowska, ID1d3Bmz) ale juz znany z 2026-11-03 —
  0 genuinie nowych
- morizon: blocked — "Claude Code is unable to fetch from www.morizon.pl"
- domiporta: ok, 36 found, 26 nowych URL-i, wszystkie 26 odrzucone — przekroczyly limit
  1 200 000 zl (ceny od 1 299 000 zl do 6 500 000 zl; w tym ponownie "Osiedle Sloneczna
  27-29" 2 350 000 zl pod ID 682936 i ta sama duza oferta dom+lokal uslugowy w Lomiankach
  za 6 500 000 zl/760m2 znana od 2026-11-02/03), 0 dodanych — kolejna duza partia
  drogich domow w Lomiankach/Lomiankach Dolnych (86-503m2, glownie 1,3M-2,99M)
- adresowo: ok, 39 found, 0 nowych URL-i (wszystkie juz znane)
- gethome: ok, 0 found ("Nie znalezlismy ofert w podanych przez Ciebie kryteriach"), 0 new
- rynekpierwotny: ok, 1 found (ta sama inwestycja PK Development, nadal nieaktywna), 0 new
- oferty-net: blocked — "Claude Code is unable to fetch from www.oferty.net"

Liczba ofert odrzuconych z powodu limitu budzetu (>1 200 000 zl) per zrodlo:
nieruchomosci-online: 7, domiporta: 26.

Nowe ogloszenia dodane do offers.json (1):
- Warszawska, Legionowo - 1180000 zl - dom 170m2 / dzialka 708m2 - https://legionowo.nieruchomosci-online.pl/dom,na-sprzedaz/26638133.html

Powiadomienie push: WYSLANE (1 genuinie nowe ogloszenie, zrodlo nie bylo bootstrapem).
offers.json: rozbudowany z 260 do 261 ofert.
index.html: zregenerowany w pelni z aktualnego offers.json, pogrupowany wg daty
first_seen, sekcja 2026-11-06 na górze z wyróżnieniem.

## 2026-11-08 (CET)

- otodom: blocked — HTTP 403 Forbidden
- nieruchomosci-online: ok, 40 found (9 w glownych wynikach + 31 w widgecie "Domy, ktore
  moga Cie zainteresowac"), 7 nowych URL-i. 1 (Kielpin/26892344) okazal sie martwym
  linkiem — strona 404 "Ups... chyba kto glodny zjadl te strone", mimo ze ten sam ID
  jest znany pod subdomena kielpin.* jako para-duplikat z 25899131; pominiety jako artefakt
  ekstrakcji, nie liczony do limitu. Pozostale 6 odrzucone — przekroczyly limit 1 200 000 zl
  (Legionowo/Projektowana 26952822 1 289 000 zl, Jablonna 27106477 1 260 000 zl,
  Kepa Kielpinska/surowy-otwarty 27037728 1 250 000 zl, Legionowo/Kozietulskiego 27097086
  1 350 000 zl, Jablonna 27011392 1 260 000 zl, Kielpin/Brzegowa 25899131 1 235 000 zl —
  znany powtarzajacy sie duplikat z 26964356/26892344), 0 dodanych
- olx: ok, 79 linkow, 61 to mirrory otodom.pl (zablokowane), 18 olx.pl-native, ale oba
  "nowe" linki (ID1cNPW5, ID12g9iE) to znany wczesniej slug-drift tych samych ID juz
  obecnych w offers.json — 0 genuinie nowych
- morizon: blocked — "Claude Code is unable to fetch from www.morizon.pl"
- domiporta: ok, 36 found, 26 nowych URL-i, wszystkie 26 odrzucone — przekroczyly limit
  1 200 000 zl (ceny od 1 299 000 zl do 6 500 000 zl; w tym ponownie "Osiedle Sloneczna
  27-29" 2 350 000 zl pod ID 682936, oraz nowy bardzo duzy obiekt dom+lokal uslugowy w
  Lomiankach za 6 500 000 zl/760m2 pod nowym ID 156989225), 0 dodanych — kolejna duza
  partia drogich domow w Lomiankach/Lomiankach Dolnych/Dabrowie (86-503m2, glownie
  1,3M-2,99M)
- adresowo: ok, 39 found, 2 nowe URL-e, oba pod limitem i dodane (Wieliszew/ul. Zabia
  699 500 zl/40m2/1550m2, Serock/Dosin 1 199 000 zl/92,14m2/533m2)
- gethome: ok, 0 found ("Nie znalezlismy ofert w podanych przez Ciebie kryteriach"), 0 new
- rynekpierwotny: ok, 1 found (ta sama inwestycja PK Development, nadal nieaktywna), 0 new
- oferty-net: blocked — "Unable to verify if domain www.oferty.net is safe to fetch"

Liczba ofert odrzuconych z powodu limitu budzetu (>1 200 000 zl) per zrodlo:
nieruchomosci-online: 6, domiporta: 26.

Nowe ogloszenia dodane do offers.json (2):
- ul. Zabia, Wieliszew - 699500 zl - dom 40m2 / dzialka 1550m2 - https://adresowo.pl/o/dom-wieliszew-ul-zabia-m0b9q5
- Dosin, gmina Serock - 1199000 zl - dom 92,14m2 / dzialka 533m2 - https://adresowo.pl/o/dom-serock-dosin-92-m2-u3b8h8

Powiadomienie push: WYSLANE (2 genuinie nowe ogloszenia, zrodlo nie bylo bootstrapem).
offers.json: rozbudowany z 261 do 263 ofert.
index.html: zregenerowany w pelni z aktualnego offers.json, pogrupowany wg daty
first_seen, sekcja 2026-11-08 na górze z wyróżnieniem.

## 2026-11-09 (CET)

- otodom: blocked — HTTP 403 Forbidden
- nieruchomosci-online: ok, 41 found (9 w glownych wynikach + 32 w widgecie "Domy, ktore
  moga Cie zainteresowac"), 6 nowych URL-i. 2 pod limitem i dodane (Kolejowa/Legionowo
  27111521 899 900 zl/105,66m2/30m2, Legionowo 27111520 899 000 zl/127m2/25m2 — kolejne
  ogniwo dlugotrwalego lancucha duplikatow 899k/127m2/25m2 znanego od tygodni). Pozostale
  4 odrzucone — przekroczyly limit (Projektowana/Mlodych Legionowo 26952822 1 289 000 zl,
  Jablonna 27106477 1 260 000 zl, Chotomow 27007894 1 300 000 zl, Kepa Kielpinska/Lomianki
  27037728 1 250 000 zl)
- olx: ok, 80 linkow (40 glowne + 40 w sekcji wiekszej odleglosci), tylko kilka
  olx.pl-native, wszystkie to znany slug-drift tych samych ID juz obecnych w offers.json
  (ID1d3Bmz, ID1bv0E1, ID1cR6jq, ID1cgem2, ID1cNPW5, ID1b7VKK, ID16wFPR, ID12g9iE) — 0
  genuinie nowych
- morizon: blocked — "Claude Code is unable to fetch from www.morizon.pl"
- domiporta: ok, 36 found, 24 zweryfikowane nowe URL-e, wszystkie 24 odrzucone —
  przekroczyly limit 1 200 000 zl (ceny od 1 299 000 zl do 2 990 000 zl, w tym duza
  partia drogich domow w Lomiankach/Lomiankach Dolnych/Dabrowie, Chotomowie, Kielpinie,
  Warszawie Bialolece i Legionowie, 110-503m2), 0 dodanych
- adresowo: ok, 39 found, 1 nowy URL, pod limitem i dodany (ul. Myszyniec, Arciechow,
  gmina Radzymin 1 199 000 zl/400m2/2800m2 — typowy przyklad szerokiego zasiegu
  geograficznego tego zrodla)
- gethome: ok, 0 found ("Nie znalezlismy ofert w podanych przez Ciebie kryteriach"), 0 new
- rynekpierwotny: ok, 1 found (ta sama inwestycja PK Development, nadal nieaktywna), 0 new
- oferty-net: blocked — "Claude Code is unable to fetch from www.oferty.net"

Liczba ofert odrzuconych z powodu limitu budzetu (>1 200 000 zl) per zrodlo:
nieruchomosci-online: 4, domiporta: 24.

Nowe ogloszenia dodane do offers.json (3):
- Kolejowa, Legionowo - 899900 zl - dom 105,66m2 / dzialka 30m2 - https://legionowo.nieruchomosci-online.pl/dom,na-sprzedaz/27111521.html
- Legionowo - 899000 zl - dom 127m2 / dzialka 25m2 - https://legionowo.nieruchomosci-online.pl/dom,na-sprzedaz/27111520.html
- ul. Myszyniec, Arciechow - 1199000 zl - dom 400m2 / dzialka 2800m2 - https://adresowo.pl/o/dom-radzymin-arciechow-ul-myszyniec-f3l2i7

Powiadomienie push: WYSLANE (3 genuinie nowe ogloszenia, zrodlo nie bylo bootstrapem).
offers.json: rozbudowany z 263 do 266 ofert.
index.html: zregenerowany w pelni z aktualnego offers.json, pogrupowany wg daty
first_seen, sekcja 2026-11-09 na gorze z wyroznieniem.

## 2026-11-10 (CET)

- otodom: blocked — HTTP 403 Forbidden
- nieruchomosci-online: ok, 41 found (9 w glownych wynikach + 32 w widgecie "Domy, ktore
  moga Cie zainteresowac"), 2 nowe URL-e, oba odrzucone — przekroczyly limit (Projektowana/
  Mlodych, Legionowo 26952822 1 289 000 zl/184,79m2/400m2; Jablonna 27106477 1 260 000 zl/
  120m2/335m2)
- olx: ok, 40 linkow, tylko 1 olx.pl-native (ID1d3Bmz) i juz znany z 2026-11-03 — 0 nowych
- morizon: blocked — "Claude Code is unable to fetch from www.morizon.pl"
- domiporta: ok, 36 found, 25 zweryfikowanych nowych URL-i, wszystkie 25 odrzucone —
  przekroczyly limit 1 200 000 zl (ceny od 1 299 000 zl do 6 500 000 zl, w tym duza partia
  drogich domow w Lomiankach/Lomiankach Dolnych/Dabrowie, Chotomowie, Kielpinie Poduchownym,
  Jozefowie, Warszawie Bialolece i Legionowie, w tym rekordowa oferta dom+lokal uslugowy
  760m2/6 500 000 zl oraz znana "Osiedle Sloneczna 27-29" 2 350 000 zl), 0 dodanych
- adresowo: ok, 39 found, 0 nowych URL-i (wszystkie juz znane)
- gethome: ok, 0 found ("Nie znalezlismy ofert w podanych przez Ciebie kryteriach"), 0 new
- rynekpierwotny: ok, 1 found (ta sama inwestycja PK Development, nadal nieaktywna), 0 new
- oferty-net: blocked — "Claude Code is unable to fetch from www.oferty.net"

Liczba ofert odrzuconych z powodu limitu budzetu (>1 200 000 zl) per zrodlo:
nieruchomosci-online: 2, domiporta: 25.

Nowe ogloszenia dodane do offers.json: brak (wszystkie zweryfikowane nowe URL-e przekroczyly limit cenowy).

Powiadomienie push: NIE WYSLANE (0 genuinie nowych ofert pod limitem).
offers.json: bez zmian w liczbie ofert (266).
index.html: zregenerowany w pelni z aktualnego offers.json (tylko timestamp "Ostatnia
aktualizacja" odswiezony), pogrupowany wg daty first_seen, sekcja 2026-11-09 nadal na
gorze z wyroznieniem (brak nowych dat).

## 2026-11-13 (CET)

- otodom: ok (duza zmiana — strona wyszukiwania ORAZ strony ofert dzialaja po raz
  pierwszy od dawna, poprzednio pelna blokada 403). Brak wpisu w offers.json dla tego
  zrodla = BOOTSTRAP. Znaleziono 271 wynikow na liscie (odczytano okolo 70 unikalnych
  URL-i z glownej strony wyszukiwania + z linkow-mirror widocznych na stronie olx).
  Wszystkie 70 pobrane i dodane (wszystkie pod limitem 1 200 000 zl — filtr cenowy
  otodom dziala poprawnie w przeciwienstwie do domiporty). Zgodnie z zasada bootstrapu:
  0 powiadomien dla tych wpisow.
- nieruchomosci-online: ok, 40 found (8 w glownych wynikach + 32 w widgecie
  "Domy, ktore moga Cie zainteresowac"), 1 nowy URL (Kielpin Poduchowny/Brzegowa,
  ID 25899131 — znany duplikat-partner), odrzucony — 1 235 000 zl przekracza limit.
  0 dodanych.
- olx: ok, 40 linkow, 39 to otodom.pl mirror-links (wszystkie identyczne z URL-ami
  juz zlapanymi w bootstrapie otodom — pominiete pod "olx" zeby nie duplikowac
  tego samego URL-a pod dwoma zrodlami), 1 olx.pl-native (ID1d3Bmz) juz znany z
  2026-11-03. 0 nowych dla olx.
- morizon: blocked — "Claude Code is unable to fetch from www.morizon.pl"
- domiporta: ok, 35 found, 25 zweryfikowanych nowych URL-i, 24 odrzucone — przekroczyly
  limit 1 200 000 zl (ceny od 1 250 000 zl do 6 500 000 zl, w tym znana "Osiedle
  Sloneczna 27-29" 2 350 000 zl i znana oferta dom+lokal uslugowy 760m2/6 500 000 zl),
  1 dodany pod limitem (Legionowo/Mazowiecka, 1 059 000 zl/157,2m2/40m2, ID 156545426 —
  to dokladny duplikat ceny/powierzchni istniejacej oferty otodom ID4C0cQ dodanej w tym
  samym biegu, zachowane obie zgodnie z zasada jeden-wiersz-na-URL).
- adresowo: ok, 39 found, 2 nowe URL-e, oba pod limitem i dodane (ul. Wolna, Warszawa
  Wawer, 1 180 000 zl/192m2/643m2; Stary Modlin, Nowy Dwor Mazowiecki, 997 000 zl/
  250m2/760m2).
- gethome: ok, 0 found ("Nie znalezlismy ofert w podanych przez Ciebie kryteriach"), 0 new
- rynekpierwotny: ok, 1 found (ta sama inwestycja PK Development, nadal nieaktywna), 0 new
- oferty-net: blocked — "Claude Code is unable to fetch from www.oferty.net"

Liczba ofert odrzuconych z powodu limitu budzetu (>1 200 000 zl) per zrodlo:
nieruchomosci-online: 1, domiporta: 24.

Nowe ogloszenia dodane do offers.json spoza bootstrapu (3):
- Legionowo, Mazowiecka - 1059000 zl - dom 157,2m2 / dzialka 40m2 - https://www.domiporta.pl/nieruchomosci/sprzedam-dom-legionowo-mazowiecka-157m2/156545426
- ul. Wolna, Warszawa Wawer - 1180000 zl - dom 192m2 / dzialka 643m2 - https://adresowo.pl/o/dom-warszawa-ul-wolna-m9l0k2
- Stary Modlin, Nowy Dwor Mazowiecki - 997000 zl - dom 250m2 / dzialka 760m2 - https://adresowo.pl/o/dom-nowy-dwor-mazowiecki-250-m2-q5d1e0

Dodatkowo bootstrap otodom: 70 ofert dodanych bez powiadomienia (pierwszy raz to
zrodlo jest sledzone w offers.json).

Powiadomienie push: WYSLANE (3 genuinie nowe ogloszenia spoza bootstrapu; bootstrap
otodom nie generuje powiadomienia zgodnie z zasada).
offers.json: rozbudowany z 266 do 339 ofert (70 bootstrap otodom + 3 nowe + 0 zmian w
pozostalych zrodlach).
index.html: zregenerowany w pelni z aktualnego offers.json, pogrupowany wg daty
first_seen, sekcja 2026-11-13 na gorze z wyroznieniem.

## 2026-11-14 (lokalny czas uruchomienia)

- otodom: ok, 35 found (pierwsza strona wynikow z 274 lacznie — tylko strona 1
  sprawdzona, bez paginacji), 14 nowych URL-i (programowo zweryfikowanych wobec
  offers.json), wszystkie 14 pod limitem 1 200 000 zl i dodane. Jeden dodatkowy URL
  z otodom.pl zlapany przez wyszukiwarke olx ("/pl/oferta/-ID4Bwj3") rowniez
  genuinie nowy i dodany pod kluczem otodom (Wola Aleksandra, Nieporet, 1 139 000 zl)
  — zgodnie z zasada z 2026-11-13, URL-e otodom.pl trafiaja pod "otodom", nie "olx".
- nieruchomosci-online: ok, 40 found (8 w glownych wynikach + 32 w widgecie "Domy,
  ktore moga Cie zainteresowac"), 8 nowych URL-i, wszystkie 8 odrzucone — przekroczyly
  limit (1 225 000 – 1 350 000 zl), w tym znany duplikat-partner Kielpin
  Poduchowny/Brzegowa (ID 25899131 i 26820802). 0 dodanych.
- olx: ok, 40 linkow, 39 to otodom.pl mirror-links — 38 z nich identyczne z URL-ami
  juz znanymi/zlapanymi pod "otodom" w tym biegu (pominiete pod "olx" zeby nie
  duplikowac URL-a pod dwoma zrodlami), 1 ("-ID4Bwj3") genuinie nowy i dodany pod
  "otodom" (patrz wyzej). 1 olx.pl-native (ID1d3Bmz) juz znany z 2026-11-03.
  0 nowych dla "olx".
- morizon: blocked — "Claude Code is unable to fetch from www.morizon.pl"
- domiporta: ok, 36 found, 26 zweryfikowanych nowych URL-i (programowo), wszystkie 26
  przekroczyly limit 1 200 000 zl (ceny od 1 250 000 zl do 6 500 000 zl, w tym znana
  "Osiedle Sloneczna 27-29" 2 350 000 zl i znana oferta dom+lokal uslugowy
  760m2/6 500 000 zl). Dwa URL-e z nieoficjalnej/niezweryfikowanej czesci raportu
  wyszukiwania (156947552, 156947551 — Lomianki/Brzezinskiego, ceny 899 999 zl i
  949 000 zl, pod limitem) okazaly sie juz byc w offers.json z wczesniejszych biegow —
  pobrane ponownie przez pomylke (powtorka znanego bledu z 2026-11-08), ale NIE
  dodane powtornie. 0 dodanych.
- adresowo: ok, 39 found, 0 nowych URL-i (wszystkie juz znane).
- gethome: ok, 0 found ("Nie znalezlismy ofert w podanych przez Ciebie kryteriach"), 0 new
- rynekpierwotny: ok, 1 found (ta sama inwestycja PK Development, nadal nieaktywna), 0 new
- oferty-net: blocked — "Claude Code is unable to fetch from www.oferty.net"

Liczba ofert odrzuconych z powodu limitu budzetu (>1 200 000 zl) per zrodlo:
nieruchomosci-online: 8, domiporta: 26.

Nowe ogloszenia dodane do offers.json (14, wszystkie otodom):
- Legionowo - 920000 zl - dom 118.43m2 / dzialka 470m2 - https://www.otodom.pl/pl/oferta/limitowana-oferta-ostatni-dostepny-lokal-z-ogrodkiem-ok-251m2-ID4CN9X
- ul. Czerwienna, Krubin, Wieliszew - 975000 zl - dom 170m2 / dzialka 620m2 - https://www.otodom.pl/pl/oferta/solidnie-wykonany-dom-170-m-dzialka-620-m-ID4DO7b
- Izabelin-Dziekanowek, Czosnow - 1129000 zl - dom 81.72m2 / dzialka 156.6m2 - https://www.otodom.pl/pl/oferta/kameralne-osiedle-kampino-park-z-prywatnym-lasem-ID4DBY8
- Modlinska 16E, Skierdy, Jablonna - 1100000 zl - dom 117.8m2 / dzialka 1200m2 - https://www.otodom.pl/pl/oferta/skierdy-dom-117-80-m-dzialka-ok-1200-m-przy-lesie-ID4DCsM
- ul. Marcelinska, Zeran, Bialoleka, Warszawa - 810000 zl - dom 156m2 / dzialka 679m2 - https://www.otodom.pl/pl/oferta/wolnostojacy-dom-w-bialolece-dom-156m3-bezposrednio-ID4CKu5
- ul. Polna, Skrzeszew, Wieliszew - 880000 zl - dom 100.95m2 / dzialka 658m2 - https://www.otodom.pl/pl/oferta/energooszczedne-apartamenty-polna-ID4DMw0
- Jablonna (Choszczowka) - 1110000 zl - dom 90m2 / dzialka 549m2 - https://www.otodom.pl/pl/oferta/komfortowy-dom-przy-lesie-choszczowka-ID4AB3p
- Sw. Wojciecha, Jablonna - 999000 zl - dom 163.89m2 / dzialka 213m2 - https://www.otodom.pl/pl/oferta/segment-6pokoi-164m-jablonna-bez-pcc-i-prowi-ID4CyiU
- ul. Koralowa, Trzciany, Jablonna - 850000 zl - dom 102.74m2 / dzialka 1313m2 - https://www.otodom.pl/pl/oferta/dom-pietrowy-w-trzcianach-ul-koralowa-bezposrednio-ID4Bk6q
- Krubin, Wieliszew - 800000 zl - dom 99.45m2 / dzialka 750m2 - https://www.otodom.pl/pl/oferta/dom-wolnostojacy-krubin-bezposrednio-ID4BfFQ
- ul. Mieczyslawa Mroza, Krubin, Wieliszew - 800000 zl - dom 99.45m2 / dzialka 750m2 - https://www.otodom.pl/pl/oferta/dom-wolnostojacy-krubin-bezposrednio-ID4BfGy
- ul. Koralowa, Trzciany, Jablonna - 850000 zl - dom 105.9m2 / dzialka 550m2 - https://www.otodom.pl/pl/oferta/domy-w-trzcianach-ul-koralowa-bezposrednio-ID4BfHd
- ul. Koralowa, Trzciany, Jablonna - 850000 zl - dom 105.9m2 / dzialka 550m2 - https://www.otodom.pl/pl/oferta/domy-w-trzcianach-ul-koralowa-bezposrednio-ID4BfI5
- Wola Aleksandra, Nieporet - 1139000 zl - dom 135m2 / dzialka 440m2 - https://www.otodom.pl/pl/oferta/-ID4Bwj3

Dodatkowa uwaga: jeden URL z otodom ("/hpr/pl/oferta/dom-4-pokoje-38-m2-winda-ID9P5llo",
wyglada jak zduplikowana karta oferty ID4CN9X pod innym ID) zwrocil HTTP 410 Gone —
pominiety bez dodania, bez liczenia do limitu i bez powiadomienia (martwy link).

Powiadomienie push: WYSLANE (14 nowych ogloszen, wszystkie z otodom).
offers.json: rozbudowany z 339 do 353 ofert (14 nowych, 0 zmian w pozostalych
zrodlach).
index.html: zregenerowany w pelni z aktualnego offers.json, pogrupowany wg daty
first_seen, sekcja 2026-11-14 na gorze z wyroznieniem.

## 2026-11-15 15:52 (lokalny czas uruchomienia)

- otodom: ok, tylko strona 1 wynikow (273 lacznie, bez paginacji), 37 linkow
  znalezionych, 13 nowych wobec offers.json — 12 dodanych pod limitem (799 000 -
  1 199 000 zl, w tym dwa lokale 5a/5b w tym samym budynku w Lomiankach,
  ID4AuDj/ID4AuE6, identyczny metraz/dzialka, rozne ceny — osobne wpisy, nowy
  wariant znanego wzorca "wiele lokali w jednym budynku"). Jeden URL
  ("/hpr/pl/oferta/dom-2-pokoje-78-m2-po-remoncie-ID9P5llr") zwrocil HTTP 410
  Gone — martwy link, pominiety bez dodania/liczenia/powiadomienia (ten sam
  wzorzec jak ID9P5llo z 11-14).
- nieruchomosci-online: ok, 39 found (8 glownych + 31 widget), 8 nowych URL-i,
  wszystkie 8 odrzucone — przekroczyly limit (1 215 000 – 1 350 000 zl), w tym
  znany duplikat Kielpin Poduchowny/Brzegowa (ID 26964356) oraz jego partner pod
  subdomena kielpin-poduchowny (ID 26892344). 0 dodanych.
- olx: ok, 40 linkow, 39 to otodom.pl mirror-links — wszystkie juz znane pod
  kluczem "otodom" (pominiete pod "olx" zeby nie duplikowac URL-a). 1
  olx.pl-native (ID1d3Bmz) juz znany z poprzednich biegow. 0 nowych dla "olx".
- morizon: blocked — "Claude Code is unable to fetch from www.morizon.pl"
- domiporta: ok, 36 found, 26 zweryfikowanych nowych URL-i (programowo),
  wszystkie 26 przekroczyly limit 1 200 000 zl (ceny 1 250 000 – 6 500 000 zl),
  w tym znana "Osiedle Sloneczna 27-29" (ID 682936, 2 350 000 zl) i znana oferta
  dom+lokal uslugowy 760m2/6 500 000 zl (ID 156989225). 0 dodanych.
- adresowo: ok, 39 found, 0 nowych URL-i (1 slug-drift: "ul-papieza-jana-pawla-ii-j3i7x9"
  vs znany "al-jana-pawla-ii-j3i7x9", ten sam kod sufiksu — nie liczony jako nowy).
- gethome: ok, 0 found ("Nie znalezlismy ofert w podanych przez Ciebie
  kryteriach"), 0 new
- rynekpierwotny: ok, 1 found (ta sama inwestycja PK Development, nadal
  nieaktywna), 0 new
- oferty-net: blocked — "Claude Code is unable to fetch from www.oferty.net"

Liczba ofert odrzuconych z powodu limitu budzetu (>1 200 000 zl) per zrodlo:
nieruchomosci-online: 8, domiporta: 26.

Nowe ogloszenia dodane do offers.json (12, wszystkie otodom):
- Legionowo - 1040000 zl - dom 141m2 / dzialka 800m2 - https://www.otodom.pl/pl/oferta/nowe-domy-parterowe-z-podwojnym-garazem-ID4zarI
- Szamocin, Bialoleka, Warszawa - 889000 zl - dom 97.29m2 / dzialka 203m2 - https://www.otodom.pl/pl/oferta/gotowe-domy-odbierz-klucze-ID4C0bw
- Czosnow - 849000 zl - dom 136m2 / dzialka 616m2 - https://www.otodom.pl/pl/oferta/komfortowy-dom-136m2-dzialka-617m2-garaz-klima-kominek-prawy-ID4Dp5w
- Lomianki (lokal 5b) - 1165000 zl - dom 105.76m2 / dzialka 384m2 - https://www.otodom.pl/pl/oferta/dom-lomianki-lokal-mieszkalny-5b-105-76-m2-ogrodek-384-m2-ID4AuE6
- Lomianki (lokal 5a) - 1155000 zl - dom 105.76m2 / dzialka 384m2 - https://www.otodom.pl/pl/oferta/dom-lomianki-lokal-mieszkalny-5a-105-76-m2-ogrodek-384-m2-ID4AuDj
- ul. Lesna, Lajski, Wieliszew - 1150000 zl - dom 205m2 / dzialka 800m2 - https://www.otodom.pl/pl/oferta/lajski-piekny-dom-ID4yeUQ
- Kielpin Poduchowny, Lomianki - 899000 zl - dom 124m2 / dzialka 232m2 - https://www.otodom.pl/pl/oferta/ostatni-wolny-lokal-ID4ql2J
- Kielpin, Lomianki - 799000 zl - dom 84m2 / dzialka 489m2 - https://www.otodom.pl/pl/oferta/duze-dzialki-okolo-490m2-atrakcyjna-cena-ID4APzr
- Warszawska, Debina, Czosnow - 837000 zl - dom 106m2 / dzialka 615m2 - https://www.otodom.pl/pl/oferta/gotowy-blizniak-4-pok-106-m2-dzialka-615-m2-ID4DYW1
- Bialoleka Dworska, Warszawa - 1199000 zl - dom 124m2 / dzialka 121m2 - https://www.otodom.pl/pl/oferta/w-cenie-panele-fot-5-6kw-mag-energii-10kwh-ladowarke-wallbox-ID4DjIX
- ul. gen. Lucjana Zeligowskiego, Chotomow, Jablonna - 930000 zl - dom 128.51m2 / dzialka 290m2 - https://www.otodom.pl/pl/oferta/atrakcyjne-domy-w-chotomowie-ID4zjSc
- Skierdy, Jablonna - 850000 zl - dom 112.4m2 / dzialka 1464m2 - https://www.otodom.pl/pl/oferta/skierdy-w-poblizu-ul-modlinskiej-bezposrednio-ID4zQAx

Powiadomienie push: WYSLANE (12 nowych ogloszen, wszystkie z otodom).
offers.json: rozbudowany z 353 do 365 ofert (12 nowych, 0 zmian w pozostalych
zrodlach).
index.html: zregenerowany w pelni z aktualnego offers.json, pogrupowany wg daty
first_seen, sekcja 2026-11-15 na gorze z wyroznieniem.

## 2026-11-16 09:26 CET

Status per zrodlo:
- otodom: ok, 37 found (page 1 z ~267), 4 nowe, 1 skip (410 Gone, znany ciag
  ID9P5ll*, dom 4 pokoje 75m2 ogrod), 0 przekroczylo limit, 3 dodane.
- nieruchomosci-online: ok, 40 found (8 main + 32 widget), 6 nowych, wszystkie
  6 przekroczyly limit 1 200 000 zl (1 225 000 - 1 350 000 zl), w tym znany
  duplikat Kielpin Poduchowny/Brzegowa (ID 26964356 + partner 26820802). 0
  dodanych.
- olx: ok, 39 unikalnych linkow, 38 to otodom.pl mirror-links — wszystkie juz
  znane pod kluczem "otodom" (pominiete pod "olx"). 2 olx.pl-native (ID1d3Bmz
  znany, ID1dhvYX nowy) — 1 nowy dodany.
- morizon: blocked — "Claude Code is unable to fetch from www.morizon.pl"
- domiporta: ok, 36 found, 25 nowych URL-i, wszystkie 25 przekroczyly limit
  1 200 000 zl (1 250 000 - 2 990 000 zl), w tym znana "Osiedle Sloneczna
  27-29" (ID 682936, 2 350 000 zl). 0 dodanych.
- adresowo: ok, 39 found, 1 slug-drift ("ul-papieza-jana-pawla-ii-j3i7x9" vs
  znany "al-jana-pawla-ii-j3i7x9" — nie liczony jako nowy), 2 genuinie nowe,
  0 przekroczylo limit, 2 dodane.
- gethome: ok, 0 found, 0 new
- rynekpierwotny: ok, 1 found (ta sama inwestycja PK Development, nadal
  nieaktywna), 0 new
- oferty-net: blocked — "Claude Code is unable to fetch from www.oferty.net"

Liczba ofert odrzuconych z powodu limitu budzetu (>1 200 000 zl) per zrodlo:
nieruchomosci-online: 6, domiporta: 25.

Nowe ogloszenia dodane do offers.json (6):
- ul. Topolowa, Legionowo - 1150000 zl - dom 167m2 / dzialka 1492m2 - https://www.otodom.pl/pl/oferta/sprzedam-bezposrednio-dzialke-z-domem-legionowo-topolowa-ID4Dtpw
- ul. Przyszlosc, Stanislawow Pierwszy, gmina Nieporet - 1097000 zl - dom 124.88m2 / dzialka 337.5m2 - https://www.otodom.pl/pl/oferta/ostatni-segment-blizniaczy-ID4rEbc
- Bialoleka Dworska, Warszawa Bialoleka - 1199000 zl - dom 126.3m2 / dzialka 2000m2 - https://www.otodom.pl/pl/oferta/dom-z-garazem-126m2-poddasze-60m2-blisko-pkp-super-cena-ID4Dgg2
- Legionowo, Mazowieckie - 1100000 zl - dom 100m2 / dzialka 50m2 - https://www.olx.pl/d/oferta/dom-blizniak-w-zabudowie-szeregowej-CID3-ID1dhvYX.html
- ul. Mazowiecka, Legionowo, powiat legionowski - 1 100 000 zl - dom 100m2 / dzialka 50m2 - https://adresowo.pl/o/dom-legionowo-ul-mazowiecka-u3f9c8
- ul. Tworcza, Warszawa Bialoleka - 1 130 000 zl - dom 60,44m2 / dzialka 174m2 - https://adresowo.pl/o/dom-warszawa-ul-tworcza-h2r9w9

Uwaga: olx (ID1dhvYX) i adresowo (u3f9c8) wygladaja na ten sam fizyczny dom
cross-posted — identyczny adres (ul. Mazowiecka, Legionowo), cena (1 100 000 zl)
i metraz (100m2/50m2) pod dwoma roznymi URL-ami. Oba wiersze zachowane zgodnie
z zasada jeden-obiekt-na-URL, spojne z wczesniejszymi przypadkami cross-source
duplikatow.

Powiadomienie push: WYSLANE (6 nowych ogloszen: 3 otodom, 1 olx, 2 adresowo).
offers.json: rozbudowany z 365 do 371 ofert (6 nowych).
index.html: zregenerowany w pelni z aktualnego offers.json, pogrupowany wg daty
first_seen, sekcja 2026-11-16 na gorze z wyroznieniem.

## 2026-11-17 09:10 CET

Status per zrodlo:
- otodom: ok, 37 found (page 1 z ~262-267) + 1 dodatkowy link /hpr/pl/oferta/
  (ID9P5llv, znany ciag dead-linkow) znaleziony przez olx-mirror, ktory okazal
  sie 410 Gone — pominiety bez liczenia jako przekroczenie limitu. Pozostale
  37 nowych, 0 przekroczylo limit 1 200 000 zl (4 trafily rowno w 1 200 000 zl
  — graniczna wartosc liczona jako NIE przekraczajaca limitu, zgodnie z zasada
  inclusive), 37 dodanych.
- nieruchomosci-online: ok, 8 found (tylko glowna lista wynikow, bez widgetu
  polecanych), 0 nowych (wszystkie 8 juz znane).
- olx: ok, 80 unikalnych linkow, 72 to otodom.pl mirror-links — scalone z
  haulem otodom (1 z nich byl genuinie nowy, policzony pod kluczem "otodom":
  patrz wyzej). 8 olx.pl-native: 2 to znane slug-drift warianty istniejacych
  ID (ID12g9iE, ID1aequt — ta sama koncowka ID, inny opisowy slug), 1 nowy
  (ID1dh4Be) — dodany pod cap.
- morizon: blocked — "Claude Code is unable to fetch from www.morizon.pl"
- domiporta: ok, 36 found (strona 1 z ~140), 26 nowych URL-i, wszystkie 26
  przekroczyly limit 1 200 000 zl (1 250 000 - 6 500 000 zl), w tym znana
  "Osiedle Sloneczna 27-29" (ID 682936, 2 350 000 zl). 0 dodanych. Potwierdzony
  ponownie bug domiporta: automatyczne podsumowanie strony prawie zawsze
  zglasza dzialka_m2 jako "-", mimo ze surowa strona ma wartosc w sekcji
  "Powierzchnia dzialki" — wartosci wziete z surowej strony, nie z
  podsumowania.
- adresowo: ok, 39 found, 1 genuinie nowy i pod cap (Slupno/gmina Radzymin,
  ul. Papieza Jana Pawla II, 1 199 000 zl/110,05m2) — dodany.
- gethome: ok, 0 found, 0 new
- rynekpierwotny: ok, 1 found (ta sama inwestycja PK Development, nadal
  nieaktywna), 0 new
- oferty-net: blocked — "Claude Code is unable to fetch from www.oferty.net"

Liczba ofert odrzuconych z powodu limitu budzetu (>1 200 000 zl) per zrodlo:
otodom: 0, domiporta: 26.

Nowe ogloszenia dodane do offers.json (39): 37 otodom + 1 olx + 1 adresowo.
Push wysle tylko skrocony komunikat (39 nowych to zbyt duzo na pelna liste w
jednym powiadomieniu) — pelna lista w index.html.

Powiadomienie push: WYSLANE (39 nowych ogloszen: 37 otodom, 1 olx, 1 adresowo).
offers.json: rozbudowany z 371 do 410 ofert (39 nowych).
index.html: zregenerowany w pelni z aktualnego offers.json, pogrupowany wg daty
first_seen, sekcja 2026-11-17 na gorze z wyroznieniem.

## 2026-11-18 08:15 CET

Przed uruchomieniem znaleziono niezacommitowane zmiany z poprzedniej sesji
(podniesienie limitu budzetu z 1 200 000 do 1 500 000 zl w sources.json,
nowa mapa/filtr/statystyki: map.js, filter.js, stats.js, map_snippet.html,
vendor/leaflet, geocode.py, check_inactive.py, README) - scommitowane
osobno przed dzisiejszym przebiegiem (commit 5e24e30). Przy tej okazji
offers.json zostal zdeduplikowany (408 unikalnych ofert z 410 wpisow -
2 duplikaty URL w olx i domiporta usuniete, zachowany wpis z najwczesniejsza
data first_seen, zgodnie z zasada jeden-URL-na-wpis).

Status per zrodlo (nowy limit budzetu: 1 500 000 zl):
- otodom: ok, 71 znalezionych linkow (po scaleniu wlasnej listy wynikow z
  otodom.pl mirror-linkami z olx), 37 nowych, 1 dead link (410 Gone,
  /hpr/pl/oferta/.../ID9P5llz, znany ciag dead-linkow). Z pozostalych 36:
  **0 przekroczylo limit 1 500 000 zl** (2 trafily rowno w 1 500 000 zl -
  graniczna wartosc liczona jako NIE przekraczajaca limitu). 36 dodanych.
- nieruchomosci-online: ok, 40 znalezionych (glowna lista, bez widgetu),
  14 nowych, 3 przekroczyly limit (1 550 000 - 1 650 000 zl). 11 dodanych,
  w tym nareszcie dodany dlugo-sledzony duplikat ID 25899131
  (Brzegowa/Kielpin Poduchowny) - wczesniej zawsze odrzucany pod starym
  limitem 1 200 000 zl, teraz pod nowym limitem 1 500 000 zl przeszedl
  (1 235 000 zl).
- olx: ok, 39 unikalnych linkow, 37 to otodom.pl mirror-links (scalone z
  haulem otodom), 2 olx.pl-native, oba juz znane. 0 nowych pod kluczem olx.
- morizon: blocked - "Claude Code is unable to fetch from www.morizon.pl"
- domiporta: ok, 36 znalezionych (strona 1), 27 nowych URL-i - z czego 1
  (156929397, Kielpin/Rozana) okazal sie bledna duplikacja (byl juz w
  offers.json pod identycznym URL-em, pominiety bez dodawania). Z
  pozostalych 26: 18 przekroczylo nowy limit 1 500 000 zl (1 540 000 -
  6 500 000 zl), w tym znana "Osiedle Sloneczna 27-29" (ID 682936,
  2 350 000 zl, wciaz nigdy nie dodana). 8 dodanych (1 300 000 - 1 500 000
  zl, w tym jeden trafil rowno w 1 500 000 zl graniczna wartosc).
- adresowo: ok, 39 znalezionych, 28 nowych, **0 przekroczylo limit** -
  wszystkie 28 dodane (630 000 - 1 479 000 zl). Najlepszy haul adresowo od
  tygodni.
- gethome: ok, 1 znaleziony, 1 nowy, pod limitem (1 255 000 zl) - dodany.
- rynekpierwotny: ok, 1 znaleziony (ta sama inwestycja PK Development,
  nadal nieaktywna), 0 nowych.
- oferty-net: blocked - "Claude Code is unable to fetch from www.oferty.net"

Zauwazone cross-source/wewnetrzne duplikaty (oba wiersze zachowane, zgodnie
z zasada jeden-URL-na-wpis):
- otodom ID4DPtM i ID4E1pV: identyczny adres/cena/metraz (ul. Mochtynska,
  Kobialka, Bialoleka, 1 490 000 zl/171.67m2/1226m2) pod dwoma roznymi
  URL-ami otodom.
- otodom ID4Dlzq i domiporta 156943809: identyczny adres/cena/metraz
  (Koscielna Droga 84A, Lomianki Dolne, 1 300 000 zl/134.94m2/506m2).
- nieruchomosci-online 26750868 i otodom ID4BzLy: identyczny adres/cena/
  metraz (Kielpin Poduchowny/Wisniowa, 1 499 000 zl/145m2/411m2).
- adresowo "dom-jablonna-ul-bliska-d6i6f6" i otodom "-ID4DUVi": identyczny
  adres/cena/metraz (ul. Bliska, Jablonna, 1 299 999 zl/130m2/500m2).

Nietypowa wartosc: otodom "promocja-segment-2-mp-ID4DhQb" mial dzialka_m2
podana jako "1" (nonsensowna wartosc dla domu 160m2) - zapisana jako "-"
zgodnie z wczesniejszym precedensem dla podobnych przypadkow.

Liczba ofert odrzuconych z powodu limitu budzetu (>1 500 000 zl) per
zrodlo: otodom: 0, nieruchomosci-online: 3, domiporta: 18, adresowo: 0.

Nowe ogloszenia dodane do offers.json (84): 36 otodom + 11
nieruchomosci-online + 8 domiporta + 28 adresowo + 1 gethome.

Powiadomienie push: WYSLANE (84 nowych ogloszen - skrocony komunikat,
pelna lista w index.html).
offers.json: rozbudowany z 408 do 492 ofert (84 nowych).
geocode.py: ok, dogeokodowano nowe adresy (cache 346 wpisow).
check_inactive.py: checked 492: newly inactive 2, reactivated 0, unknown 2,
inactive total 56.
index.html: zregenerowany w pelni z aktualnego offers.json, pogrupowany wg
daty first_seen (48 sekcji), sekcja 2026-11-18 na gorze z wyroznieniem.

## Run 2026-11-19 18:27 CET

Status per zrodlo:
- otodom: ok, znaleziono 37, nowych 21 (1 nieudany: HTTP 410 Gone dla
  ID9P5llD - trwale, pominiety), 20 dodanych (0 ponad limit budzetu).
  Niespodzianka: otodom fetchowal sie bez problemu zarowno strona wynikow
  jak i strony szczegolowe - wczesniej (wg pamieci) bylo to zrodlo trwale
  zablokowane (HTTP 403). Warto sprawdzac co run, czy blokada nie wrocila.
- nieruchomosci-online: ok, znaleziono 40 (15 w wynikach + 25 w bloku
  polecanych), nowych 9, 1 ponad limit (Mireckiego/Legionowo, 1 550 000 zl),
  8 dodanych.
- olx: ok, znaleziono 41 linkow (39 mirror otodom.pl + 2 olx.pl-native),
  1 nowy natywny link, pod limitem, dodany.
- morizon: zablokowane - "unable to fetch from www.morizon.pl" (jak zawsze).
- domiporta: ok, znaleziono 36, nowych 18, wszystkie 18 ponad limit budzetu
  (1 540 000 - 6 500 000 zl, w tym powracajaca oferta "Osiedle Sloneczna
  27-29" ID 682936 nadal 2 350 000 zl) - 0 dodanych.
- adresowo: ok, znaleziono 39, 1 nowy (Stanislawow Drugi/ul. Goscinna,
  inny kod sufiksu "v2w6o5" niz juz znany "y9s4n4" pod tym samym adresem -
  potraktowany jako odrebne ogloszenie, nie drift slugu), pod limitem,
  dodany.
- gethome: ok, znaleziono 1 (juz znany).
- rynekpierwotny: ok, znaleziono 1 (juz znany, nieaktywna inwestycja PK
  Development).
- oferty-net: zablokowane - "unable to fetch from www.oferty.net".

Liczba ofert odrzuconych z powodu limitu budzetu (>1 500 000 zl) per
zrodlo: otodom: 0, nieruchomosci-online: 1, olx: 0, domiporta: 18,
adresowo: 0.

Nowe ogloszenia dodane do offers.json (30): 20 otodom + 8
nieruchomosci-online + 1 olx + 1 adresowo.

Powiadomienie push: WYSLANE (30 nowych ogloszen - skrocony komunikat,
pelna lista w index.html).
offers.json: rozbudowany z 492 do 522 ofert (30 nowych), brak duplikatow
URL zweryfikowany.
geocode.py: ok, dogeokodowano 13 nowych adresow (cache 359 wpisow).
check_inactive.py: checked 522: newly inactive 5, reactivated 1, unknown 2,
inactive total 60.
index.html: zregenerowany w pelni z aktualnego offers.json, pogrupowany wg
daty first_seen (49 sekcji), sekcja 2026-11-19 na gorze z wyroznieniem.

## Run 2026-11-20 09:01 CET

Status per zrodlo:
- otodom: ok, znaleziono 37, nowych 8 (1 nieudany: HTTP 410 Gone dla
  oferty pod /hpr/ ID9P5llF - pominiety), 7 dodanych (0 ponad limit
  budzetu). Niespodzianka: otodom fetchowal sie bez problemu zarowno
  strona wynikow jak i strony szczegolowe - wczesniej (wg pamieci) bylo
  to zrodlo trwale zablokowane (HTTP 403). Warto sprawdzac co run, czy
  blokada nie wrocila.
- nieruchomosci-online: ok, znaleziono 41, nowych 3, wszystkie 3 ponad
  limit budzetu (Mireckiego/Legionowo 1 550 000 zl, Trzciany/gm.
  Jablonna 1 599 900 zl, Kielpin/Lomianki 1 549 000 zl) - 0 dodanych.
- olx: ok, znaleziono 40 linkow (39 mirror otodom.pl + 1 olx.pl-native),
  natywny link juz znany (identyczny slug i ID), 0 nowych.
- morizon: zablokowane - "unable to fetch from www.morizon.pl" (jak
  zawsze).
- domiporta: ok, znaleziono 36, nowych 18, wszystkie 18 ponad limit
  budzetu (1 540 000 - 6 500 000 zl, w tym powracajaca oferta "Osiedle
  Sloneczna 27-29" ID 682936 nadal 2 350 000 zl) - 0 dodanych.
- adresowo: ok, znaleziono 39, 0 nowych (wszystkie juz znane).
- gethome: ok, znaleziono 1 (juz znany).
- rynekpierwotny: ok, znaleziono 1 (juz znany, nieaktywna inwestycja PK
  Development).
- oferty-net: zablokowane - "unable to fetch from www.oferty.net".

Liczba ofert odrzuconych z powodu limitu budzetu (>1 500 000 zl) per
zrodlo: otodom: 0, nieruchomosci-online: 3, olx: 0, domiporta: 18,
adresowo: 0.

Nowe ogloszenia dodane do offers.json (7): 7 otodom.

Powiadomienie push: WYSLANE (7 nowych ogloszen otodom).
offers.json: rozbudowany z 522 do 529 ofert (7 nowych), brak duplikatow
URL zweryfikowany.
geocode.py: ok, dogeokodowano 5 nowych adresow (cache 364 wpisy).
check_inactive.py: checked 529: newly inactive 0, reactivated 0, unknown 2,
inactive total 60.
index.html: zregenerowany w pelni z aktualnego offers.json, pogrupowany wg
daty first_seen (50 sekcji), sekcja 2026-11-20 na gorze z wyroznieniem.

## Run 2026-11-21 11:28 CET

Wazne odkrycie tego przebiegu: linki-mirrory otodom.pl znajdowane na
stronie wynikow olx (format "https://www.otodom.pl/oferta/...", bez
segmentu "/pl/") zwracaly HTTP 404 przy bezposrednim fetchu, mimo ze ten
sam listing pod poprawnym URL-em "https://www.otodom.pl/pl/oferta/..."
byl zywy. Po poprawieniu prefiksu (wstawieniu "/pl/") wszystkie 29
przetestowane URL-e odzyskaly HTTP 200. Dodatkowo az 25 z "nowych"
kandydatow otodom okazalo sie po normalizacji identyczne z juz znanymi
wpisami w offers.json (sam dedup-skrypt to wylapal i pominal) - czyli
mirror-linki z olx czesto po prostu duplikuja juz znane oferty otodom pod
inna forma URL-a. Warto to zapamietac na przyszlosc: zawsze normalizowac
otodom.pl/oferta/... do otodom.pl/pl/oferta/... przed sprawdzaniem czy to
nowy listing.

Status per zrodlo:
- otodom: ok (wlasna lista wynikow + mirror-linki z olx, po normalizacji
  prefiksu "/pl/"), 66 kandydatow po scaleniu i deduplikacji w ramach
  batcha, 47 nowych string-wise, z czego 25 po normalizacji URL-a okazalo
  sie duplikatami juz znanych wpisow, 1 trwale martwy (HTTP 410,
  /hpr/pl/oferta/.../ID9P5llJ, znany ciag dead-linkow pod /hpr/) - 21
  wstepnie nowych. Po dodaniu wykryto jeszcze 2 przypadki slug-driftu pod
  tym samym ID otodom co juz znany wpis (ID4DAoW: nowy slug
  "...-olszewnica-chotomow-ID4DAoW" 1 020 000 zl to ten sam listing co
  znany od 2026-11-17 "...-premium-...-olszewnica-stara-ID4DAoW" 1 070 000
  zl, cena spadla; ID4CREw: nowy slug "skrajny-segment-..." 1 299 000 zl
  to ten sam listing co znany od 2026-11-18 "rezerwacja-..." 1 299 000 zl)
  - oba usuniete z powrotem jako nie-nowe, zgodnie z ustalonym
  postepowaniem dla slug-driftu (ten sam ID serwisu, inny opisowy slug =
  ten sam listing, nie liczy sie jako nowy). 19 faktycznie dodanych. 0
  przekroczylo limit 1 500 000 zl (w tym 2 trafily rowno w 1 500 000 zl -
  graniczna wartosc liczona jako NIE przekraczajaca limitu).
- nieruchomosci-online: ok, znaleziono 15 (sama lista wynikow, waska -
  bez bloku polecanych), 0 nowych (wszystkie juz znane).
- olx: ok, znaleziono 40 linkow na stronie wynikow (39 mirror otodom.pl +
  1 olx.pl-native), natywny link juz znany (identyczny URL), 0 nowych pod
  kluczem olx - mirror-linki scalone z haulem otodom jak wyzej.
- morizon: zablokowane - "unable to fetch from www.morizon.pl" (jak
  zawsze).
- domiporta: ok, znaleziono 36 (strona 1), 19 nowych URL-i, z czego 17
  przekroczylo limit 1 500 000 zl (1 540 000 - 6 500 000 zl, w tym znana
  "Osiedle Sloneczna 27-29" ID 682936 nadal 2 350 000 zl, wciaz nigdy nie
  dodana) - 2 dodane (Legionowo/Langiewicza 999 000 zl/131m2/450m2 -
  okazal sie juz znany przy normalizacji i pominiety az do koncowego
  dedup-sprawdzenia; Jozefow/Struzanska 1 280 000 zl/145m2/240m2 -
  faktycznie nowy, dodany).
- adresowo: ok, znaleziono 39, 0 nowych (wszystkie juz znane).
- gethome: ok, znaleziono 1 (juz znany, Jablonna kameralna inwestycja).
- rynekpierwotny: zablokowane - HTTP 403 na pierwszej probie i na
  powtorce (dotychczas to zrodlo zawsze sie fetchowalo, choc czesto z
  pusta/1-wpisowa lista wynikow - pierwszy raz 403, warto sprawdzic
  ponownie w kolejnym przebiegu).
- oferty-net: zablokowane - "unable to fetch from www.oferty.net" (jak
  zawsze).

Liczba ofert odrzuconych z powodu limitu budzetu (>1 500 000 zl) per
zrodlo: otodom: 0, domiporta: 17.

Nowe ogloszenia dodane do offers.json (20): 19 otodom + 1 domiporta.

Powiadomienie push: WYSLANE (20 nowych ogloszen - skrocony komunikat z 2
najtanszymi, pelna lista w index.html).
offers.json: rozbudowany z 529 do 549 ofert (20 nowych), brak duplikatow
URL zweryfikowany skryptem.
geocode.py: ok, dogeokodowano 12 nowych adresow (cache 376 wpisow).
check_inactive.py: pierwsza proba przekroczyla 600s limitu w tle i
zostala zabita bez zapisania wynikow (zero postepu widoczne w logu -
offers.json nie zostal zmieniony przez te probe); powtorzona z limitem
1200s zakonczyla sie powodzeniem: checked 551: newly inactive 2
(olx HTTP 410, otodom HTTP 410 "z-2025-r-wykonczony-energooszczedny-dom-
tuz-przy-warszawie-ID4DDyg"), reactivated 1 (otodom
"nowoczesny-dom-premium-z-duza-dzialka-i-rekuperacja-olszewnica-stara-
ID4DAoW" wrocil do stanu aktywnego), unknown 2, inactive total 61.
index.html: zregenerowany w pelni z aktualnego offers.json, pogrupowany wg
daty first_seen (51 sekcji), sekcja 2026-11-21 na gorze z wyroznieniem.

## Run 2026-11-22 12:30 CET

Status per zrodlo:
- otodom: ok, znaleziono 76 kandydatow (37 na wlasnej stronie wynikow +
  39 mirror-linkow otodom.pl z olx), po normalizacji prefiksu "/pl/" i
  deduplikacji 73 unikalnych, z czego 14 nowych string-wise. Po
  sprawdzeniu sufiksu ID wzgledem wszystkich znanych otodom URL-i
  wykryto 3 przypadki slug-driftu pod tym samym ID (ID4CVer, ID4CREw,
  ID4E4lJ - kazdy to juz znany wpis pod innym opisowym slugiem) - usuniete
  jako nie-nowe. 11 faktycznie nowych: 1 martwy (HTTP 410,
  /hpr/pl/oferta/.../ID9P5llM, znany ciag dead-linkow pod /hpr/), 10
  pobranych i dodanych, wszystkie pod limitem 1 500 000 zl (990 000 -
  1 499 000 zl).
- nieruchomosci-online: ok, znaleziono 41 (15 w glownej liscie wynikow +
  26 w bloku "Domy, ktore moga Cie zainteresowac"), 4 nowe URL-e, **wszystkie
  4 ponad limit** (1 550 000 - 1 650 000 zl) - 0 dodanych.
- olx: ok, znaleziono 40 linkow na stronie wynikow (39 mirror otodom.pl +
  1 olx.pl-native), natywny link juz znany (identyczny URL) - 0 nowych
  pod kluczem olx, mirror-linki scalone z haulem otodom jak wyzej.
- morizon: zablokowane - "unable to fetch from www.morizon.pl" (jak
  zawsze).
- domiporta: ok, znaleziono 36 (strona 1), 18 nowych URL-i, **wszystkie 18
  ponad limit** 1 500 000 zl (1 540 000 - 6 500 000 zl, w tym znana
  "Osiedle Sloneczna 27-29" ID 682936 nadal 2 350 000 zl, wciaz nigdy nie
  dodana) - 0 dodanych. Potwierdzono ponownie, ze auto-podsumowanie
  domiporty czesto blednie podaje "-" dla powierzchni dzialki, mimo ze
  surowa strona ma pole "POWIERZCHNIA DZIALKI" - przy kazdym z 18
  fetchy odczytano wartosc z surowego tekstu strony.
- adresowo: ok, znaleziono 39, 0 nowych (wszystkie juz znane).
- gethome: ok, znaleziono 1 (juz znany, Jablonna kameralna inwestycja).
- rynekpierwotny: zablokowane - HTTP 403 na pierwszej probie (drugi raz
  pod rzad po 2026-11-21, ponownie bez powtorki w tym przebiegu - warto
  sprawdzic jeszcze raz w kolejnym, ale zaczyna wygladac na trwalszy
  blok, nie jednorazowy przypadek).
- oferty-net: zablokowane - "unable to fetch from www.oferty.net" (jak
  zawsze).

Liczba ofert odrzuconych z powodu limitu budzetu (>1 500 000 zl) per
zrodlo: otodom: 0, nieruchomosci-online: 4, domiporta: 18.

Nowe ogloszenia dodane do offers.json (10): 10 otodom.

Powiadomienie push: WYSLANE (10 nowych ogloszen - skrocony komunikat z
2 najtanszymi, pelna lista w index.html).
offers.json: rozbudowany z 549 do 559 ofert (10 nowych), brak duplikatow
URL zweryfikowany skryptem (wh.py).
geocode.py: ok, dogeokodowano 10 nowych adresow (1 z nich czasowy timeout
SSL na pierwszej probie, udany na powtorce) - cache 382 wpisy.
check_inactive.py: ok, checked 559: newly inactive 1 (otodom HTTP 404
"nowoczesny-dom-98-m-dzialka-550-m-kameralna-lokalizacja-ID4E3Ub"),
reactivated 0, unknown 2, inactive total 62.
index.html: zregenerowany w pelni z aktualnego offers.json (teraz przez
nowy skrypt generate_index.py), pogrupowany wg daty first_seen (52
sekcje), sekcja 2026-11-22 na gorze z wyroznieniem.

## Run 2026-11-23 08:05 CET

Status per zrodlo:
- otodom: ok, znaleziono 76 kandydatow (37 na wlasnej stronie wynikow +
  39 mirror-linkow otodom.pl z olx), po normalizacji prefiksu "/pl/" i
  deduplikacji 73 unikalnych. Po sprawdzeniu sufiksu ID wzgledem
  wszystkich znanych otodom URL-i wykryto 3 przypadki slug-driftu pod
  tym samym ID (ID4CREw x2, ID4E4lJ, ID4CVer - juz znane wpisy pod
  innymi opisowymi slugami) - usuniete jako nie-nowe. 5 faktycznie
  nowych: 1 martwy (HTTP 410, /hpr/pl/oferta/.../ID9P5llO, znany ciag
  dead-linkow pod /hpr/), 4 pobrane i dodane, wszystkie pod limitem
  1 500 000 zl (699 000 - 1 379 000 zl).
- nieruchomosci-online: ok, znaleziono 39 (15 w glownej liscie wynikow +
  24 w bloku "Domy, ktore moga Cie zainteresowac"), 6 nowych URL-i, 2
  dodane pod limitem (Legionowo/Hetmanska 1 379 000 zl/178m2/749m2 -
  identyczna cena/metraz co nowy wpis otodom "dom-w-drugiej-linii-
  zabudowy..." - prawdopodobnie ta sama fizyczna nieruchomosc
  cross-posted, oba wiersze zachowane; Legionowo 1 200 000 zl/200m2/
  487m2) - 4 ponad limitem (1 550 000 - 1 600 000 zl), w tym znany
  Kielpin Poduchowny/Brzegowa duplikat (ID 26820802, 1 225 000 zl).
- olx: ok, znaleziono 40 linkow na stronie wynikow (39 mirror otodom.pl +
  1 olx.pl-native), natywny link juz znany (identyczny URL) - 0 nowych
  pod kluczem olx, mirror-linki scalone z haulem otodom jak wyzej.
- morizon: zablokowane - "unable to fetch from www.morizon.pl" (jak
  zawsze).
- domiporta: ok, znaleziono 36 (strona 1), 18 nowych URL-i, **wszystkie
  18 ponad limit** 1 500 000 zl (1 540 000 - 6 500 000 zl, w tym znana
  "Osiedle Sloneczna 27-29" ID 682936 nadal 2 350 000 zl, wciaz nigdy
  nie dodana) - 0 dodanych. Potwierdzono ponownie, ze auto-podsumowanie
  domiporty czesto blednie podaje "-" dla powierzchni dzialki; przy
  wszystkich 18 fetchach odczytano wartosc z surowego tekstu strony.
- adresowo: ok, znaleziono 39, 0 nowych (wszystkie juz znane).
- gethome: ok, znaleziono 1 (juz znany, Jablonna kameralna inwestycja).
- rynekpierwotny: zablokowane - HTTP 403 (trzeci raz pod rzad po
  2026-11-21 i 2026-11-22, bez powtorki - coraz bardziej wyglada na
  trwaly blok niz jednorazowy przypadek).
- oferty-net: zablokowane - "unable to fetch from www.oferty.net" (jak
  zawsze).

Liczba ofert odrzuconych z powodu limitu budzetu (>1 500 000 zl) per
zrodlo: otodom: 0, nieruchomosci-online: 4, domiporta: 18.

Nowe ogloszenia dodane do offers.json (6): 4 otodom + 2
nieruchomosci-online.

Powiadomienie push: WYSLANE (6 nowych ogloszen, pelna lista nizej).
offers.json: rozbudowany z 559 do 565 ofert (6 nowych), brak duplikatow
URL zweryfikowany skryptem (wh.py).
geocode.py: ok, dogeokodowano 3 nowe adresy (cache 385 wpisow).
check_inactive.py: ok, checked 565: newly inactive 1 (otodom HTTP 410
"skrzeszew-blizniak-z-garazem-i-klimatyzacja-ID4DcyV"), reactivated 1
(otodom "nowoczesny-dom-98-m-dzialka-550-m-kameralna-lokalizacja-
ID4E3Ub" wrocil do stanu aktywnego), unknown 2, inactive total 62.
index.html: zregenerowany w pelni z aktualnego offers.json (przez
generate_index.py), pogrupowany wg daty first_seen (53 sekcje), sekcja
2026-11-23 na gorze z wyroznieniem.

Nowe ogloszenia (6):
1. otodom - ul. Gościńcowa, Łomianki - 699 000 zl - dom 160m2 / dzialka 420m2
2. otodom - Legionowo (ul. bez nazwy) - 1 379 000 zl - dom 178m2 / dzialka 749m2
3. otodom - ul. Poetów, Nowodwory/Białołęka, Warszawa - 1 200 000 zl - dom 115m2 / dzialka 150m2
4. otodom - ul. Gajowa, Legionowo - 880 000 zl - dom 140m2 / dzialka 380m2
5. nieruchomosci-online - ul. Hetmańska, Legionowo - 1 379 000 zl - dom 178m2 / dzialka 749m2
6. nieruchomosci-online - Legionowo (ul. bez nazwy) - 1 200 000 zl - dom 200m2 / dzialka 487m2

## Run 2026-11-24 08:50 CET

Status per zrodlo:
- otodom: ok, znaleziono 69 linkow po zlaczeniu wlasnej strony wynikow
  (37, "1-36 ogloszen z 423") z mirror-linkami otodom.pl znalezionymi na
  stronie wynikow olx (po normalizacji prefiksu "/pl/" i deduplikacji
  identycznych URL-i obecnych w obu listach). Po sprawdzeniu sufiksu ID
  wzgledem wszystkich znanych otodom URL-i: 16 faktycznie nowych, 1
  martwy (HTTP 410, /hpr/pl/oferta/.../ID9P5llR - kolejny w znanym
  ciagu dead-linkow pod /hpr/, teraz llo/llu/llv/llJ/llM/llR), 15
  pobranych i dodanych, wszystkie pod limitem 1 500 000 zl (790 000 -
  1 500 000 zl, jeden dokladnie na granicy limitu ID4D6fg - wliczony
  jako pod limitem zgodnie z przyjeta zasada wlaczajaca).
- nieruchomosci-online: ok, znaleziono 41 (15 w glownej liscie wynikow +
  26 w bloku "Domy, ktore moga Cie zainteresowac"), 5 nowych URL-i, 3
  dodane pod limitem (Chotomow 1 300 000 zl/170m2/493m2, Legionowo/
  Kozietulskiego 1 350 000 zl/150m2/345m2, Lomianki Dolne/Wislana
  1 499 000 zl/187m2/890m2) - 2 ponad limitem (Legionowo/Mireckiego
  1 550 000 zl, Legionowo bez ulicy 1 599 900 zl).
- olx: ok, strona wynikow zwrocila okolo 46 linkow (otodom.pl mirror +
  olx.pl native, mirrory scalone z haulem otodom powyzej), z czego 6
  linkow olx.pl-native, 1 juz znany (ID1diqQY, Lomianki Dolne) - 5
  nowych, wszystkie pod limitem (1 095 000 - 1 265 000 zl). Uwaga:
  4 z tych 5 (IDYeKaU, ID1a74TU, ID18DdG3, ID18mf1R) to prawdopodobnie
  ten sam deweloper/osiedle w Jablonnie przy "ul. Marmurowej" z
  identyczna cena 1 265 000 zl na kilku stronach, ale rozne metraze/
  numery ofert - zachowane jako odrebne wiersze zgodnie z zasada
  jeden-URL-jeden-wiersz.
- morizon: zablokowane - "unable to fetch from www.morizon.pl" (jak
  zawsze).
- domiporta: ok, znaleziono 36 (strona 1), 18 nowych URL-i, **wszystkie
  18 ponad limit** 1 500 000 zl (1 540 000 - 6 500 000 zl, w tym znana
  "Osiedle Sloneczna 27-29" ID 682936 nadal 2 350 000 zl, wciaz nigdy
  nie dodana) - 0 dodanych. Ponownie potwierdzono, ze auto-podsumowanie
  domiporty czesto blednie podaje "-" dla powierzchni dzialki; przy
  wszystkich 18 fetchach odczytano wartosc z surowego tekstu strony.
- adresowo: ok, znaleziono 39, 4 nowe URL-e, wszystkie 4 dodane pod
  limitem (1 190 000 - 1 490 000 zl). Uwaga: "ul. Stanislawa Staszica,
  Lomianki" (1 249 000 zl/112m2/332m2) jest identyczny adres/cena/
  metraz co nowy wpis otodom "narozny-segment-w-lomiankach-...-ID4E71Z"
  - prawdopodobnie ta sama fizyczna nieruchomosc cross-posted na dwoch
  serwisach, oba wiersze zachowane zgodnie z zasada jeden-URL-jeden-
  wiersz.
- gethome: ok, znaleziono 1 (juz znany, Jablonna 120m2 kameralna
  inwestycja).
- rynekpierwotny: zablokowane - HTTP 403 (czwarty raz pod rzad po
  2026-11-21, 2026-11-22 i 2026-11-23 - blok wyglada na trwaly, warto
  dalej probowac co run ale bez wiekszych oczekiwan).
- oferty-net: zablokowane - "unable to fetch from www.oferty.net" (jak
  zawsze).

Liczba ofert odrzuconych z powodu limitu budzetu (>1 500 000 zl) per
zrodlo: otodom: 0, nieruchomosci-online: 2, domiporta: 18.

Nowe ogloszenia dodane do offers.json (27): 15 otodom + 3
nieruchomosci-online + 5 olx + 4 adresowo.

Powiadomienie push: WYSLANE (27 nowych ogloszen, top 2 + link do pelnej
listy w tresci powiadomienia; dostawa na telefon nieudana - Remote
Control nieaktywne, zgodnie z oczekiwaniami).
offers.json: rozbudowany z 565 do 592 ofert (27 nowych), brak
duplikatow URL zweryfikowany skryptem (liczba unikalnych URL-i == 592).
geocode.py: ok, dogeokodowano 10 nowych adresow (cache 395 wpisow).
check_inactive.py: ok, checked 592: newly inactive 7 (2x
nieruchomosci-online "ogloszenie archiwalne" Legionowo/nad rzeka
26638133 pod dwoma URL-ami, 5x otodom HTTP 410), reactivated 1 (otodom
"skrzeszew-blizniak-z-garazem-i-klimatyzacja-ID4DcyV" wrocil do stanu
aktywnego), unknown 8, inactive total 68.
index.html: zregenerowany w pelni z aktualnego offers.json (przez
generate_index.py), pogrupowany wg daty first_seen (54 sekcje), sekcja
2026-11-24 na gorze z wyroznieniem.

Nowe ogloszenia (27):
1. otodom - ul. Flisaków, Skrzeszew, Wieliszew - 1 200 000 zl - dom 150m2 / dzialka 650m2
2. otodom - Kościelna, Skrzeszew, Wieliszew - 1 200 000 zl - dom 150m2 / dzialka 730m2
3. otodom - Stanisławów Pierwszy, Nieporęt - 1 380 000 zl - dom 160m2 / dzialka 340m2
4. otodom - Krakusa, Legionowo - 790 000 zl - dom 85.28m2 / dzialka 270m2
5. otodom - Łomianki Dolne, Łomianki - 1 190 000 zl - dom 105m2 / dzialka 250m2
6. otodom - Rajszew, Jabłonna - 1 250 000 zl - dom 141m2 / dzialka 1000m2
7. otodom - Łomianki - 1 500 000 zl - dom 240m2 / dzialka 202m2
8. otodom - ul. Weteranów, Henryków/Białołęka, Warszawa - 1 495 000 zl - dom 119.77m2 / dzialka 200m2
9. otodom - ul. Leśna, Chotomów/Jabłonna - 1 370 000 zl - dom 121m2 / dzialka 270m2
10. otodom - Łomianki - 1 338 000 zl - dom 123.64m2 / dzialka 580m2
11. otodom - Kiełpin, Łomianki - 1 200 000 zl - dom 105.5m2 / dzialka 740m2
12. otodom - ul. Stanisława Staszica, Łomianki - 1 249 000 zl - dom 112m2 / dzialka 332m2
13. otodom - Łomianki - 890 000 zl - dom 107.22m2 / dzialka 250m2
14. otodom - Izabelin-Dziekanówek, Czosnów - 1 090 000 zl - dom 93.4m2 / dzialka 285m2
15. otodom - Kiełpin Poduchowny, Łomianki - 890 000 zl - dom 84m2 / dzialka 470m2
16. nieruchomosci-online - Chotomów, Jabłonna - 1 300 000 zl - dom 170m2 / dzialka 493m2
17. nieruchomosci-online - ul. Kozietulskiego, Legionowo - 1 350 000 zl - dom 150m2 / dzialka 345m2
18. nieruchomosci-online - ul. Wiślana, Łomianki Dolne - 1 499 000 zl - dom 187m2 / dzialka 890m2
19. olx - Jabłonna (ul. Marmurowej) - 1 265 000 zl - dom 90m2 / dzialka 335m2
20. olx - Jabłonna (ul. Marmurowej) - 1 265 000 zl - dom 86.25m2 / dzialka 335m2
21. olx - Jabłonna (ul. Marmurowej) - 1 265 000 zl - dom 140m2 / dzialka 335m2
22. olx - Jabłonna (ul. Marmurowej) - 1 265 000 zl - dom 140m2 / dzialka 320m2
23. olx - Łomianki - 1 095 000 zl - dom 117m2 / dzialka 200m2
24. adresowo - Łomianki Dolne - 1 190 000 zl - dom 105m2 / dzialka 250m2
25. adresowo - ul. Stanisława Staszica, Łomianki - 1 249 000 zl - dom 112m2 / dzialka 332m2
26. adresowo - ul. Graniczna, Stanisławów Pierwszy/Nieporęt - 1 350 000 zl - dom 147.84m2 / dzialka 443m2
27. adresowo - Izabelin C - 1 490 000 zl - dom 120m2 / dzialka 1070m2
## Run 2026-11-25 09:24 CET

Status per zrodlo:
- otodom: ok, strona wynikow zwrocila 37 linkow ("1-36 ogloszen z 425" +
  1 dodatkowy z podsumowania), 14 nowych URL-i, 1 martwy (HTTP 410, URL
  pod prefiksem /hpr/pl/oferta/.../ID9P5llW - kolejny w znanym ciagu
  dead-linkow pod /hpr/), 13 pobranych i dodanych, wszystkie pod
  limitem 1 500 000 zl (899 000 - 1 480 000 zl).
- nieruchomosci-online: ok, znaleziono 41 (15 w glownej liscie wynikow +
  26 w bloku "Domy, ktore moga Cie zainteresowac"), 6 nowych URL-i, 3
  dodane pod limitem (Aleja Legionow 899 000 zl/127m2, Legionowo
  950 000 zl/85.56m2, Kielpin 1 400 000 zl/220m2/724m2) - 3 ponad
  limitem (Mireckiego/Legionowo 1 550 000 zl, Legionowo/z-balkonem
  1 630 000 zl, Brzegowa/Lomianki Dolne 1 649 000 zl).
- olx: ok, strona wynikow zwrocila 44 unikalne linki (40 otodom.pl
  mirror + 4 olx.pl-native), wszystkie 4 native juz znane - 0 nowych.
  Mirrory otodom.pl nie byly dodatkowo sprawdzane (wlasna strona
  wynikow otodom juz pokryla ten haul).
- morizon: zablokowane - "unable to fetch from www.morizon.pl" (jak
  zawsze).
- domiporta: ok, znaleziono 36 (strona 1), 18 nowych URL-i, **wszystkie
  18 ponad limit** 1 500 000 zl (1 540 000 - 6 500 000 zl, w tym znana
  "Osiedle Sloneczna 27-29" ID 682936 nadal 2 350 000 zl, wciaz nigdy
  nie dodana) - 0 dodanych. Najgorszy wynik pod-limitowy odnotowany do
  tej pory (0/18), napedzany duzym pakietem drogich domow w Lomiankach/
  Lomianki Dabrowa/Warszawa Bialoleka (106-760m2, 1.54M-6.5M).
- adresowo: ok, znaleziono 39, 6 nowych URL-i, wszystkie 6 dodane pod
  limitem (699 000 - 1 320 000 zl).
- gethome: ok, znaleziono 1 (juz znany, Jablonna 120.38m2 kameralna
  inwestycja).
- rynekpierwotny: zablokowane - HTTP 403 (piaty raz pod rzad po
  2026-11-21, 2026-11-22, 2026-11-23 i 2026-11-24 - blok wyglada na
  trwaly, warto dalej probowac co run ale bez wiekszych oczekiwan).
- oferty-net: zablokowane - "unable to fetch from www.oferty.net" (jak
  zawsze).

Liczba ofert odrzuconych z powodu limitu budzetu (>1 500 000 zl) per
zrodlo: otodom: 0, nieruchomosci-online: 3, domiporta: 18.

Nowe ogloszenia dodane do offers.json (22): 13 otodom + 3
nieruchomosci-online + 6 adresowo.

Powiadomienie push: WYSLANE (22 nowych ogloszen, top 2 + link do pelnej
listy w tresci powiadomienia).
offers.json: rozbudowany z 592 do 614 ofert (22 nowych), brak
duplikatow URL zweryfikowany skryptem (liczba unikalnych URL-i == 614).
geocode.py: ok, dogeokodowano 10 nowych adresow (cache 405 wpisow).
check_inactive.py: ok, checked 614: newly inactive 3 (1x olx HTTP 410,
2x otodom HTTP 410), reactivated 0, unknown 3, inactive total 71.
index.html: zregenerowany w pelni z aktualnego offers.json (przez
generate_index.py), pogrupowany wg daty first_seen (55 sekcji), sekcja
2026-11-25 na gorze z wyroznieniem.

Nowe ogloszenia (22):
1. otodom - Leśna, Michałów-Reginów, Wieliszew - 1 349 000 zl - dom 139.2m2 / dzialka 810m2
2. otodom - Legionowo - 950 000 zl - dom 85.56m2 / dzialka 30m2
3. otodom - al. Kardynała Stefana Wyszyńskiego, Jabłonna - 999 999 zl - dom 134.26m2 / dzialka 170m2
4. otodom - Szamocin, Białołęka, Warszawa - 1 439 000 zl - dom 153.65m2 / dzialka 333m2
5. otodom - Chotomów, Jabłonna - 1 250 000 zl - dom 130m2 / dzialka 800m2
6. otodom - al. Kardynała Stefana Wyszyńskiego, Jabłonna - 1 199 000 zl - dom 155.79m2 / dzialka 234m2
7. otodom - ul. Grunwaldzka, Legionowo - 1 228 000 zl - dom 133.11m2 / dzialka 100m2
8. otodom - ul. Suwalna, Legionowo - 1 289 000 zl - dom 184.79m2 / dzialka 400m2
9. otodom - Stanisławów Pierwszy, Nieporęt - 1 070 000 zl - dom 133.86m2 / dzialka 375m2
10. otodom - Legionowo - 899 000 zl - dom 127m2 / dzialka 25m2
11. otodom - Stanisławów Pierwszy, Nieporęt - 1 480 000 zl - dom 200m2 / dzialka 798m2
12. otodom - ul. Kobiałka, Białołęka, Warszawa - 1 399 000 zl - dom 172m2 / dzialka 172m2
13. otodom - Rolnicza, Dziekanów Nowy, Łomianki - 1 349 000 zl - dom 145m2 / dzialka 950m2
14. nieruchomosci-online - Kiełpin, Łomianki - 1 400 000 zl - dom 220m2 / dzialka 724m2
15. nieruchomosci-online - Aleja Legionów, Legionowo - 899 000 zl - dom 127m2 / dzialka 25m2
16. nieruchomosci-online - Legionowo - 950 000 zl - dom 85.56m2 / dzialka 30m2
17. adresowo - Legionowo - 1 195 000 zl - dom 182.08m2 / dzialka 200m2
18. adresowo - Legionowo - 899 000 zl - dom 95m2 / dzialka 25m2
19. adresowo - ul. Gościńcowa, Łomianki - 699 000 zl - dom 160m2 / dzialka 420m2
20. adresowo - ul. Babinicza, Nieporęt - 850 000 zl - dom 165m2 / dzialka 199m2
21. adresowo - Skubianka, gmina Serock - 720 000 zl - dom 95.01m2 / dzialka 260m2
22. adresowo - ul. Pogodna, Wieliszew - 1 320 000 zl - dom 153.2m2 / dzialka 360m2

## 2026-11-27 08:17 CET

- otodom: ok, znaleziono 36 (wlasna strona wynikow) + mirrory przez olx
  (merged), 24 nowych URL-i (14 z wlasnej strony + 10 slug-drift/duplikaty
  istniejacych ID pominiete), 13 dodanych pod limitem 1 500 000 zl
  (744 000 - 1 499 000 zl), 1 martwy (`/hpr/pl/oferta/.../ID9P5lm0`, HTTP 410 -
  kolejny z rodziny martwych linkow /hpr/).
- nieruchomosci-online: ok, znaleziono 41, 9 nowych URL-i, 5 dodanych pod
  limitem (859 000 - 1 249 000 zl), 4 ponad limit (1 549 000 - 1 650 000 zl) -
  w tym znany duplikat Kielpin Poduchowny/Brzegowa (ID 26820802, 1 225 000 zl,
  wreszcie dodany pod nowym limitem).
- olx: ok, strona wynikow zwrocila 32 linki - 31 mirror-y otodom.pl (zliczone
  do otodom) + 1 native juz znany (0 nowych natywnych).
- morizon: zablokowane - "unable to fetch from www.morizon.pl" (jak zawsze).
- domiporta: ok, znaleziono 36, 18 nowych URL-i, **wszystkie 18 ponad limit**
  1 500 000 zl (1 540 000 - 6 500 000 zl, w tym znana "Osiedle Sloneczna 27-29"
  ID 682936 ponownie 2 350 000 zl, wciaz nigdy nie dodana) - 0 dodanych.
- adresowo: ok, znaleziono 39, 0 nowych URL-i (wszystkie juz znane).
- gethome: ok, znaleziono 1 (juz znany).
- rynekpierwotny: zablokowane - HTTP 403 (jak w ostatnich dniach, blok
  wyglada trwaly).
- oferty-net: zablokowane - "unable to fetch from www.oferty.net" (jak
  zawsze); jeden z subagentow odnotowal, ze blad fetch zawieral niezwiazane
  "instrukcje" dot. tworzenia dokumentu w tresci bledu - zignorowane jako
  prawdopodobna proba prompt injection, nie wykonano nic z tego.

Liczba ofert odrzuconych z powodu limitu budzetu (>1 500 000 zl) per
zrodlo: nieruchomosci-online: 4, domiporta: 18.

Nowe ogloszenia dodane do offers.json (18): 13 otodom + 5
nieruchomosci-online.

Powiadomienie push: WYSLANE (18 nowych ogloszen, top 2 + link do pelnej
listy w tresci powiadomienia).
offers.json: rozbudowany z 614 do 632 ofert (18 nowych), brak duplikatow
URL zweryfikowany skryptem (liczba unikalnych URL-i == 632).
geocode.py: ok, dogeokodowano 8 nowych adresow (cache 413 wpisow).
check_inactive.py: ok, checked 632: newly inactive 14 (3x nieruchomosci-online
ogloszenie archiwalne, 1x olx HTTP 410, 1x domiporta nieaktualne, 9x otodom
HTTP 410), reactivated 0, unknown 3, inactive total 85.
index.html: zregenerowany w pelni z aktualnego offers.json (przez
generate_index.py), pogrupowany wg daty first_seen (56 sekcji), sekcja
2026-11-27 na gorze z wyroznieniem.

Nowe ogloszenia (18):
1. otodom - ul. Wiklinowa, Henryków, Białołęka, Warszawa - 1 221 347 zl - dom 85.74m2 / dzialka 117.45m2
2. otodom - ul. Wiklinowa, Henryków, Białołęka, Warszawa - 1 221 347 zl - dom 85.81m2 / dzialka 108.12m2
3. otodom - ul. Wiklinowa, Henryków, Białołęka, Warszawa - 1 221 347 zl - dom 85.85m2 / dzialka 108.75m2
4. otodom - ul. Wiklinowa, Henryków, Białołęka, Warszawa - 1 221 347 zl - dom 86.15m2 / dzialka 109.01m2
5. otodom - Przystań, Łomianki Dolne, Łomianki - 1 480 000 zl - dom 135m2 / dzialka 265m2
6. otodom - ul. Polna, Czosnów - 1 250 000 zl - dom 150m2 / dzialka 1000m2
7. otodom - Kaliszki, Czosnów - 1 499 000 zl - dom 230m2 / dzialka 2230m2
8. otodom - Jabłonna - 1 290 000 zl - dom 119m2 / dzialka 347m2
9. otodom - Jabłonna - 1 100 000 zl - dom 94.7m2 / dzialka 470m2
10. otodom - Jabłonna - 1 050 000 zl - dom 97.41m2 / dzialka 380m2
11. otodom - ul. Weteranów, Henryków, Białołęka, Warszawa - 1 495 000 zl - dom 119.76m2 / dzialka 200m2
12. otodom - Promykowa, Stanisławów Pierwszy, Nieporęt - 1 398 000 zl - dom 152m2 / dzialka 500m2
13. otodom - Legionowo - 744 000 zl - dom 60.5m2 / dzialka 30m2
14. nieruchomosci-online - Jabłonna, ul. 1 Maja - 1 050 000 zl - dom 97.41m2 / dzialka 380m2
15. nieruchomosci-online - Jabłonna, ul. 1 Maja - 1 100 000 zl - dom 94.70m2 / dzialka 470m2
16. nieruchomosci-online - ul. Orzechowa, Legionowo - 1 249 000 zl - dom 156m2 / dzialka 250m2
17. nieruchomosci-online - ul. Kolejowa, Legionowo - 859 000 zl - dom 104.38m2 / dzialka 38m2
18. nieruchomosci-online - ul. Brzegowa, Kiełpin, Łomianki - 1 225 000 zl - dom 151m2 / dzialka 1000m2

## 2026-11-28 (odzyskane, uruchomienie przerwane przed commitem)

Ten wpis odtworzony retrospektywnie 2026-11-29: plik offers.json/index.html/
geocache.json zawieraly niezacommitowane zmiany z uruchomienia datowanego na
2026-11-28 (pliki zmodyfikowane ok. 10:12-10:28), ktore zostalo przerwane
przed krokiem logowania/commitu. Zweryfikowano integralnosc przed
zacommitowaniem: offers.json to prawidlowy JSON, 649 unikalnych URL-i (0
duplikatow), index.html i geocache.json juz w pelni zgodne z tym stanem
offers.json (liczba ofert w naglowku index.html = 649, geocache ma 420
wpisow) - wyglada na kompletny przebieg kroków 1-8c, ktoremu zabrakło tylko
logowania i commita/push.

Nowe ogloszenia dodane tego dnia (17, wg first_seen=2026-11-28):
- otodom: 9
- olx: 5
- nieruchomosci-online: 1
- domiporta: 1
- adresowo: 1

check_inactive.py (juz wykonany przed przerwaniem): 2 ogloszenia oznaczone
jako nowo nieaktywne tego dnia, 85 nieaktywnych ogolem w pliku.

Powiadomienie push: nieznany status (to uruchomienie zostalo przerwane przed
dopisaniem tego log, ale kroki po wyslaniu powiadomienia - regeneracja
index.html, geocode.py, check_inactive.py - zostaly juz wykonane, co
wskazuje, ze powiadomienie push prawdopodobnie zostalo juz wyslane przed
przerwaniem; nie wysylano powiadomienia ponownie w ramach tego odzyskania).

## 2026-11-29 12:02 CET

- otodom: ok, 17 linki z wlasnej strony + 36 mirror-y z olx (51 unikalnych po
  normalizacji /pl/ i deduplikacji), 4 nowe (1 wykluczony jako znany
  slug-drift ID4DKWB), wszystkie 4 nowe dodane pod limitem 1 500 000 zl
  (799 000 - 1 255 000 zl).
- nieruchomosci-online: ok, 40 unikalnych linkow (16 wynikow + 23
  "polecane"), 5 nowych, 2 dodane pod limitem (1 215 000 i 1 255 000 zl -
  ten drugi to krzyzowy duplikat tej samej nieruchomosci co nowy wpis
  otodom ID4Ec5u i gethome 2432778, identyczna cena/metraz, 3 serwisy
  jednoczesnie), 3 ponad limitem (1 549 000 - 1 590 000 zl) - w tym znany
  lancuch duplikatow Kielpin Poduchowny/Brzegowa (ID 26892344, 1 215 000 zl,
  pierwszy raz faktycznie dodany do offers.json pod podniesionym limitem,
  mimo ze wczesniejsze wpisy w pamieci sugerowaly inaczej).
- olx: ok, strona zwrocila 1 link native (CID3-ID1dpwKP) ale juz znany - 0
  nowych natywnych; otodom.pl mirror-y zliczone do otodom.
- morizon: zablokowane - "unable to fetch from www.morizon.pl" (jak zawsze).
- domiporta: ok, 36 znalezionych, 18 nowych, **wszystkie 18 ponad limit**
  1 500 000 zl (1 540 000 - 6 500 000 zl, w tym znana "Osiedle Sloneczna
  27-29" ID 682936 ponownie 2 350 000 zl, wciaz nigdy nie dodana) - 0
  dodanych.
- adresowo: ok, 39 znalezionych, 1 nowy, dodany pod limitem (Dziekanow
  Lesny/Bajkowy, 1 225 000 zl).
- gethome: ok, 2 znalezione, 1 nowy, dodany pod limitem (Jablonna 120m2,
  1 255 000 zl - krzyzowy duplikat tej samej nieruchomosci co otodom
  ID4Ec5u i nieruchomosci-online 27160187).
- rynekpierwotny: zablokowane - HTTP 403 (jak w ostatnich dniach, blok
  trwaly, bez retry zgodnie z ustalonym wzorcem).
- oferty-net: zablokowane - "unable to fetch from www.oferty.net" (jak
  zawsze), bez niepowolanych instrukcji w tresci bledu tym razem.

Liczba ofert odrzuconych z powodu limitu budzetu (>1 500 000 zl) per
zrodlo: nieruchomosci-online: 3, domiporta: 18.

Nowe ogloszenia dodane do offers.json (8): 4 otodom + 2
nieruchomosci-online + 1 adresowo + 1 gethome.

Powiadomienie push: WYSLANE (8 nowych ogloszen, top 2 + link do pelnej
listy w tresci powiadomienia; dostawa na telefon nie wyslana - Remote
Control nieaktywne, jak zwykle).
offers.json: rozbudowany z 649 do 657 ofert (8 nowych), brak duplikatow
URL zweryfikowany skryptem (liczba unikalnych URL-i == 657).
geocode.py: ok, dogeokodowano 3 nowe adresy (cache 423 wpisy).
check_inactive.py: ok, checked 657: newly inactive 2 (2x otodom HTTP 410),
reactivated 1 (1x otodom), unknown 16, inactive total 86.
index.html: zregenerowany w pelni z aktualnego offers.json (przez
generate_index.py), pogrupowany wg daty first_seen (58 sekcji), sekcja
2026-11-29 na gorze z wyroznieniem.

Nowe ogloszenia (8):
1. otodom - Osiedle Debinka, Nowy Dwor Mazowiecki - 1 169 000 zl - dom 81.67m2 / dzialka 45m2
2. otodom - Kampino Park, Izabelin-Dziekanowek, Czosnow - 799 000 zl - dom 81.72m2 / dzialka 156.6m2
3. otodom - ul. Wiklinowa, Henrykow, Bialoleka, Warszawa - 1 221 347 zl - dom 85.76m2 / dzialka 108.29m2
4. otodom - Jablonna - 1 255 000 zl - dom 120.38m2 / dzialka 335.7m2
5. nieruchomosci-online - Jablonna - 1 255 000 zl - dom 120.38m2 / dzialka 336m2
6. nieruchomosci-online - Brzegowa, Kielpin Poduchowny, Lomianki - 1 215 000 zl - dom 155.02m2 / dzialka 1000m2
7. adresowo - Dziekanow Lesny, Bajkowy, Lomianki - 1 225 000 zl - dom 143m2 / dzialka 310m2
8. gethome - Jablonna - 1 255 000 zl - dom 120.38m2 / dzialka 336m2

## 2026-11-30 08:11 CET

- otodom: ok, 18 linki z wlasnej strony (tylko 1. strona, 445 wynikow ogolem -
  nie wszystkie wyczytane) + 37 mirror-y z olx (po normalizacji /pl/ i
  dedup wobec offers.json), 2 nowe po ID, 1 z nich (ID4Eb44) okazal sie juz
  znany pod kluczem "olx" (zapisany tam 2026-11-28 jako mirror z wczesniejszej
  strony olx) - pominiety jako duplikat URL, nie dodany ponownie. Dodano 1
  nowy pod limitem 1 500 000 zl (1 212 000 zl).
- nieruchomosci-online: ok, 40 unikalnych linkow (16 wynikow + 24 "polecane"),
  6 nowych, 1 dodany pod limitem (1 250 000 zl, Kepa Kielpinska/Lomianki),
  5 ponad limitem (1 549 000 - 1 649 000 zl).
- olx: ok, 39 linkow znalezionych (37 otodom.pl mirror-y zliczone do otodom +
  2 native), 0 nowych native (oba juz znane).
- morizon: zablokowane - "unable to fetch from www.morizon.pl" (jak zawsze).
- domiporta: ok, 35 znalezionych (czesciowo z podsumowania modelu po
  obcięciu strony), 18 nowych, **wszystkie 18 ponad limit** 1 500 000 zl
  (1 540 000 - 6 500 000 zl, w tym znana "Osiedle Sloneczna 27-29" ID 682936
  ponownie 2 350 000 zl, wciaz nigdy nie dodana) - 0 dodanych.
- adresowo: ok, 39 znalezionych, 1 nowy, dodany pod limitem (Trzciany, gmina
  Jablonna, 899 000 zl) - UWAGA: strona podaje dzialka jako "4,5 ha
  (45 000 m2)" w glownym polu, ale opis ogloszenia mowi "ok. 450 m2 na kazdy
  lokal" (budynek wielolokalowy) - najprawdopodobniej blad wpisu po stronie
  ogloszeniodawcy (podobny do znanego przypadku "Osiedle Sloneczna 27-29"),
  zapisano wartosc z glownego pola (45000) zgodnie z zasada "ufaj stronie".
- gethome: ok, 2 znalezione, 0 nowych (oba juz znane).
- rynekpierwotny: zablokowane - HTTP 403 (kolejny dzien bloku, bez retry
  zgodnie z ustalonym wzorcem - trwaly blok).
- oferty-net: zablokowane - "unable to fetch from www.oferty.net" (jak
  zawsze); w tresci bledu znow pojawily sie niepowolane "instrukcje"
  dotyczace tworzenia dokumentu - zignorowane przez subagenta, zgloszone
  tutaj jako powtorka znanego zjawiska (ostatnio 2026-10-07/2026-11-27).

Liczba ofert odrzuconych z powodu limitu budzetu (>1 500 000 zl) per
zrodlo: nieruchomosci-online: 5, domiporta: 18.

Nowe ogloszenia dodane do offers.json (3): 1 otodom + 1 nieruchomosci-online
+ 1 adresowo.

Powiadomienie push: WYSLANE (3 nowe ogloszenia, pelna tresc w powiadomieniu).
offers.json: rozbudowany z 657 do 660 ofert (3 nowe), brak duplikatow URL
zweryfikowany skryptem (liczba unikalnych URL-i == 660). Jeden potencjalny
duplikat wykryty i poprawnie pominiety przed zapisem (otodom ID4Eb44, juz
zapisany pod "olx" z 2026-11-28).
geocode.py: ok, dogeokodowano 3 nowe adresy (cache 426 wpisy).
check_inactive.py: ok, checked 660: newly inactive 3 (2x otodom HTTP 410,
1x otodom HTTP 404), reactivated 0, unknown 8, inactive total 89.
index.html: zregenerowany w pelni z aktualnego offers.json (przez
generate_index.py), pogrupowany wg daty first_seen (59 sekcji), sekcja
2026-11-30 na gorze z wyroznieniem.

Nowe ogloszenia (3):
1. otodom - ul. Jozefa Mehoffera, Nowodwory, Bialoleka, Warszawa - 1 212 000 zl - dom 121.27m2 / dzialka 1323m2
2. nieruchomosci-online - Kepa Kielpinska, Lomianki - 1 250 000 zl - dom 220m2 / dzialka 3000m2
3. adresowo - Trzciany, gmina Jablonna - 899 000 zl - dom 97.84m2 / dzialka 45000m2 (wartosc z pola "dzialka" na stronie; niepewna, patrz uwaga wyzej)

## 2026-12-01 08:07 CET

- otodom: ok, 26 linkow z wlasnej strony (17 weryfikowalnych + 9 z podsumowania
  modelu po obcieciu strony, 443 wyniki ogolem - tylko 1. strona czytana) + 37
  mirror-y z olx (po normalizacji i dedup wobec offers.json wg ID), 8 nowych po
  ID pod limitem 1 500 000 zl (809k-1 450k), 0 ponad limitem.
- nieruchomosci-online: ok, 41 unikalnych linkow (15 wynikow wyszukiwania + 26
  "polecane" - strona rownoczesnie pokazala sprzeczny banner "Na radarze pusto",
  zignorowano jako kosmetyczny blad strony), 8 nowych, 5 dodanych pod limitem
  (809k-1 469k), 3 ponad limitem (1 550k-1 650k) - 2 z dodanych (Grudzie/
  Bukowiec 888k/111.55m2 i 809k/99.40m2) sa identyczne cena/metrazem z nowymi
  ogloszeniami otodom (ID4Edok, ID4Edov) znalezionymi tego samego dnia - ta sama
  nieruchomosc cross-posted na dwoch portalach, oba wiersze zachowane zgodnie z
  zasada jeden-URL-jeden-wiersz.
- olx: ok, 41 linkow (39 otodom.pl mirror-y zliczone do otodom + 2 native), 0
  nowych native (oba juz znane).
- morizon: zablokowane - "unable to fetch from www.morizon.pl" (jak zawsze).
- domiporta: ok, 36 znalezionych (27 weryfikowalnych + 9 z podsumowania po
  obcieciu), 18 nowych, **wszystkie 18 ponad limit** 1 500 000 zl (1 540k-6 500k
  zl) - 0 dodanych. Kilka duzych/drogich domow w Lomiankach i Warszawie
  Bialolece (do 760m2/6.5M), standardowy wzorzec dla tego zrodla.
- adresowo: ok, 39 znalezionych, 0 nowych (wszystkie juz znane).
- gethome: ok, 1 znaleziony, 0 nowych (juz znany).
- rynekpierwotny: zablokowane - HTTP 403 (kolejny dzien bloku, trwaly blok, bez
  retry zgodnie z ustalonym wzorcem).
- oferty-net: zablokowane - "unable to fetch from www.oferty.net" (jak zawsze).

Liczba ofert odrzuconych z powodu limitu budzetu (>1 500 000 zl) per zrodlo:
nieruchomosci-online: 3, domiporta: 18.

Nowe ogloszenia dodane do offers.json (13): 8 otodom + 5 nieruchomosci-online.

Powiadomienie push: WYSLANE (13 nowych ogloszen, skrocona lista + link do pelnej
listy).
offers.json: rozbudowany z 660 do 673 ofert (13 nowych), brak duplikatow URL
zweryfikowany skryptem (liczba unikalnych URL-i == 673).
geocode.py: ok, dogeokodowano 7 nowych adresow (cache 433 wpisy).
check_inactive.py: ok, checked 673: newly inactive 7, reactivated 2, unknown 10,
inactive total 94.
index.html: zregenerowany w pelni z aktualnego offers.json (przez
generate_index.py), pogrupowany wg daty first_seen (60 sekcji), sekcja
2026-12-01 na gorze z wyroznieniem (13 ofert).

Nowe ogloszenia (13):
1. otodom - Skierdy, Jablonna - 1 350 000 zl - dom 214.13m2 / dzialka 753m2
2. otodom - Warszawska, Czosnow - 850 000 zl - dom 93m2 / dzialka 420.73m2
3. otodom - ul. Grudzie, Legionowo - 809 000 zl - dom 99.4m2 / dzialka 320m2
4. otodom - ul. Grudzie, Legionowo - 888 000 zl - dom 111.55m2 / dzialka 320m2
5. otodom - ul. Lubeckiego, Legionowo - 1 199 000 zl - dom 119m2 / dzialka 150m2
6. otodom - Kepa Kielpinska, Lomianki - 1 435 000 zl - dom 153m2 / dzialka 1386m2
7. otodom - Kielpin Poduchowny, Lomianki - 1 450 000 zl - dom 136m2 / dzialka 1400m2
8. otodom - Skrzeszew, Wieliszew - 965 000 zl - dom 129m2 / dzialka 800m2
9. nieruchomosci-online - ul. Lawendowa, Kielpin, Lomianki - 1 349 000 zl - dom 113m2 / dzialka 320m2
10. nieruchomosci-online - ul. Grudzie, Bukowiec, Legionowo - 888 000 zl - dom 111.55m2 / dzialka 320m2
11. nieruchomosci-online - ul. Grudzie, Bukowiec, Legionowo - 809 000 zl - dom 99.40m2 / dzialka 320m2
12. nieruchomosci-online - Kepa Kielpinska, Lomianki - 1 435 000 zl - dom 200m2 / dzialka 1386m2
13. nieruchomosci-online - Chotomow, Jablonna - 1 469 000 zl - dom 122m2 / dzialka 700m2

## 2026-12-04 08:49 CET

- otodom: ok, strona zwrocila 20 weryfikowalnych linkow + 1 przyciety + 11 z
  podsumowania modelu (443 wyniki ogolem, tylko 1. strona czytana; 1 link z
  podsumowania ("/hpr/...ID9P5lml") odrzucony jako podejrzany - slug nie
  zgadzal sie z tytulem), 32 unikalne kandydaty po ID + 40 mirror-y z olx (po
  normalizacji/dedup wg ID) = 68 unikalnych ID, 12 nowych po ID pod limitem
  1 500 000 zl - z czego 1 (ID4Eehs, znaleziony przez olx) zwrocil HTTP 404 przy
  pobieraniu szczegolow i zostal pominiety bez dodania (nie liczony do limitu).
  11 faktycznie dodanych. Zero ponad limitem.
- nieruchomosci-online: ok, 41 unikalnych linkow (15 wynikow wyszukiwania + 26
  "polecane"), 8 nowych, 5 dodanych pod limitem (899k-1 379k), 3 ponad limitem
  (1 550k-1 600k).
- olx: ok, 41 linkow (1 native + 40 otodom.pl mirror-y zliczone do otodom po
  dedup), 0 nowych native (juz znany).
- morizon: zablokowane - "unable to fetch from www.morizon.pl" (jak zawsze).
- domiporta: ok, 36 znalezionych (27 weryfikowalnych + 9 z podsumowania), 18
  nowych, **wszystkie 18 ponad limit** 1 500 000 zl (1 540k-6 500k zl, w tym
  kilka bardzo duzych/drogich domow w Lomiankach i Warszawie Bialolece do
  760m2/6.5M) - 0 dodanych.
- adresowo: ok, 39 znalezionych, 2 nowe, oba dodane pod limitem (Legionowo/
  Lubeckiego 1 199 000 zl, Dziekanow Polski/Rolnicza 1 349 000 zl).
- gethome: ok, 1 znaleziony, 0 nowych (juz znany).
- rynekpierwotny: zablokowane - HTTP 403 (kolejny dzien bloku, trwaly blok,
  bez retry zgodnie z ustalonym wzorcem).
- oferty-net: zablokowane - "unable to fetch from www.oferty.net" (jak zawsze).

Liczba ofert odrzuconych z powodu limitu budzetu (>1 500 000 zl) per zrodlo:
nieruchomosci-online: 3, domiporta: 18.

Techniczna uwaga: przy pierwszym liczeniu duplikatow wg ID dla otodom/olx
wykryto blad w skrypcie pomocniczym (`.rstrip('.html')` ucinalo pojedyncze
znaki z konca stringa, nie literalny sufiks, co blednie sklasyfikowalo
ID4E7El jako "nowy" mimo ze byl juz zapisany od 2026-11-25) - wykryte i
poprawione przed zapisem dzieki koncowej weryfikacji unikalnosci URL-i
(asercja w skrypcie zglosila duplikat), offers.json nie zostal uszkodzony.

Nowe ogloszenia dodane do offers.json (18): 11 otodom + 5 nieruchomosci-online
+ 2 adresowo.

Powiadomienie push: WYSLANE (18 nowych ogloszen, skrocona lista + link do
pelnej listy).
offers.json: rozbudowany z 673 do 691 ofert (18 nowych), brak duplikatow URL
zweryfikowany skryptem (liczba unikalnych URL-i == 691).
geocode.py: ok, dogeokodowano 14 nowych adresow (cache 447 wpisy).
check_inactive.py: ok, checked 691: newly inactive 9 (2x nieruchomosci-online
ogloszenie archiwalne, 1x olx HTTP 410, 6x otodom HTTP 410), reactivated 1,
unknown 8, inactive total 102.
index.html: zregenerowany w pelni z aktualnego offers.json (przez
generate_index.py), pogrupowany wg daty first_seen (61 sekcji), sekcja
2026-12-04 na gorze z wyroznieniem (18 ofert).

Nowe ogloszenia (18):
1. otodom - ul. Jana Brzechwy, Skrzeszew, Wieliszew - 999 000 zl - dom 138m2 / dzialka 3000m2
2. otodom - Legionowo - 1 195 000 zl - dom 190m2 / dzialka 200m2
3. otodom - ul. Przyszlosc, Stanislawow Pierwszy, Nieporet - 910 000 zl - dom 114.43m2 / dzialka 312m2
4. otodom - Legionowo - 999 000 zl - dom 131m2 / dzialka 450m2
5. otodom - Skrzeszew, Wieliszew - 879 000 zl - dom 154.71m2 / dzialka 750m2
6. otodom - ul. Szkolna, Jozefow, Nieporet - 828 000 zl - dom 127m2 / dzialka 146m2
7. otodom - ul. Lesna, Michalow-Reginow, Wieliszew - 1 399 000 zl - dom 139.2m2 / dzialka 940m2
8. otodom - Lomianki Dolne, Lomianki - 949 000 zl - dom 105m2 / dzialka 270m2
9. otodom - ul. Debowa, Choszczowka, Bialoleka, Warszawa - 1 275 000 zl - dom 125m2 / dzialka 170m2
10. otodom - Legionowo - 899 000 zl - dom 127m2 / dzialka 25m2
11. otodom - ul. Sierakowska, Lomianki - 1 399 000 zl - dom 230m2 / dzialka 464m2
12. nieruchomosci-online - Legionowo - 899 000 zl - dom 127m2 / dzialka 25m2
13. nieruchomosci-online - Legionowo - 899 000 zl - dom 127m2 / dzialka -m2
14. nieruchomosci-online - Centrum, Legionowo - 1 195 000 zl - dom 182.08m2 / dzialka 200m2
15. nieruchomosci-online - ul. Zlota, Chotomow, Jablonna - 1 379 000 zl - dom 115m2 / dzialka 573.5m2
16. nieruchomosci-online - ul. Koscielna Droga, Lomianki Dolne, Lomianki - 1 350 000 zl - dom 120m2 / dzialka 300m2
17. adresowo - ul. Franciszka Ksawerego Lubeckiego, Legionowo - 1 199 000 zl - dom 79.66m2 / dzialka 150m2
18. adresowo - ul. Rolnicza, Dziekanow Polski, gmina Lomianki - 1 349 000 zl - dom 114.5m2 / dzialka 950m2

## 2026-12-05 09:16 CET

- otodom: ok, strona zwrocila 33 weryfikowalne linki + 4 z podsumowania modelu
  (442 wyniki ogolem, tylko 1. strona czytana), polaczone z 40 mirror-ami z
  olx po dedup wg ID = 75 unikalnych ID, 10 nowych po ID pod limitem
  1 500 000 zl - z czego 2 (ID9P5lmp "/hpr/..." i ID4Eehs, ten drugi juz raz
  404owal 2026-12-04) zwrocily HTTP 404 przy pobieraniu szczegolow i zostaly
  pominiete bez dodania (nie liczone do limitu). 8 faktycznie dodanych, 0
  ponad limitem.
- nieruchomosci-online: ok, 41 unikalnych linkow (15 wynikow wyszukiwania +
  26 "polecane"), 3 nowe, **wszystkie 3 ponad limit** (1 550k-1 630k) - 0
  dodanych.
- olx: ok, 41 linkow (1 native, juz znany + 40 otodom.pl mirror-y zliczone do
  otodom po dedup), 0 nowych native.
- morizon: zablokowane - "unable to fetch from www.morizon.pl" (jak zawsze).
- domiporta: ok, 36 znalezionych (27 weryfikowalnych + 9 z podsumowania), 18
  nowych, **wszystkie 18 ponad limit** 1 500 000 zl (1 540k-6 500k zl, w tym
  kilka bardzo duzych/drogich domow w Lomiankach i Warszawie Bialolece do
  760m2/6.5M) - 0 dodanych.
- adresowo: ok, 39 znalezionych, 0 nowych (wszystkie juz znane).
- gethome: ok, 1 znaleziony, 0 nowych (juz znany).
- rynekpierwotny: zablokowane - HTTP 403 (kolejny dzien bloku, trwaly blok,
  bez retry zgodnie z ustalonym wzorcem).
- oferty-net: zablokowane - "unable to fetch from www.oferty.net" (jak
  zawsze).

Liczba ofert odrzuconych z powodu limitu budzetu (>1 500 000 zl) per zrodlo:
nieruchomosci-online: 3, domiporta: 18.

Nowe ogloszenia dodane do offers.json (8): 8 otodom.

Powiadomienie push: WYSLANE (8 nowych ogloszen, skrocona lista + link do
pelnej listy).
offers.json: rozbudowany z 691 do 699 ofert (8 nowych), brak duplikatow URL
zweryfikowany skryptem (liczba unikalnych URL-i == 699).
geocode.py: ok, dogeokodowano 8 nowych adresow (cache 455 wpisow).
check_inactive.py: ok, checked 699: newly inactive 1 (otodom HTTP 410),
reactivated 0, unknown 8, inactive total 103.
index.html: zregenerowany w pelni z aktualnego offers.json (przez
generate_index.py), pogrupowany wg daty first_seen (62 sekcje), sekcja
2026-12-05 na gorze z wyroznieniem (8 ofert).

Nowe ogloszenia (8):
1. otodom - Olszewnica Stara, Wieliszew - 759 000 zl - dom 111.92m2 / dzialka 600m2
2. otodom - Bialoleka Dworska, Bialoleka, Warszawa - 980 000 zl - dom 120m2 / dzialka 200m2
3. otodom - ul. Goscinna, Stanislawow Drugi, Nieporet - 1 055 000 zl - dom 125.93m2 / dzialka 430m2
4. otodom - ul. Kazimierza Pulaskiego, Henrykow, Bialoleka, Warszawa - 1 240 000 zl - dom 124.46m2 / dzialka 25m2
5. otodom - ul. Wiklinowa, Henrykow, Bialoleka, Warszawa - 1 243 107 zl - dom 85.87m2 / dzialka 123.2m2
6. otodom - ul. Stanislawa Staszica, Lomianki - 1 299 000 zl - dom 141m2 / dzialka 342m2
7. otodom - Nowoczesna, Rembelszczyzna, Nieporet - 1 380 000 zl - dom 137m2 / dzialka 638m2
8. otodom - ul. Jasnogorska, Legionowo - 1 390 000 zl - dom 151.24m2 / dzialka 373.7m2

## 2026-12-06 09:45 CET

- otodom: ok, strona zwrocila 33 weryfikowalne linki + 3 z podsumowania modelu
  (435 wynikow ogolem, tylko 1. strona czytana), polaczone z 39 mirror-ami z
  olx po dedup wg ID = 72 unikalne ID, 2 nowe po ID pod limitem 1 500 000 zl -
  z czego 1 (ID4Eehs, recydywista - juz 404owal 2026-12-04 i 2026-12-05)
  zwrocil HTTP 404 przy pobieraniu szczegolow i zostal pominiety bez
  dodania. 1 faktycznie dodany, 0 ponad limitem.
- nieruchomosci-online: ok, 41 unikalnych linkow, 8 nowych, 2 pod limitem
  (duplikat tej samej nieruchomosci pod dwoma subdomenami/ID - Kielpin
  27177462 i Kielpin Poduchowny 27177334, identyczna cena/powierzchnia
  1 145 000 zl / 151m2 / 1000m2) i 6 ponad limit (1 540k-1 650k).
- olx: ok, 40 linkow (1 native juz znany + 39 otodom.pl mirror-y zliczone do
  otodom po dedup), 0 nowych native.
- morizon: zablokowane - "Claude Code is unable to fetch from www.morizon.pl"
  (jak zawsze).
- domiporta: ok, 36 znalezionych (35 weryfikowalnych), 18 nowych,
  **wszystkie 18 ponad limit** 1 500 000 zl (1 540k-6 500k zl, w tym kilka
  bardzo duzych/drogich domow w Lomiankach i Warszawie Bialolece do
  760m2/6.5M) - 0 dodanych.
- adresowo: ok, 38 znalezionych, 0 nowych (wszystkie juz znane).
- gethome: ok, 1 znaleziony, 0 nowych (juz znany).
- rynekpierwotny: zablokowane - HTTP 403 (kolejny dzien bloku, trwaly blok,
  bez retry zgodnie z ustalonym wzorcem).
- oferty-net: zablokowane - "Claude Code is unable to fetch from
  www.oferty.net" (jak zawsze).

Liczba ofert odrzuconych z powodu limitu budzetu (>1 500 000 zl) per zrodlo:
nieruchomosci-online: 6, domiporta: 18.

Nowe ogloszenia dodane do offers.json (3): 1 otodom + 2 nieruchomosci-online.

Powiadomienie push: WYSLANE (3 nowe ogloszenia, pelna lista w tresci).
offers.json: rozbudowany z 699 do 702 ofert (3 nowe), brak duplikatow URL
zweryfikowany skryptem (liczba unikalnych URL-i == 702).
geocode.py: ok, dogeokodowano 2 nowe adresy (cache 457 wpisow; adres
otodom ID4u9QB "ul. Wiklinowa, Henrykow, Bialoleka, Warszawa" byl juz w
cache z poprzedniego ogloszenia na tej samej ulicy).
check_inactive.py: ok, checked 702: newly inactive 6 (1x olx HTTP 410,
5x otodom HTTP 410, w tym recydywista ID4DRyP ktory zmienil tresc/tytul
miedzy sprawdzeniami ale zachowal ten sam URL), reactivated 0, unknown 8,
inactive total 109.
index.html: zregenerowany w pelni z aktualnego offers.json (przez
generate_index.py), pogrupowany wg daty first_seen (63 sekcje), sekcja
2026-12-06 na gorze z wyroznieniem (3 oferty).

Nowe ogloszenia (3):
1. otodom - ul. Wiklinowa, Henrykow, Bialoleka, Warszawa - 1 221 347 zl - dom 85.88m2 / dzialka 107.95m2
2. nieruchomosci-online - ul. Brzegowa, Kielpin, Lomianki - 1 145 000 zl - dom 151m2 / dzialka 1000m2
3. nieruchomosci-online - Brzegowa, Kielpin Poduchowny, Lomianki - 1 145 000 zl - dom 151m2 / dzialka 1000m2 (duplikat powyzszej, inna subdomena/ID)

## 2026-12-07 08:45 CET

Wynik: OK (częściowy — 3 źródła zablokowane jak zwykle).

- otodom: PIERWSZY RAZ od 2026-08-12 strona wyników i strony ofert
  WCZYTUJĄ SIĘ (HTTP 200, realna treść) — wcześniej pełna blokada 403 na
  obu poziomach. Znaleziono 37 linków, 3 nowe po deduplikacji po ID
  (reszta to warianty tego samego ID z innym slug-iem — znany wzorzec
  "slug drift" jak u adresowo/domiporta). Z 3 nowych: 1 zwrócił HTTP 410
  Gone (ID9P5lmu, oferta usunięta — pominięta całkowicie, nie liczona do
  limitu), 2 wczytały się poprawnie i obie pod limitem 1 500 000 zl
  (1 249 000 zl i 995 000 zl) — DODANE. Warto sprawdzić ponownie następny
  raz, czy odblokowanie jest trwałe.
- nieruchomosci-online: ok, 14 wyników głównych (Jabłonna) + 29 z sekcji
  "Domy, które mogą Cię zainteresować" (szerszy obszar — ten sam
  długoletni wzorzec co w poprzednich miesiącach, traktowany jak zawsze
  jako część wyniku tego źródła). 43 znalezione, 6 nowych, **wszystkie 6
  ponad limit** 1 500 000 zl (1 540 000 - 1 649 000 zl) — 0 dodanych.
- olx: ok, 42 linki, 1 native (CID3-ID1diqQY) już znany, 41 otodom.pl
  mirror — zgodnie z ustaloną od pewnego czasu praktyką (patrz
  source-reliability.md, update 12-06: "39 olx-mirror merged into
  otodom") te mirror-y są deduplikowane po ID otodom globalnie po
  wszystkich zrodlach, nie tylko po kluczu "otodom"; jeden juz znany ID
  (ID4Eb44) siedzial pod kluczem "olx" z 11-28, co pierwotnie
  spowodowalo falszywy duplikat przy zapisie - poprawione przed
  commitem. Z 41 mirror-ow 1 byl genuinie nowy i pod limitem
  (ID4Eehs, 1 280 000 zl) — DODANY pod kluczem otodom.
- morizon: zablokowane — "Claude Code is unable to fetch from
  www.morizon.pl" (jak zawsze).
- domiporta: ok, 36 znalezionych (27 zweryfikowanych w tekście strony + 9
  z podsumowania modelu), 18 nowych, **wszystkie 18 ponad limit**
  1 500 000 zl (1 540 000 - 6 500 000 zl, w tym duże/drogie domy w
  Łomiankach i Warszawie Białołęce do 760m²/6,5M) — 0 dodanych.
- adresowo: ok, 39 znalezionych, 0 nowych (wszystkie już znane).
- gethome: ok, 1 znaleziony, 0 nowych (już znany).
- rynekpierwotny: zablokowane — HTTP 403 (retry wykonany zgodnie z
  ustalonym wzorcem, drugi raz też 403 — trwały blok, bez zmian).
- oferty-net: zablokowane — "Claude Code is unable to fetch from
  www.oferty.net" (jak zawsze).

Liczba ofert odrzuconych z powodu limitu budżetu (>1 500 000 zł) per
źródło: nieruchomosci-online: 6, domiporta: 18.

Nowe ogłoszenia dodane do offers.json (3): 3 otodom (2 z wlasnej strony
wynikow otodom + 1 z mirrora odnalezionego przez olx).
offers.json: rozbudowany z 702 do 705 ofert (3 nowe), brak duplikatów URL
zweryfikowany skryptem (zarowno per-zrodlo jak i globalnie po calym
pliku).
geocode.py: ok, dogeokodowano 1 nowy adres (cache 458 wpisów; pozostale 2
nowe adresy - "Krubin, Wieliszew" i "ul. Strużańska, Józefów, Nieporęt" -
byly juz w cache z wczesniejszych ogloszen w tych miejscach).
check_inactive.py: uruchomiony dwukrotnie (raz po dodaniu pierwszych 2
wpisow, raz po dodaniu 3-ciego) - pierwszy przebieg na 704 ofertach:
newly inactive 6 (1x nieruchomosci-online "ogloszenie archiwalne", 2x olx
HTTP 410, 3x otodom HTTP 410 — pierwszy raz udalo sie sprawdzic
otodom-owe wpisy, bo zrodlo sie odblokowalo), reactivated 1 (otodom
ID4DO7b znowu aktywne), unknown 8; drugi przebieg na 705 ofertach (po
dodaniu ID4Eehs): newly inactive 0, reactivated 0, unknown 16 (wiecej
przejsciowych bledow siec przy drugim przebiegu, nie realne zmiany),
inactive total 114 stabilnie w obu przebiegach.
index.html: zregenerowany w pełni z aktualnego offers.json (przez
generate_index.py), pogrupowany wg daty first_seen (64 sekcje), sekcja
2026-12-07 na górze z wyróżnieniem (3 oferty).

Nowe ogłoszenia (3):
1. otodom - ul. Kościelna, Kąty Węgierskie, Nieporęt, legionowski, mazowieckie - 1249000 zl - dom 122m2 / dzialka 402m2
2. otodom - Krubin, Wieliszew, legionowski, mazowieckie - 995000 zl - dom 125,5m2 / dzialka 620m2
3. otodom - ul. Strużańska, Józefów, Nieporęt, legionowski, mazowieckie - 1280000 zl - dom 145m2 / dzialka 240m2

## 2026-12-08 08:15 CET

Wynik: OK (częściowy — 3 źródła zablokowane jak zwykle).

- otodom: ok, HTTP 200 na obu poziomach (drugi dzień z rzędu odblokowane,
  po 12-06/12-07). Znaleziono 37 własnych linków (wg nagłówka strony:
  443 wyników łącznie, to tylko strona 1) + 41 linków-mirror otodom.pl
  odnalezionych przez wyszukiwarkę olx. Po deduplikacji po ID globalnie
  (klucze "otodom" + "olx", 344 znane ID) wyszło 12 nowych ID. Z tych 12:
  1 (ID9P5lmx, ścieżka /hpr/) zwrócił HTTP 410 Gone — pominięty całkowicie,
  nie liczony do limitu (ten sam wzorzec niskiej wiarygodności ścieżek
  /hpr/ co ID9P5lmp z 12-05). Pozostałe 11 wczytały się poprawnie i
  **wszystkie 11 pod limitem** 1 500 000 zl (760 000 - 1 495 000 zl) —
  DODANE wszystkie pod kluczem "otodom".
- nieruchomosci-online: ok, 12 wyników głównych (Jabłonna) + 28 z sekcji
  "Domy, które mogą Cię zainteresować" = 40 znalezionych, 4 nowych.
  Z tych 4: 1 pod limitem (Jabłonna, 1 265 000 zl, 113,24m2/321m2,
  ID 27178414) — DODANY; 3 ponad limit (1 550 000 - 1 649 000 zl) —
  odrzucone.
- olx: ok, 42 linki (jeden olx.pl native CID3-ID1diqQY już znany), 41
  otodom.pl mirror (zmergowane do tally otodom powyżej, zgodnie z
  ustaloną praktyką globalnej deduplikacji po ID).
- morizon: zablokowane — "unable to fetch from www.morizon.pl" (jak
  zawsze).
- domiporta: ok, 36 znalezionych, 18 nowych, **wszystkie 18 ponad limit**
  1 500 000 zl (1 540 000 - 6 500 000 zl, w tym duży dom mieszany
  760m2/6,5M w Łomiankach — nowy rekord ceny) — 0 dodanych. Dalszy ciąg
  prawie-permanentnej normy 0%-pod-limitem dla tego źródła.
- adresowo: ok, 39 znalezionych, 0 nowych (wszystkie już znane).
- gethome: ok, 1 znaleziony pod nowym ID (2437905, inny slug niż znane
  2304080/2432778 ale ten sam adres/cena/metraż — Jabłonna, 1 265 000 zl,
  113,24m2/321m2 — kolejna odsłona tej samej inwestycji pod nowym ID),
  pod limitem — DODANY. Identyczny adres/cena/metraż jak nowy wpis
  nieruchomosci-online powyżej — potwierdzony cross-source duplikat tej
  samej fizycznej nieruchomości, oba wiersze zachowane zgodnie z zasadą
  jeden-URL-jeden-wiersz.
- rynekpierwotny: zablokowane — HTTP 403 (jak zawsze, trwały blok).
- oferty-net: zablokowane — "unable to fetch from www.oferty.net" (jak
  zawsze).

Liczba ofert odrzuconych z powodu limitu budżetu (>1 500 000 zł) per
źródło: nieruchomosci-online: 3, domiporta: 18.

Nowe ogłoszenia dodane do offers.json (13): 11 otodom + 1
nieruchomosci-online + 1 gethome.
offers.json: rozbudowany z 705 do 718 ofert (13 nowych), brak duplikatów
URL zweryfikowany skryptem (zarówno per-źródło jak i globalnie po całym
pliku).
geocode.py: ok, dogeokodowano 5 nowych adresów (cache 463 wpisy).
check_inactive.py: uruchomiony raz na 718 ofertach: newly inactive 6
(1x nieruchomosci-online "ogłoszenie archiwalne", 5x otodom HTTP 410),
reactivated 1 (otodom ID4xRBz znowu aktywne), unknown 9, inactive total
119.
index.html: zregenerowany w pełni z aktualnego offers.json (przez
generate_index.py), pogrupowany wg daty first_seen (65 sekcji), sekcja
2026-12-08 na górze z wyróżnieniem (13 ofert).

Nowe ogłoszenia (13):
1. otodom - Skierdy, Jabłonna, legionowski, mazowieckie - 1350000 zl - dom 214,13m2 / dzialka 753m2
2. otodom - ul. Kościelna Droga, Łomianki Dolne, Łomianki, warszawski zachodni, mazowieckie - 1360000 zl - dom 179,2m2 / dzialka 246m2
3. otodom - Skrzeszew, Wieliszew, legionowski, mazowieckie - 829000 zl - dom 130m2 / dzialka 865m2
4. otodom - ul. Łużycka, Łomianki Dolne, Łomianki, warszawski zachodni, mazowieckie - 1290000 zl - dom 121m2 / dzialka 558m2
5. otodom - aleja róż, Nowy Dwór Mazowiecki, nowodworski, mazowieckie - 760000 zl - dom 136m2 / dzialka 502m2
6. otodom - Czosnów, nowodworski, mazowieckie - 849000 zl - dom 136,5m2 / dzialka 616m2
7. otodom - Prochownia, Łomianki, warszawski zachodni, mazowieckie - 1199000 zl - dom 172m2 / dzialka 180m2
8. otodom - Bajkowy, Dziekanów Leśny, Łomianki, warszawski zachodni, mazowieckie - 1225000 zl - dom 143m2 / dzialka 310m2
9. otodom - Kępa Kiełpińska, Łomianki, warszawski zachodni, mazowieckie - 1250000 zl - dom 220m2 / dzialka 3000m2
10. otodom - Włościańska, Łomianki, warszawski zachodni, mazowieckie - 1335000 zl - dom 140m2 / dzialka 335m2
11. otodom - Łomianki, warszawski zachodni, mazowieckie - 1495000 zl - dom 140m2 / dzialka 405m2
12. nieruchomosci-online - Jabłonna, legionowski, mazowieckie - 1265000 zl - dom 113,24m2 / dzialka 321m2
13. gethome - Jabłonna - 1265000 zl - dom 113,24m2 / dzialka 321m2

## 2026-12-09 10:31 CET

Wynik: OK (częściowy — 3 źródła zablokowane jak zwykle).

- otodom: ok, HTTP 200. Strona 1 (37 linków, nagłówek: 432 wyników łącznie
  — tylko pierwsza strona sprawdzona). Po deduplikacji z offers.json: 30
  już znanych, 7 nowych ID. Z tych 7: 1 (ID9P5lmB, ścieżka /hpr/) zwrócił
  HTTP 410 Gone — pominięty całkowicie, nie liczony do limitu (ten sam
  wzorzec niskiej wiarygodności ścieżek /hpr/ jak poprzednio). Pozostałe
  6 wczytały się poprawnie, wszystkie pod limitem 1 500 000 zl
  (591 600 - 1 299 000 zl) — DODANE pod kluczem "otodom".
- nieruchomosci-online: ok, 14 wyników głównych (Jabłonna), 13 już
  znanych, 1 nowy (ID 27181990, ul. Wojciecha, 999 000 zl) — pod limitem,
  DODANY.
- olx: ok, 42 linki znalezione (1 natywny olx.pl już znany, 41
  mirror-linków otodom.pl). Uwaga: agent ekstrahujący URL-e zwrócił je bez
  prefiksu "/pl/" (format "otodom.pl/oferta/..."), co dawało HTTP 404 na
  wszystkich 14 pierwszych próbach — poprawione na "otodom.pl/pl/oferta/..."
  i wszystkie wczytały się poprawnie. Po poprawce i globalnej deduplikacji
  po URL z kluczem "otodom" (zgodnie z ustaloną praktyką scalania mirror-
  linków olx→otodom): 35 z 41 już znanych pod kluczem "otodom", 6
  faktycznie nowych. Z tych 6: wszystkie pod limitem (1 100 000 -
  1 350 000 zl) — DODANE pod kluczem "otodom" (nie "olx").
- morizon: zablokowane — "unable to fetch from www.morizon.pl" (jak
  zawsze).
- domiporta: ok, 36 znalezionych (26 dosłownie + 10 z podsumowania
  modelu, niepotwierdzone), 18 nowych. Z tych 18: **wszystkie 18 ponad
  limit** 1 500 000 zl (1 540 000 - 6 500 000 zl) — odrzucone, nie
  dodane. Potwierdza się znana cecha domiporta: link źródłowy nie filtruje
  faktycznie po cenie.
- adresowo: ok, 39 znalezionych, 38 już znanych, 1 nowy (Kąty Węgierskie,
  ul. Kościelna, 1 249 000 zl) — pod limitem, DODANY.
- gethome: ok, 1 wynik (jedyna oferta w Jabłonnie), już znany, 0 nowych.
- rynekpierwotny: zablokowane — HTTP 403 (jak zawsze, trwały blok).
- oferty-net: zablokowane — "unable to fetch from www.oferty.net" (jak
  zawsze).

Liczba ofert odrzuconych z powodu limitu budżetu (>1 500 000 zł) per
źródło: domiporta: 18.

Nowe ogłoszenia dodane do offers.json (12): 9 otodom (w tym 3 ex-olx
mirror po scaleniu) + 1 nieruchomosci-online + 1 adresowo. Zero nowych
pod kluczem "olx" (wszystkie faktycznie nowe olx-mirror linki scalone do
"otodom").
offers.json: rozbudowany z 718 do 730 ofert (12 nowych), brak duplikatów
URL zweryfikowany skryptem (zarówno per-źródło jak i globalnie po całym
pliku).
geocode.py: ok, dogeokodowano 5 nowych adresów (cache 468 wpisów).
check_inactive.py: uruchomiony raz na 730 ofertach (pierwsza próba ubita
po 10 min limitu w tle bez zapisu, powtórzona z wydłużonym limitem):
newly inactive 14 (1x nieruchomosci-online "ogłoszenie archiwalne", 6x
adresowo "przekierowanie na listę", 7x otodom HTTP 410 — w tym jedna z
dzisiejszych nowych ofert, ID4EkiK, zniknęła między dodaniem a
sprawdzeniem), reactivated 4 (olx), unknown 12, inactive total 129.
index.html: zregenerowany w pełni z aktualnego offers.json (przez
generate_index.py), pogrupowany wg daty first_seen (66 sekcji), sekcja
2026-12-09 na górze z wyróżnieniem (12 ofert).

Nowe ogłoszenia (12):
1. otodom - Jabłonna, legionowski, mazowieckie - 999000 zl - dom 97,41m2 / dzialka 326m2
2. otodom - Skrzeszew, Wieliszew, legionowski, mazowieckie - 869000 zl - dom 128,76m2 / dzialka 1009m2
3. otodom - Józefów, Nieporęt, legionowski, mazowieckie - 1299000 zl - dom 115,19m2 / dzialka 375m2
4. otodom - ul. Podleśna, Łomianki, warszawski zachodni, mazowieckie - 591600 zl - dom 120m2 / dzialka 1000m2
5. otodom - Jabłonna, legionowski, mazowieckie - 1265000 zl - dom 113m2 / dzialka 320m2
6. otodom - ul. Jana Kozietulskiego, Legionowo, legionowski, mazowieckie - 1200000 zl - dom 130m2 / dzialka 196m2
7. otodom - Graniczna, Legionowo, legionowski, mazowieckie - 1199000 zl - dom 96,25m2 / dzialka 110m2
8. otodom - ul. Strużańska, Józefów, Nieporęt, legionowski, mazowieckie - 1350000 zl - dom 175m2 / dzialka 171m2
9. otodom - Legionowo, legionowski, mazowieckie - 1349000 zl - dom 139,2m2 / dzialka 810m2
10. otodom - Łomianki, warszawski zachodni, mazowieckie - 1155000 zl - dom 105,76m2 / dzialka 384m2
11. nieruchomosci-online - ul. Wojciecha, Jabłonna, legionowski, mazowieckie - 999000 zl - dom 176,91m2 / dzialka 213m2
12. adresowo - ul. Kościelna, Kąty Węgierskie, gmina Nieporęt, powiat legionowski, mazowieckie - 1249000 zl - dom 122m2 / dzialka 402m2

## 2026-12-11 09:01 CET

Wynik: OK (częściowy — 3 źródła zablokowane jak zwykle: morizon, rynekpierwotny, oferty-net).

- otodom: ok, HTTP 200 — pierwszy raz od dawna brak blokady 403, zarówno na
  stronie wyszukiwania jak i na wszystkich sprawdzonych podstronach ofert
  (poprzednio w memory odnotowane jako trwale zablokowane; to się zmieniło).
  Strona 1 (437 wyników łącznie, tylko pierwsza strona sprawdzona): 34 linki
  dosłowne + 3 niepotwierdzone z podsumowania modelu — te 3 pominięte z
  ostrożności. Po deduplikacji z offers.json: 23 już znane, 11 nowych.
  Wszystkie 11 pod limitem 1 500 000 zł (829 999 - 1 399 999 zł) — DODANE.
  Jedna z nowych (Osiedle Morwowa, ID4k4BW) miała ewidentnie błędną wartość
  dzialka_m2 (190390 m2 = ~19 ha dla segmentu w zabudowie szeregowej) —
  zapisana jako "-" zamiast ufać tej liczbie.
- nieruchomosci-online: ok, 14 wyników w sekcji "Znaleziono 14 ogłoszeń"
  (Jabłonna) — wszystkie 14 już znane, 0 nowych. (Strona zwróciła też 27
  linków w sekcji "Domy, które mogą Cię zainteresować" — pominięte, to nie
  wyniki wyszukiwania.)
- olx: ok, 42 linki (2 natywne olx.pl, 40 mirror otodom.pl). Po globalnej
  deduplikacji: 1 nowy mirror (ID4DTPg, pod limitem) — DODANY pod kluczem
  "otodom", zgodnie z ustaloną praktyką scalania otodom.pl-mirror linków z
  olx (patrz log 2026-12-09), nie pod "olx". Drugi "nowy" link na olx
  (ID4Cwb0) był literalnie tym samym URL-em, który znalazła też bezpośrednia
  wyszukiwarka otodom — zapisany raz, pod "otodom".
- morizon: zablokowane — "unable to fetch from www.morizon.pl" (jak zawsze).
- domiporta: ok, 36 znalezionych (26 dosłownie + 10 z podsumowania modelu,
  niepotwierdzone), 18 nowych. **Wszystkie 18 ponad limit** 1 500 000 zł
  (1 540 000 - 6 500 000 zł) — odrzucone. Potwierdza się znana cecha
  domiporta: ignoruje własny filtr ceny.
- adresowo: ok, 39 znalezionych, 36 już znanych, 3 nowe (Dosin/gmina Serock
  1 255 000 zł, Topolina/gmina Wieliszew 1 100 000 zł, ul. Cisowa/Chotomów
  gmina Jabłonna 1 107 000 zł) — wszystkie pod limitem, DODANE.
- gethome: ok, 1 wynik (jedyna oferta w Jabłonnie), już znany, 0 nowych.
- rynekpierwotny: zablokowane — HTTP 403 (jak zawsze, trwały blok).
- oferty-net: zablokowane — "unable to fetch from www.oferty.net" (jak
  zawsze).

Liczba ofert odrzuconych z powodu limitu budżetu (>1 500 000 zł) per
źródło: domiporta: 18.

Nowe ogłoszenia dodane do offers.json (15): 12 otodom (w tym 1 ex-olx
mirror po scaleniu) + 3 adresowo. Zero nowych pod kluczem "olx".
offers.json: rozbudowany z 730 do 745 ofert (15 nowych), brak duplikatów
URL zweryfikowany skryptem (zarówno per-źródło jak i globalnie po całym
pliku).
geocode.py: ok, dogeokodowano 9 nowych adresów (cache 477 wpisów).
check_inactive.py: checked 745: newly inactive 10, reactivated 6, unknown
9, inactive total 133.
index.html: zregenerowany w pełni z aktualnego offers.json (przez skrypt),
pogrupowany wg daty first_seen (67 sekcji), sekcja 2026-12-11 na górze z
wyróżnieniem (15 ofert).

Nowe ogłoszenia (15):
1. otodom - ul. Kościelna 59,59A, Łajski, Wieliszew, legionowski - 1 050 000 zł - dom 138,16m2 / dzialka 500m2
2. otodom - Armii Poznań, Łomianki, warszawski zachodni - 1 145 000 zł - dom 107m2 / dzialka 1000m2
3. otodom - ul. Familijna, Skrzeszew, Wieliszew, legionowski - 1 330 000 zł - dom 164m2 / dzialka 723m2
4. otodom - Morwowa, Białołęka Dworska, Warszawa - 1 399 999 zł - dom 133m2 / dzialka -
5. otodom - ul. Kazimierza Pułaskiego, Henryków, Warszawa - 1 089 000 zł - dom 111m2 / dzialka 120m2
6. otodom - Henryków, Warszawa - 1 290 000 zł - dom 124,36m2 / dzialka 23m2
7. otodom - Henryków, Warszawa - 1 290 000 zł - dom 124,63m2 / dzialka 23m2
8. otodom - Henryków, Warszawa - 1 290 000 zł - dom 125,01m2 / dzialka 23m2
9. otodom - ul. Familijna, Skrzeszew, Wieliszew, legionowski - 870 000 zł - dom 98,28m2 / dzialka 753m2
10. otodom - Marysieńki, Olszewnica Stara, Wieliszew, legionowski - 829 999 zł - dom 117m2 / dzialka 600m2
11. otodom - Łomianki Dolne, Łomianki, warszawski zachodni - 1 290 000 zł - dom 120m2 / dzialka 260m2
12. otodom - Nowodwory, Białołęka, Warszawa - 1 099 000 zł - dom 69,4m2 / dzialka 225m2
13. adresowo - Dosin, gmina Serock, powiat legionowski - 1 255 000 zł - dom 119m2 / dzialka 843m2
14. adresowo - Topolina, gmina Wieliszew, powiat legionowski - 1 100 000 zł - dom 93m2 / dzialka 1532m2
15. adresowo - ul. Cisowa, Chotomów, gmina Jabłonna, powiat legionowski - 1 107 000 zł - dom 117m2 / dzialka 500m2

## 2026-12-12 22:38 CET

Wynik: OK (częściowy — 2 źródła zablokowane: rynekpierwotny, oferty-net).

- otodom: ok, HTTP 200, strona 1 (442 wyniki łącznie). 35 linków weryfikowanych
  verbatim + 2 niepotwierdzone z podsumowania modelu (pominięte z ostrożności).
  Po deduplikacji z offers.json i globalnie: 5 nowych (4 potencjalne duplikaty
  z linkami znalezionymi też przez olx odrzucone jako już-znane-gdzie-indziej).
  Wszystkie 5 pod limitem 1 500 000 zł (799 000 - 1 312 168 zł) — DODANE.
- nieruchomosci-online: ok, "Znaleziono 15 ogłoszeń" (Jabłonna). 13 już znanych,
  2 nowe — para pod tym samym adresem (Aleja Kardynała Stefana Wyszyńskiego 20,
  Jabłonna, dwie oferty deweloperskie City Dreams, różne metraże/ceny). Oba pod
  limitem (999 999 zł, 1 199 000 zł) — DODANE.
- olx: ok, 44 linki (3 natywne olx.pl + 41 mirror otodom.pl na stronie 1 z 74).
  Mirror linki scalone pod kluczem "otodom" (zgodnie z ustaloną praktyką) — po
  scaleniu z wynikami bezpośredniego wyszukiwania otodom, 0 dodatkowych nowych.
  3 natywne olx.pl linki — wszystkie już znane, 0 nowych pod "olx".
- morizon: PIERWSZY RAZ fetch się powiódł (HTTP 200) — wcześniej trwale
  zablokowane ("unable to fetch"), teraz dostępne, podobnie jak otodom się
  odblokował 2026-12-11. BOOTSTRAP (brak klucza "morizon" w offers.json) — 26
  ogłoszeń znalezionych (+ być może więcej na kolejnych stronach, niesprawdzone),
  wszystkie 26 pod limitem 1 500 000 zł (899 000 - 1 464 000 zł) — DODANE do
  offers.json, ale BEZ powiadomienia push (zgodnie z zasadą bootstrapu). Zawiera
  dwie para-duplikaty (Skierdy 214m2 pod dwoma ID, Jabłonna ul. 1 Maja 119m2 pod
  dwoma ID z różnymi cenami) — zapisane jako osobne wiersze, każdy pod własnym URL.
- domiporta: ok, 161 ogłoszeń łącznie (Jabłonna). 27 weryfikowanych verbatim +
  9 niepotwierdzonych z podsumowania (pominięte). Po deduplikacji: 15 nowych,
  **wszystkie 15 ponad limit** 1 500 000 zł (1 540 000 - 6 500 000 zł) —
  odrzucone. Potwierdza się znana cecha domiporta: ignoruje własny filtr ceny,
  tym razem z bardzo dużymi/drogimi domami (Łomianki do 760m2/6,5mln).
- adresowo: ok, 39 znalezionych (z 131 łącznie), 38 już znanych, 1 nowy
  (ul. Kolejowa, Legionowo, 1 150 000 zł, dom szeregowy 80,29m2) — pod limitem,
  DODANY.
- gethome: ok, 1 wynik (jedyna oferta w Jabłonnie), już znany, 0 nowych.
- rynekpierwotny: zablokowane — HTTP 403 (jak zwykle).
- oferty-net: zablokowane — "Claude Code is unable to fetch from www.oferty.net"
  (jak zwykle).

Liczba ofert odrzuconych z powodu limitu budżetu (>1 500 000 zł) per źródło:
domiporta: 15.

Nowe ogłoszenia dodane do offers.json ogółem: 34 (8 genuinie nowych +
powiadomionych: 5 otodom + 2 nieruchomosci-online + 1 adresowo; 26 morizon
jako bootstrap bez powiadomienia). offers.json: rozbudowany z 745 do 779 ofert,
brak duplikatów URL zweryfikowany (779 unikalnych na 779 łącznie).
geocode.py: ok, dogeokodowano 26 nowych adresów (cache 503 wpisy); 1 adres
("Jabłonna, inwestycja Przy Marmurowej") nie dał się zgeokodować — zbyt
nieprecyzyjny.
check_inactive.py: checked 779: newly inactive 12, reactivated 4, unknown 35,
inactive total 141.
index.html: zregenerowany w pełni z aktualnego offers.json (przez skrypt),
pogrupowany wg daty first_seen (68 sekcji), sekcja 2026-12-12 na górze z
wyróżnieniem (34 oferty, w tym 26 bootstrapowych morizon bez powiadomienia).

Nowe ogłoszenia z powiadomieniem push (8):
1. otodom - Legionowo, legionowski, mazowieckie - 799 000 zł - dom 113,9m2 / dzialka 160m2
2. otodom - ul. Wiklinowa, Henryków, Białołęka, Warszawa - 1 312 168 zł - dom 85,81m2 / dzialka 178,02m2
3. otodom - Szczęśliwa, Michałów-Grabina, Nieporęt, legionowski - 1 249 000 zł - dom 131,94m2 / dzialka 600m2
4. otodom - ul. Księcia Ziemowita III, Nowy Dwór Mazowiecki, nowodworski - 1 300 000 zł - dom 181,8m2 / dzialka 216m2
5. otodom - Kolejowa, Łajski, Wieliszew, legionowski - 1 249 000 zł - dom 116m2 / dzialka 95m2
6. nieruchomosci-online - Aleja Kardynała Stefana Wyszyńskiego 20, Jabłonna - 999 999 zł - dom 134m2 / dzialka 170m2
7. nieruchomosci-online - Aleja Kardynała Stefana Wyszyńskiego 20, Jabłonna - 1 199 000 zł - dom 155,79m2 / dzialka 234m2
8. adresowo - ul. Kolejowa, Legionowo, powiat legionowski - 1 150 000 zł - dom 80,29m2 / dzialka 146m2

Push notification wysłany (dostawa na telefon nieudana — Remote Control
nieaktywne — zgodnie z oczekiwaniami).

## 2026-12-14 10:09 CET

Status per źródło:
- otodom: ok, 37 linków własnego wyszukiwania (HTTP 200, odblokowany już od
  2026-12-09, stabilnie). Po deduplikacji z offers.json: 4 nowe. Jedna
  (ID9P5lmQ, ścieżka `/hpr/`) zwróciła HTTP 410 Gone — pominięta bez liczenia
  do limitu (zgodnie z ustalonym wzorcem niskiej pewności ścieżek `/hpr/`).
  Pozostałe 3 pod limitem 1 500 000 zł (1 208 000 - 1 495 000 zł) — DODANE.
  Dwie z nich (ID4AuWE/ID4AuW6, lokale 7a/7b, 105,76m2) to para bliźniacza
  pod osobnymi ID — osobne wiersze zgodnie z zasadą jeden-URL-jeden-wiersz.
- nieruchomosci-online: ok, 41 linków (15 głównych + 26 z widgetu "Domy, które
  mogą Cię zainteresować"). Po deduplikacji: 2 nowe, oba pod limitem
  (1 107 000 zł Chotomów/Cisowa, 1 150 000 zł Łomianki Dolne/Bacha) — DODANE.
- olx: ok, 44 linki (2 natywne olx.pl + 42 mirror otodom.pl na stronie 1 z 74).
  Mirror linki scalone pod kluczem "otodom" — po scaleniu 0 dodatkowych nowych.
  2 natywne olx.pl linki — oba już znane, 0 nowych pod "olx".
- morizon: ok, 26 linków, wszystkie już znane (dodane jako bootstrap
  2026-12-12) — 0 nowych.
- domiporta: ok, 36 znalezionych (z 161 łącznie, strona 1). Po deduplikacji:
  18 nowych, **wszystkie 18 ponad limit** 1 500 000 zł (1 540 000 -
  6 500 000 zł, w tym 760m2 dom+lokal usługowy w Łomiankach za 6,5mln) —
  odrzucone. Zgodne ze znanym wzorcem: domiporta niemal zawsze ponad limitem.
- adresowo: ok, 39 znalezionych (z 131 łącznie), wszystkie 39 już znane —
  0 nowych.
- gethome: ok, 1 wynik (jedyna oferta w Jabłonnie, ID 2437905), już znany —
  0 nowych.
- rynekpierwotny: zablokowane — HTTP 403 (jak zwykle).
- oferty-net: zablokowane — "Claude Code is unable to fetch from
  www.oferty.net" (jak zwykle; wciąż brak klucza "oferty-net" w offers.json).

Liczba ofert odrzuconych z powodu limitu budżetu (>1 500 000 zł) per źródło:
domiporta: 18.

Nowe ogłoszenia dodane do offers.json ogółem: 5 (3 otodom + 2
nieruchomosci-online), wszystkie genuinie nowe i powiadomione push.
offers.json: rozbudowany z 779 do 784 ofert, brak duplikatów URL
zweryfikowany (784 unikalnych na 784 łącznie).
geocode.py: ok, dogeokodowano 3 nowe adresy (cache 506 wpisów).
check_inactive.py: checked 784: newly inactive 7, reactivated 3, unknown 35,
inactive total 145.
index.html: zregenerowany w pełni z aktualnego offers.json (przez skrypt
generate_index.py), pogrupowany wg daty first_seen (69 sekcji), sekcja
2026-12-14 na górze z wyróżnieniem (5 ofert).

Nowe ogłoszenia z powiadomieniem push (5):
1. otodom - Łomianki, warszawski zachodni, mazowieckie - 1 208 000 zł - dom 105,76m2 / dzialka 565m2
2. otodom - Łomianki, warszawski zachodni, mazowieckie - 1 230 000 zł - dom 105,76m2 / dzialka 544m2
3. otodom - ul. Weteranów, Henryków, Białołęka, Warszawa - 1 495 000 zł - dom 119,77m2 / dzialka 200m2
4. nieruchomosci-online - ul. Cisowa, Chotomów, Jabłonna - 1 107 000 zł - dom 117m2 / dzialka 500m2
5. nieruchomosci-online - ul. Bacha, Łomianki Dolne, Łomianki - 1 150 000 zł - dom 81m2 / dzialka 269m2

Push notification wysłany.

## 2026-12-15 08:32 CET

Status per źródło:
- otodom: ok, 37 linków własnego wyszukiwania (HTTP 200, stabilnie
  odblokowany). Po deduplikacji: 4 nowe, wszystkie pod limitem 1 500 000 zł
  (999 000 - 1 410 000 zł) — DODANE. Jedna (ID9P5lmS, ścieżka `/hpr/`)
  zwróciła HTTP 410 Gone — pominięta bez liczenia do limitu (zgodnie ze
  znanym wzorcem niskiej pewności ścieżek `/hpr/`). Jedna z dodanych
  (ul. Lubeckiego, Legionowo, ID4EpnZ, 1 299 000 zł) to prawdopodobnie
  ten sam fizyczny dom co nowa oferta nieruchomosci-online poniżej (ten sam
  adres/cena) — oba wiersze zachowane zgodnie z zasadą jeden-URL-jeden-wiersz.
- nieruchomosci-online: ok, 41 linków (głównych + widget "Domy, które mogą
  Cię zainteresować"). Po deduplikacji: 4 nowe, 2 pod limitem — DODANE
  (1 299 000 zł ul. Lubeckiego/Legionowo — duplikat krzyżowy z otodom
  powyżej; 1 449 000 zł ul. Kościuszki 19A/Legionowo). Pozostałe 2 ponad
  limitem (1 599 000 zł Kiełpin Poduchowny, 1 630 000 zł Legionowo) —
  odrzucone.
- olx: ok, 114 linków na stronie (8 natywnych olx.pl + mirror otodom.pl).
  Po deduplikacji natywnych: 1 nowy, pod limitem (1 300 000 zł Warszawa
  Białołęka/Rajgrasowa) — DODANY.
- domiporta: ok, 36 znalezionych. Po deduplikacji: 18 nowych, **wszystkie
  18 ponad limit** 1 500 000 zł (1 540 000 - 6 500 000 zł, w tym 760m2
  dom+lokal usługowy w Łomiankach za 6,5mln) — odrzucone. Zgodne ze znanym
  wzorcem niemal stałego przekraczania limitu przez tę stronę.
- adresowo: ok, 39 znalezionych, wszystkie już znane — 0 nowych.
- gethome: ok, 1 znaleziony, już znany — 0 nowych.
- morizon: ok, 26 znalezionych, wszystkie już znane (bootstrap 2026-12-12)
  — 0 nowych.
- rynekpierwotny: zablokowane — HTTP 403 (jak zwykle, próbowano dwukrotnie).
- oferty-net: zablokowane (jak zwykle; wciąż brak klucza "oferty-net" w
  offers.json).

Liczba ofert odrzuconych z powodu limitu budżetu (>1 500 000 zł) per źródło:
domiporta: 18.

Nowe ogłoszenia dodane do offers.json ogółem: 7 (4 otodom + 2
nieruchomosci-online + 1 olx), wszystkie genuinie nowe i powiadomione push.
offers.json: rozbudowany z 784 do 791 ofert, brak duplikatów URL
zweryfikowany (791 unikalnych na 791 łącznie).
geocode.py: ok, dogeokodowano 3 nowe adresy (cache 509 wpisów).
check_inactive.py: checked 791: newly inactive 6, reactivated 1, unknown 35,
inactive total 150.
index.html: zregenerowany w pełni z aktualnego offers.json (przez skrypt
generate_index.py), pogrupowany wg daty first_seen (70 sekcji), sekcja
2026-12-15 na górze z wyróżnieniem (7 ofert).

Nowe ogłoszenia z powiadomieniem push (7):
1. otodom - Łomianki, warszawski zachodni, mazowieckie - 1 410 000 zł - dom 105,76m2 / dzialka 815m2
2. otodom - ul. Franciszka Ksawerego Lubeckiego, Legionowo - 1 299 000 zł - dom 119m2 / dzialka 150m2
3. otodom - Jabłonna, legionowski, mazowieckie - 999 000 zł - dom 97,41m2 / dzialka 326m2
4. otodom - Mazowiecka, Rajszew, Jabłonna - 1 200 000 zł - dom 109,3m2 / dzialka 1000m2
5. nieruchomosci-online - ul. Lubeckiego, Legionowo - 1 299 000 zł - dom 119m2 / dzialka 150m2
6. nieruchomosci-online - ul. Kościuszki 19A, Legionowo - 1 449 000 zł - dom 218m2 / dzialka 340m2
7. olx - Warszawa, Białołęka, ul. Rajgrasowa - 1 300 000 zł - dom 122m2 / dzialka 375m2

Push notification wysłany.

## 2026-12-16 08:04 CET

Przebieg zorganizowany jako po jednym agencie badawczym na źródło (otodom+olx
połączone w jednego agenta ze względu na silne nakładanie się ofert), każdy
tylko pobierał i raportował strukturalnie NOWE/MARTWE/PODSUMOWANIE —
wszystkie zapisy do offers.json wykonał koordynator sam, seryjnie, przez
wh.py add (bez równoległych zapisów).

Status per źródło:
- otodom: ok, 74 surowe linki (35 z własnej wyszukiwarki + 39 mirror
  otodom.pl z olx), po deduplikacji wg ID (sprawdzone też wobec klucza
  "olx" i całego offers.json): 5 nowych, 4 DODANE pod limitem 1 500 000 zł
  (809 000 - 1 300 000 zł), 1 martwa (ID9P5lmW, ścieżka `/hpr/`, HTTP 410 -
  zgodnie ze znanym wzorcem niskiej pewności tych ścieżek).
- olx: ok, 2 natywne linki olx.pl znalezione, oba już znane — 0 nowych.
- nieruchomosci-online: ok, 41 linków (14 głównych + 27 widget "Domy, które
  mogą Cię zainteresować"). Po deduplikacji: 3 nowe, **wszystkie 3 ponad
  limit** (1 595 000 - 1 650 000 zł) — odrzucone.
- domiporta: ok, 36 znalezionych. Po deduplikacji: 18 nowych, **wszystkie
  18 ponad limit** 1 500 000 zł (1 540 000 - 6 500 000 zł, w tym 760m2
  dom w Łomiankach za 6,5mln) — odrzucone. Zgodne ze znanym wzorcem niemal
  stałego przekraczania limitu przez tę stronę.
- adresowo: ok, 39 znalezionych, wszystkie już znane — 0 nowych.
- gethome: ok, 1 znaleziony, już znany — 0 nowych.
- morizon: ok, 25 znalezionych, wszystkie już znane — 0 nowych.
- rynekpierwotny: zablokowane — HTTP 403 (jak zwykle, próbowano dwukrotnie).
- oferty-net: zablokowane ("unable to fetch", jak zwykle; wciąż brak klucza
  "oferty-net" w offers.json).

Liczba ofert odrzuconych z powodu limitu budżetu (>1 500 000 zł) per źródło:
nieruchomosci-online: 3, domiporta: 18.

Nowe ogłoszenia dodane do offers.json ogółem: 4 (wszystkie otodom), wszystkie
genuinie nowe i powiadomione push.
offers.json: rozbudowany z 791 do 795 ofert, brak duplikatów URL
zweryfikowany (795 unikalnych na 795 łącznie).
geocode.py: ok, dogeokodowano 1 nowy adres (cache 510 wpisów).
check_inactive.py: checked 795: newly inactive 5, reactivated 8, unknown 35,
inactive total 147.
index.html: zregenerowany w pełni z aktualnego offers.json (przez skrypt
generate_index.py), pogrupowany wg daty first_seen (71 sekcji), sekcja
2026-12-16 na górze z wyróżnieniem (4 oferty).

Nowe ogłoszenia z powiadomieniem push (4):
1. otodom - Łomianki, warszawski zachodni, mazowieckie - 1 290 000 zł - dom 105,76m2 / dzialka 424m2
2. otodom - Michałów-Grabina, Nieporęt, legionowski, mazowieckie - 1 284 964 zł - dom 140,28m2 / dzialka 121,82m2
3. otodom - ul. Armii Poznań, Łomianki, warszawski zachodni, mazowieckie - 1 300 000 zł - dom 98m2 / dzialka 325m2
4. otodom - ul. Grudzie, Legionowo, legionowski, mazowieckie - 809 000 zł - dom 99m2 / dzialka 320m2

Push notification wysłany.

## 2026-12-19 08:04 CET

- otodom: ok, 36 znalezionych (strona 1 z 437), 6 nowych; 5 dodanych, 1 błąd
  (HTTP 410 Gone - oferta usunięta w trakcie sprawdzania:
  .../hpr/pl/oferta/dom-3-pokoje-87-m2-winda-ID9P5ln4).
- nieruchomosci-online: ok, 14 znalezionych, wszystkie już znane — 0 nowych.
- olx: ok, 42 znalezionych (głównie przekierowania do otodom), 2 nowe, oba
  dodane.
- morizon: ok, 24 znalezionych (strona 1), wszystkie już znane — 0 nowych.
- domiporta: ok, 36 znalezionych (strona 1 z 165), 18 nowych adresów. Z tego
  10 odrzucono z powodu limitu budżetu (>1 500 000 zł: np. dom w Łomiankach
  za 6 500 000 zł, Chotomów za 2 650 000 zł) i 8 nie udało się pobrać (HTTP
  500 ze strony domiporta.pl, błąd trwały w trakcie próby) — 0 dodanych.
  Zgodne ze znanym wzorcem przekraczania limitu przez tę stronę.
- adresowo: ok, 39 znalezionych, 1 nowy, dodany (Izabelin-Dziekanówek, gm.
  Czosnów, powiat nowodworski — szeroki promień wyszukiwania adresowo).
- gethome: ok, 1 znaleziony, już znany — 0 nowych.
- rynekpierwotny: zablokowane — HTTP 403 (jak zwykle).
- oferty-net: zablokowane ("unable to fetch", jak zwykle; wciąż brak klucza
  "oferty-net" w offers.json — pierwszy bootstrap wciąż się nie udał).

Liczba ofert odrzuconych z powodu limitu budżetu (>1 500 000 zł) per źródło:
domiporta: 10.
Liczba ofert nie pobranych z powodu błędu serwera (HTTP 500/410), per źródło:
otodom: 1, domiporta: 8.

Nowe ogłoszenia dodane do offers.json ogółem: 8 (5 otodom, 2 olx, 1
adresowo), wszystkie genuinie nowe i powiadomione push.
offers.json: rozbudowany z 802 do 810 ofert, brak duplikatów URL
zweryfikowany (810 unikalnych na 810 łącznie).
geocode.py: ok, dogeokodowano 3 nowe adresy (cache 515 wpisów).
check_inactive.py: checked 810: newly inactive 7, reactivated 1, unknown 56,
inactive total 163.
index.html: zregenerowany w pełni z aktualnego offers.json, pogrupowany wg
daty first_seen (73 sekcje), sekcja 2026-12-19 na górze z wyróżnieniem (8
ofert).

Nowe ogłoszenia z powiadomieniem push (8):
1. otodom - ul. Grudzie, Legionowo, legionowski, mazowieckie - 889000 zl - dom 112.4m2 / dzialka 350m2
2. otodom - Białołęka Dworska, Białołęka, Warszawa, mazowieckie - 1199000 zl - dom 124m2 / dzialka 121m2
3. otodom - Jabłonna, Jabłonna, legionowski, mazowieckie - 850000 zl - dom 87.26m2 / dzialka 100m2
4. otodom - Legionowo, legionowski, mazowieckie - 835000 zl - dom 118.43m2 / dzialka 160m2
5. otodom - Legionowo, legionowski, mazowieckie - 835000 zl - dom 118.43m2 / dzialka 160m2
6. olx - Jabłonna, ul. Piaskowa - 1149000 zl - dom 144m2 / dzialka 961m2
7. olx - Łomianki, warszawski zachodni, mazowieckie - 915000 zl - dom 88.05m2 / dzialka 313m2
8. adresowo - ul. Kolejowa, Izabelin-Dziekanówek, gmina Czosnów, powiat nowodworski - 1190000 zl - dom 93.4m2 / dzialka 428m2

Push notification wysłany.
## 2026-12-21 11:38 CET

- otodom: ok, 37 znalezionych (strona 1 z 434), połączone z 38 przekierowaniami
  z olx (globalna deduplikacja po ID), 3 nowe po deduplikacji; 2 dodane pod
  limitem (Kolejowa 124, Legionowo - 865000 zl; Łomianki - 1040250 zl), 1 błąd
  (HTTP 410 Gone - znana martwa rodzina linków /hpr/pl/oferta/...ID9P5ln*:
  .../hpr/pl/oferta/dom-3-pokoje-97-m2-garaz-ID9P5lna).
- nieruchomosci-online: ok, 41 znalezionych (14 główne + 27 "polecane"), 2
  nowe, oba odrzucone z powodu limitu budżetu (1 550 000 zl i 1 595 000 zl) -
  0 dodanych.
- olx: ok, 39 znalezionych (38 przekierowań do otodom, już ujętych w puli
  otodom; 1 natywny link olx.pl - już znany), 0 nowych.
- morizon: ok, 24 znalezionych (strona 1), wszystkie już znane - 0 nowych.
- domiporta: ok, 36 znalezionych (strona 1 z 165), 18 nowych adresów,
  wszystkie 18 odrzucone z powodu limitu budżetu (1 540 000 - 6 500 000 zl,
  m.in. dom + lokal usługowy w Łomiankach za 6 500 000 zl) - 0 dodanych.
  Zgodne ze znanym wzorcem niemal permanentnego przekraczania limitu przez tę
  stronę.
- adresowo: ok, 39 znalezionych, wszystkie już znane - 0 nowych.
- gethome: ok, 1 znaleziony, już znany - 0 nowych.
- rynekpierwotny: zablokowane - HTTP 403 (jak zwykle, trwała blokada).
- oferty-net: zablokowane ("Claude Code is unable to fetch from
  www.oferty.net"; wciąż brak klucza "oferty-net" w offers.json - pierwszy
  bootstrap wciąż się nie udał).

Liczba ofert odrzuconych z powodu limitu budżetu (>1 500 000 zł) per źródło:
nieruchomosci-online: 2, domiporta: 18.

Nowe ogłoszenia dodane do offers.json ogółem: 2 (oba otodom), genuinie nowe i
powiadomione push.
offers.json: rozbudowany z 810 do 812 ofert, brak duplikatów URL
zweryfikowany (812 unikalnych na 812 łącznie).
geocode.py: ok, dogeokodowano 1 nowy adres (cache 516 wpisów).
check_inactive.py: checked 812: newly inactive 13, reactivated 3, unknown 36,
inactive total 173.
index.html: zregenerowany w pełni z aktualnego offers.json, pogrupowany wg
daty first_seen (74 sekcje), sekcja 2026-12-21 na górze z wyróżnieniem (2
oferty).

Nowe ogłoszenia z powiadomieniem push (2):
1. otodom - Kolejowa 124, Legionowo, legionowski, mazowieckie - 865000 zl - dom 105m2 / dzialka 25m2
2. otodom - Łomianki, warszawski zachodni, mazowieckie - 1040250 zl - dom 117m2 / dzialka 220m2

Push notification wysłany.
## 2026-12-22 08:36 CET

- otodom: ok, 36 znalezionych (strona 1 z 431), 3 nowe, wszystkie 3 dodane
  pod limitem (Wieliszew/Topolina - 1 100 000 zl; Józefów/Strużańska -
  1 350 000 zl; Łomianki Dolne/Łużycka - 1 290 000 zl).
- nieruchomosci-online: ok, 41 znalezionych (14 główne + 27 "polecane"), 2
  nowe; 1 dodany pod limitem (Łomianki Dolne/Łużycka - 1 290 000 zl, ten sam
  dom co na otodom/adresowo pod innym URL), 1 odrzucony z powodu limitu
  budżetu (Legionowo/Grudzie - 1 550 000 zl).
- olx: ok, 40 znalezionych (39 przekierowań do otodom, już ujętych w puli
  otodom; 1 natywny link olx.pl - już znany), 0 nowych.
- morizon: ok, 24 znalezionych (strona 1), wszystkie już znane - 0 nowych.
- domiporta: ok, 36 znalezionych (strona 1 z 167), 18 nowych adresów,
  wszystkie 18 odrzucone z powodu limitu budżetu (1 540 000 - 6 500 000 zl) -
  0 dodanych. Zgodne ze znanym wzorcem niemal permanentnego przekraczania
  limitu przez tę stronę.
- adresowo: ok, 39 znalezionych, 1 nowy, dodany pod limitem (Łomianki
  Dolne/Łużycka - 1 290 000 zl, ten sam dom co na otodom/n-online pod innym
  URL).
- gethome: ok, 1 znaleziony, już znany - 0 nowych.
- rynekpierwotny: zablokowane - HTTP 403 (jak zwykle, trwała blokada).
- oferty-net: zablokowane ("Claude Code is unable to fetch from
  www.oferty.net"; wciąż brak klucza "oferty-net" w offers.json - pierwszy
  bootstrap wciąż się nie udał).

Liczba ofert odrzuconych z powodu limitu budżetu (>1 500 000 zł) per źródło:
nieruchomosci-online: 1, domiporta: 18.

Nowe ogłoszenia dodane do offers.json ogółem: 5 (3 otodom, 1
nieruchomosci-online, 1 adresowo), genuinie nowe i powiadomione push.
offers.json: rozbudowany z 812 do 817 ofert, brak duplikatów URL
zweryfikowany (817 unikalnych na 817 łącznie).
geocode.py: ok, dogeokodowano 3 nowe adresy (cache 519 wpisów).
check_inactive.py: checked 817: newly inactive 4, reactivated 0, unknown 36,
inactive total 177.
index.html: zregenerowany w pełni z aktualnego offers.json, pogrupowany wg
daty first_seen (75 sekcji), sekcja 2026-12-22 na górze z wyróżnieniem (5
ofert).

Nowe ogłoszenia z powiadomieniem push (5):
1. otodom - Topolina, Wieliszew, legionowski, mazowieckie - 1100000 zl - dom 100m2 / dzialka 1532m2
2. otodom - ul. Strużańska, Józefów, Nieporęt, legionowski, mazowieckie - 1350000 zl - dom 175m2 / dzialka 171m2
3. otodom - Łużycka, Łomianki Dolne, Łomianki, warszawski zachodni, mazowieckie - 1290000 zl - dom 120.96m2 / dzialka 558m2
4. nieruchomosci-online - ul. Łużycka, Łomianki Dolne, Łomianki, warszawski zachodni, mazowieckie - 1290000 zl - dom 120.96m2 / dzialka 558m2
5. adresowo - ul. Łużycka, Łomianki Dolne, gmina Łomianki, powiat warszawski zachodni - 1290000 zl - dom 90m2 / dzialka 558m2

Push notification wysłany.

## 2026-12-25 11:52 CET

- otodom: ok, 36 znalezionych (strona 1 z 427), 5 kandydatów nie w liście
  otodom, ale 4 z nich to w rzeczywistości te same ogłoszenia co już znane
  (otodom zmienił slug w URL, ID na końcu bez zmian: ID4DRnp, ID4EwpH,
  ID4DRDi, ID4EgDQ) - pominięte jako duplikaty. 1 faktycznie nowy (Wieliszew,
  Góra - 1 180 000 zl), dodany pod limitem.
- nieruchomosci-online: ok, 14 znalezionych (+ 27 "polecane", pominięte),
  wszystkie już znane - 0 nowych.
- olx: ok, 41 znalezionych (40 przekierowań do otodom, 1 natywny link
  olx.pl - już znany). Z 40 przekierowań do otodom 1 nowy URL otodom
  (ID4EgDQ), ale okazał się duplikatem istniejącego ogłoszenia pod innym
  slugiem (patrz wyżej) - 0 faktycznie nowych.
- morizon: ok, 24 znalezionych (strona 1), wszystkie już znane - 0 nowych.
- domiporta: ok, 36 znalezionych (strona 1 z 170), 18 nowych adresów,
  wszystkie 18 odrzucone z powodu limitu budżetu (1 540 000 - 6 500 000 zl) -
  0 dodanych.
- adresowo: ok, 39 znalezionych (strona 1 z 133), wszystkie już znane - 0
  nowych.
- gethome: ok, 1 znaleziony, już znany - 0 nowych.
- rynekpierwotny: zablokowane - HTTP 403 (jak zwykle, trwała blokada).
- oferty-net: zablokowane ("Claude Code is unable to fetch from
  www.oferty.net"; wciąż brak klucza "oferty-net" w offers.json - pierwszy
  bootstrap wciąż się nie udał).

Liczba ofert odrzuconych z powodu limitu budżetu (>1 500 000 zł) per źródło:
domiporta: 18.

Nowe ogłoszenia dodane do offers.json ogółem: 1 (otodom), genuinie nowe i
powiadomione push.
offers.json: rozbudowany z 833 do 834 ofert, brak duplikatów URL
zweryfikowany (834 unikalnych na 834 łącznie).
geocode.py: ok, dogeokodowano 1 nowy adres (cache 531 wpisów).
check_inactive.py: checked 834: newly inactive 1, reactivated 1, unknown 36,
inactive total 190.
index.html: zregenerowany w pełni z aktualnego offers.json, pogrupowany wg
daty first_seen (77 sekcji), sekcja 2026-12-25 na górze z wyróżnieniem (1
oferta).

Nowe ogłoszenia z powiadomieniem push (1):
1. otodom - Góra, Wieliszew, legionowski, mazowieckie - 1180000 zl - dom 153m2 / dzialka 657m2

Push notification wysłany.

## 2026-12-27 19:04 CET

- otodom: ok, 37 znalezionych (strona 1), 4 nowych adresów, 3 dodane (1
  odrzucony - HTTP 410 Gone, oferta usunięta zanim zdążono pobrać szczegóły,
  pominięty bez dodawania).
- nieruchomosci-online: ok, 14 znalezionych (strona 1 z 3), wszystkie już
  znane - 0 nowych.
- olx: ok, 41 znalezionych (głównie oferty syndykowane z otodom.pl), 2
  nowych adresów, z czego 1 pokrywał się z nowym adresem znalezionym też
  przez otodom (przypisany do otodom) - 1 dodany pod olx.
- morizon: ok, 24 znalezionych (strona 1), wszystkie już znane - 0 nowych.
- domiporta: ok, 36 znalezionych (strona 1 z 170), 18 nowych adresów,
  wszystkie 18 odrzucone z powodu limitu budżetu (1 540 000 - 6 500 000 zl) -
  0 dodanych.
- adresowo: ok, 39 znalezionych, wszystkie już znane - 0 nowych.
- gethome: ok, 1 znaleziony, już znany - 0 nowych.
- rynekpierwotny: zablokowane - HTTP 403 (jak zwykle, trwała blokada).
- oferty-net: zablokowane ("Claude Code is unable to fetch from
  www.oferty.net"; wciąż brak klucza "oferty-net" w offers.json - pierwszy
  bootstrap wciąż się nie udał).

Liczba ofert odrzuconych z powodu limitu budżetu (>1 500 000 zł) per źródło:
domiporta: 18.

Nowe ogłoszenia dodane do offers.json ogółem: 4 (3 otodom, 1 olx), genuinie
nowe i powiadomione push.
offers.json: rozbudowany z 834 do 838 ofert, brak duplikatów URL
zweryfikowany (838 unikalnych na 838 łącznie).
geocode.py: ok, dogeokodowano 3 nowe adresy (cache 534 wpisy).
check_inactive.py: checked 838: newly inactive 0, reactivated 0, inactive
total 190.
index.html: zregenerowany w pełni z aktualnego offers.json, pogrupowany wg
daty first_seen (78 sekcji), sekcja 2026-12-27 na górze z wyróżnieniem (4
oferty).

Nowe ogłoszenia z powiadomieniem push (4):
1. otodom - Kielpin Poduchowny, Lomianki, mazowieckie - 1499000 zl - dom 145m2 / dzialka 411m2
2. otodom - Lomianki, mazowieckie - 799000 zl - dom 84m2 / dzialka 480m2
3. otodom - Lomianki, mazowieckie - 900000 zl - dom 100m2 / dzialka 300m2
4. olx - ul. Debowa 4, Choszczowka, Bialoleka, Warszawa, mazowieckie - 1275000 zl - dom 85.27m2 / dzialka 170m2

Push notification wysłany.

## 2026-12-28 09:47 CET

- otodom: ok, 34 znalezionych (strona 1 z 415), 7 nowych adresów, 1
  odrzucony - HTTP 410 Gone (oferta usunięta zanim zdążono pobrać
  szczegóły, pominięty bez dodawania) - 6 dodanych.
- nieruchomosci-online: ok, 14 znalezionych (strona 1), wszystkie już
  znane - 0 nowych.
- olx: ok, 41 znalezionych (głównie oferty syndykowane z otodom.pl/olx.pl),
  wszystkie już znane - 0 nowych.
- morizon: ok, 24 znalezionych (strona 1), wszystkie już znane - 0 nowych.
- domiporta: ok, 36 znalezionych (strona 1 z 170), 18 nowych adresów,
  wszystkie 18 odrzucone z powodu limitu budżetu (1 540 000 - 6 500 000 zl)
  - 0 dodanych.
- adresowo: ok, 39 znalezionych (strona 1 z 133), wszystkie już znane - 0
  nowych.
- gethome: ok, 1 znaleziony, już znany - 0 nowych.
- rynekpierwotny: zablokowane - HTTP 403 (jak zwykle, trwała blokada).
- oferty-net (nowe źródło w sources.json): zablokowane ("Claude Code is
  unable to fetch from www.oferty.net"); brak klucza "oferty-net" w
  offers.json - pierwszy bootstrap wciąż się nie udał, do ponowienia
  następnym razem.

Liczba ofert odrzuconych z powodu limitu budżetu (>1 500 000 zł) per źródło:
domiporta: 18.

Nowe ogłoszenia dodane do offers.json ogółem: 6 (wszystkie otodom), wszystkie
poniżej limitu cenowego, ale wszystkie to oferty w Legionowie/Łomiankach/
Białołęce - nie w samej Jabłonnie - zgodnie z promieniem wyszukiwania.
offers.json: rozbudowany z 838 do 844 ofert, brak duplikatów URL
zweryfikowany (844 unikalnych na 844 łącznie).
geocode.py: ok, dogeokodowano 2 nowe adresy (cache 536 wpisów).
check_inactive.py: checked 844: newly inactive 5, reactivated 1, unknown
37, inactive total 200.
index.html: zregenerowany w pełni z aktualnego offers.json, pogrupowany wg
daty first_seen (79 sekcji), sekcja 2026-12-28 na górze z wyróżnieniem (6
ofert).

Nowe ogłoszenia z powiadomieniem push (6):
1. otodom - Legionowo, legionowski, mazowieckie - 1265000 zl - dom 113m2 / dzialka 331m2
2. otodom - ul. Grudzie, Legionowo, legionowski, mazowieckie - 809000 zl - dom 98m2 / dzialka 320m2
3. otodom - ul. Grudzie, Legionowo, legionowski, mazowieckie - 889000 zl - dom 111.5m2 / dzialka 350m2
4. otodom - ul. ks. Jana Ignacego Skorupki, Legionowo, legionowski, mazowieckie - 1299000 zl - dom 92m2 / dzialka 100m2
5. otodom - Królowej Bony, Dziekanów Nowy, Łomianki, warszawski zachodni, mazowieckie - 1090000 zl - dom 140m2 / dzialka 350m2
6. otodom - ul. Weteranów, Henryków, Białołęka, Warszawa, mazowieckie - 1495000 zl - dom 119.76m2 / dzialka 200m2

Push notification wysłany.

## 2026-12-29 09:32 CET

Orchestracja: koordynator pobrał strony wyszukiwania 9 źródeł przez równoległe
agenty web-fetch, porównał znalezione URL-e lokalnie z offers.json (dedup po
URL i po końcowym tokenie ID dla otodom/olx, globalnie przez wszystkie
źródła), pobrał strony szczegółowe tylko dla kandydatów rzeczywiście nowych,
po czym sam wykonał wszystkie `wh.py add`.

Status per źródło:
- otodom: ok, znaleziono 69 (po scaleniu własnej wyszukiwarki + mirrory olx),
  7 nowych po dedupie, 1 martwy (`/hpr/pl/oferta/.../ID9P5lnz`, HTTP 410 -
  kolejny przypadek znanej rodziny martwych linków `/hpr/`), 6 dodanych
  poniżej limitu (890k-1.399M).
- nieruchomosci-online: ok, znaleziono 41 (14 main + 27 "polecane"), 2 nowe,
  obie powyżej limitu (1.599M każda) - 0 dodanych.
- olx: ok, 42 linki (40 mirror otodom.pl scalone z pulą otodom + 2 natywne
  olx.pl, oba już znane) - 0 nowych.
- morizon: ok, 24 znalezione, wszystkie już znane - 0 nowych.
- domiporta: ok, 36 znalezionych (z 167 łącznie), 18 nowych, **wszystkie 18
  powyżej limitu** (1.54M-6.5M, w tym ponownie dom+lokal usługowy w
  Łomiankach ID156989225 za 6.5M) - 0 dodanych, zgodnie z utrwaloną normą
  tego źródła od podniesienia limitu do 1.5M.
- adresowo: ok, 39 znalezionych, wszystkie już znane - 0 nowych.
- gethome: ok, 1 znaleziony, już znany - 0 nowych.
- rynekpierwotny: zablokowane - HTTP 403 (trwała blokada od połowy
  listopada, próba zgodnie z ustaloną zasadą "nie próbuj wielokrotnie").
- oferty-net: zablokowane ("Claude Code is unable to fetch from
  www.oferty.net"); nadal brak klucza w offers.json.

Liczba ofert odrzuconych z powodu limitu budżetu (>1 500 000 zł) per źródło:
nieruchomosci-online: 2, domiporta: 18.

Nowe ogłoszenia dodane do offers.json ogółem: 6 (wszystkie otodom), wszystkie
poniżej limitu cenowego.
offers.json: rozbudowany z 844 do 850 ofert, brak duplikatów URL
zweryfikowany (850 unikalnych na 850 łącznie).
geocode.py: ok, dogeokodowano 3 nowe adresy (cache 539 wpisów).
check_inactive.py: checked 850: newly inactive 3, reactivated 1, unknown 37,
inactive total 202.
index.html: zregenerowany w pełni z aktualnego offers.json, pogrupowany wg
daty first_seen (80 sekcji), sekcja 2026-12-29 na górze z wyróżnieniem (6
ofert).

Porządki: skonsolidowano plik pamięci source-reliability.md (był >1690
linii dziennych wpisów od 2026-08-12) do krótkiego podsumowania trwałych
faktów per źródło - wielokrotnie odkładane przypomnienie z poprzednich
uruchomień.

Nowe ogłoszenia z powiadomieniem push (6):
1. otodom - Stanisławów Drugi, Nieporęt, legionowski, mazowieckie - 1097000 zl - dom 124.88m2 / dzialka 337.5m2
2. otodom - Łomianki, warszawski zachodni, mazowieckie - 890000 zl - dom 84m2 / dzialka 470m2
3. otodom - Piknikowa, Szamocin, Białołęka, Warszawa - 1199000 zl - dom 120m2 / dzialka 40m2
4. otodom - Wyszyńskiego 20, Jabłonna, legionowski - 1199999 zl - dom 155.79m2 / dzialka 234m2
5. otodom - Jabłonna, legionowski, mazowieckie - 999999 zl - dom 134.26m2 / dzialka 170m2
6. otodom - ul. Rybacka, Trzciany, Jabłonna, legionowski - 1399000 zl - dom 127m2 / dzialka 1000m2

Push notification wysłany.

## 2026-12-30 08:21 CET

- otodom: ok, 69 znalezionych (z 415 łącznie), 9 nowych - 8 dodanych (1 cena
  dokładnie 1 500 000 zł, w granicy limitu), 1 pominięty (HTTP 410 Gone,
  adres /hpr/pl/oferta/... zniknął zanim zdążono pobrać szczegóły).
- nieruchomosci-online: ok, 13 znalezionych, wszystkie już znane - 0 nowych.
- olx: ok, 40 znalezionych (głównie przekierowania do otodom.pl + 2
  olx.pl), wszystkie już znane - 0 nowych.
- morizon: ok, 23 znalezione, wszystkie już znane - 0 nowych.
- domiporta: ok, 36 znalezionych, 19 nowych, **wszystkie 19 powyżej limitu**
  (1.54M-6.5M) - 0 dodanych, potwierdza że link źródłowy domiporty nadal
  nie filtruje po cenie.
- adresowo: ok, 39 znalezionych, 1 nowy - dodany (1 390 000 zł, w limicie).
- gethome: ok, 1 znaleziony, już znany - 0 nowych.
- rynekpierwotny: zablokowane - HTTP 403 (trwała blokada).
- oferty-net: zablokowane ("Claude Code is unable to fetch from
  www.oferty.net").

Liczba ofert odrzuconych z powodu limitu budżetu (>1 500 000 zł) per źródło:
otodom: 0, domiporta: 19.

Nowe ogłoszenia dodane do offers.json ogółem: 9 (8 otodom, 1 adresowo).
offers.json: rozbudowany z 850 do 859 ofert, brak duplikatów URL
zweryfikowany (859 unikalnych na 859 łącznie).
geocode.py: ok, dogeokodowano 4 nowe adresy (cache 543 wpisy), 1 adres
(Mościska, ul. Przy Strumyku) nie udało się zgeokodować.
check_inactive.py: checked 859: newly inactive 2, reactivated 3, unknown 37,
inactive total 201.
index.html: zregenerowany w pełni z aktualnego offers.json, pogrupowany wg
daty first_seen (81 sekcji), sekcja 2026-12-30 na górze z wyróżnieniem (9
ofert).

Nowe ogłoszenia z powiadomieniem push (9):
1. otodom - ul. Kościelna, Łajski, Wieliszew, legionowski - 1500000 zl - dom 102m2 / dzialka 330m2
2. otodom - Kiełpin, Łomianki, warszawski zachodni - 1145000 zl - dom 155m2 / dzialka 1000m2
3. otodom - ul. Lipowa, Kałuszyn, Wieliszew, legionowski - 950000 zl - dom 126,88m2 / dzialka 700m2
4. otodom - ul. Cyprysowa, Skrzeszew, Wieliszew, legionowski - 1349000 zl - dom 160m2 / dzialka 662m2
5. otodom - ul. Lipowa, Dąbrowa Chotomowska, Jabłonna, legionowski - 1130000 zl - dom 130m2 / dzialka 450m2
6. otodom - Rembelszczyzna, Nieporęt, legionowski - 599000 zl - dom 80,75m2 / dzialka 45m2
7. otodom - Kiełpin Poduchowny, Łomianki, warszawski zachodni - 890000 zl - dom 84m2 / dzialka 470m2
8. otodom - ul. Armii "Poznań", Łomianki Dolne, Łomianki - 1280000 zl - dom 141,78m2 / dzialka 580m2
9. adresowo - ul. Przy Strumyku 2, Mościska, gm. Izabelin - 1390000 zl - dom 130m2 / dzialka 500m2

Push notification wysłany.

## 2026-12-31 (local run)

- otodom: ok, 36 znalezionych (z 413 łącznie, 1 ekstra karta pod `/hpr/`), 7
  nowych - 6 dodanych (wszystkie pod limitem, 879k-1,3M zł), 1 pominięty
  (HTTP 410 Gone, ścieżka `/hpr/pl/oferta/...ID9P5lnF` - znana rodzina
  martwych linków).
- nieruchomosci-online: ok, 41 znalezionych (12 głównych + 29 "polecane"),
  4 nowe, **wszystkie 4 powyżej limitu** (1,54M-1,649M zł) - 0 dodanych.
- olx: ok, 40 znalezionych (38 przekierowań do otodom.pl + 2 olx.pl-native),
  po oddedupowaniu wg trailing ID wszystkie już znane (oba olx.pl-native
  linki okazały się już zapisane pod inną formą URL bez query string) -
  0 nowych.
- morizon: ok, 23 znalezione, wszystkie już znane - 0 nowych.
- domiporta: ok, 36 znalezionych, 19 nowych, **wszystkie 19 powyżej limitu**
  (1,54M-6,5M zł) - 0 dodanych, potwierdza że link źródłowy domiporty nadal
  nie filtruje po cenie.
- adresowo: ok, 39 znalezionych, 3 nowe - wszystkie dodane (775k-1,379M zł).
- gethome: ok, 1 znaleziony, już znany - 0 nowych.
- rynekpierwotny: zablokowane - HTTP 403 (trwała blokada).
- oferty-net: zablokowane ("Claude Code is unable to fetch from
  www.oferty.net").

Liczba ofert odrzuconych z powodu limitu budżetu (>1 500 000 zł) per źródło:
nieruchomosci-online: 4, domiporta: 19.

Nowe ogłoszenia dodane do offers.json ogółem: 9 (6 otodom, 3 adresowo).
offers.json: rozbudowany z 859 do 868 ofert, brak duplikatów URL
zweryfikowany (868 unikalnych na 868 łącznie).
geocode.py: ok, dogeokodowano 3 nowe adresy (cache 546 wpisów).
check_inactive.py: checked 868: newly inactive 8, reactivated 2, unknown 37,
inactive total 207.
index.html: zregenerowany w pełni z aktualnego offers.json, pogrupowany wg
daty first_seen (82 sekcje), sekcja 2026-12-31 na górze z wyróżnieniem (9
ofert).

Nowe ogłoszenia z powiadomieniem push (9):
1. otodom - Białołęka Dworska, Białołęka, Warszawa, mazowieckie - 1150000 zl - dom 140m2 / dzialka 121m2
2. otodom - Żytnia, Józefów, Nieporęt, legionowski, mazowieckie - 879000 zl - dom 136m2 / dzialka 440m2
3. otodom - Legionowo, legionowski, mazowieckie - 950000 zl - dom 85,56m2 / dzialka 30m2
4. otodom - Legionowo, legionowski, mazowieckie - 899900 zl - dom 105,66m2 / dzialka 30m2
5. otodom - Legionowo, legionowski, mazowieckie - 1150000 zl - dom 112,63m2 / dzialka 54m2
6. otodom - Prosta 167, Łosia Wólka, Czosnów, nowodworski, mazowieckie - 1300000,89 zl - dom 145,44m2 / dzialka 348,4m2
7. adresowo - Łomianki - 1280000 zl - dom 229m2 / dzialka 845m2
8. adresowo - ul. Hetmańska, Legionowo - 1379000 zl - dom 178m2 / dzialka 749m2
9. adresowo - Legionowo - 775000 zl - dom 64m2 / dzialka -

Push notification wysłany.

## 2027-01-01 09:44 CET

- otodom: ok, 36 znalezionych, po oddedupowaniu wg trailing ID 4 nowe - 3
  dodane pod limitem (919k-1 243 107 zl), 1 martwy (`/hpr/` sciezka,
  HTTP 410, jak zwykle) - 0 odrzuconych z powodu limitu.
- nieruchomosci-online: ok, 41 linkow (11 glowne + 30 "polecane"), 3 nowe,
  **wszystkie 3 powyzej limitu** (1,54M-1,649M zl) - 0 dodanych.
- olx: ok, 40 znalezionych (38 przekierowan do otodom.pl + 2 olx.pl-native),
  po oddedupowaniu wg trailing ID wszystkie juz znane (w tym jeden
  otodom.pl link ID4Eywl zlapany rowniez przez otodom bezposrednio i
  policzony tylko raz pod kluczem "otodom") - 0 nowych.
- morizon: ok, 22 znalezione, wszystkie juz znane - 0 nowych.
- domiporta: ok, 36 znalezionych, 19 nowych, 18 powyzej limitu
  (1,54M-6,5M zl), 1 pod limitem dodany (Lomianki, ul. Brzezinskiego 17,
  949 000 zl) - potwierdza ze link zrodlowy domiporty nadal nie filtruje
  po cenie.
- adresowo: ok, 39 znalezionych, wszystkie juz znane - 0 nowych.
- gethome: ok, 1 znaleziony, juz znany - 0 nowych.
- rynekpierwotny: zablokowane - HTTP 403 (trwala blokada).
- oferty-net: zablokowane ("Claude Code is unable to fetch from
  www.oferty.net").

Liczba ofert odrzuconych z powodu limitu budzetu (>1 500 000 zl) per zrodlo:
nieruchomosci-online: 3, domiporta: 18.

Nowe ogloszenia dodane do offers.json ogolem: 4 (3 otodom, 1 domiporta).
offers.json: rozbudowany z 868 do 872 ofert, brak duplikatow URL
zweryfikowany (872 unikalnych na 872 lacznie).
geocode.py: ok, dogeokodowano 3 nowe adresy (cache 549 wpisow).
check_inactive.py: checked 872: newly inactive 5, reactivated 1, unknown 37,
inactive total 211.
index.html: zregenerowany w pelni z aktualnego offers.json, pogrupowany wg
daty first_seen (83 sekcje), sekcja 2027-01-01 na gorze z wyroznieniem (4
oferty).

Nowe ogloszenia z powiadomieniem push (4):
1. otodom - ul. Wiklinowa, Henrykow, Bialoleka, Warszawa - 1243107 zl - dom 86,01m2 / dzialka 123,16m2
2. otodom - Rumiankowa 1, Pienkow, Czosnow, nowodworski - 919000 zl - dom 140,53m2 / dzialka 410m2
3. otodom - Kepa Kielpinska, Lomianki, warszawski zachodni - 949000 zl - dom 134,94m2 / dzialka 318m2
4. domiporta - Lomianki, ul. Brzezinskiego 17, Kepa Kielpinska - 949000 zl - dom 134,94m2 / dzialka 318m2

Push notification wyslany.

## 2027-01-02 09:49

- otodom: ok, 35 znalezionych, 2 nowe (obie pod limitem, dodane).
- nieruchomosci-online: ok, 41 znalezionych (glowne wyniki + widget
  polecanych), 3 nowe - 2 pod limitem dodane, 1 powyzej limitu (1 599 000
  zl, Kielpin Poduchowny).
- olx: ok, 40 znalezionych, 1 kandydat "nowy" okazal sie mirrorem
  otodom.pl (ID4DrgM) juz policzonym pod otodom - 0 faktycznie nowych dla
  olx.
- morizon: ok, 22 znalezionych, wszystkie juz znane - 0 nowych.
- domiporta: ok, 36 znalezionych, 18 nowych, wszystkie powyzej limitu
  (1,54M-6,5M zl) - potwierdza ze link zrodlowy domiporty nadal nie
  filtruje po cenie ani lokalizacji.
- adresowo: ok, 39 znalezionych, wszystkie juz znane - 0 nowych.
- gethome: ok, 1 znaleziony, juz znany - 0 nowych.
- rynekpierwotny: zablokowane - HTTP 403 (trwala blokada).
- oferty-net: zablokowane (nie udalo sie pobrac www.oferty.net).

Liczba ofert odrzuconych z powodu limitu budzetu (>1 500 000 zl) per
zrodlo: nieruchomosci-online: 1, domiporta: 18.

Nowe ogloszenia dodane do offers.json ogolem: 4 (2 otodom, 2
nieruchomosci-online). Uwaga: otodom ID4EyFv i nieruchomosci-online
27219402 to ten sam fizyczny dom (899 000 zl, 127m2, Aleja Legionow,
Legionowo) zgloszony rownolegle na obu portalach - zachowane jako dwa
osobne wiersze zgodnie z zasada.
offers.json: rozbudowany z 872 do 876 ofert, brak duplikatow URL
zweryfikowany (876 unikalnych na 876 lacznie).
geocode.py: ok, dogeokodowano 2 nowe adresy (cache 551 wpisow).
check_inactive.py: checked 876: newly inactive 2, reactivated 0, unknown
37, inactive total 213.
index.html: zregenerowany w pelni z aktualnego offers.json, pogrupowany
wg daty first_seen (84 sekcje), sekcja 2027-01-02 na gorze z
wyroznieniem (4 oferty).

Nowe ogloszenia z powiadomieniem push (4):
1. otodom - Legionowo, legionowski, mazowieckie - 899000 zl - dom 127m2 / dzialka 25m2
2. otodom - ul. Tadeusza Kosciuszki, Legionowo, legionowski, mazowieckie - 1290000 zl - dom 110m2 / dzialka 385m2
3. nieruchomosci-online - Aleja Legionow, Legionowo, legionowski, mazowieckie - 899000 zl - dom 127m2 / dzialka 25m2
4. nieruchomosci-online - Legionowo, legionowski, mazowieckie - 1199000 zl - dom 142m2 / dzialka 341m2

Push notification wyslany.
