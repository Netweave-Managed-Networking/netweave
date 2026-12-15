# Betreiber haben kein Profil in Kundeninstanzen

Das Netweave-Team (die Betreiber) betreibt alle Instanzen, hat in den Instanzen der Kunden aber kein Netzwerkberater-Profil.
Bei Bedarf greift es über die Infrastruktur zu (Datenbank, Konfiguration).

Hauptadmin einer Instanz ist die verantwortliche Person beim Kunden. Die Betreiber legen sie fest.
Über das System kann sie weder herabgestuft noch entfernt werden. So gibt es keine versteckten oder für den Kunden nicht entfernbaren Konten, und eine Instanz ist trotzdem nie ohne Admin.
Ohne diese Festlegung wird der erste Admin, der seine E-Mail-Adresse bestätigt, automatisch Hauptadmin, damit auch eine nicht vorkonfigurierte Instanz nie ohne Hauptadmin ist. Ändern können ihn nur die Betreiber.
Die Betreiber selbst brauchen diesen Schutz nicht, weil sie jederzeit über die Infrastruktur Zugriff haben.

## Considered Options

- **Betreiber als normale Admins:** Sie wären in jeder Liste der Netzwerkberater sichtbar und könnten vom Kunden entfernt werden.
- **Betreiber als versteckte oder geschützte Admins:** Sie bräuchten eigene Logik im Code und würden das Vertrauen der Kunden in die Kontrolle über ihre Instanz schwächen.
- **Betreiber als Hauptadmin:** Pro Instanz gibt es nur einen Hauptadmin, das Team besteht aber aus zwei Personen. Außerdem gehört die Verantwortung für die Instanz zum Kunden.
