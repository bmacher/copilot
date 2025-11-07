# Story: Log message from SQS Queue input

## User Story
Als Entwickler:in möchte ich einen SSM-Parameter haben, in dem ich eine Begrüßungsformel (standardmäßig „Hallo“) hinterlege.
Zusätzlich benötige ich eine SQS-Queue, in die ich Namen senden kann, damit eine angebundene Lambda-Funktion jede eingehende Nachricht automatisch verarbeitet und im Log die kombinierte Begrüßung anzeigt – z. B. „Hallo Benjamin“.


### Akzeptanzkriterien
1. Jede auf die SQS Queue gestellte Nachricht wird von der Lambda-Funktion verarbeitet und ihr vollständige Begrüßung im Log ausgegeben.

## Tasks
### SSM Parameter
- [ ] SSM Parameter für Begrüßungsformel erstellen (mit Standardwert "Hallo")

### SQS Queue
- [ ] SQS Queue erstellen

### Lambda
- [ ] Lambda-Funktion Code erstellen (TypeScript/Node.js)
  - [ ] Namen aus SQS-Nachricht extrahieren
  - [ ] Begrüßungsformel aus SSM Parameter abrufen
  - [ ] Kombinierte Begrüßung ins CloudWatch Log ausgeben
- [ ] Lambda-Funktion in CDK Stack definieren (Verwende `NodejsFunction`)
- [ ] Umgebungsvariablen für Lambda konfigurieren (SSM Parameter Name)
- [ ] CloudWatch Logs Berechtigungen für Lambda einrichten
- [ ] Lambda-Funktion Berechtigungen zum Lesen von SSM Parameter gewähren
- [ ] Lambda-Funktion als Event Source für SQS Queue konfigurieren
- [ ] Lambda-Funktion Berechtigungen zum Lesen/Löschen von Nachrichten aus der Queue gewähren

## Clarifications
1. Soll der SSM Parameter bei jedem Lambda-Aufruf neu gelesen werden (aktuell) oder einmalig beim Lambda-Start gecacht?
  - bei jedem Lambda-Aufruf neu
2. Wie soll mit ungültigen Namen (leer, nur Whitespace) umgegangen werden – Fehler werfen oder Default-Ausgabe?
  - Fehler Werfen
