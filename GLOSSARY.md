# Glossar – Netweave

## A

### Admin

Code: `'admin'`

**Rolle eines [Netzwerkberaters](#netzwerkberater) im [Netweave-System](#netweave)**. Weitere Rollen sind: [Editor](#editor), [Viewer](#viewer)

**Berechtigungen:**

- alle Berechtigungen des [Editors](#editor)
- Verwaltung von [Registrierungsfreigaben](#registrierungsfreigabe): anlegen, einsehen, löschen
- Verwaltung von [Netzwerkberatern](#netzwerkberater): Rolle ändern, entfernen

Jeder [Netzwerkberater](#netzwerkberater) hat genau eine Rolle: Admin, [Editor](#editor) oder [Viewer](#viewer).

---

### Aktive Pilotteilnehmer

Code: — (Projektbegriff, kein Gegenstück im System)

[Netzwerkteilnehmer](#netzwerkteilnehmer), die während einer [Pilotphase](#pilotphase) gezielt angesprochen werden und sich bereit erklärt haben, die Pilotphase aktiv mitzugestalten (z. B. durch Interviews, Usability-Tests oder Feedback-Termine).

- Jeder aktive Pilotteilnehmer ist ein [Netzwerkteilnehmer](#netzwerkteilnehmer), aber nicht jeder Netzwerkteilnehmer ist aktiver Pilotteilnehmer.
- Gegenstück: [Passive Pilotteilnehmer](#passive-pilotteilnehmer)

---

### Aktualisierungserinnerung

Code: `MemberUpdateReminder`

Regelmäßige Mail an einen [Netzwerkteilnehmer](#netzwerkteilnehmer) mit der Bitte, die Angaben im [Fragebogen](#fragebogen) zu prüfen und zu aktualisieren.

- Verlängert die Gültigkeit des Einladungslinks der [Einladung](#einladung).

---

## B

### Bedarf

_Synonyme:_ **Ressourcenbedarf**

Code: `requirements` (in `MemberResourceRequirement`)

[Ressource](#ressource), die von einem [Netzwerkteilnehmer](#netzwerkteilnehmer) benötigt wird.

Eigenschaften:

- immer einer [Ressourcenkategorie](#ressourcenkategorie) zugeordnet
- ein Netzwerkteilnehmer kann pro [Ressourcenkategorie](#ressourcenkategorie) mehrere Bedarfe haben
- Wichtiger Baustein für die [Bedarfsdeckung](#bedarfsdeckung)
- Gegenstück zur [Ressource](#ressource)

---

### Bedarfsdeckung

Code: `MatchingDetailsDTO.categories[].score`, im Ranking `matchingScore`

Maß dafür, wie gut die [Ressourcen](#ressource) eines [potenziellen Matches](#potenzielles-match) die [Bedarfe](#bedarf) eines [suchenden Netzwerkteilnehmers](#suchender-netzwerkteilnehmer) in einer [Ressourcenkategorie](#ressourcenkategorie) abdecken (0–100 %).

- Wird je [Ressourcenkategorie](#ressourcenkategorie) ermittelt, in der der suchende Netzwerkteilnehmer einen [Bedarf](#bedarf) hat.
- Der Mittelwert über alle diese Kategorien heißt **durchschnittliche Bedarfsdeckung** (Code: `Matching.score`); er fließt nicht in die [Gesamtpassung](#gesamtpassung) ein.
- Gerichtet: Die Bedarfsdeckung von A durch B ist unabhängig von der Bedarfsdeckung von B durch A.
- Wichtigster Bestandteil der [Gesamtpassung](#gesamtpassung); berücksichtigt weder [Organisationskultur](#organisationskultur) noch [Ökologische Weltanschauung](#ökologische-weltanschauung).

---

### Betreiber

_Synonyme:_ **Netweave-Betreiber**

Code: — (kein Gegenstück im System)

Das Netweave-Team, das alle Instanzen des [Netweave-Systems](#netweave) bereitstellt, konfiguriert und bei Problemen eingreift.

- Betreiber sind keine [Netzwerkberater](#netzwerkberater) und haben in den Instanzen der Kunden kein Profil.
- Zugriff erfolgt bei Bedarf über die Infrastruktur, nicht über die Anwendung.
- Legen pro Instanz fest, wer [Hauptadmin](#hauptadmin) ist oder wird.

---

## E

### Editor

Code: `'editor'`

**Rolle eines [Netzwerkberaters](#netzwerkberater) im [Netweave-System](#netweave)**. Weitere Rollen sind: [Admin](#admin), [Viewer](#viewer)

**Berechtigungen:**

- [Netzwerkteilnehmer](#netzwerkteilnehmer) per [Einladung](#einladung) zum [Fragebogen](#fragebogen) einladen
- [Matching](#matching) ausführen und Ergebnisse einsehen

- alle Berechtigungen des [Viewers](#viewer)

Jeder [Netzwerkberater](#netzwerkberater) hat genau eine Rolle: [Admin](#admin), Editor oder [Viewer](#viewer).

---

### Einladung

Code: `invitation`

Aufforderung an einen zukünftigen [Netzwerkteilnehmer](#netzwerkteilnehmer), den [Fragebogen](#fragebogen) zu beantworten. Wird von einem [Editor](#editor) an eine E-Mail-Adresse versendet.

- Enthält den geheimen **Einladungslink** zum [Fragebogen](#fragebogen); Zugriff ohne Login, zeitlich begrenzt gültig.
- Der Einladungslink bleibt der dauerhafte Zugang des [Netzwerkteilnehmers](#netzwerkteilnehmer) zum eigenen [Fragebogen](#fragebogen), auch nach der ersten Beantwortung.
- Mit der ersten Beantwortung des [Fragebogens](#fragebogen) entsteht der [Netzwerkteilnehmer](#netzwerkteilnehmer), sofern die E-Mail-Adresse noch keinem anderen Netzwerkteilnehmer gehört.
- An dieselbe E-Mail-Adresse können mehrere Einladungen gehen.
- Nur für Netzwerkteilnehmer; [Netzwerkberater](#netzwerkberater) erhalten eine [Registrierungsfreigabe](#registrierungsfreigabe).

**Einladungsstatus:** Ausstehend, Versendet, Fehlgeschlagen, Abgelaufen, Beantwortet

---

### E-Mail-Bestätigung

Code: `emailVerifiedAt`, `verifyEmailOrFail`

Nachweis, dass ein [Netzwerkberater](#netzwerkberater) nach der [Registrierung](#registrierung) Zugriff auf die angegebene E-Mail-Adresse hat. Erfolgt über einen zeitlich begrenzten Bestätigungslink per Mail.

- Bis zur E-Mail-Bestätigung ist das Profil **unbestätigt**: Anmeldung ist nicht möglich.
- Mit der E-Mail-Bestätigung ist der Netzwerkberater angemeldet.

---

### Empfehlung

_Synonyme:_ **Vernetzungsempfehlung**, **Kooperationsempfehlung**

Code: `recommendation`

Auf Basis des [Matchings](#matching) automatisch erzeugte Mitteilung an einen [Netzwerkteilnehmer](#netzwerkteilnehmer)  
über passende Kooperationspartner.

Bezeichnet sowohl die Mitteilung als auch einen einzelnen darin empfohlenen [Netzwerkteilnehmer](#netzwerkteilnehmer).

Nur [suchende Netzwerkteilnehmer](#suchender-netzwerkteilnehmer) erhalten Empfehlungen, und nur wenn mindestens ein [potenzielles Match](#potenzielles-match) eine [Bedarfsdeckung](#bedarfsdeckung) über 0 % hat.

Wird nach jedem [Matching-Durchlauf](#matching-durchlauf) automatisch per Mail versendet, ohne vorherige Prüfung durch einen [Netzwerkberater](#netzwerkberater).

Typischer Inhalt:

- die [potenziellen Matches](#potenzielles-match) mit der höchsten [Gesamtpassung](#gesamtpassung) (Top 3, je nach [Ranking-Strategie](#ranking-strategie) insgesamt oder je [Ressourcenkategorie](#ressourcenkategorie))
- Hinweise zu [Ressourcen](#ressource) und [Bedarfen](#bedarf)
- Hinweise zur [Organisationskultur](#organisationskultur)
- Hinweise zur [Ökologischen Weltanschauung](#ökologische-weltanschauung)

---

## F

### Fragebogen

Code: `MemberQuestions`

Zentrales Instrument zur Datenerhebung bei [Netzwerkteilnehmern](#netzwerkteilnehmer).  
Zugriff über den Einladungslink der [Einladung](#einladung), ohne Login.

**Enthält:**

1. Allgemeine Daten (Name, Ansprechpartner, E-Mail-Adresse)
2. [Ressourcen](#ressource) und [Bedarfe](#bedarf) – je [Ressourcenkategorie](#ressourcenkategorie)
3. Fragen zur Ermittlung der [Organisationskultur](#organisationskultur)
4. Fragen zur [Ökologischen Weltanschauung](#ökologische-weltanschauung)

Alle Angaben bilden die Grundlage für die [Gesamtpassung](#gesamtpassung).

---

## G

### Gesamtpassung

_Synonyme:_ **Matching-Score** (umgangssprachlich, meint nie die [Bedarfsdeckung](#bedarfsdeckung))

Code: `rankingScore`

Numerische Bewertung, wie gut ein [potenzielles Match](#potenzielles-match) zu einem [suchenden Netzwerkteilnehmer](#suchender-netzwerkteilnehmer) passt.\
Je nach [Ranking-Strategie](#ranking-strategie) gibt es eine Gesamtpassung je [Ressourcenkategorie](#ressourcenkategorie) oder eine je Paar (auf Basis der am besten passenden Kategorie).

Berechnungsgrundlage:

- [Bedarfsdeckung](#bedarfsdeckung) (wichtigster Bestandteil)
- Vergleich der [Organisationskultur](#organisationskultur)
- Vergleich der [Ökologischen Weltanschauung](#ökologische-weltanschauung)

Bestimmt, welche [potenziellen Matches](#potenzielles-match) zu [Empfehlungen](#empfehlung) werden.

---

## H

### Hauptadmin

Code: `isOwner`

Genau ein [Admin](#admin) pro Instanz des [Netweave-Systems](#netweave), der weder herabgestuft noch entfernt werden kann.\
In der Regel die verantwortliche Person beim Kunden (z. B. bei der Stadt Langenhagen).

- Stellt sicher, dass eine Instanz nie ohne [Admin](#admin) ist.
- Wird von den [Betreibern](#betreiber) festgelegt, ist aber selbst kein [Betreiber](#betreiber). Ohne diese Festlegung wird der erste [Admin](#admin), der seine [E-Mail-Bestätigung](#e-mail-bestätigung) abschließt, automatisch Hauptadmin.
- Kann nur durch die [Betreiber](#betreiber) geändert werden, nicht in der Anwendung.
- Keine eigene Rolle, sondern eine Eigenschaft eines [Admins](#admin).

---

## M

### Match

Code: `Matching` (Entität)

Ergebnis des Vergleichs eines [suchenden Netzwerkteilnehmers](#suchender-netzwerkteilnehmer) mit einem [potenziellen Match](#potenzielles-match) innerhalb eines [Matching-Durchlaufs](#matching-durchlauf), bewertet durch die [Bedarfsdeckung](#bedarfsdeckung) je [Ressourcenkategorie](#ressourcenkategorie).

---

### Matching

_Synonyme:_ **Matching-Algorithmus**

Code: `matchings` (Modul)

Automatischer Abgleich der [Bedarfe](#bedarf) jedes [Netzwerkteilnehmers](#netzwerkteilnehmer) mit den [Ressourcen](#ressource) aller anderen, mit dem Ziel, passende Kooperationspartner zu finden.

- Der Abgleich ist gerichtet: vom [suchenden Netzwerkteilnehmer](#suchender-netzwerkteilnehmer) zum [potenziellen Match](#potenzielles-match).
- Bezeichnet den Vorgang allgemein; eine einzelne Ausführung ist ein [Matching-Durchlauf](#matching-durchlauf), ein einzelnes Ergebnis ein [Match](#match).

---

### Matching-Durchlauf

Code: `MatchingRun`

Einmalige Ausführung des [Matchings](#matching) für das gesamte [Netzwerk](#netzwerk) zu einem Zeitpunkt. Erzeugt die [Empfehlungen](#empfehlung).

- Startet regelmäßig automatisch oder auf Anstoß eines [Netzwerkberaters](#netzwerkberater).
- Vergangene Matching-Durchläufe bilden den **Matching-Verlauf**.

---

## N

### Netweave

Code: `netweave` (Projektname)

bezeichnet A) Das **Netweave-Projekt** oder B) das **Netweave-System**.

_In diesem EIntrag wird das Netweave-System beschrieben._

Softwareplattform zur automatisierten ressourcen- und bedarfsorientierten  
Vernetzung von [Netzwerkteilnehmern](#netzwerkteilnehmer).

Kernfunktionen:

- [Fragebogen](#fragebogen)-gestützte Datenerhebung
- [Matching](#matching)
- Versand von [Vernetzungsempfehlungen](#empfehlung)

---

### Netzwerk

Code: — (implizit: eine Instanz des [Netweave-Systems](#netweave) entspricht genau einem Netzwerk)

Alle [Netzwerkteilnehmer](#netzwerkteilnehmer) und [Netzwerkberater](#netzwerkberater) einer Instanz des [Netweave-Systems](#netweave).

---

### Netzwerkberater

Code: `User`  
_Vermeiden (in deutschen Texten):_ Manager, Nutzer, User

Fachliche Rolle.  
Person, die ein Netzwerk betreibt und das [Netweave-System](#netweave) nutzt, um [Vernetzungsempfehlungen](#empfehlung) an [Teilnehmer](#netzwerkteilnehmer) auszusprechen.

- Jede Person mit Anmeldung im [Netweave-System](#netweave) ist ein Netzwerkberater.
- Jeder Netzwerkberater hat genau eine Rolle: [Admin](#admin), [Editor](#editor) oder [Viewer](#viewer).

---

### Netzwerkteilnehmer

Code: `Member`  
_Vermeiden:_ Stakeholder (veraltet), Organisation (als Synonym)

Fachliche Rolle.  
In der Regel eine Organisation, in Ausnahmen eine Einzelperson, die am [Netzwerk](#netzwerk) teilnimmt.

Netzwerkteilnehmer beantworten und aktualisieren den [Fragebogen](#fragebogen), stellen [Ressourcen](#ressource) bereit, formulieren [Bedarfe](#bedarf) und erhalten als [suchende Netzwerkteilnehmer](#suchender-netzwerkteilnehmer) [Vernetzungsempfehlungen](#empfehlung).

- Man wird Netzwerkteilnehmer mit der ersten Beantwortung des [Fragebogens](#fragebogen). Vorher besteht nur eine [Einladung](#einladung).
- Ein Netzwerkteilnehmer kann derzeit weder entfernt werden noch das [Netzwerk](#netzwerk) verlassen.
- "Organisation" beschreibt, was ein Netzwerkteilnehmer meist ist, und ist kein eigener Begriff.
- Netzwerteilnehmern kommt keine Rolle wie [Editor](#editor) oder [Admin](#admin) zu.
- Netzwerkteilnehmer haben Zugriff auf die Antworten des eigenen [Fragebogens](#fragebogen). Von anderen Netzwerkteilnehmern erfahren sie nur, was ihre [Empfehlungen](#empfehlung) enthalten (Name, Ansprechpartner, E-Mail-Adresse, [Ressourcen](#ressource) der passenden Kategorie).
- Die Beantwortung des [Fragebogens](#fragebogen) erfolgt ohne Login
- Der Beantwortungzugriff auf den eigenen [Fragebogen](#fragebogen) erfolgt über den geheimen Einladungslink der [Einladung](#einladung)

---

## O

### Ökologische Weltanschauung

Code: `viewOfEnvironment`, `viewOfNature`

Abschnitt des [Fragebogens](#fragebogen) zur Haltung eines [Netzwerkteilnehmers](#netzwerkteilnehmer) gegenüber Umwelt und Natur. Besteht aus zwei Teilen:

- **Umweltanschauung** (`viewOfEnvironment`): Zustimmung zu Aussagen über das Verhältnis von Mensch und Umwelt
- **Naturanschauung** (`viewOfNature`): Wahl eines von vier Naturbildern, wie belastbar die Natur ist (von robust bis zerbrechlich oder unberechenbar)

Fließt als weicher Faktor in die [Gesamtpassung](#gesamtpassung) und in [Empfehlungen](#empfehlung) ein.

---

### Organisationskultur

Code: `culture`

Strukturiert erhobene Merkmale der Arbeits- und Entscheidungslogik  
eines [Netzwerkteilnehmers](#netzwerkteilnehmer).

Fließt als weicher Faktor in die [Gesamtpassung](#gesamtpassung) und in [Empfehlungen](#empfehlung) ein.

---

## P

### Passive Pilotteilnehmer

Code: — (Projektbegriff, kein Gegenstück im System)

[Netzwerkteilnehmer](#netzwerkteilnehmer), die während einer [Pilotphase](#pilotphase) das [Netweave-System](#netweave) nutzen (z. B. den [Fragebogen](#fragebogen) ausfüllen), aber nicht direkt vom Netweave-Projekt befragt werden.

- Erkenntnisse über sie entstehen nur indirekt, z. B. aus ihren Antworten, Abschluss- und Abbruchquoten oder freiwilligem Feedback.
- Gegenstück: [Aktive Pilotteilnehmer](#aktive-pilotteilnehmer)

---

### Pilotphase

Code: — (Projektbegriff, kein Gegenstück im System)

_Synonyme:_ **Testphase** (nicht im Sinne von Softwaretests/QA)

Zeitlich begrenzter Einsatz des [Netweave-Systems](#netweave) mit einem realen Netzwerk.\
Ein realer [Netzwerkberater](#netzwerkberater) betreibt das Netzwerk, reale [Netzwerkteilnehmer](#netzwerkteilnehmer) füllen den [Fragebogen](#fragebogen) aus und erhalten [Empfehlungen](#empfehlung).

Ziel: Erkenntnisse über Nutzen, Bedienbarkeit und Qualität des [Matchings](#matching) unter realen Bedingungen gewinnen.

Erste Pilotphase: Stadt Langenhagen als [Netzwerkberater](#netzwerkberater).

---

### Potenzielles Match

Code: `potentialMatch`  
_Vermeiden:_ potenzielle Empfehlung

[Netzwerkteilnehmer](#netzwerkteilnehmer), dessen [Ressourcen](#ressource) beim [Matching](#matching) mit den [Bedarfen](#bedarf) eines [suchenden Netzwerkteilnehmers](#suchender-netzwerkteilnehmer) abgeglichen werden.

- Wird zur [Empfehlung](#empfehlung), wenn es zu den potenziellen Matches mit der höchsten [Gesamtpassung](#gesamtpassung) gehört.

---

## R

### Ranking-Strategie

Code: `RankingStrategy`

Regel, nach der aus den [potenziellen Matches](#potenzielles-match) eines [suchenden Netzwerkteilnehmers](#suchender-netzwerkteilnehmer) die [Empfehlungen](#empfehlung) ausgewählt werden. Wird pro Instanz durch die [Betreiber](#betreiber) festgelegt.

- **Je Kategorie** (`category-separation`): Top 3 je [Ressourcenkategorie](#ressourcenkategorie), in der ein [Bedarf](#bedarf) besteht
- **Beste Kategorie** (`max-category`): Top 3 insgesamt, bewertet nach der jeweils am besten passenden [Ressourcenkategorie](#ressourcenkategorie)

---

### Registrierung

Code: `registerOrFail`

Selbstständiges Anlegen eines [Netzwerkberater](#netzwerkberater)-Profils mit E-Mail-Adresse und Passwort.

- Nur möglich, wenn eine passende [Registrierungsfreigabe](#registrierungsfreigabe) besteht; diese legt auch die Rolle fest.

- Die Registrierung allein meldet nicht an; erst die [E-Mail-Bestätigung](#e-mail-bestätigung) schaltet das Profil frei.

---

### Registrierungsfreigabe

Code: `UserEmailWhitelist`  
_Vermeiden:_ Zugangslink (veraltet), Einladung (für Netzwerkberater)

Erlaubnis, sich als [Netzwerkberater](#netzwerkberater) zu [registrieren](#registrierung): eine E-Mail-Adresse oder eine ganze E-Mail-Domäne, zusammen mit der Rolle, die bei der Registrierung vergeben wird.

- Wird von einem [Admin](#admin) verwaltet oder von den [Betreibern](#betreiber) für eine Instanz vorgegeben.
- Auch eine Domänen-Freigabe kann jede Rolle vergeben, einschließlich [Admin](#admin).
- Die Rolle wird nur bei der [Registrierung](#registrierung) übernommen; spätere Änderungen der Freigabe wirken nicht auf bestehende Netzwerkberater.
- Regelt nur, wer sich registrieren darf. Das Löschen einer Registrierungsfreigabe entfernt keine bestehenden Netzwerkberater; dafür gibt es „Netzwerkberater entfernen“.

---

### Ressource

Code: `resources` (in `MemberResourceRequirement`)

Fähigkeit, Mittel oder Angebot eines [Netzwerkteilnehmers](#netzwerkteilnehmer).\
Soll anderen [Netzwerkteilnehmern](#netzwerkteilnehmer) zur Verfügung gestellt werden.

Eigenschaften:

- immer einer [Ressourcenkategorie](#ressourcenkategorie) zugeordnet
- ein Netzwerkteilnehmer kann pro [Ressourcenkategorie](#ressourcenkategorie) mehrere Ressourcen haben (z. B. „Transporter, Beamer, Lastenrad“ unter Geräte sind drei Ressourcen)
- Wichtiger Baustein für die [Bedarfsdeckung](#bedarfsdeckung)
- Gegenstück zum [Bedarf](#bedarf)

---

### Ressourcenkategorie

_Synonyme:_ **Bedarfskategorie**

Code: `ResourceRequirementCategory`

Vordefinierte feste Kategorien zur Strukturierung von  
[Ressourcen](#ressource) und [Bedarfen](#bedarf).

Sieben festgelegte Kategorien:

- Kompetenzen
- Finanzielle Mittel
- Räumlichkeiten
- Flächen
- Geräte / physische Ausstattung
- Netzwerke / Beziehungen – wird derzeit nicht beim [Matching](#matching) berücksichtigt
- Helfende Hände (Helfende, Arbeitszeit, Ehrenamt)

Nicht durch [Netzwerkberater](#netzwerkberater) veränderbar.\
Nicht durch [Netzwerkteilnehmer](#netzwerkteilnehmer) veränderbar.

---

## S

### Suchender Netzwerkteilnehmer

_Synonyme:_ **Netzwerkteilnehmer mit Bedarf**

Code: `seeker`

[Netzwerkteilnehmer](#netzwerkteilnehmer), für dessen [Bedarfe](#bedarf) beim [Matching](#matching) passende [Ressourcen](#ressource) anderer Netzwerkteilnehmer gesucht werden. Gegenüber steht das [potenzielle Match](#potenzielles-match).

---

## V

### Viewer

Code: `'viewer'`

**Rolle eines [Netzwerkberaters](#netzwerkberater) im [Netweave-System](#netweave)** mit ausschließlich lesendem Zugriff. Weitere Rollen sind: [Admin](#admin), [Editor](#editor)

**Berechtigungen:**

- [Netzwerkteilnehmer](#netzwerkteilnehmer) und Ergebnisse des [Matchings](#matching) einsehen

Standardrolle nach der [Registrierung](#registrierung), sofern nichts anderes festgelegt ist.

Derzeit hat ein Viewer im System noch dieselben Rechte wie ein [Editor](#editor); die Beschränkung auf lesenden Zugriff ist nicht umgesetzt.

---

## Rollenübersicht

| Rolle                                     | Beschreibung                                                          |
| ----------------------------------------- | --------------------------------------------------------------------- |
| [Admin](#admin)                           | Systemrolle mit erweiterten Rechten inkl. Freigabeverwaltung          |
| [Hauptadmin](#hauptadmin)                 | Eigenschaft eines Admins: nicht entfernbar (keine eigene Rolle)       |
| [Editor](#editor)                         | Operative Systemrolle für Netzwerkarbeit                              |
| [Viewer](#viewer)                         | Systemrolle mit ausschließlich lesendem Zugriff                       |
| [Netzwerkberater](#netzwerkberater)       | Fachliche Bezeichnung für Admin / Editor / Viewer                     |
| [Netzwerkteilnehmer](#netzwerkteilnehmer) | Teilnehmer am Netzwerk, meist eine Organisation                       |
| Organisation                              | kein eigener Begriff, siehe [Netzwerkteilnehmer](#netzwerkteilnehmer) |
| [Betreiber](#betreiber)                   | Netweave-Team, außerhalb der Instanzen                                |
