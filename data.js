/* Demo data. Dates are relative to the day the prototype is opened. */
(function () {
  const pad = (n) => String(n).padStart(2, "0");
  const iso = (dt) => `${dt.getFullYear()}-${pad(dt.getMonth() + 1)}-${pad(dt.getDate())}`;
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const d = (n) => { const x = new Date(today); x.setDate(x.getDate() + n); return iso(x); };

  const subjects = [
    { id: "math", name: "Podstawy matematyki", short: "Matematyka", color: "amber", forms: ["lecture", "exercise", "lab"], exam: d(4) },
    { id: "phys", name: "Fizyka", short: "Fizyka", color: "violet", forms: ["lecture", "exercise"], exam: null },
    { id: "prog", name: "Podstawy programowania", short: "Programowanie", color: "teal", forms: ["lecture", "lab"], exam: d(21) },
    { id: "net", name: "Technologie sieciowe", short: "Sieci", color: "blue", forms: ["lecture", "lab"], exam: null },
    { id: "cs", name: "Wstęp do informatyki", short: "Informatyka", color: "pink", forms: ["lecture", "exercise", "lab"], exam: null },
  ];
  subjects[0].forms = ["lecture", "exercise", "lab"];

  const L = (type, url, marker, done) => ({ type, url, marker: marker || "", done: !!done });
  const tasks = [
    { id: "t1", s: "math", form: "exercise", title: "Zadania 4–6, algebra zbiorów", status: "doing", due: d(0), notes: "Zrobić zadania 4–6 przed ćwiczeniami. Sprawdzić wzory de Morgana.", links: [L("recording", "https://teams.microsoft.com/l/w3", "od 23:40", true), L("presentation", "https://canva.com/w3", "slajd 14")], questions: [] },
    { id: "t2", s: "phys", form: "lecture", title: "Kinematyka: przegląd notatek", status: "review", due: d(0), notes: "", links: [L("recording", "https://teams.microsoft.com/l/fiz1", "", true), L("presentation", "https://canva.com/fiz1", "", true)], questions: [] },
    { id: "t3", s: "prog", form: "lab", title: "Pętle w Pythonie, 5 ćwiczeń", status: "todo", due: d(1), notes: "", links: [], questions: [] },
    { id: "t4", s: "net", form: "lab", title: "Podsieci IPv4 i VLSM", status: "stuck", due: d(1), notes: "", links: [L("recording", "https://teams.microsoft.com/l/net4", "", true)], questions: ["Jak policzyć maskę dla 60 hostów?"] },
    { id: "t5", s: "cs", form: null, title: "Systemy liczbowe, konwersje", status: "done", due: d(-1), notes: "", links: [L("presentation", "https://canva.com/cs1")], questions: [] },
    { id: "t6", s: "math", form: "lecture", title: "Wykład 4: relacje i funkcje", status: "todo", due: d(6), notes: "", links: [L("recording", "https://teams.microsoft.com/l/w4"), L("presentation", "https://canva.com/w4")], questions: [] },
    { id: "t7", s: "phys", form: "exercise", title: "Ruch jednostajnie zmienny", status: "todo", due: d(8), notes: "", links: [], questions: [] },
    { id: "t8", s: "net", form: "lab", title: "Projekt: topologia sieci", status: "doing", due: d(12), notes: "Rysunek topologii + adresacja.", links: [L("other", "https://drive.google.com/projekt")], questions: [] },
    { id: "t9", s: "math", form: "lecture", title: "Logika i kwantyfikatory", status: "review", due: d(2), notes: "", links: [L("recording", "https://teams.microsoft.com/l/w1", "", true), L("presentation", "https://canva.com/w1", "", true)], questions: [] },
    { id: "t10", s: "math", form: "lecture", title: "Wykład 2: kwantyfikatory", status: "todo", due: d(3), notes: "", links: [L("recording", "https://teams.microsoft.com/l/w2")], questions: [] },
    { id: "t11", s: "prog", form: null, title: "Wprowadzenie do Pythona", status: "done", due: d(-3), notes: "", links: [], questions: [] },
    { id: "t12", s: "prog", form: "lab", title: "Zaliczenie z Pythona", status: "todo", due: d(21), notes: "", links: [], questions: [] },
  ];

  // weekly events: day = ISO weekday (1 = Monday); times in hours (decimal)
  const events = [
    { id: "e1", s: "math", kind: "lecture", title: "Podstawy matematyki", day: 1, from: 10, to: 11.5, where: "sala 214" },
    { id: "e2", s: "math", kind: "exercise", title: "Podstawy matematyki", day: 1, from: 12, to: 13.5, where: "sala 108" },
    { id: "e3", s: "phys", kind: "lecture", title: "Fizyka", day: 2, from: 8, to: 9.5, where: "aula A" },
    { id: "e4", s: "net", kind: "lab", title: "Technologie sieciowe", day: 2, from: 10, to: 11.5, where: "lab 3" },
    { id: "e5", s: "prog", kind: "lab", title: "Podstawy programowania", day: 3, from: 12, to: 13.5, where: "lab 1" },
    { id: "e6", s: "cs", kind: "lecture", title: "Wstęp do informatyki", day: 4, from: 10, to: 11.5, where: "aula B" },
    { id: "e7", s: "phys", kind: "exercise", title: "Fizyka", day: 5, from: 9, to: 10.5, where: "sala 12" },
    { id: "e8", s: null, kind: "work", title: "Praca", day: 6, from: 9, to: 14, where: "" },
    { id: "e9", s: null, kind: "busy", title: "Zajęte", day: 3, from: 17, to: 21, where: "" },
  ];
  const blocks = [
    { id: "b1", s: "math", title: "Algebra zbiorów: zadania 4–6", day: ((today.getDay() + 6) % 7) + 1, from: 17, to: 18.5, status: "planned" },
    { id: "b2", s: "net", title: "Podsieci: powtórka przed laborką", day: (((today.getDay() + 6) % 7 + 1) % 7) + 1, from: 18, to: 19, status: "proposed" },
  ];

  const folders = ["Wykłady", "Ćwiczenia", "Laboratoria", "Notatki", "Zadania"];
  const files = [
    { id: "f1", s: "math", folder: "Wykłady", name: "W1 Logika zdaniowa.pdf", pages: 3, noText: [] },
    { id: "f2", s: "math", folder: "Wykłady", name: "W2 Kwantyfikatory.pdf", pages: 4, noText: [] },
    { id: "f3", s: "math", folder: "Wykłady", name: "W3 Algebra zbiorów.pdf", pages: 16, noText: [4, 9] },
    { id: "f4", s: "math", folder: "Ćwiczenia", name: "Poćwicz W1–W3.pdf", pages: 2, noText: [] },
    { id: "f5", s: "phys", folder: "Wykłady", name: "Fizyka 1 Kinematyka.pdf", pages: 12, noText: [] },
    { id: "f6", s: "net", folder: "Laboratoria", name: "Lab 3 Podsieci.pdf", pages: 8, noText: [] },
    { id: "f7", s: "prog", folder: "Wykłady", name: "Python: pętle.pdf", pages: 20, noText: [] },
  ];

  const notes = [
    { id: "n1", s: "math", title: "W1 Logika zdaniowa: notatki", status: "ready", byClaude: true, md: "# W1: Logika zdaniowa\n\n## Zdanie logiczne (slajd 1)\nZdanie, które jest **albo prawdziwe, albo fałszywe**.\n\n## Spójniki (slajd 2)\n| Spójnik | Zapis |\n|---|---|\n| negacja | $\\neg p$ |\n| koniunkcja | $p \\land q$ |\n| implikacja | $p \\Rightarrow q$ |\n\n## Tautologie (slajd 3)\n$$p \\lor \\neg p$$\n\n## Pojęcia kluczowe\n- zdanie logiczne, tautologia, spójnik\n\n## Pytania kontrolne\n1. Kiedy implikacja jest fałszywa?\n2. Podaj przykład tautologii." },
    { id: "n2", s: "math", title: "Moje uwagi do kolokwium", status: "draft", byClaude: false, md: "- powtórzyć **prawa de Morgana**\n- zadania 3–5 z listy 2\n- wzór: $|A \\cup B| = |A| + |B| - |A \\cap B|$" },
    { id: "n3", s: "phys", title: "Kinematyka: wzory", status: "draft", byClaude: true, md: "# Kinematyka\n\nRuch jednostajny: $s = v t$\n\nRuch jednostajnie przyspieszony: $s = \\frac{a t^2}{2}$, $v = a t$" },
  ];

  const weak = [
    { id: "w1", s: "math", topic: "Różnica zbiorów A \\ B", reason: "Myli różnicę z różnicą symetryczną.", sev: 3 },
    { id: "w2", s: "net", topic: "Maska podsieci dla 60 hostów", reason: "Task w statusie „Utknąłem”.", sev: 2 },
    { id: "w3", s: "math", topic: "Zaprzeczenie kwantyfikatorów", reason: "Błąd w sprawdzianie.", sev: 2 },
  ];

  const quiz = {
    id: "q1", s: "math", title: "Kolokwium 1: logika i zbiory", minutes: 15, difficulty: "Średni",
    questions: [
      { type: "single", topic: "Logika zdaniowa", prompt: "Kiedy implikacja p ⇒ q jest fałszywa?", options: ["p i q fałszywe", "p prawdziwe, q fałszywe", "p fałszywe, q prawdziwe", "nigdy"], key: [1], why: "Implikacja jest fałszywa tylko gdy z prawdy wynika fałsz." },
      { type: "multi", topic: "Logika zdaniowa", prompt: "Które zdania są tautologiami?", options: ["p ∨ ¬p", "p ∧ ¬p", "(p ⇒ q) ⇔ (¬q ⇒ ¬p)", "p ⇒ ¬p"], key: [0, 2], why: "Prawo wyłączonego środka i prawo kontrapozycji." },
      { type: "truefalse", topic: "Algebra zbiorów", prompt: "Zbiór pusty jest podzbiorem każdego zbioru.", key: true, why: "Dla każdego A: ∅ ⊆ A." },
      { type: "single", topic: "Kwantyfikatory", prompt: "Zaprzeczenie zdania ∀x P(x) to:", options: ["∀x ¬P(x)", "∃x ¬P(x)", "∃x P(x)", "¬∃x P(x)"], key: [1], why: "Prawo de Morgana dla kwantyfikatorów." },
      { type: "short", topic: "Algebra zbiorów", prompt: "Podaj definicję różnicy zbiorów A ∖ B.", model: "A ∖ B = {x : x ∈ A ∧ x ∉ B}", why: "Elementy A, które nie należą do B." },
    ],
  };
  const quizzes = [
    { id: "q1", s: "math", title: quiz.title, status: "ready", n: 5, last: 62 },
    { id: "q2", s: "prog", title: "Pętle i warunki", status: "requested", n: 8, last: null },
  ];

  const reviews = [
    { id: "r1", s: "math", src: "Sprawdzian", prompt: "Kiedy implikacja p ⇒ q jest fałszywa?", answer: "Gdy p jest prawdziwe, a q fałszywe.", stage: 0 },
    { id: "r2", s: "math", src: "Słaby punkt", prompt: "Słaby punkt: Różnica zbiorów A \\ B", answer: "A \\ B to elementy A, które nie należą do B (to nie to samo co różnica symetryczna).", stage: 1 },
    { id: "r3", s: "net", src: "Task", prompt: "Powtórz: Podsieci IPv4 i VLSM", answer: "Dla 60 hostów potrzeba 6 bitów hosta (2^6−2=62), czyli maska /26.", stage: 0 },
    { id: "r4", s: "phys", src: "Notatka", prompt: "Przejrzyj notatkę: Kinematyka: wzory", answer: "s = vt; s = at²/2; v = at.", stage: 2 },
    { id: "r5", s: "math", src: "Sprawdzian", prompt: "Zaprzeczenie zdania ∀x P(x)?", answer: "∃x ¬P(x)", stage: 0 },
    { id: "r6", s: "prog", src: "Task", prompt: "Powtórz: Pętle w Pythonie", answer: "for i in range(n): … oraz while warunek: …", stage: 1 },
  ];

  window.DEMO = { today, iso, d, subjects, tasks, events, blocks, folders, files, notes, weak, quiz, quizzes, reviews };
})();
