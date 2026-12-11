# TeachMe: klikalny prototyp

Statyczna strona (HTML, CSS, JS), bez serwera i bazy. Dane są przykładowe i żyją tylko w pamięci
przeglądarki (odświeżenie strony = reset).

## Wdrożenie na Vercel
1. Wrzuć folder do repozytorium na GitHubie (np. w katalogu `prototype/`).
2. Na vercel.com: Add New → Project → wybierz repozytorium.
3. Framework Preset: **Other**, Build Command: puste, Output Directory: `.`. Przy katalogu
   `prototype/` ustaw jako Root Directory właśnie `prototype`.
4. Deploy. Nie są potrzebne żadne zmienne środowiskowe ani baza danych.

## Co jest klikalne
Logowanie kodem (dowolne 6 cyfr), Pulpit, Kalendarz (tydzień, filtry kolorami i form zajęć),
Taski (tablica, edycja, linki opcjonalne), Przedmioty (filtry, strona przedmiotu z zajęciami),
Sprawdziany (rozwiązywanie z timerem, wynik wg tematów, ocena otwartych), Powtórki, Notatki
(Markdown + wzory), Słabe punkty, Tryb kolokwium, Ustawienia (podgląd maili), wyszukiwarka Ctrl/Cmd+K.
