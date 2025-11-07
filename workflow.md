# Benjamins Workflow

1. 
Lies #file:STORY.md, analysiere das Projekt: #file:cdk-example.ts, schreibe die notwendigen Task untergliedert in SSM Parameter, SQS und Lambda unter #sym:## Tasks  als Markdown Todos (`- [ ]`).
Erstelle mir am Ende eine Liste mit Clarifications (max. 2), insofern es welche gibt.

2.
Implementiere #sym:### SSM Parameter and markiere es anschließend als fertig.

3. 
Implementiere #sym:### SQS Queue and markiere es anschließend als fertig.

4. 
Implementiere #sym:### Lambda and markiere es anschließend als fertig.

5.
Sende eine Nachricht mit dem Inhalt `Benjamin` an die Queue. Nutze den Terminal mit `--profile pp-pss-icv-de`.

6.
Prüfe die Lambda logs mit #mcp-aws.
