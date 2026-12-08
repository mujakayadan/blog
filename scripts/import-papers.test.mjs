import { describe, expect, it } from "vitest";
import { convertTabularToMarkdown, extractTabularBody } from "./import-papers.mjs";

describe("extractTabularBody", () => {
  it("strips nested column specifications with >{\\raggedright\\arraybackslash}p{...}", () => {
    const tex = String.raw`
\centering
\begin{tabular}{@{}>{\raggedright\arraybackslash}p{2.7cm}>{\raggedright\arraybackslash}p{3.8cm}>{\raggedright\arraybackslash}p{3.8cm}>{\raggedright\arraybackslash}p{3.8cm}@{}}
\toprule
\textbf{Mechanism / Hypothesis} & \textbf{Supporting Clues} & \textbf{Counter-Evidence \& Gaps} & \textbf{Falsification / Decisive Test} \\
\midrule
Subglacial drainage & Radar profiles & Sparse coverage & Airborne sounding \\
\bottomrule
\end{tabular}
`;
    const body = extractTabularBody(tex);
    expect(body).not.toBeNull();
    const md = convertTabularToMarkdown(body);
    expect(md).toContain(
      "| **Mechanism / Hypothesis** | **Supporting Clues** | **Counter-Evidence & Gaps** | **Falsification / Decisive Test** |",
    );
    expect(md).not.toContain("p{2.7cm}");
    expect(md).not.toContain(">{}");
  });

  it("handles tabularx with width and nested column specs", () => {
    const tex = String.raw`
\begin{tabularx}{\textwidth}{@{}>{\raggedright\arraybackslash}p{2.5cm} X@{}}
\toprule
Arm & Description \\
\midrule
Arm A & Imputation \\
\bottomrule
\end{tabularx}
`;
    const body = extractTabularBody(tex);
    expect(body).not.toBeNull();
    const md = convertTabularToMarkdown(body);
    expect(md).toContain("| Arm | Description |");
    expect(md).toContain("| Arm A | Imputation |");
  });
});

describe("convertTabularToMarkdown", () => {
  it("expands multicolumn with nested braces and preserves column alignment", () => {
    const body = String.raw`
\hline
 & & \multicolumn{3}{c}{\textbf{Zero-Shot NYGC ($n=4{,}091$)}} & \multicolumn{3}{c}{\textbf{Scaled HGDP+1kG Val ($n=613$)}} \\
\textbf{Region} & \textbf{Split} & \textbf{$n$} & \textbf{Imp.\ $R^2$} & \textbf{Anc.\ Acc.} & \textbf{$n$} & \textbf{Imp.\ $R^2$} & \textbf{Anc.\ Acc.} \\
\hline
AFR & ID & 100 & 0.25 & 0.90 & 50 & 0.30 & 0.92 \\
\hline
`;
    const md = convertTabularToMarkdown(body);
    const lines = md.split("\n");
    expect(lines[0]).toBe(
      "|  |  | **Zero-Shot NYGC ($n=4{,}091$)** |  |  | **Scaled HGDP+1kG Val ($n=613$)** |  |  |",
    );
    expect(lines[1]).toBe("| --- | --- | --- | --- | --- | --- | --- | --- |");
    expect(lines[2]).toContain("| **Region** | **Split** |");
  });
});
