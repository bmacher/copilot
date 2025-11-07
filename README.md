# Copilot Enhanced - Prompting, Instructions, Using existing MCP-Servers

## Inhalt

1. [Befehle, Datei-, Extension- & Symbol-referenzen, etc.](#befehle-datei-extension--symbol-referenzen-etc)
2. [Custom Instructions](#custom-instructions)
3. [Custom Prompts](#custom-prompts)
4. [Model Context Protocol (mcp)](#model-context-protocol-mcp)
5. [Stage oder Commit](#stage-oder-commit)


## Befehle, Datei-, Extension- & Symbol-referenzen, etc.

Datei- & Symbol-referenzen
```
// Eingabe von # + auswählen

// Datei
#file:copilot-fundamentals.md 

// Symbol
#sym:greet

// Überschrift (dafür allerdings mind. `##` eingeben)
#sym:## Befehle, Datei- & Symbol-referenzen, etc. 
```

Befehle
```
/greets
```

Extension-referenzen
```
// GitHub Pull Requests
@githubpr
```

## Custom Instructions

Siehe
- [Use custom instructions in VS Code](https://code.visualstudio.com/docs/copilot/customization/custom-instructions)
- [🤖 Awesome GitHub Copilot Customizations
](https://github.com/github/awesome-copilot)

Notizen
- Zweck: Editor & Chat passen sich euren Team-Konventionen (Architektur, Style, Sprachton) automatisch an.
- Aufbau: Rollenbeschreibung + Code-/Projekt-Kontext + bevorzugte Antwort-Form (z.B. zuerst Diff, dann Erklärung).
- Best Practice: Kurz halten, regelmäßig aktualisieren; alles was selten gebraucht wird lieber in Prompt-Datei auslagern.

Beispiel
```md
// .github/copilot-instructions.md
---
applyTo: "**"
description: Erzwingt deutsche Antworten für alle Copilot-Ausgaben in diesem Repository
---

# Sprachrichtlinie (Deutsch erzwungen)

Du befindest dich im Kontext dieses Repositories. Ab sofort sollen alle Antworten, Erklärungen, Code-Kommentare, Commit Messages, Review-Kommentare und generierte Dokumentation primär auf Deutsch erfolgen – selbst wenn Eingaben auf Englisch formuliert sind.
```

Mögliches Ergebnis
```
Me
  Hi, how are you. Answer in english.

Copilot
  Hallo! Mir geht es gut, danke der Nachfrage. Wie kann ich dir heute helfen?

  Hinweis: Gemäß den Copilot-Anweisungen für dieses Repository antworte ich standardmäßig auf Deutsch, 
  auch wenn die Anfrage auf Englisch erfolgt.   Dies dient der einheitlichen Kommunikation im Team. 
  Wenn du dennoch eine englische Antwort benötigst, lass es mich wissen – die Benutzerabsicht 
  hat letztendlich Vorrang.
```

## Custom Prompts

Siehe
- [Use prompt files in VS Code](https://code.visualstudio.com/docs/copilot/customization/prompt-files)

Notizen
- Zweck: Wiederverwendbare präzise Aufgaben-Briefs (z.B. "Refactor + Tests", "API Spezifikation generieren") ohne jedes Mal Kontext neu zu tippen.
- Aufbau: Titel + Beschreibung (Ziel / Constraints) + optionale Eingabe-Variablen + Beispiele (Few-Shot) → steigert Konsistenz & Qualität.
- Tipp: Klein starten (Top-3 wiederkehrende Tasks), regelmäßig messen ob Output weniger Nacharbeit braucht; schlecht performende Prompts iterativ kürzen / schärfen.

Beispiel
```md
// .github/prompts/greet.prompt.md
---
description: A warm welcome for AI JAM attendees
---

# AI JAM Session Greeting

Hallo zusammen! 👋

Willkommen zur heutigen AI JAM-Session! Ich freue mich sehr, dass ihr alle hier seid, um gemeinsam die erstaunlichen Möglichkeiten der KI-gestützten Entwicklung zu erkunden.

Seid ihr bereit? Los geht's! 🎸🤖

---

*Viel Spaß beim Programmieren!*

```

## Model Context Protocol (mcp)

Siehe
- [What is the Model Context Protocol (MCP)?](https://modelcontextprotocol.io/docs/getting-started/intro)

Notizen
- Zweck: Standardisierte Schnittstelle um externe Tools / Datenquellen (Dateien, Logs, APIs) kontrolliert in den Modell-Kontext zu ziehen.
- Kernbausteine: Server (stellt Ressourcen & Aktionen), Client (IDE/Chat ruft ab), Ressourcen- & Tool-Discovery (Schema-basiert).
- Nutzen: Weniger Ad-hoc Prompt-Hacks; wiederholbare Integrationen (z.B. Logs abfragen, Issue erstellen) mit klaren Sicherheits-Grenzen.

Beispiel
```json
{
  "servers": {
    "mcp-aws": {
      "command": "uvx",
      "args": [
        "awslabs.aws-api-mcp-server@latest"
      ],
      "env": {
        "AWS_REGION": "eu-west-1",
        "AWS_API_MCP_PROFILE_NAME": "<AWS_PROFILE>",
        "READ_OPERATIONS_ONLY": "true",
        "REQUIRE_MUTATION_CONSENT": "true"
      },
      "type": "stdio"
    }
  }
}
```

Aufruf
```
Prüfe Verbindung zu AWS. Nutze #mcp-aws
```

Empfehlungen

| Name                  | Link                                                                    |
|-----------------------|-------------------------------------------------------------------------|
| AWS API MCP Server    | https://awslabs.github.io/mcp/servers/aws-api-mcp-server                |
| CloudWatch MCP Server | https://awslabs.github.io/mcp/servers/cloudwatch-mcp-server             |
| AWS CDK MCP Server    | https://awslabs.github.io/mcp/servers/cdk-mcp-server                    |
| Context7 MCP          | https://github.com/upstash/context7                                     |
| MCP Atlassian         | https://github.com/sooperset/mcp-atlassian/pkgs/container/mcp-atlassian |

## Worauf ich achte!

- Wann immer es einen "guten" Stand gibt, commit oder zumindest stage ich den aktuellen!
- Ab und zu den Kontext leeren.
- Unterbrechen, wenn er Mist macht und ihn darauf hinweisen.
- Bescheid geben, wenn man manuelle Änderungen vornimmt.
