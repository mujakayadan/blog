import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, "..");

const MONARCHY_PAPER_DIR =
  process.env.MONARCHY_PAPER_DIR ??
  path.resolve(repoRoot, "..", "..", "monarchy-vs-democracy", "paper");
const GENOFORMER_PAPER_DIR =
  process.env.GENOFORMER_PAPER_DIR ?? path.resolve(repoRoot, "..", "..", "genoformer", "paper");
const WILDLIFE_PAPER_DIR =
  process.env.WILDLIFE_PAPER_DIR ??
  path.resolve(repoRoot, "..", "..", "fairfield-wildlife-v2", "paper");
const RF_PAPER_DIR =
  process.env.RF_PAPER_DIR ?? path.resolve(repoRoot, "..", "..", "rf-energy-harvesting", "paper");
const ANTARCTICA_MU_PAPER_DIR =
  process.env.ANTARCTICA_MU_PAPER_DIR ??
  path.resolve(repoRoot, "..", "..", "antarctica-mu-hypothesis");
const FOLIATION_PAPER1_DIR =
  process.env.FOLIATION_PAPER1_DIR ??
  path.resolve(repoRoot, "..", "foliation-light-unification", "papers", "paper1");
const FOLIATION_PAPER2_DIR =
  process.env.FOLIATION_PAPER2_DIR ??
  path.resolve(repoRoot, "..", "foliation-light-unification", "papers", "paper2");

const PUBLIC_PAPERS_DIR = path.join(repoRoot, "public", "papers");
const OUTPUT_FILE = path.join(repoRoot, "src", "generated", "papers.ts");

function ensureDir(dirPath) {
  fs.mkdirSync(dirPath, { recursive: true });
}

function stripComments(tex) {
  return tex.replace(/(?<!\\)%.*$/gm, "");
}

function findMatchingBrace(str, openIdx) {
  let depth = 0;
  for (let i = openIdx; i < str.length; i++) {
    const ch = str[i];
    if (ch === "\\" && i + 1 < str.length) {
      i++;
      continue;
    }
    if (ch === "{") depth++;
    else if (ch === "}") {
      depth--;
      if (depth === 0) return i;
    }
  }
  return -1;
}

function extractCommandArg(str, cmdRegex) {
  const match = cmdRegex.exec(str);
  if (!match) return null;
  const braceStart = str.indexOf("{", match.index + match[0].length - 1);
  if (braceStart === -1) return null;
  const braceEnd = findMatchingBrace(str, braceStart);
  if (braceEnd === -1) return null;
  return str.slice(braceStart + 1, braceEnd);
}

function expandInputs(tex, baseDir, seen = new Set()) {
  return tex.replace(/\\input\{([^}]+)\}/g, (_match, rawPath) => {
    const rel = rawPath.endsWith(".tex") ? rawPath : `${rawPath}.tex`;
    const fullPath = path.resolve(baseDir, rel);
    if (seen.has(fullPath) || !fs.existsSync(fullPath)) {
      return "";
    }
    seen.add(fullPath);
    const content = stripComments(fs.readFileSync(fullPath, "utf8"));
    return expandInputs(content, baseDir, seen);
  });
}

function extractAndExpandMacros(tex) {
  const macros = new Map();
  let cleaned = tex.replace(
    /\\(?:re)?newcommand\{\\([A-Za-z0-9]+)\}\{([^{}]*(?:\{[^{}]*\}[^{}]*)*)\}/g,
    (_m, name, val) => {
      macros.set(name, val);
      return "";
    },
  );
  for (const [name, val] of macros.entries()) {
    const re = new RegExp(`\\\\${name}(?:\\{\\}|\\b)`, "g");
    cleaned = cleaned.replace(re, val);
  }
  return cleaned;
}

function parseBibtex(bibPath) {
  if (!fs.existsSync(bibPath)) return new Map();
  const raw = fs.readFileSync(bibPath, "utf8");
  const entries = new Map();
  let i = 0;
  while (i < raw.length) {
    const at = raw.indexOf("@", i);
    if (at === -1) break;
    const brace = raw.indexOf("{", at);
    if (brace === -1) break;
    const end = findMatchingBrace(raw, brace);
    if (end === -1) break;
    const body = raw.slice(brace + 1, end);
    const comma = body.indexOf(",");
    if (comma !== -1) {
      const key = body.slice(0, comma).trim();
      const fieldsStr = body.slice(comma + 1);
      const fields = {};
      let j = 0;
      while (j < fieldsStr.length) {
        while (j < fieldsStr.length && /[\s,]/.test(fieldsStr[j])) j++;
        const eq = fieldsStr.indexOf("=", j);
        if (eq === -1) break;
        const fieldName = fieldsStr.slice(j, eq).trim().toLowerCase();
        j = eq + 1;
        while (j < fieldsStr.length && /\s/.test(fieldsStr[j])) j++;
        let value = "";
        if (fieldsStr[j] === "{") {
          const close = findMatchingBrace(fieldsStr, j);
          if (close === -1) break;
          value = fieldsStr.slice(j + 1, close);
          j = close + 1;
        } else if (fieldsStr[j] === '"') {
          let close = j + 1;
          while (close < fieldsStr.length && fieldsStr[close] !== '"') {
            if (fieldsStr[close] === "\\") close++;
            close++;
          }
          value = fieldsStr.slice(j + 1, close);
          j = close + 1;
        } else {
          const nextComma = fieldsStr.indexOf(",", j);
          value =
            nextComma === -1 ? fieldsStr.slice(j).trim() : fieldsStr.slice(j, nextComma).trim();
          j = nextComma === -1 ? fieldsStr.length : nextComma + 1;
        }
        fields[fieldName] = value.replace(/\s+/g, " ").trim();
      }
      entries.set(key, fields);
    }
    i = end + 1;
  }
  return entries;
}

function cleanBibField(val = "") {
  return val
    .replace(/\{\\c\s*S\}|\\c\{S\}|\\cS\b/g, "Ş")
    .replace(/\{\\c\s*s\}|\\c\{s\}|\\cs\b/g, "ş")
    .replace(/\{\\l\}|\\l\b/g, "ł")
    .replace(/\{\\L\}|\\L\b/g, "Ł")
    .replace(/\{([^{}]*)\}/g, "$1")
    .replace(/\\&/g, "&")
    .replace(/--/g, "–")
    .replace(/\\textit\{([^}]*)\}/g, "$1")
    .replace(/\\emph\{([^}]*)\}/g, "$1")
    .replace(/\s+/g, " ")
    .trim();
}

function slugifyHeading(text, seenIds) {
  const normalized = text
    .replace(/ğ/g, "g")
    .replace(/ü/g, "u")
    .replace(/ş/g, "s")
    .replace(/ı/g, "i")
    .replace(/İ/g, "i")
    .replace(/ö/g, "o")
    .replace(/ç/g, "c")
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "");
  const base =
    normalized
      .toLowerCase()
      .replace(/`[^`]*`/g, (m) => m.slice(1, -1))
      .replace(/\$[^$]*\$/g, "")
      .replace(/[^a-z0-9\s-]/g, "")
      .trim()
      .replace(/\s+/g, "-")
      .replace(/-+/g, "-") || "section";
  const count = seenIds.get(base) ?? 0;
  seenIds.set(base, count + 1);
  return count === 0 ? base : `${base}-${count + 1}`;
}

function replaceCommandWithArg(str, cmdName, replacer) {
  let out = "";
  let idx = 0;
  const token = `\\${cmdName}{`;
  while (idx < str.length) {
    const pos = str.indexOf(token, idx);
    if (pos === -1) {
      out += str.slice(idx);
      break;
    }
    out += str.slice(idx, pos);
    const braceStart = pos + token.length - 1;
    const braceEnd = findMatchingBrace(str, braceStart);
    if (braceEnd === -1) {
      out += str.slice(pos);
      break;
    }
    const inner = str.slice(braceStart + 1, braceEnd);
    out += replacer(inner);
    idx = braceEnd + 1;
  }
  return out;
}

const LATEX_ACCENT_COMBINING = {
  "'": "\u0301",
  "`": "\u0300",
  "^": "\u0302",
  '"': "\u0308",
  "~": "\u0303",
  "=": "\u0304",
  ".": "\u0307",
  u: "\u0306",
  v: "\u030C",
  c: "\u0327",
  H: "\u030B",
  r: "\u030A",
};

function decodeLatexAccents(str) {
  return str
    .replace(/\\(['`^"~=.])(?:\{([A-Za-z])\}|([A-Za-z]))/g, (_m, acc, braced, bare) => {
      const ch = braced ?? bare;
      const comb = LATEX_ACCENT_COMBINING[acc];
      return comb ? `${ch}${comb}`.normalize("NFC") : ch;
    })
    .replace(/\\([uvcHr])\{([A-Za-z])\}/g, (_m, acc, ch) => {
      const comb = LATEX_ACCENT_COMBINING[acc];
      return comb ? `${ch}${comb}`.normalize("NFC") : ch;
    });
}

export function convertInlineLatex(text, { preserveMath = true } = {}) {
  const codePlaceholders = [];
  const tableSepPlaceholders = [];
  const mathPlaceholders = [];
  let work = text
    .replace(/```[\s\S]*?```/g, (m) => {
      const id = `@@CODE_${codePlaceholders.length}@@`;
      codePlaceholders.push(m);
      return id;
    })
    .replace(/^\|(?:\s*---\s*\|)+\s*$/gm, (m) => {
      const id = `@@TSEP_${tableSepPlaceholders.length}@@`;
      tableSepPlaceholders.push(m);
      return id;
    });

  if (preserveMath) {
    work = work.replace(/\$\$[\s\S]*?\$\$|\$[^$\n]+?\$/g, (m) => {
      const id = `@@MATH_${mathPlaceholders.length}@@`;
      mathPlaceholders.push(m);
      return id;
    });
  }

  work = replaceCommandWithArg(work, "href", (url) => {
    return `__HREF_URL(${url})__`;
  });
  // Handle \href{url}{text} properly
  work = work.replace(/__HREF_URL\(([^)]+)\)__\{([^}]*)\}/g, "[$2]($1)");

  for (let pass = 0; pass < 3; pass++) {
    work = replaceCommandWithArg(work, "textbf", (s) => `**${s}**`);
    work = replaceCommandWithArg(work, "emph", (s) => `*${s}*`);
    work = replaceCommandWithArg(work, "textit", (s) => `*${s}*`);
    work = replaceCommandWithArg(work, "textsc", (s) => s);
    work = replaceCommandWithArg(work, "texttt", (s) => `\`${s}\``);
    work = replaceCommandWithArg(work, "url", (s) => `[${s}](${s})`);
    work = replaceCommandWithArg(work, "text", (s) => s);
  }

  work = decodeLatexAccents(work)
    .replace(/\\noindent\b/g, "")
    .replace(/\\centering\b/g, "")
    .replace(/\\raggedright\b/g, "")
    .replace(/\\arraybackslash\b/g, "")
    .replace(/\\small\b/g, "")
    .replace(/\\footnotesize\b/g, "")
    .replace(/\\scriptsize\b/g, "")
    .replace(/\\(?:medskip|bigskip|smallskip|hfill|par)\b/g, "")
    .replace(/\\(?:vspace|hspace)\*?\{[^}]*\}/g, "")
    .replace(/\\newline\b/g, " ")
    .replace(/\\,/g, " ")
    .replace(/\\;/g, " ")
    .replace(/\\\s+/g, " ")
    .replace(/~/g, " ")
    .replace(/\\%/g, "%")
    .replace(/\\&/g, "&")
    .replace(/\\\$/g, "$")
    .replace(/\\_/g, "_")
    .replace(/\\#/g, "#")
    .replace(/---/g, "—")
    .replace(/--/g, "–")
    .replace(/(?<!`)``(?!`)/g, '"')
    .replace(/(?<!')''(?!')/g, '"')
    .replace(/\\textasciicircum(?:\{\})?/g, "^")
    .replace(/\\textasciitilde(?:\{\})?/g, "~");

  if (preserveMath) {
    work = work.replace(/@@MATH_(\d+)@@/g, (_m, i) =>
      mathPlaceholders[Number(i)].replace(/\\text\{--\}/g, "\\text{–}"),
    );
  }

  work = work
    .replace(/@@TSEP_(\d+)@@/g, (_m, i) => tableSepPlaceholders[Number(i)])
    .replace(/@@CODE_(\d+)@@/g, (_m, i) => codePlaceholders[Number(i)]);

  return work;
}

function replaceMulticolumn(tex) {
  let out = "";
  let idx = 0;
  const token = "\\multicolumn";

  while (idx < tex.length) {
    const pos = tex.indexOf(token, idx);
    if (pos === -1) {
      out += tex.slice(idx);
      break;
    }
    out += tex.slice(idx, pos);

    let cursor = pos + token.length;
    const readBraceArg = () => {
      while (cursor < tex.length && /\s/.test(tex[cursor])) cursor++;
      if (tex[cursor] !== "{") return null;
      const end = findMatchingBrace(tex, cursor);
      if (end === -1) return null;
      const val = tex.slice(cursor + 1, end);
      cursor = end + 1;
      return val;
    };

    const spanRaw = readBraceArg();
    const alignRaw = readBraceArg();
    const content = readBraceArg();
    if (spanRaw === null || alignRaw === null || content === null) {
      out += token;
      idx = pos + token.length;
      continue;
    }

    const span = Number.parseInt(spanRaw.trim(), 10);
    const extraCols = Number.isFinite(span) && span > 1 ? " & ".repeat(span - 1) : "";
    out += `${content}${extraCols}`;
    idx = cursor;
  }

  return out;
}

export function extractTabularBody(tblBody) {
  const beginRe = /\\begin\{(tabularx|tabular\*|tabular)\}/g;
  const match = beginRe.exec(tblBody);
  if (!match) return null;

  const envName = match[1];
  let idx = match.index + match[0].length;

  const skipWhitespace = () => {
    while (idx < tblBody.length && /\s/.test(tblBody[idx])) idx++;
  };

  const skipOptionalBracket = () => {
    skipWhitespace();
    if (tblBody[idx] === "[") {
      const optEnd = tblBody.indexOf("]", idx);
      if (optEnd !== -1) idx = optEnd + 1;
    }
  };

  skipOptionalBracket();

  if (envName === "tabularx" || envName === "tabular*") {
    skipWhitespace();
    if (tblBody[idx] === "{") {
      const widthEnd = findMatchingBrace(tblBody, idx);
      if (widthEnd === -1) return null;
      idx = widthEnd + 1;
    }
    skipOptionalBracket();
  }

  skipWhitespace();
  if (tblBody[idx] === "{") {
    const specEnd = findMatchingBrace(tblBody, idx);
    if (specEnd === -1) return null;
    idx = specEnd + 1;
  }

  const endTag = `\\end{${envName}}`;
  const endIdx = tblBody.indexOf(endTag, idx);
  if (endIdx === -1) return null;

  return tblBody.slice(idx, endIdx);
}

export function convertTabularToMarkdown(tabularBody) {
  const cleaned = replaceMulticolumn(
    tabularBody
      .replace(/\\toprule/g, "")
      .replace(/\\midrule/g, "")
      .replace(/\\bottomrule/g, "")
      .replace(/\\cmidrule(?:\([^)]*\))?\{[^}]*\}/g, "")
      .replace(/\\cline\{[^}]*\}/g, "")
      .replace(/\\hline/g, ""),
  );

  const rawRows = cleaned
    .split(/\\\\(?:\[[^\]]*\])?/)
    .map((r) => r.trim())
    .filter((r) => r.length > 0);

  if (rawRows.length === 0) return "";

  const rows = rawRows.map((row) =>
    row
      .split(/(?<!\\)&/)
      .map((cell) => convertInlineLatex(cell.trim()).replace(/\|/g, "\\|").replace(/\s+/g, " ")),
  );

  const colCount = Math.max(...rows.map((r) => r.length));
  const normalizeRow = (r) => {
    const padded = [...r];
    while (padded.length < colCount) padded.push("");
    return `| ${padded.join(" | ")} |`;
  };

  const header = normalizeRow(rows[0]);
  const separator = `| ${Array(colCount).fill("---").join(" | ")} |`;
  const body = rows.slice(1).map(normalizeRow);
  return [header, separator, ...body].join("\n");
}

function convertForestToText(forestBody) {
  const lines = forestBody
    .split("\n")
    .map((l) => l.trim())
    .filter(
      (l) =>
        l &&
        !l.startsWith("for tree") &&
        !l.startsWith("draw,") &&
        !l.startsWith("edge=") &&
        !l.startsWith("l sep") &&
        !l.startsWith("grow=") &&
        !l.startsWith("parent anchor") &&
        l !== "}",
    );

  const out = [];
  let depth = -1;
  for (const line of lines) {
    for (let i = 0; i < line.length; i++) {
      if (line[i] === "[") {
        depth++;
        const rest = line.slice(i + 1);
        const label = rest
          .split(/[,[\]]/)[0]
          .replace(/\\\\/g, "")
          .trim();
        if (label) {
          const indent = "  ".repeat(Math.max(0, depth));
          out.push(`${indent}${depth === 0 ? "" : "├─ "}${label}`);
        }
      } else if (line[i] === "]") {
        depth--;
      }
    }
  }
  return out.join("\n");
}

function convertListEnvironment(body, ordered) {
  const items = body
    .split(/\\item\b/)
    .map((s) => s.trim())
    .filter(Boolean);
  return items
    .map((item, idx) => {
      const prefix = ordered ? `${idx + 1}. ` : "- ";
      const text = convertInlineLatex(item).replace(/\n+/g, " ").replace(/\s+/g, " ").trim();
      return `${prefix}${text}`;
    })
    .join("\n");
}

export function convertLatexDocument({
  texPath,
  baseDir,
  bibPath,
  slug,
  figureSourceDir,
  figurePublicDir,
  pdfMap,
  paperMetadata,
}) {
  let raw = stripComments(fs.readFileSync(texPath, "utf8"));
  raw = expandInputs(raw, baseDir);
  raw = extractAndExpandMacros(raw);

  const rawTitle = extractCommandArg(raw, /\\title\{/) ?? paperMetadata.fallbackTitle;
  const title = convertInlineLatex(rawTitle.replace(/\\\\/g, " "), { preserveMath: false })
    .replace(/\*\*/g, "")
    .replace(/\s+/g, " ")
    .trim();

  const abstractRaw = raw.match(/\\begin\{abstract\}([\s\S]*?)\\end\{abstract\}/)?.[1] ?? "";
  const abstract = convertInlineLatex(abstractRaw).replace(/\n+/g, " ").replace(/\s+/g, " ").trim();

  // Extract body between \begin{document} and \end{document}
  const docMatch = raw.match(/\\begin\{document\}([\s\S]*?)\\end\{document\}/);
  let body = docMatch ? docMatch[1] : raw;

  body = replaceCommandWithArg(body, "title", () => "");
  body = replaceCommandWithArg(body, "author", () => "");
  body = replaceCommandWithArg(body, "date", () => "");
  body = replaceCommandWithArg(body, "thanks", () => "");

  body = body
    .replace(/\\maketitle/g, "")
    .replace(/\\begin\{abstract\}[\s\S]*?\\end\{abstract\}/g, "")
    .replace(/\\(?:begin|end)\{@twocolumnfalse\}/g, "")
    .replace(/\\(?:vspace|hspace)\*?\{[^}]*\}/g, "")
    .replace(/\\twocolumn\s*\[\s*\]/g, "")
    .replace(/\\renewcommand\{[^}]*\}\{[^}]*\}/g, "")
    .replace(/\\setlength\{[^}]*\}\{[^}]*\}/g, "")
    .replace(/\\noindent\\textbf\{\\textit\{Index Terms---\}\}\s*/g, "**Index Terms:** ")
    .replace(/\\clearpage/g, "")
    .replace(/\\listoffigures/g, "")
    .replace(/\\listoftables/g, "")
    .replace(/\\bibliographystyle\{[^}]*\}/g, "")
    .replace(/\\bibliography\{[^}]*\}/g, "")
    .replace(/\\printbibliography/g, "");

  // Collect labels for figures, tables, sections in document order
  const labelNumbers = new Map();
  let figCounter = 0;
  let tableCounter = 0;

  // Replace figures first
  body = body.replace(
    /\\begin\{figure\*?\}(?:\[[^\]]*\])?([\s\S]*?)\\end\{figure\*?\}/g,
    (_m, figBody) => {
      figCounter++;
      const labelMatch = figBody.match(/\\label\{([^}]+)\}/);
      if (labelMatch) labelNumbers.set(labelMatch[1], String(figCounter));

      const captionRaw = extractCommandArg(figBody, /\\caption\{/) ?? "";
      const caption = convertInlineLatex(captionRaw).replace(/\s+/g, " ").trim();

      const forestMatch = figBody.match(/\\begin\{forest\}([\s\S]*?)\\end\{forest\}/);
      if (forestMatch) {
        const treeText = convertForestToText(forestMatch[1]);
        return `\n\`\`\`tree\n${treeText}\n\`\`\`\n\n*Figure ${figCounter}: ${caption}*\n`;
      }

      const imgMatch = figBody.match(/\\includegraphics(?:\[[^\]]*\])?\{([^}]+)\}/);
      if (imgMatch) {
        const imgRef = imgMatch[1].trim();
        const baseName = path.basename(imgRef, path.extname(imgRef));
        const pngName = `${baseName}.png`;
        ensureDir(figurePublicDir);
        const destPng = path.join(figurePublicDir, pngName);

        const candidatePng = path.resolve(figureSourceDir, `${baseName}.png`);
        const candidatePdf = path.resolve(baseDir, imgRef);
        if (fs.existsSync(candidatePng)) {
          fs.copyFileSync(candidatePng, destPng);
        } else if (fs.existsSync(candidatePdf) && candidatePdf.endsWith(".pdf")) {
          const outPrefix = path.join(figurePublicDir, baseName);
          execFileSync("pdftoppm", ["-png", "-r", "220", "-singlefile", candidatePdf, outPrefix]);
        }

        return `\n![Figure ${figCounter}: ${caption}](/papers/${slug}/${pngName})\n\n*Figure ${figCounter}: ${caption}*\n`;
      }

      return "";
    },
  );

  // Replace tables
  body = body.replace(
    /\\begin\{table\*?\}(?:\[[^\]]*\])?([\s\S]*?)\\end\{table\*?\}/g,
    (_m, tblBody) => {
      tableCounter++;
      const labelMatch = tblBody.match(/\\label\{([^}]+)\}/);
      if (labelMatch) labelNumbers.set(labelMatch[1], String(tableCounter));

      const captionRaw = extractCommandArg(tblBody, /\\caption\{/) ?? "";
      const caption = convertInlineLatex(captionRaw).replace(/\s+/g, " ").trim();

      const tabularBody = extractTabularBody(tblBody);
      if (!tabularBody) return "";
      const mdTable = convertTabularToMarkdown(tabularBody);
      return `\n*Table ${tableCounter}: ${caption}*\n\n${mdTable}\n`;
    },
  );

  // Math environments -> $$ ... $$
  let eqCounter = 0;
  body = body.replace(
    /\\begin\{(equation\*?|align\*?|multline\*?|gather\*?)\}([\s\S]*?)\\end\{\1\}/g,
    (_m, env, mathBody) => {
      if (!env.endsWith("*")) {
        const eqLabel = mathBody.match(/\\label\{([^}]+)\}/);
        if (eqLabel) {
          eqCounter++;
          labelNumbers.set(eqLabel[1], String(eqCounter));
        }
      }
      const cleanMath = mathBody.replace(/\\label\{[^}]+\}/g, "").trim();
      if (env.startsWith("align")) {
        return `\n$$\n\\begin{aligned}\n${cleanMath}\n\\end{aligned}\n$$\n`;
      }
      if (env.startsWith("multline") || env.startsWith("gather")) {
        return `\n$$\n\\begin{gathered}\n${cleanMath}\n\\end{gathered}\n$$\n`;
      }
      return `\n$$\n${cleanMath}\n$$\n`;
    },
  );

  // Theorem-like environments and proofs
  const theoremCounters = new Map();
  const theoremLabels = {
    theorem: "Theorem",
    proposition: "Proposition",
    lemma: "Lemma",
    corollary: "Corollary",
    definition: "Definition",
    remark: "Remark",
  };
  body = body.replace(
    /\\begin\{(theorem|proposition|lemma|corollary|definition|remark)\}(?:\[([^\]]*)\])?(?:\s*\\label\{([^}]+)\})?/g,
    (_m, env, optTitle, label) => {
      const next = (theoremCounters.get(env) ?? 0) + 1;
      theoremCounters.set(env, next);
      if (label) labelNumbers.set(label, String(next));
      const heading = theoremLabels[env] ?? env;
      const suffix = optTitle ? ` (${convertInlineLatex(optTitle).trim()})` : "";
      return `\n**${heading} ${next}${suffix}.** `;
    },
  );
  body = body.replace(/\\end\{(?:theorem|proposition|lemma|corollary|definition|remark)\}/g, "\n");
  body = body
    .replace(/\\begin\{proof\}(?:\[([^\]]*)\])?\s*/g, (_m, optTitle) => {
      const label = optTitle ? convertInlineLatex(optTitle).trim() : "Proof";
      return `\n*${label}.* `;
    })
    .replace(/\s*\\end\{proof\}/g, " $\\square$\n");

  // Lists
  body = body.replace(/\\begin\{itemize\}([\s\S]*?)\\end\{itemize\}/g, (_m, b) => {
    return `\n${convertListEnvironment(b, false)}\n`;
  });
  body = body.replace(/\\begin\{enumerate\}([\s\S]*?)\\end\{enumerate\}/g, (_m, b) => {
    return `\n${convertListEnvironment(b, true)}\n`;
  });

  // Remove section labels and map them
  let secCounter = 0;
  body = body.replace(
    /\\(section|subsection|subsubsection)(\*?)\{((?:[^{}]|\{[^{}]*\})*)\}(?:\s*\\label\{([^}]+)\})?/g,
    (_m, level, star, rawHeading, label) => {
      if (level === "section" && !star) secCounter++;
      if (label && !star) labelNumbers.set(label, String(secCounter));
      const headingText = convertInlineLatex(rawHeading).replace(/\s+/g, " ").trim();
      const hashes = level === "section" ? "##" : level === "subsection" ? "###" : "####";
      return `\n${hashes} ${headingText}\n`;
    },
  );

  // Strip remaining \label{...}
  body = body.replace(/\\label\{[^}]+\}/g, "");

  // Resolve \eqref{...} and \ref{...}
  body = body
    .replace(/\\eqref\{([^}]+)\}/g, (_m, key) => `(${labelNumbers.get(key) ?? key})`)
    .replace(/\\ref\{([^}]+)\}/g, (_m, key) => labelNumbers.get(key) ?? key);

  // Resolve \cite{...} / \citep{...} / \citet{...}
  const bibEntries = parseBibtex(bibPath);
  const citedOrder = [];
  const citeNumberMap = new Map();

  body = body.replace(/\\cite[pt]?\{([^}]+)\}/g, (_m, keysRaw) => {
    const keys = keysRaw
      .split(",")
      .map((k) => k.trim())
      .filter(Boolean);
    const links = keys.map((key) => {
      if (!citeNumberMap.has(key)) {
        const num = citedOrder.length + 1;
        citeNumberMap.set(key, num);
        citedOrder.push(key);
      }
      const n = citeNumberMap.get(key);
      return `[${n}](#ref-${n})`;
    });
    return `[${links.join(", ")}]`;
  });

  // Convert remaining inline LaTeX
  body = convertInlineLatex(body);

  // Clean up excessive blank lines
  const markdown = body
    .replace(/\r\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();

  // Extract headings for TOC (h2 and h3)
  const headings = [];
  const seenIds = new Map();
  for (const line of markdown.split("\n")) {
    const hMatch = line.match(/^(#{2,3})\s+(.+)$/);
    if (hMatch) {
      const level = hMatch[1].length;
      const text = hMatch[2].trim();
      const id = slugifyHeading(text, seenIds);
      headings.push({ id, text, level });
    }
  }

  // Copy PDFs
  let pdfUrl;
  if (pdfMap) {
    ensureDir(figurePublicDir);
    const srcPdf = path.resolve(baseDir, pdfMap.source);
    const destPdf = path.join(figurePublicDir, pdfMap.dest);
    if (fs.existsSync(srcPdf)) {
      fs.copyFileSync(srcPdf, destPdf);
      pdfUrl = `/papers/${slug}/${pdfMap.dest}`;
    }
  }

  const citations = citedOrder.map((key) => {
    const entry = bibEntries.get(key) ?? {};
    const num = citeNumberMap.get(key);
    return {
      number: num,
      key,
      authors: cleanBibField(entry.author ?? "Unknown"),
      title: cleanBibField(entry.title ?? key),
      venue: cleanBibField(
        entry.journal ?? entry.booktitle ?? entry.publisher ?? entry.howpublished ?? "",
      ),
      year: cleanBibField(entry.year ?? ""),
      ...(entry.url ? { url: entry.url } : {}),
    };
  });

  const wordCount = markdown.split(/\s+/).filter(Boolean).length;
  const readingTimeMinutes = Math.max(1, Math.ceil(wordCount / 220));

  return {
    title,
    abstract,
    markdown,
    headings,
    readingTimeMinutes,
    pdfUrl,
    citations,
  };
}

function main() {
  ensureDir(PUBLIC_PAPERS_DIR);
  ensureDir(path.dirname(OUTPUT_FILE));

  const monarchyEn = convertLatexDocument({
    texPath: path.join(MONARCHY_PAPER_DIR, "paper.tex"),
    baseDir: MONARCHY_PAPER_DIR,
    bibPath: path.join(MONARCHY_PAPER_DIR, "refs.bib"),
    slug: "crowns-and-ballots",
    figureSourceDir: path.resolve(MONARCHY_PAPER_DIR, "..", "figures"),
    figurePublicDir: path.join(PUBLIC_PAPERS_DIR, "crowns-and-ballots"),
    pdfMap: { source: "paper.pdf", dest: "paper.pdf" },
    paperMetadata: { fallbackTitle: "Crowns and Ballots" },
  });

  const monarchyTr = convertLatexDocument({
    texPath: path.join(MONARCHY_PAPER_DIR, "paper_tr.tex"),
    baseDir: MONARCHY_PAPER_DIR,
    bibPath: path.join(MONARCHY_PAPER_DIR, "refs.bib"),
    slug: "crowns-and-ballots",
    figureSourceDir: path.resolve(MONARCHY_PAPER_DIR, "..", "figures"),
    figurePublicDir: path.join(PUBLIC_PAPERS_DIR, "crowns-and-ballots"),
    pdfMap: { source: "paper_tr.pdf", dest: "paper_tr.pdf" },
    paperMetadata: { fallbackTitle: "Taçlar ve Oylar" },
  });

  const genoformerEn = convertLatexDocument({
    texPath: path.join(GENOFORMER_PAPER_DIR, "main.tex"),
    baseDir: GENOFORMER_PAPER_DIR,
    bibPath: path.join(GENOFORMER_PAPER_DIR, "refs.bib"),
    slug: "genoformer",
    figureSourceDir: path.join(GENOFORMER_PAPER_DIR, "figures"),
    figurePublicDir: path.join(PUBLIC_PAPERS_DIR, "genoformer"),
    pdfMap: { source: "main.pdf", dest: "main.pdf" },
    paperMetadata: { fallbackTitle: "Genoformer" },
  });

  const wildlifeEn = convertLatexDocument({
    texPath: path.join(WILDLIFE_PAPER_DIR, "main.tex"),
    baseDir: WILDLIFE_PAPER_DIR,
    bibPath: path.join(WILDLIFE_PAPER_DIR, "references.bib"),
    slug: "fairfield-wildlife",
    figureSourceDir: path.join(WILDLIFE_PAPER_DIR, "figures"),
    figurePublicDir: path.join(PUBLIC_PAPERS_DIR, "fairfield-wildlife"),
    pdfMap: { source: "main.pdf", dest: "main.pdf" },
    paperMetadata: { fallbackTitle: "Fairfield Wildlife Surveillance" },
  });

  const rfEn = convertLatexDocument({
    texPath: path.join(RF_PAPER_DIR, "main.tex"),
    baseDir: RF_PAPER_DIR,
    bibPath: path.join(RF_PAPER_DIR, "refs.bib"),
    slug: "rf-energy-harvesting",
    figureSourceDir: path.join(RF_PAPER_DIR, "figures"),
    figurePublicDir: path.join(PUBLIC_PAPERS_DIR, "rf-energy-harvesting"),
    pdfMap: { source: "main.pdf", dest: "main.pdf" },
    paperMetadata: {
      fallbackTitle: "Design and Simulation of an Ambient RF Energy Harvesting Rectenna System",
    },
  });

  const antarcticaMuEn = convertLatexDocument({
    texPath: path.join(ANTARCTICA_MU_PAPER_DIR, "main.tex"),
    baseDir: ANTARCTICA_MU_PAPER_DIR,
    bibPath: path.join(ANTARCTICA_MU_PAPER_DIR, "refs.bib"),
    slug: "antarctica-mu-hypothesis",
    figureSourceDir: path.join(ANTARCTICA_MU_PAPER_DIR, "figures"),
    figurePublicDir: path.join(PUBLIC_PAPERS_DIR, "antarctica-mu-hypothesis"),
    pdfMap: { source: "main.pdf", dest: "main.pdf" },
    paperMetadata: { fallbackTitle: "Antarctica as the Hypothetical Lost Continent of Mu" },
  });

  const foliationPaper1En = convertLatexDocument({
    texPath: path.join(FOLIATION_PAPER1_DIR, "main.tex"),
    baseDir: FOLIATION_PAPER1_DIR,
    bibPath: path.join(FOLIATION_PAPER1_DIR, "refs.bib"),
    slug: "foliation-light-5d-sfed",
    figureSourceDir: path.join(FOLIATION_PAPER1_DIR, "figures"),
    figurePublicDir: path.join(PUBLIC_PAPERS_DIR, "foliation-light-5d-sfed"),
    pdfMap: { source: "main.pdf", dest: "main.pdf" },
    paperMetadata: {
      fallbackTitle:
        "5D Static Foliation Electrodynamics: Higher-Dimensional Projection, Relational Speed of Light, and Quantum-Optical Bounds",
    },
  });

  const foliationPaper2En = convertLatexDocument({
    texPath: path.join(FOLIATION_PAPER2_DIR, "main.tex"),
    baseDir: FOLIATION_PAPER2_DIR,
    bibPath: path.join(FOLIATION_PAPER2_DIR, "refs.bib"),
    slug: "foliation-unification-11d",
    figureSourceDir: path.join(FOLIATION_PAPER2_DIR, "figures"),
    figurePublicDir: path.join(PUBLIC_PAPERS_DIR, "foliation-unification-11d"),
    pdfMap: { source: "main.pdf", dest: "main.pdf" },
    paperMetadata: {
      fallbackTitle:
        "11D Foliation-Preserving Unification, Curved-Brane Piercing Kinematics, and Self-Supervised Theory Discovery",
    },
  });

  const importedPapers = [
    {
      slug: "crowns-and-ballots",
      kind: "paper",
      date: "2026",
      authors: ["Muja Kayadan"],
      tags: ["Political Science", "Comparative Politics", "Statistics", "Random Forest"],
      repoUrl: "https://github.com/mujakayadan/monarchy-vs-democracy",
      bibtex: `@article{kayadan2026crowns,
  author = {Kayadan, Muja},
  title = {${monarchyEn.title}},
  year = {2026},
  url = {https://blog.mujakayadan.com/papers/crowns-and-ballots}
}`,
      citations: monarchyEn.citations,
      defaultLang: "en",
      variants: {
        en: {
          lang: "en",
          label: "English",
          title: monarchyEn.title,
          abstract: monarchyEn.abstract,
          markdown: monarchyEn.markdown,
          headings: monarchyEn.headings,
          readingTimeMinutes: monarchyEn.readingTimeMinutes,
          ...(monarchyEn.pdfUrl ? { pdfUrl: monarchyEn.pdfUrl } : {}),
        },
        tr: {
          lang: "tr",
          label: "Türkçe",
          title: monarchyTr.title,
          abstract: monarchyTr.abstract,
          markdown: monarchyTr.markdown,
          headings: monarchyTr.headings,
          readingTimeMinutes: monarchyTr.readingTimeMinutes,
          ...(monarchyTr.pdfUrl ? { pdfUrl: monarchyTr.pdfUrl } : {}),
        },
      },
    },
    {
      slug: "genoformer",
      kind: "paper",
      date: "2026-12",
      revision: "v0.2.0-draft",
      authors: ["Muja Kayadan"],
      tags: ["Genomics", "Foundation Models", "Transformers", "Bioinformatics"],
      repoUrl: "https://github.com/mujakayadan/genoformer",
      bibtex: `@article{kayadan2026genoformer,
  author = {Kayadan, Muja},
  title = {${genoformerEn.title}},
  year = {2026},
  note = {Revision v0.2.0-draft},
  url = {https://blog.mujakayadan.com/papers/genoformer}
}`,
      citations: genoformerEn.citations,
      defaultLang: "en",
      variants: {
        en: {
          lang: "en",
          label: "English",
          title: genoformerEn.title,
          abstract: genoformerEn.abstract,
          markdown: genoformerEn.markdown,
          headings: genoformerEn.headings,
          readingTimeMinutes: genoformerEn.readingTimeMinutes,
          ...(genoformerEn.pdfUrl ? { pdfUrl: genoformerEn.pdfUrl } : {}),
        },
      },
    },
    {
      slug: "fairfield-wildlife",
      kind: "paper",
      date: "2026-12",
      authors: ["Muja Kayadan", "Sahana Cidambi", "Rana Badawy"],
      tags: ["Computer Vision", "Wildlife Surveillance", "YOLOv8", "ONNX Runtime", "Edge AI"],
      repoUrl: "https://github.com/mujakayadan/fairfield-wildlife",
      bibtex: `@article{kayadan2026fairfield,
  author = {Kayadan, Muja and Cidambi, Sahana and Badawy, Rana},
  title = {${wildlifeEn.title}},
  year = {2026},
  url = {https://blog.mujakayadan.com/papers/fairfield-wildlife}
}`,
      citations: wildlifeEn.citations,
      defaultLang: "en",
      variants: {
        en: {
          lang: "en",
          label: "English",
          title: wildlifeEn.title,
          abstract: wildlifeEn.abstract,
          markdown: wildlifeEn.markdown,
          headings: wildlifeEn.headings,
          readingTimeMinutes: wildlifeEn.readingTimeMinutes,
          ...(wildlifeEn.pdfUrl ? { pdfUrl: wildlifeEn.pdfUrl } : {}),
        },
      },
    },
    {
      slug: "rf-energy-harvesting",
      kind: "paper",
      date: "2026-12",
      authors: ["Muja Kayadan"],
      tags: ["RF Energy Harvesting", "Rectenna", "CST Studio", "Schottky Rectifier", "LTC3108-1"],
      repoUrl: "https://github.com/mujakayadan/rf-energy-harvesting",
      bibtex: `@article{kayadan2026rf,
  author = {Kayadan, Muja},
  title = {${rfEn.title}},
  year = {2026},
  url = {https://blog.mujakayadan.com/papers/rf-energy-harvesting}
}`,
      citations: rfEn.citations,
      defaultLang: "en",
      variants: {
        en: {
          lang: "en",
          label: "English",
          title: rfEn.title,
          abstract: rfEn.abstract,
          markdown: rfEn.markdown,
          headings: rfEn.headings,
          readingTimeMinutes: rfEn.readingTimeMinutes,
          ...(rfEn.pdfUrl ? { pdfUrl: rfEn.pdfUrl } : {}),
        },
      },
    },
    {
      slug: "antarctica-mu-hypothesis",
      kind: "paper",
      date: "2026-12",
      authors: ["Muja Kayadan"],
      tags: [
        "Paleoclimatology",
        "Antarctica",
        "Human Origins",
        "Geophysics",
        "Exploratory Hypothesis",
      ],
      repoUrl: "https://github.com/mujakayadan/antarctica-mu-hypothesis",
      bibtex: `@article{kayadan2026antarctica,
  author = {Kayadan, Muja},
  title = {${antarcticaMuEn.title}},
  year = {2026},
  url = {https://blog.mujakayadan.com/papers/antarctica-mu-hypothesis}
}`,
      citations: antarcticaMuEn.citations,
      defaultLang: "en",
      variants: {
        en: {
          lang: "en",
          label: "English",
          title: antarcticaMuEn.title,
          abstract: antarcticaMuEn.abstract,
          markdown: antarcticaMuEn.markdown,
          headings: antarcticaMuEn.headings,
          readingTimeMinutes: antarcticaMuEn.readingTimeMinutes,
          ...(antarcticaMuEn.pdfUrl ? { pdfUrl: antarcticaMuEn.pdfUrl } : {}),
        },
      },
    },
    {
      slug: "foliation-light-5d-sfed",
      kind: "paper",
      date: "2026-12",
      authors: ["Muja Kayadan"],
      tags: [
        "Theoretical Physics",
        "Kaluza-Klein",
        "Foliation",
        "Quantum Optics",
        "Extra Dimensions",
      ],
      repoUrl: "https://github.com/mujakayadan/foliation-light-unification",
      bibtex: `@article{kayadan2026foliation5d,
  author = {Kayadan, Muja},
  title = {${foliationPaper1En.title}},
  year = {2026},
  url = {https://blog.mujakayadan.com/papers/foliation-light-5d-sfed}
}`,
      citations: foliationPaper1En.citations,
      defaultLang: "en",
      variants: {
        en: {
          lang: "en",
          label: "English",
          title: foliationPaper1En.title,
          abstract: foliationPaper1En.abstract,
          markdown: foliationPaper1En.markdown,
          headings: foliationPaper1En.headings,
          readingTimeMinutes: foliationPaper1En.readingTimeMinutes,
          ...(foliationPaper1En.pdfUrl ? { pdfUrl: foliationPaper1En.pdfUrl } : {}),
        },
      },
    },
    {
      slug: "foliation-unification-11d",
      kind: "paper",
      date: "2026-12",
      authors: ["Muja Kayadan"],
      tags: [
        "Theoretical Physics",
        "Horava-Lifshitz",
        "Orbifold",
        "Shapiro Delay",
        "Scientific ML",
      ],
      repoUrl: "https://github.com/mujakayadan/foliation-light-unification",
      bibtex: `@article{kayadan2026foliation11d,
  author = {Kayadan, Muja},
  title = {${foliationPaper2En.title}},
  year = {2026},
  url = {https://blog.mujakayadan.com/papers/foliation-unification-11d}
}`,
      citations: foliationPaper2En.citations,
      defaultLang: "en",
      variants: {
        en: {
          lang: "en",
          label: "English",
          title: foliationPaper2En.title,
          abstract: foliationPaper2En.abstract,
          markdown: foliationPaper2En.markdown,
          headings: foliationPaper2En.headings,
          readingTimeMinutes: foliationPaper2En.readingTimeMinutes,
          ...(foliationPaper2En.pdfUrl ? { pdfUrl: foliationPaper2En.pdfUrl } : {}),
        },
      },
    },
  ];

  const tsContent = `import type { PublicationEntry } from "../types/content";

export const importedPapers: PublicationEntry[] = ${JSON.stringify(importedPapers, null, 2)};
`;

  fs.writeFileSync(OUTPUT_FILE, tsContent, "utf8");
  console.log(
    `Imported ${importedPapers.length} papers -> ${path.relative(repoRoot, OUTPUT_FILE)}`,
  );
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main();
}
