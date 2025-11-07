# Story: Log message from SQS Queue input

## User Story
Als Entwickler:in möchte ich einen SSM-Parameter haben, in dem ich eine Begrüßungsformel (standardmäßig „Hallo“) hinterlege.
Zusätzlich benötige ich eine SQS-Queue, in die ich Namen senden kann, damit eine angebundene Lambda-Funktion jede eingehende Nachricht automatisch verarbeitet und im Log die kombinierte Begrüßung anzeigt – z. B. „Hallo Benjamin“.


### Akzeptanzkriterien
1. Jede auf die SQS Queue gestellte Nachricht wird von der Lambda-Funktion verarbeitet und ihr vollständige Begrüßung im Log ausgegeben.

## Tasks
