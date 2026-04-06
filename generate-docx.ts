import {
  Document,
  Packer,
  Paragraph,
  TextRun,
  Table,
  TableRow,
  TableCell,
  WidthType,
  AlignmentType,
  HeadingLevel,
  ShadingType,
  LevelFormat,
  NumberFormat,
  convertInchesToTwip,
  convertMillimetersToTwip,
  BorderStyle,
  PageNumber,
  Header,
  Footer,
  TabStopType,
  TabStopPosition,
  LevelType,
  FooterReferenceType,
  HeaderReferenceType,
  PageReferenceType,
  NumberingReference,
  Numbering,
} from "docx";
import * as fs from "fs";

// ─── Color scheme: Midnight Code ───
const COLORS = {
  primary: "020617",    // Titles
  body: "1E293B",       // Body text
  secondary: "64748B",  // Subtitles
  accent: "94A3B8",     // UI/Decor
  bg: "F8FAFC",         // Table/Background
  promptBg: "F1F5F9",   // Prompt block background
  white: "FFFFFF",
  black: "000000",
};

// ─── Font definitions ───
const FONTS = {
  heading: "Times New Roman",
  body: "Calibri",
  mono: "SarasaMonoSC",
};

// ─── Size definitions (half-points) ───
const SIZES = {
  h1: 36,       // 18pt
  h2: 28,       // 14pt
  body: 22,     // 11pt
  mono: 18,     // 9pt
  subtitle: 24, // 12pt
  small: 16,    // 8pt
  header: 16,   // 8pt
};

// ─── Spacing ───
const LINE_SPACING = 312; // 1.3x (240 * 1.3)
const PARAGRAPH_SPACING_AFTER = 120;

// ─── The prompt text ───
const PROMPT_TEXT = `Ik heb een Next.js project in de Z.ai sandbox die ik wil exporteren als een ZIP-bestand met volledige mappenstructuur, klaar om direct te uploaden naar GitHub en te deployen op Vercel.

Dit is wat je moet doen in deze volgorde:

STAP 1 — Project inspecteren
- Lees package.json, next.config.ts, tsconfig.json, .gitignore
- Inspecteer src/app/ voor alle routes (page.tsx, layout.tsx, submappen)
- Inspecteer src/components/ (ui/, layout/, en andere submappen)
- Inspecteer src/lib/ voor utility bestanden
- Inspecteer public/ voor assets (images, videos, fonts, favicon)
- Noteer welke dependencies er zijn en of er sandbox-only packages zijn

STAP 2 — package.json opschonen voor Vercel
- Verander "build" script naar ALLEEN "next build" (GEEN cp -r commandos, GEEN bun specifieke commandos)
- Verander "dev" naar "next dev -p 3000" (GEEN tee of 2>&1 piping)
- Verander "start" naar "next start" (GEEN bun server.js commandos)
- Verander "lint" naar "next lint"
- Verwijder z-ai-web-dev-sdk uit dependencies (dit is sandbox-only en werkt niet buiten Z.ai)
- Verwijder eventuele andere sandbox-only packages
- Voeg "postinstall": "prisma generate" toe als je Prisma gebruikt
- Zorg dat de package name en description professioneel zijn

STAP 3 — next.config.ts optimaliseren voor Vercel
- Behoud "output": "standalone"
- Voeg "images.unoptimized": true toe
- Voeg security headers toe via async headers() (X-Frame-Options, X-Content-Type-Options, Referrer-Policy, Permissions-Policy)
- Voeg caching headers toe voor /images/, /videos/, /_next/static/ (Cache-Control: public, max-age=31536000, immutable)
- Behoud typescript.ignoreBuildErrors indien nodig

STAP 4 — vercel.json aanmaken
- Maak een vercel.json met framework: "nextjs"
- Zet region op "ams1" (of dichtstbijzijnde regio)
- Voeg HSTS header toe
- Voeg caching rules toe voor static assets

STAP 5 — .gitignore opschonen voor productie
Zorg dat deze paden/patronen in .gitignore staan:
- .zscripts/, .claude, .z-ai-config, .agent-ctx
- *.log, dev.log, server.log
- .env, .env*.local
- .vercel/
- upload/
- download/
- db/*.db, db/*.db-journal
- node_modules/
- .next/
- .vscode/, .idea/
- skills/
- worklog.md
- bun.lock (indien aanwezig, gebruik package-lock.json)

STAP 6 — .env.example aanmaken
- Maak een .env.example met alle NEXT_PUBLIC_* variabelen die het project gebruikt
- Voeg commentaar toe bij elke variabele wat het doet

STAP 7 — .github/workflows/vercel-deploy.yml aanmaken
Maak een GitHub Actions workflow met:
- Trigger: push naar main (productie deploy) EN pull_request (preview deploy)
- Steps: checkout, setup node 20, npm ci, npm run lint (continue-on-error: true), npm run build
- Vercel CLI deploy met secrets: VERCEL_TOKEN, VERCEL_ORG_ID, VERCEL_PROJECT_ID
- Preview: comment preview URL op PR
- Productie: push naar main triggert vercel deploy --prod

STAP 8 — ZIP bestand aanmaken
Maak een ZIP-bestand in /home/z/my-project/download/ met deze INHOUD:
- src/ (ALLE submappen: app, components, lib, hooks)
- public/ (ALLE assets: images, videos, fonts, favicon, logos)
- prisma/ (indien aanwezig)
- .github/ (de workflow map)
- package.json (DE OPSCHONEDE versie)
- package-lock.json (niet bun.lock)
- next.config.ts (DE VERCEL-GEOPIMALISEERDE versie)
- vercel.json
- .gitignore (DE PRODUCTIE versie)
- .env.example
- tsconfig.json
- tailwind.config.ts (indien aanwezig)
- postcss.config.mjs (indien aanwezig)
- components.json (indien aanwezig)
- eslint.config.mjs (indien aanwezig)

EXCLUDEER uit de ZIP:
- src/components-upload/ (tijdelijke map)
- node_modules/
- .next/
- upload/
- download/
- .zscripts/
- db/*.db
- bun.lock
- *.log

STAP 9 — Controleer alles
- Verifieer dat de ZIP bestaat en niet leeg is
- Verifieer dat package.json "build": "next build" bevat (NIET de oude versie met cp -r)
- Verifieer dat z-ai-web-dev-sdk NIET in dependencies staat
- Verifieer dat alle src/ bestanden aanwezig zijn in de ZIP
- Verifieer dat public/ assets aanwezig zijn
- Rapporteer de bestandsgrootte en het aantal bestanden in de ZIP

BELANGRIJKSTE VALKUILEN OM TE VERMIJDEN:
1. Build script MOET "next build" zijn - GEEN cp -r commandos (Vercel doet dit zelf)
2. z-ai-web-dev-sdk MOET verwijderd worden (werkt alleen in Z.ai sandbox)
3. Dev script MOET "next dev -p 3000" zijn - GEEN | tee of 2>&1 piping
4. Gebruik package-lock.json, NIET bun.lock (Vercel verwacht npm)
5. images.unoptimized: true toevoegen aan next.config.ts
6. Sluit .env bestanden NIET uit in .gitignore (mag niet in ZIP), gebruik .env.example`;

// ─── Helper: create body paragraph ───
function bodyParagraph(text: string, options: Partial<{
  bold: boolean;
  italic: boolean;
  spacingAfter: number;
  spacingBefore: number;
  alignment: any;
  indent: any;
}> = {}): Paragraph {
  return new Paragraph({
    spacing: {
      line: LINE_SPACING,
      after: options.spacingAfter ?? PARAGRAPH_SPACING_AFTER,
      before: options.spacingBefore ?? 0,
    },
    alignment: options.alignment ?? AlignmentType.LEFT,
    indent: options.indent,
    children: [
      new TextRun({
        text,
        font: FONTS.body,
        size: SIZES.body,
        color: COLORS.body,
        bold: options.bold ?? false,
        italics: options.italic ?? false,
      }),
    ],
  });
}

// ─── Helper: create H2 heading ───
function h2Heading(text: string): Paragraph {
  return new Paragraph({
    heading: HeadingLevel.HEADING_2,
    spacing: {
      line: LINE_SPACING,
      before: 360,
      after: 200,
    },
    children: [
      new TextRun({
        text,
        font: FONTS.heading,
        size: SIZES.h2,
        bold: true,
        color: COLORS.primary,
      }),
    ],
  });
}

// ─── Helper: create prompt paragraph (mono, with background) ───
function promptParagraph(text: string): Paragraph {
  return new Paragraph({
    spacing: {
      line: 276, // Slightly tighter for code block
      after: 40,
      before: 40,
    },
    shading: {
      type: ShadingType.CLEAR,
      fill: COLORS.promptBg,
      color: "auto",
    },
    indent: {
      left: 120,
      right: 120,
    },
    children: [
      new TextRun({
        text,
        font: {
          name: FONTS.mono,
          ascii: FONTS.mono,
          hAnsi: FONTS.mono,
          eastAsia: FONTS.mono,
          cs: FONTS.mono,
        },
        size: SIZES.mono,
        color: COLORS.body,
      }),
    ],
  });
}

// ─── Helper: create numbered list paragraph ───
function numberedParagraph(text: string, level: number = 0): Paragraph {
  return new Paragraph({
    numbering: {
      reference: "checklist-numbering",
      level: level,
    },
    spacing: {
      line: LINE_SPACING,
      after: 80,
    },
    children: [
      new TextRun({
        text,
        font: FONTS.body,
        size: SIZES.body,
        color: COLORS.body,
      }),
    ],
  });
}

// ─── Build the document ───
async function generateDocx() {
  // ─── Prompt block paragraphs ───
  const promptLines = PROMPT_TEXT.split("\n");
  const promptParagraphs = promptLines.map((line) => promptParagraph(line));

  // ─── Section 2: Uitleg per Stap ───
  const section2Paragraphs: Paragraph[] = [];

  const stepExplanations = [
    {
      title: "Stap 1 — Project inspecteren",
      text: "Het inspecteren van het project is de fundamentele eerste stap voordat je ook maar iets aanpast. Door eerst package.json, next.config.ts, tsconfig.json en .gitignore te lezen, krijg je een compleet beeld van de projectstructuur en configuratie. Je ontdekt welke routes bestaan, welke components worden gebruikt en of er sandbox-specifieke afhankelijkheden zijn. Bij het VeenMediq project was deze stap essentieel omdat we zo de complete mappenstructuur met alle routes ( Homepage, Producten, Contact, etc.) in kaart konden brengen en direct zagen dat z-ai-web-dev-sdk nog in de dependencies stond.",
    },
    {
      title: "Stap 2 — package.json opschonen",
      text: 'Dit is misschien wel de belangrijkste stap van het hele proces. Het build-script in package.json is letterlijk het commando dat Vercel uitvoert om je applicatie te bouwen. In de Z.ai sandbox bevatte het build-script bij VeenMediq oorspronkelijk "cp -r .next/static .next/standalone/.next/ && cp -r public .next/standalone/" — commandos die nodig zijn voor de lokale sandbox-omgeving maar Vercel\'s eigen build-proces volledig in de war sturen. Vercel bouwt Next.js applicaties op zijn eigen manier met "output: standalone" en hoeft niet handmatig bestanden te kopiëren. Daarnaast moet z-ai-web-dev-sdk (de Z.ai sandbox SDK) verwijderd worden omdat deze alleen binnen de sandbox werkt en buiten Z.ai nergens te installeren is. Het dev-script moet zuiver zijn ("next dev -p 3000") zonder piping zoals | tee of 2>&1, want die commandos zijn niet beschikbaar in een standaard Node.js omgeving.',
    },
    {
      title: "Stap 3 — next.config.ts optimaliseren",
      text: "De next.config.ts bepaalt hoe Next.js je applicatie bouwt en serveert. \"output: standalone\" is cruciaal voor Vercel omdat het een zelfstandige build produceert. \"images.unoptimized: true\" is nodig omdat Vercel's eigen image optimization soms conflicteert met custom image configuraties. Security headers (X-Frame-Options, X-Content-Type-Options, Referrer-Policy, Permissions-Policy) beschermen je live website tegen veelvoorkomende aanvallen. Caching headers voor /images/, /videos/ en /_next/static/ zorgen dat statische assets door de browser en CDN worden gecached, wat de laadtijd aanzienlijk verbetert.",
    },
    {
      title: "Stap 4 — vercel.json aanmaken",
      text: "Een vercel.json geeft je extra controle over het Vercel deployment-proces. Hier kun je de target regio instellen (bijv. \"ams1\" voor Amsterdam, dicht bij je gebruikers), extra headers configureren zoals HSTS voor HTTPS-enforcement, en specifieke caching rules definiëren. Zonder vercel.json gebruikt Vercel standaardinstellingen die meestal prima zijn, maar voor productie-websites in de zorg (zoals VeenMediq) wil je maximale controle over headers en caching.",
    },
    {
      title: "Stap 5 — .gitignore opschonen",
      text: "Een schone .gitignore is essentieel om te voorkomen dat sandbox-specifieke bestanden en gevoelige data in je GitHub repository belanden. Zonder goede .gitignore eindigen bestanden zoals .zscripts/, .claude, .z-ai-config, db/*.db (SQLite databases met productiedata), .env bestanden met secrets, en logbestanden in je repository. Bij VeenMediq waren dit precies de bestanden die we niet wilden delen: sandbox-configuraties, lokale databases en development logs. De .gitignore moet ook bun.lock uitsluiten omdat Vercel npm verwacht.",
    },
    {
      title: "Stap 6 — .env.example aanmaken",
      text: "Het .env.example bestand documenteert alle omgevingsvariabelen die je project nodig heeft zonder de daadwerkelijke waarden te bevatten. Dit is belangrijk omdat: (1) het nieuwe ontwikkelaars helpt snel aan de slag te gaan, (2) het fungeert als documentatie van welke NEXT_PUBLIC_* variabelen beschikbaar zijn, en (3) het .env bestanden met secrets (DATABASE_URL, API keys) mogen NOOIT in de ZIP of GitHub terechtkomen.",
    },
    {
      title: "Stap 7 — GitHub Actions workflow",
      text: "Hoewel Vercel automatisch kan deployen via hun GitHub-integratie, biedt een GitHub Actions workflow veel meer controle. Je kunt aparte flows definiëren voor productie (push naar main) en preview (pull requests). Preview-deployments zijn waardevol omdat elke PR een eigen URL krijgt voor testing. Bij VeenMediq stelt dit het team in staat om nieuwe features te reviewen op een live preview-omgeving voordat ze naar productie gaan. De workflow voert ook lint en build uit als extra veiligheidscheck.",
    },
    {
      title: "Stap 8 — ZIP bestand aanmaken",
      text: "Het ZIP-bestand is het eindproduct van het hele export-proces. Het is absoluut cruciaal dat de mappenstructuur behouden blijft — een platte ZIP met alle bestanden in één map werkt niet. Next.js verwacht een specifieke directory-structuur met src/, public/, prisma/ op de juiste plek. Alle tijdelijke mappen (components-upload/, upload/, download/, .zscripts/) moeten uitgesloten worden, net als node_modules/ en .next/. Bij VeenMediq was de src/components-upload/ map een veelvoorkomende valkuil: deze bevatte geüploade component-bestanden die niet bij het project hoorden.",
    },
    {
      title: "Stap 9 — Controleer alles",
      text: "De laatste stap is een volledige verificatie van het ZIP-bestand. Dit is je laatste kans om fouten te ontdekken voordat je uploadt naar GitHub. Controleer dat package.json het schone build-script heeft, dat z-ai-web-dev-sdk verwijderd is, dat alle source-bestanden aanwezig zijn, en dat de bestandsgrootte redelijk is (een Next.js project zonder node_modules/ hoort niet gigantisch te zijn). Een gemiste fout hier betekent dat je Vercel deployment mislukt.",
    },
  ];

  for (const step of stepExplanations) {
    section2Paragraphs.push(
      new Paragraph({
        spacing: { line: LINE_SPACING, before: 240, after: 80 },
        children: [
          new TextRun({
            text: step.title,
            font: FONTS.body,
            size: SIZES.body,
            bold: true,
            color: COLORS.primary,
          }),
        ],
      })
    );
    section2Paragraphs.push(bodyParagraph(step.text));
  }

  // ─── Section 3: Valkuilen Checklist ───
  const checklistItems = [
    "Build script bevat cp -r commandos — Vercel voert zijn eigen output-behandeling uit. Elk cp -r commando in het build-script breekt de Vercel build.",
    "z-ai-web-dev-sdk staat nog in dependencies — Deze SDK is exclusief voor de Z.ai sandbox en kan niet via npm geïnstalleerd worden buiten Z.ai.",
    "Dev script bevat piping commandos (| tee, 2>&1) — Deze shell-specifieke commandos werken niet in de standaard Node.js/npm omgeving die Vercel gebruikt.",
    "bun.lock wordt meegestuurd in plaats van package-lock.json — Vercel gebruikt npm voor installatie en negeert bun.lock. Zonder package-lock.json kan de build inconsistente dependencies krijgen.",
    ".env bestanden zitten in de ZIP — Omgevingsvariabelen mogen nooit in een ZIP of repository terechtkomen. Gebruik .env.example als template.",
    "Sandbox mappen (.zscripts, upload, download) zitten in de ZIP — Deze mappen zijn specifiek voor de Z.ai sandbox en horen niet in een productie-project.",
    "components-upload/ of andere tijdelijke mappen zitten in de ZIP — Tijdelijke mappen bevatten vaak test-bestanden, geüploade componenten of experimentele code die niet productieklaar is.",
    "next.config.ts mist images.unoptimized of caching headers — Zonder images.unoptimized kan de image optimization falen op Vercel. Zonder caching headers laadt de site trager.",
    ".gitignore bevat .env (moet .env*.local zijn zodat .env.example wel werkt) — Als .env in .gitignore staat, wordt .env.example ook genegeerd door sommige tools. Gebruik .env*.local voor lokale overrides.",
    "ZIP is plat (alles in 1 map) in plaats van mappenstructuur behouden — Next.js vereist een specifieke directory-structuur. Een platte ZIP met alle bestanden op één niveau zal nooit werken.",
  ];

  const checklistParagraphs = checklistItems.map((item) => numberedParagraph(item));

  // ─── Section 4: Table ───
  const tableData = [
    ["package.json", "Dependencies en build scripts (build = \"next build\")"],
    ["next.config.ts", "Vercel optimalisatie, headers, caching, images"],
    ["vercel.json", "Framework config, regio, extra headers"],
    [".gitignore", "Voorkom sandbox/internal files in GitHub"],
    [".env.example", "Documentatie van omgevingsvariabelen"],
    [".github/workflows/vercel-deploy.yml", "CI/CD pipeline voor auto-deploy"],
    ["src/", "Alle source code (app, components, lib, hooks)"],
    ["public/", "Statische assets (images, videos, fonts)"],
    ["prisma/", "Database schema (indien gebruikt)"],
  ];

  const tableRows = [
    // Header row
    new TableRow({
      tableHeader: true,
      children: [
        new TableCell({
          width: { size: 35, type: WidthType.PERCENTAGE },
          shading: {
            type: ShadingType.CLEAR,
            fill: COLORS.primary,
            color: "auto",
          },
          margins: {
            top: 80,
            bottom: 80,
            left: 120,
            right: 120,
          },
          children: [
            new Paragraph({
              spacing: { after: 0, before: 0 },
              children: [
                new TextRun({
                  text: "Bestand",
                  font: FONTS.body,
                  size: SIZES.body,
                  bold: true,
                  color: COLORS.white,
                }),
              ],
            }),
          ],
        }),
        new TableCell({
          width: { size: 65, type: WidthType.PERCENTAGE },
          shading: {
            type: ShadingType.CLEAR,
            fill: COLORS.primary,
            color: "auto",
          },
          margins: {
            top: 80,
            bottom: 80,
            left: 120,
            right: 120,
          },
          children: [
            new Paragraph({
              spacing: { after: 0, before: 0 },
              children: [
                new TextRun({
                  text: "Doel bij Vercel Deployment",
                  font: FONTS.body,
                  size: SIZES.body,
                  bold: true,
                  color: COLORS.white,
                }),
              ],
            }),
          ],
        }),
      ],
    }),
    // Data rows
    ...tableData.map(
      ([file, doel], index) =>
        new TableRow({
          children: [
            new TableCell({
              width: { size: 35, type: WidthType.PERCENTAGE },
              shading: {
                type: ShadingType.CLEAR,
                fill: index % 2 === 0 ? COLORS.bg : COLORS.white,
                color: "auto",
              },
              margins: {
                top: 60,
                bottom: 60,
                left: 120,
                right: 120,
              },
              children: [
                new Paragraph({
                  spacing: { after: 0, before: 0 },
                  children: [
                    new TextRun({
                      text: file,
                      font: FONTS.mono,
                      size: SIZES.body - 2,
                      color: COLORS.body,
                      bold: true,
                    }),
                  ],
                }),
              ],
            }),
            new TableCell({
              width: { size: 65, type: WidthType.PERCENTAGE },
              shading: {
                type: ShadingType.CLEAR,
                fill: index % 2 === 0 ? COLORS.bg : COLORS.white,
                color: "auto",
              },
              margins: {
                top: 60,
                bottom: 60,
                left: 120,
                right: 120,
              },
              children: [
                new Paragraph({
                  spacing: { after: 0, before: 0 },
                  children: [
                    new TextRun({
                      text: doel,
                      font: FONTS.body,
                      size: SIZES.body,
                      color: COLORS.body,
                    }),
                  ],
                }),
              ],
            }),
          ],
        })
    ),
  ];

  const referenceTable = new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    rows: tableRows,
    borders: {
      top: { style: BorderStyle.SINGLE, size: 1, color: COLORS.accent },
      bottom: { style: BorderStyle.SINGLE, size: 1, color: COLORS.accent },
      left: { style: BorderStyle.SINGLE, size: 1, color: COLORS.accent },
      right: { style: BorderStyle.SINGLE, size: 1, color: COLORS.accent },
      insideHorizontal: { style: BorderStyle.SINGLE, size: 1, color: COLORS.accent },
      insideVertical: { style: BorderStyle.SINGLE, size: 1, color: COLORS.accent },
    },
  });

  // ─── Numbering configuration ───
  const numberingConfig: any = {
    config: [
      {
        reference: "checklist-numbering",
        levels: [
          {
            level: 0,
            format: LevelFormat.DECIMAL,
            text: "%1.",
            alignment: AlignmentType.LEFT,
            style: {
              paragraph: {
                indent: { left: convertInchesToTwip(0.5), hanging: convertInchesToTwip(0.25) },
              },
              run: {
                font: FONTS.body,
                size: SIZES.body,
                bold: true,
                color: COLORS.primary,
              },
            },
          },
        ],
      },
    ],
  };

  // ─── Build the document ───
  const doc = new Document({
    numbering: numberingConfig,
    styles: {
      default: {
        document: {
          run: {
            font: FONTS.body,
            size: SIZES.body,
            color: COLORS.body,
          },
          paragraph: {
            spacing: { line: LINE_SPACING },
          },
        },
        heading1: {
          run: {
            font: FONTS.heading,
            size: SIZES.h1,
            bold: true,
            color: COLORS.primary,
          },
          paragraph: {
            spacing: { before: 0, after: 200 },
            alignment: AlignmentType.CENTER,
          },
        },
        heading2: {
          run: {
            font: FONTS.heading,
            size: SIZES.h2,
            bold: true,
            color: COLORS.primary,
          },
          paragraph: {
            spacing: { before: 360, after: 200 },
          },
        },
      },
    },
    sections: [
      {
        properties: {
          page: {
            margin: {
              top: convertInchesToTwip(1),
              bottom: convertInchesToTwip(1),
              left: convertInchesToTwip(1.2),
              right: convertInchesToTwip(1),
            },
          },
        },
        headers: {
          default: new Header({
            children: [
              new Paragraph({
                alignment: AlignmentType.RIGHT,
                spacing: { after: 0 },
                children: [
                  new TextRun({
                    text: "Z.ai naar Vercel Deploy Gids",
                    font: FONTS.body,
                    size: SIZES.header,
                    color: COLORS.accent,
                    italics: true,
                  }),
                ],
              }),
            ],
          }),
        },
        footers: {
          default: new Footer({
            children: [
              new Paragraph({
                alignment: AlignmentType.CENTER,
                children: [
                  new TextRun({
                    text: "— pagina ",
                    font: FONTS.body,
                    size: SIZES.small,
                    color: COLORS.accent,
                  }),
                  new TextRun({
                    children: [PageNumber.CURRENT],
                    font: FONTS.body,
                    size: SIZES.small,
                    color: COLORS.accent,
                  }),
                  new TextRun({
                    text: " —",
                    font: FONTS.body,
                    size: SIZES.small,
                    color: COLORS.accent,
                  }),
                ],
              }),
            ],
          }),
        },
        children: [
          // ─── Title ───
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: {
              line: LINE_SPACING,
              before: 600,
              after: 120,
            },
            children: [
              new TextRun({
                text: "Z.ai naar Vercel: De Ultieme Export-Prompt",
                font: FONTS.heading,
                size: SIZES.h1,
                bold: true,
                color: COLORS.primary,
              }),
            ],
          }),

          // ─── Subtitle ───
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: {
              line: LINE_SPACING,
              after: 300,
            },
            children: [
              new TextRun({
                text: "Eén prompt, één keer goed \u2014 van sandbox naar live website",
                font: FONTS.body,
                size: SIZES.subtitle,
                italics: true,
                color: COLORS.secondary,
              }),
            ],
          }),

          // ─── Section 1: De Prompt ───
          h2Heading("1. De Prompt (Kopieer en Plak)"),

          bodyParagraph(
            "Kopieer de onderstaande prompt in zijn geheel en plak deze in een nieuwe Z.ai conversatie. De AI zal stap voor stap je project inspecteren, opschonen en exporteren als een ZIP-bestand dat klaar is voor GitHub en Vercel deployment.",
            { spacingAfter: 160 }
          ),

          // Instruction line before prompt block
          new Paragraph({
            spacing: {
              line: LINE_SPACING,
              after: 80,
              before: 80,
            },
            children: [
              new TextRun({
                text: "\u250C\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500",
                font: FONTS.mono,
                size: SIZES.mono,
                color: COLORS.accent,
              }),
            ],
          }),

          // Prompt block
          ...promptParagraphs,

          new Paragraph({
            spacing: {
              line: LINE_SPACING,
              after: 200,
              before: 80,
            },
            children: [
              new TextRun({
                text: "\u2514\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500",
                font: FONTS.mono,
                size: SIZES.mono,
                color: COLORS.accent,
              }),
            ],
          }),

          // ─── Section 2: Uitleg per Stap ───
          h2Heading("2. Uitleg per Stap"),

          bodyParagraph(
            "Hieronder volgt per stap een gedetailleerde uitleg waarom de aanpassing nodig is en wat er misgaat als je de stap overslaat. De voorbeelden zijn gebaseerd op de ervaringen met het VeenMediq project."
          ),

          ...section2Paragraphs,

          // ─── Section 3: Valkuilen Checklist ───
          h2Heading("3. Valkuilen Checklist"),

          bodyParagraph(
            "Ga deze checklist na voordat je je ZIP uploadt naar GitHub. Elk punt is een veelgemaakte fout die een Vercel deployment kan laten falen."
          ),

          ...checklistParagraphs,

          // ─── Section 4: Snelle Referentie ───
          h2Heading("4. Snelle Referentie — Bestandenoverzicht"),

          bodyParagraph(
            "Deze tabel geeft een overzicht van alle bestanden die nodig zijn voor een succesvolle Vercel deployment en hun functie."
          ),

          referenceTable,

          // Trailing spacer
          new Paragraph({
            spacing: { after: 200 },
            children: [],
          }),
        ],
      },
    ],
  });

  // ─── Write to file ───
  const buffer = await Packer.toBuffer(doc);
  fs.writeFileSync(
    "/home/z/my-project/download/Z.ai-naar-Vercel-Prompt-Gids.docx",
    buffer
  );
  console.log("✅ Document generated successfully!");
  console.log(`   Path: /home/z/my-project/download/Z.ai-naar-Vercel-Prompt-Gids.docx`);
  console.log(`   Size: ${(buffer.length / 1024).toFixed(1)} KB`);
}

// Run
generateDocx().catch((err) => {
  console.error("Error generating DOCX:", err);
  process.exit(1);
});
