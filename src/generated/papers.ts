import type { PublicationEntry } from "../types/content";

export const importedPapers: PublicationEntry[] = [
  {
    slug: "crowns-and-ballots",
    kind: "paper",
    date: "2026",
    authors: ["Muja Kayadan"],
    tags: ["Political Science", "Comparative Politics", "Statistics", "Random Forest"],
    repoUrl: "https://github.com/mujakayadan/monarchy-vs-democracy",
    bibtex:
      "@article{kayadan2026crowns,\n  author = {Kayadan, Muja},\n  title = {Crowns and Ballots: How Governing Systems Relate to Democracy, Freedom, and Quality of Life},\n  year = {2026},\n  url = {https://blog.mujakayadan.com/papers/crowns-and-ballots}\n}",
    citations: [
      {
        number: 1,
        key: "eiu2024",
        authors: "Economist Intelligence Unit",
        title: "Democracy Index 2024",
        venue: "Economist Intelligence Unit",
        year: "2025",
      },
      {
        number: 2,
        key: "freedomhouse2024",
        authors: "Freedom House",
        title: "Freedom in the World 2024",
        venue: "Freedom House",
        year: "2024",
      },
      {
        number: 3,
        key: "undp2024",
        authors: "United Nations Development Programme",
        title: "Human Development Report 2023/2024",
        venue: "UNDP",
        year: "2024",
      },
      {
        number: 4,
        key: "whr2024",
        authors: "Helliwell, John F. and Layard, Richard and Sachs, Jeffrey D. and others",
        title: "World Happiness Report 2024",
        venue: "Wellbeing Research Centre, University of Oxford",
        year: "2024",
      },
      {
        number: 5,
        key: "worldbank",
        authors: "World Bank",
        title: "World Development Indicators",
        venue: "World Bank Open Data",
        year: "2024",
      },
      {
        number: 6,
        key: "lipset1959",
        authors: "Lipset, Seymour Martin",
        title: "Some Social Requisites of Democracy: Economic Development and Political Legitimacy",
        venue: "American Political Science Review",
        year: "1959",
      },
      {
        number: 7,
        key: "linz2000",
        authors: "Linz, Juan J.",
        title: "Totalitarian and Authoritarian Regimes",
        venue: "Lynne Rienner",
        year: "2000",
      },
      {
        number: 8,
        key: "acemoglu2012",
        authors: "Acemoglu, Daron and Robinson, James A.",
        title: "Why Nations Fail: The Origins of Power, Prosperity, and Poverty",
        venue: "Crown Business",
        year: "2012",
      },
      {
        number: 9,
        key: "menaldo2012",
        authors: "Menaldo, Victor",
        title: "The Middle East and North Africa's Resilient Monarchs",
        venue: "The Journal of Politics",
        year: "2012",
      },
    ],
    defaultLang: "en",
    variants: {
      en: {
        lang: "en",
        label: "English",
        title:
          "Crowns and Ballots: How Governing Systems Relate to Democracy, Freedom, and Quality of Life",
        abstract:
          "People often ask a simple question. Are monarchies less free than republics? This study tests that question with data on 200 countries. We sort each country into a tree of governing systems, from absolute monarchies to one-party states. We then line those systems up against the Democracy Index, Freedom House scores, the Human Development Index, the World Happiness Report, life expectancy, and income. The headline finding is that the monarchy versus republic split is the wrong place to look. Constitutional monarchies sit at the top of the freedom rankings, next to parliamentary republics. Absolute monarchies sit near the bottom, next to one-party states. Once we account for national income, the monarchy label carries almost no weight in explaining democracy. What matters is how power is organised and how rich a country is.",
        markdown:
          "## Introduction\n\nThe words monarchy and democracy sound like opposites. A monarch inherits power. A\ndemocracy hands power out through elections. So it is tempting to assume that a\ncountry with a king or queen must be less free than a country with a president.\n\nThe real picture is more interesting. The United Kingdom, Sweden, and Japan all\nhave monarchs, and all are strong democracies. Saudi Arabia and Oman also have\nmonarchs, and they are among the least free countries in the world. The label\nmonarchy hides two very different things.\n\nThis paper takes the question seriously and answers it with numbers. We classify\n200 countries into a detailed tree of governing systems. We then ask how\neach system scores on measures of democracy, freedom, and quality of life. We use\nplain statistics and a few machine learning tools to separate real patterns from\nnoise. The goal is to see what truly tracks freedom and human wellbeing.\n\n## A tree of governing systems\n\nA binary split into monarchy and republic throws away too much. A constitutional\nmonarch who only cuts ribbons is nothing like a king who runs the cabinet. A\npresident chosen in a fair vote is nothing like a leader of a one-party state. So we\nuse a tree. The first level separates monarchies, republics, and a small group of\nother systems. The lower levels capture how executive power actually works.\nFigure 1 shows the full typology.\n\n```tree\nGoverning system\n  ├─ Monarchy\n    ├─ Absolute\n    ├─ Constitutional\n      ├─ Ceremonial\n      ├─ Semi-constitutional\n  ├─ Republic\n    ├─ Presidential\n    ├─ Semi-presidential\n    ├─ Parliamentary\n    ├─ One-party\n  ├─ Other\n    ├─ Theocracy\n    ├─ Provisional\n```\n\n*Figure 1: The regime typology used in this study. Monarchies are split by how much real power the monarch holds. Republics are split by how executive power is formed.*\n\nA monarchy is absolute when the monarch holds real governing power and faces no\nelected check. It is constitutional when a constitution limits that power. Within\nconstitutional monarchies we separate the ceremonial cases, where the monarch is a\nfigurehead, from the semi-constitutional cases, where the monarch still shapes\npolicy. Republics split into presidential, semi-presidential, and parliamentary\nforms, plus one-party states that hold the name republic but allow no real\ncompetition. The other group holds theocracies and provisional or military\ngovernments. In our data set 45 of the 200 countries are\nmonarchies of some kind.\n\n## Materials and Methods\n\n### Regime typology and country sample\n\nEach country was assigned to one of 9 leaf categories in the tree\nshown in Figure 1. The assignment rests on a curated mapping keyed by\nISO 3166-1 alpha-3 codes. We drew on the Wikipedia list of countries by system of\ngovernment and standard reference works, then checked edge cases by hand. Monarchies\nsplit by how much real power the monarch holds. Republics split by how executive\npower is formed. A small other group holds theocracies and provisional governments.\n\nThe sample covers 200 sovereign states and partially recognised states with\nenough data to classify. Of these, 45 are monarchies, 141 are\nrepublics, and 14 fall in the other group. The largest leaf categories are\npresidential republics (66), parliamentary republics (49),\nand ceremonial constitutional monarchies (31). Countries in\ntransition or with disputed status were excluded when ISO matching failed.\n\n### Data sources and integration\n\nWe combined six public measures of democracy, freedom, and quality of life.\nTable 1 lists the source and scale for each. Table 2\nreports how many countries had non-missing values and which years the data refer to.\n\n*Table 1: Data sources.*\n\n| Measure | Source | Scale |\n| --- | --- | --- |\n| Democracy Index | Economist Intelligence Unit [[1](#ref-1)] | 0 to 10 |\n| Freedom score | Freedom House [[2](#ref-2)] | 0 to 100 |\n| Human Development Index | UNDP [[3](#ref-3)] | 0 to 1 |\n| Happiness ladder | World Happiness Report [[4](#ref-4)] | about 1.5 to 7.8 |\n| GDP per capita (PPP) | World Bank [[5](#ref-5)] | current international $ |\n| Life expectancy | World Bank [[5](#ref-5)] | years |\n\n*Table 2: Data coverage by measure.*\n\n| Measure | Countries | Year(s) |\n| --- | --- | --- |\n| Democracy Index | 166 | 2024 |\n| Freedom House score | 195 | 2024 |\n| Human Development Index | 192 | 2023 |\n| Happiness ladder | 146 | 2022–2024 |\n| GDP per capita (PPP) | 191 | latest |\n| Life expectancy | 195 | latest |\n\nEvery table was stored as a comma-separated file under `data/raw/`. Country\nnames were reconciled to ISO3 codes with `pycountry` and a manual fixup list\nfor common spelling variants (for example South Korea, DR Congo, Eswatini). The\nWorld Bank indicators were pulled live through the public API. All other sources\nwere downloaded once and kept in the repository for full reproducibility. The merged\nmaster file lives at `data/processed/master.csv`.\n\n### Descriptive and inferential statistics\n\nWe began with simple group summaries. For each governing family and each leaf of the\ntree we report the number of countries and the mean score on every measure.\n\nWe then tested whether the groups differ. The groups are uneven in size and the\nscores are not neatly bell shaped, so parametric tests would be a poor fit. We used\nthe Kruskal-Wallis test to ask whether the three families differ on each metric. When\nthat test was significant for the Democracy Index, we followed up with pairwise\nMann-Whitney U tests and corrected for multiple comparisons with the Holm-Bonferroni\nmethod. We also computed Spearman rank correlations across all six measures to see\nhow democracy, freedom, and quality of life move together.\n\n### Regression analysis\n\nWe ran ordinary least squares regression with the Democracy Index as the dependent\nvariable. The first model used governing family alone, with republic as the reference\ncategory. The second model added the base ten logarithm of GDP per capita (PPP) as a\ncontrol, because the link between wealth and democracy is closer to flat in log terms\n[[6](#ref-6)]. Both models used complete cases where the Democracy Index and GDP\nfigure were both available (163 countries). We report coefficients, standard\nerrors, p-values, and $R^2$.\n\n### Multivariate and machine-learning analysis\n\nFor the multivariate work we kept only countries with non-missing values on all six\nmeasures (141 countries). Each measure was standardised to zero mean\nand unit variance before analysis.\n\nWe ran principal component analysis with two components. PCA sign is arbitrary, so we\nfixed the orientation for readability: PC1 positive points toward higher development\nand income, PC2 positive points toward higher democracy and freedom.\n\nWe applied k-means clustering with $k = 3$ clusters and ten random restarts. We then\ncompared the resulting clusters to the governing families with the adjusted Rand\nindex, where zero means no agreement.\n\nWe trained two random forest models with 400 trees each and five-fold cross\nvalidation. The first classified governing family from quality-of-life measures\n(HDI, happiness, life expectancy, log GDP). The second predicted the Democracy Index\nfrom those same socio-economic inputs. Both models report cross-validated accuracy\nor $R^2$ and variable importance rankings.\n\n### Software and reproducibility\n\nThe pipeline was written in Python 3.12. We used `pandas` and `numpy`\nfor data handling, `scipy` and `statsmodels` for statistics,\n`scikit-learn` for machine learning, and `matplotlib` for figures. The\nproject is managed with `uv` and published at\n`github.com/mujakayadan/monarchy-vs-democracy`.\n\nThe workflow runs in numbered scripts: fetch raw data, merge to ISO3, analyse, generate\nfigures, and build LaTeX tables. Running `uv run python scripts/03_analyze.py`\nthrough `scripts/05_tables.py` regenerates every number and table in this\npaper. The PDF is compiled with `pdflatex` and `bibtex`.\n\n## Results\n\n### Monarchies are not one thing\n\nTable 3 shows the averages by family. As a single group, monarchies\nscore 6.22 on the Democracy Index, a little above republics at\n5.30. The other systems trail far behind at 1.93. Taken at\nface value this would suggest that monarchies are slightly more democratic. That\nreading is a trap.\n\n*Table 3: Average scores by governing family.*\n\n| Family | $n$ | Democracy | Freedom | HDI | Happiness | Life exp. |\n| --- | --- | --- | --- | --- | --- | --- |\n| Monarchy | 45 | 6.22 | 69.2 | 0.827 | 6.20 | 77.5 |\n| Republic | 141 | 5.30 | 57.6 | 0.732 | 5.56 | 72.9 |\n| Other | 14 | 1.93 | 15.1 | 0.556 | 4.40 | 66.3 |\n\nThe trap becomes clear once we split the monarchies. Constitutional monarchies\naverage 6.97 on the Democracy Index. Absolute monarchies average\n2.79. That is a gap of more than four points on a ten point scale,\ninside the same family. The monarchy average only looked high because most\nmonarchies in the world are constitutional.\n\n### The detailed ranking\n\nTable 4 ranks every leaf of the tree by its Democracy Index.\nThe order is telling. Constitutional monarchies lead, then parliamentary republics,\nthen semi-presidential and presidential republics. Absolute monarchies, one-party\nstates, theocracies, and provisional governments fill the bottom. Figure 2\nshows the same picture with the spread of each group.\n\n*Table 4: Regime types ranked by average Democracy Index.*\n\n| Regime type | $n$ | Democracy | Freedom | HDI |\n| --- | --- | --- | --- | --- |\n| Constitutional monarchy | 31 | 7.73 | 83.4 | 0.823 |\n| Parliamentary republic | 49 | 6.69 | 73.0 | 0.806 |\n| Semi-presidential republic | 19 | 5.38 | 61.0 | 0.710 |\n| Presidential republic | 66 | 4.69 | 49.5 | 0.688 |\n| Semi-constitutional monarchy | 7 | 3.37 | 52.3 | 0.820 |\n| Absolute monarchy | 7 | 2.79 | 20.0 | 0.853 |\n| One-party state | 7 | 2.01 | 9.7 | 0.689 |\n| Theocracy | 1 | 1.96 | 11.0 | 0.799 |\n| Provisional government | 13 | 1.92 | 15.4 | 0.538 |\n\n![Figure 2: Democracy Index by detailed regime type. Each dot is a country. Colour marks the family. Constitutional monarchies and parliamentary republics share the top.](/papers/crowns-and-ballots/democracy_by_leaf.png)\n\n*Figure 2: Democracy Index by detailed regime type. Each dot is a country. Colour marks the family. Constitutional monarchies and parliamentary republics share the top.*\n\nOne detail stands out. Absolute monarchies score low on democracy and freedom, yet\nthey post a high Human Development Index. The reason is oil. The Gulf monarchies are\nrich and well serviced, but they are not free. Wealth and political freedom can move\napart.\n\n### Group differences are real\n\nThe Kruskal-Wallis test confirms that the families differ on every measure, with\nvery small p-values throughout (Table 5). The differences are not a\nfluke of sampling.\n\n*Table 5: Kruskal-Wallis tests across the three families.*\n\n| Metric | $H$ | $p$ |\n| --- | --- | --- |\n| Democracy Index | 30.93 | $<0.001$ |\n| Freedom House score | 29.14 | $<0.001$ |\n| Human Development Index | 31.70 | $<0.001$ |\n| Happiness ladder | 20.59 | $<0.001$ |\n| Life expectancy | 28.45 | $<0.001$ |\n| GDP per capita (PPP) | 27.93 | $<0.001$ |\n\n### Wealth explains more than the crown\n\nThe regression makes the central point. Table 6 reports a model for the\nDemocracy Index. With the governing family alone the model explains an\n0.192 share of the variation. Adding national income lifts that to\n0.438. More striking is the monarchy coefficient. Once income is in the\nmodel, being a monarchy rather than a republic moves the Democracy Index by almost\nnothing, and the effect is not statistically significant. The other systems still\nsit far below republics, and richer countries score clearly higher.\n\n*Table 6: Regression for the Democracy Index. Republic is the reference group.*\n\n| Term | Coef. | Std. err. | $p$ |\n| --- | --- | --- | --- |\n| Intercept (Republic) | -5.445 | 1.303 | $<0.001$ |\n| Monarchy (vs Republic) | -0.032 | 0.399 | 0.936 |\n| Other (vs Republic) | -2.037 | 0.541 | $<0.001$ |\n| Log GDP per capita | 2.561 | 0.307 | $<0.001$ |\n\nSo the monarchy versus republic question is close to a red herring. What separates\nfree countries from unfree ones is whether power is open to real competition, and how\nwealthy the country is.\n\n### Everything good travels together\n\nThe measures of democracy, freedom, and quality of life are tightly linked.\nFigure 3 shows strong positive correlations across the board. Countries\nthat score well on one tend to score well on the others.\n\n![Figure 3: Spearman correlations among the six measures. Every pair is positively related, so the scale runs from about 0.5 to 1. Brighter colours mark stronger links.](/papers/crowns-and-ballots/correlation_heatmap.png)\n\n*Figure 3: Spearman correlations among the six measures. Every pair is positively related, so the scale runs from about 0.5 to 1. Brighter colours mark stronger links.*\n\nPrincipal component analysis tells the same story in one number. The first component\nalone captures 77 percent of the variation, and the second adds\n15 percent. In plain terms there is one main axis that runs from free and\ndeveloped to unfree and less developed. Figure 4 places each country on\nthat map and colours it by family. Wealth and income are also linked to democracy, as\nshown in Figure 5.\n\n![Figure 4: Countries in a two dimensional freedom and quality space. The left panel places each country by its scores, coloured by family. The families overlap heavily, which is why they do not form separate clusters. The right panel shows how each measure points. Democracy and freedom load on the vertical axis, while wealth, health, and development load on the horizontal axis.](/papers/crowns-and-ballots/pca_scatter.png)\n\n*Figure 4: Countries in a two dimensional freedom and quality space. The left panel places each country by its scores, coloured by family. The families overlap heavily, which is why they do not form separate clusters. The right panel shows how each measure points. Democracy and freedom load on the vertical axis, while wealth, health, and development load on the horizontal axis.*\n\n![Figure 5: Wealth and democracy. Richer countries tend to score higher, and the families are mixed across the range.](/papers/crowns-and-ballots/gdp_vs_democracy.png)\n\n*Figure 5: Wealth and democracy. Richer countries tend to score higher, and the families are mixed across the range.*\n\n### Can a machine tell the family from quality of life?\n\nNot very well. The k-means clustering does not line up with the governing families.\nThe agreement score against family labels is only 0.014, where zero means no\nagreement. Constitutional monarchies and strong republics live in the same region of\nthe map, so no clustering can pull them apart.\n\nA random forest does a little better when asked to guess the family from quality of\nlife measures, with about 0.759 accuracy. Most of that skill comes from\nspotting the unfree systems, not from telling constitutional monarchies apart from\nfree republics. When we instead predict the Democracy Index from social and economic\nmeasures, the random forest reaches a cross-validated R squared of\n0.282. Quality of life carries real signal about democracy, but it does\nnot pin it down on its own. Figure 6 shows the average quality of life\nby family.\n\n![Figure 6: Average quality of life by family. Monarchies and republics are close, while the other systems trail.](/papers/crowns-and-ballots/quality_bars.png)\n\n*Figure 6: Average quality of life by family. Monarchies and republics are close, while the other systems trail.*\n\n## Discussion\n\nThree lessons come out of the data.\n\nThe first lesson is that form matters more than crown. A constitution that limits the\nruler and a real contest for power are what mark a free country. A ceremonial monarch\ndoes not stand in the way of that. An absolute monarch does. The same logic explains\nwhy one-party states score so low even though they call themselves republics\n[[7](#ref-7)].\n\nThe second lesson is that wealth does heavy lifting. Richer countries tend to be more\ndemocratic, which fits a long line of work on modernization [[6](#ref-6), [8](#ref-8)].\nIncome does not erase the role of institutions, but it explains a large slice of the\ngap on its own.\n\nThe third lesson is that wealth and freedom can split apart. The absolute monarchies\nof the Gulf are the clearest case. They buy strong human development with oil money,\nyet they keep tight control of political life [[9](#ref-9)]. High scores on\nhealth and income do not promise high scores on freedom.\n\n## Limitations\n\nThis is a snapshot, not a film. We use recent values, so we cannot speak to change\nover time. Our classification is a judgment call at the edges, since a few countries\nsit between categories or are in the middle of a transition. The indices we use carry\ntheir own assumptions, and they can disagree at the margins. Finally, correlation is\nnot cause. A finding that wealth tracks democracy does not settle which one drives the\nother.\n\n## Conclusion\n\nThe question of monarchy against democracy turns out to be the wrong question. The\ndata does not split the world into free republics and unfree monarchies. It splits the\nworld into systems that open power to contest and systems that close it, and it shows\nthat money matters too. Constitutional monarchies sit with free republics at the top.\nAbsolute monarchies sit with one-party states at the bottom. The crown is not the\npoint. The rules around it are.",
        headings: [
          {
            id: "introduction",
            text: "Introduction",
            level: 2,
          },
          {
            id: "a-tree-of-governing-systems",
            text: "A tree of governing systems",
            level: 2,
          },
          {
            id: "materials-and-methods",
            text: "Materials and Methods",
            level: 2,
          },
          {
            id: "regime-typology-and-country-sample",
            text: "Regime typology and country sample",
            level: 3,
          },
          {
            id: "data-sources-and-integration",
            text: "Data sources and integration",
            level: 3,
          },
          {
            id: "descriptive-and-inferential-statistics",
            text: "Descriptive and inferential statistics",
            level: 3,
          },
          {
            id: "regression-analysis",
            text: "Regression analysis",
            level: 3,
          },
          {
            id: "multivariate-and-machine-learning-analysis",
            text: "Multivariate and machine-learning analysis",
            level: 3,
          },
          {
            id: "software-and-reproducibility",
            text: "Software and reproducibility",
            level: 3,
          },
          {
            id: "results",
            text: "Results",
            level: 2,
          },
          {
            id: "monarchies-are-not-one-thing",
            text: "Monarchies are not one thing",
            level: 3,
          },
          {
            id: "the-detailed-ranking",
            text: "The detailed ranking",
            level: 3,
          },
          {
            id: "group-differences-are-real",
            text: "Group differences are real",
            level: 3,
          },
          {
            id: "wealth-explains-more-than-the-crown",
            text: "Wealth explains more than the crown",
            level: 3,
          },
          {
            id: "everything-good-travels-together",
            text: "Everything good travels together",
            level: 3,
          },
          {
            id: "can-a-machine-tell-the-family-from-quality-of-life",
            text: "Can a machine tell the family from quality of life?",
            level: 3,
          },
          {
            id: "discussion",
            text: "Discussion",
            level: 2,
          },
          {
            id: "limitations",
            text: "Limitations",
            level: 2,
          },
          {
            id: "conclusion",
            text: "Conclusion",
            level: 2,
          },
        ],
        readingTimeMinutes: 14,
        pdfUrl: "/papers/crowns-and-ballots/paper.pdf",
      },
      tr: {
        lang: "tr",
        label: "Türkçe",
        title:
          "Taçlar ve Oylar: Yönetim Sistemleri Demokrasi, Özgürlük ve Yaşam Kalitesi ile Nasıl İlişkilidir?",
        abstract:
          "İnsanlar sık sık basit bir soru sorar. Monarşiler cumhuriyetlerden daha mı az özgür? Bu çalışma bu soruyu 200 ülkenin verisiyle test eder. Her ülkeyi mutlak monarşiden tek partili rejime uzanan bir yönetim ağacına yerleştiririz. Sonra bu sistemleri Demokrasi Endeksi, Freedom House skorları, İnsani Gelişme Endeksi, Dünya Mutluluk Raporu, yaşam beklentisi ve gelirle karşılaştırırız. Ana bulgu şudur: monarşi ile cumhuriyet ayrımı yanlış bakış açısıdır. Anayasal monarşiler özgürlük sıralamasının zirvesinde, parlamenter cumhuriyetlerin hemen yanındadır. Mutlak monarşiler ise tek partili rejimlerin yanında, listenin dibindedir. Ulusal gelir hesaba katıldığında monarşi etiketi demokrasiyi neredeyse hiç açıklamaz. Önemli olan iktidarın nasıl örgütlendiği ve ülkenin ne kadar zengin olduğudur.",
        markdown:
          "## Giriş\n\nMonarşi ile demokrasi kelimeleri zıt gibi durur. Monark iktidarı miras alır. Demokrasi\niktidarı seçimle dağıtır. Bu yüzden krali veya kraliçesi olan bir ülkenin cumhurbaşkanı\nolan bir ülkeden daha az özgür olduğunu varsaymak kolaydır.\n\nGerçek tablo daha ilginçtir. Birleşik Krallık, İsveç ve Japonya'nın hepsinde monark\nvardır ve hepsi güçlü demokrasilerdir. Suudi Arabistan ve Umman'da da monark vardır\nve ikisi de dünyanın en az özgür ülkeleri arasındadır. Monarşi etiketi çok farklı iki\nşeyi gizler.\n\nBu makale soruyu ciddiye alır ve sayılarla yanıtlar. 200 ülkeyi ayrıntılı bir\nyönetim ağacına sınıflandırırız. Sonra her sistemin demokrasi, özgürlük ve yaşam\nkalitesi ölçütlerinde nasıl puan aldığını inceleriz. Gerçek örüntüleri gürültüden\nayırmak için sade istatistik ve birkaç makine öğrenmesi aracı kullanırız. Amaç,\nözgürlük ve insan refahını gerçekten neyin izlediğini görmektir.\n\n## Yönetim sistemleri ağacı\n\nMonarşi ile cumhuriyet arasında ikili bir ayrım çok şeyi kaybettirir. Sadece kurdele\nkesen anayasal bir monark, kabineyi yöneten bir krala hiç benzemez. Adil bir seçimle\nseçilen bir cumhurbaşkanı, tek partili bir devletin liderine hiç benzemez. Bu yüzden\nbir ağaç kullanırız. İlk düzey monarşileri, cumhuriyetleri ve küçük bir diğer grubu\nayırt eder. Alt düzeyler yürütme iktidarının gerçekte nasıl işlediğini yakalar.\nŞekil 1 tam sınıflandırmayı gösterir.\n\n```tree\nYönetim sistemi\n  ├─ Monarşi\n    ├─ Mutlak\n    ├─ Anayasal\n      ├─ Törensel\n      ├─ Yarıanayasal\n  ├─ Cumhuriyet\n    ├─ Başkanlık\n    ├─ Yarıbaşkanlık\n    ├─ Parlamenter\n    ├─ Tek partili\n  ├─ Diğer\n    ├─ Teokrasi\n    ├─ Geçici\n```\n\n*Figure 1: Bu çalışmada kullanılan rejim sınıflandırması. Monarşiler monarkın ne kadar gerçek iktidar tuttuğuna göre ayrılır. Cumhuriyetler yürütme iktidarının nasıl oluştuğuna göre ayrılır.*\n\nMonarşi, monarkın gerçek yönetim gücünü elinde tuttuğu ve seçilmiş bir denetimle\nkarşılaşmadığı durumda mutlaktır. Anayasa iktidarı sınırladığında anayasaldır.\nAnayasal monarşiler içinde törensel durumları, monarkın sembolik kaldığı halleri,\nyarı anayasal durumlardan ayırırız; bu sonuncusunda monark hâlâ politikayı\nşekillendirir. Cumhuriyetler başkanlık, yarı başkanlık ve parlamenter biçimlere\nayrılır; buna cumhuriyet adını taşıyan ama gerçek rekabet olmayan tek partili\nrejimler de eklenir. Diğer grupta teokrasi ile geçici veya askeri yönetimler vardır.\nVeri setimizde 200 ülkeden 45 tanesi bir tür monarşidir.\n\n## Materyal ve Yöntem\n\n### Rejim sınıflandırması ve ülke örneklemi\n\nHer ülke, Şekil 1'de gösterilen ağaçtaki 9 yaprak\nkategorisinden birine atandı. Atama, ISO 3166-1 alpha-3 kodlarına dayanan el ile\nhazırlanmış bir eşleme tablosuna dayanır. Wikipedia'nın yönetim sistemine göre ülke\nlistesinden ve standart kaynaklardan yararlandık, sınır durumlarını elle kontrol\nettik. Monarşiler monarkın ne kadar gerçek iktidar tuttuğuna göre ayrılır. Cumhuriyetler\nyürütme iktidarının nasıl kurulduğuna göre ayrılır. Küçük bir diğer grupta teokrasi\nve geçici hükümetler yer alır.\n\nÖrneklem, sınıflandırma için yeterli verisi olan 200 egemen ve kısmen\ntanınmış devleti kapsar. Bunların 45 tanesi monarşi, 141 tanesi\ncumhuriyet, 14 tanesi diğer gruptadır. En büyük yaprak kategorileri başkanlık\ncumhuriyetleri (66), parlamenter cumhuriyetler (49) ve\ntörensel anayasal monarşilerdir (31). Geçiş halindeki veya\nstatüsü tartışmalı ülkeler ISO eşleşmesi başarısız olduğunda dışlandı.\n\n### Veri kaynakları ve birleştirme\n\nDemokrasi, özgürlük ve yaşam kalitesinin altı kamusal ölçütünü birleştirdik.\nTablo 1 her birinin kaynağını ve ölçeğini listeler. Tablo 2\nhangi ülkede eksik olmayan değer bulunduğunu ve verilerin hangi yıllara ait\nolduğunu raporlar.\n\n*Table 1: Veri kaynakları.*\n\n| Gösterge | Kaynak | Ölçek |\n| --- | --- | --- |\n| Demokrasi Endeksi | Economist Intelligence Unit [[1](#ref-1)] | 0–10 |\n| Özgürlük skoru | Freedom House [[2](#ref-2)] | 0–100 |\n| İnsani Gelişme Endeksi | UNDP [[3](#ref-3)] | 0–1 |\n| Mutluluk merdiveni | World Happiness Report [[4](#ref-4)] | yaklaşık 1,5–7,8 |\n| Kişi başı GSYİH (SAGP) | Dünya Bankası [[5](#ref-5)] | güncel uluslararası $ |\n| Yaşam beklentisi | Dünya Bankası [[5](#ref-5)] | yıl |\n\n*Table 2: Gösterge bazında veri kapsamı.*\n\n| Gösterge | Ülke sayısı | Yıl |\n| --- | --- | --- |\n| Demokrasi Endeksi | 166 | 2024 |\n| Freedom House skoru | 195 | 2024 |\n| İnsani Gelişme Endeksi | 192 | 2023 |\n| Mutluluk merdiveni | 146 | 2022–2024 |\n| Kişi başı GSYİH (SAGP) | 191 | güncel |\n| Yaşam beklentisi | 195 | güncel |\n\nHer tablo `data/raw/` altında virgülle ayrılmış dosya olarak saklandı. Ülke\nadları `pycountry` ve Güney Kore, Kongo DC, Esvatini gibi yaygın yazım\nfarklılıkları için el ile hazırlanmış bir düzeltme listesiyle ISO3 kodlarına\nbağlandı. Dünya Bankası göstergeleri kamusal API üzerinden canlı çekildi. Diğer\nkaynaklar bir kez indirildi ve tam tekrarlanabilirlik için depoda tutuldu. Birleşik\nana dosya `data/processed/master.csv` konumundadır.\n\n### Tanımlayıcı ve çıkarımsal istatistikler\n\nBasit grup özetleriyle başladık. Her yönetim ailesi ve ağacın her yaprağı için ülke\nsayısını ve her ölçütteki ortalama puanı raporladık.\n\nSonra grupların farklı olup olmadığını test ettik. Gruplar eşit büyüklükte değildir\nve puanlar düzgün çan eğrisi dağılmaz; parametrik testler bu yüzden uygun olmazdı.\nÜç ailenin her gösterge için farklı olup olmadığını sormak için Kruskal-Wallis testi\nkullandık. Demokrasi Endeksi için bu test anlamlı çıktığında Holm-Bonferroni yöntemiyle\ndüzeltilmiş ikili Mann-Whitney U testleri uyguladık. Demokrasi, özgürlük ve yaşam\nkalitesinin birlikte nasıl hareket ettiğini görmek için altı gösterge arasında\nSpearman sıra korelasyonlarını hesapladık.\n\n### Regresyon analizi\n\nBağımlı değişken Demokrasi Endeksi olan en küçük kareler regresyonu çalıştırdık.\nİlk model yalnızca yönetim ailesini kullandı; referans kategori cumhuriyetti. İkinci\nmodele kişi başı GSYİH'nın (SAGP) on tabanı logaritmasını kontrol değişkeni olarak\nekledik; zenginlik ile demokrasi arasındaki bağ log terimlerde daha düzdür\n[[6](#ref-6)]. Her iki model de Demokrasi Endeksi ile GSYİH değerinin ikisinin de\nmevcut olduğu tam gözlemleri kullandı (163 ülke). Katsayıları, standart hataları,\n$p$ değerlerini ve $R^2$'yi raporladık.\n\n### Çok değişkenli ve makine öğrenmesi analizi\n\nÇok değişkenli çalışmada yalnızca altı ölçünün de eksiksiz olduğu ülkeleri tuttuk\n(141 ülke). Analizden önce her gösterge sıfır ortalama ve bir birim\nvaryansa standartlaştırıldı.\n\nİki bileşenli temel bileşenler analizi yaptık. TBA işaretleri keyfidir; okunabilirlik\niçin yönelimi sabitledik: TB1 pozitif yön daha yüksek kalkınma ve gelire, TB2 pozitif\nyön daha yüksek demokrasi ve özgürlüğe işaret eder.\n\n$k = 3$ küme ve on rastgele başlangıçla k-means kümelemesi uyguladık. Ortaya çıkan\nkümeleri yönetim aileleriyle düzeltilmiş Rand indeksiyle karşılaştırdık; sıfır\nuyumsuzluk anlamına gelir.\n\nHer biri 400 ağaçlı ve beş katlı çapraz doğrulamalı iki rastgele orman modeli\neğittik. Birincisi yaşam kalitesi göstergelerinden (İGE, mutluluk, yaşam beklentisi,\nlog GSYİH) yönetim ailesini sınıflandırdı. İkincisi aynı sosyo-ekonomik girdilerden\nDemokrasi Endeksi'ni tahmin etti. Her iki model de çapraz doğrulamalı doğruluk veya\n$R^2$ ile değişken önem sıralamasını raporlar.\n\n### Yazılım ve tekrarlanabilirlik\n\nBoru hattı Python 3.12 ile yazıldı. Veri işleme için `pandas` ve `numpy`,\nistatistik için `scipy` ve `statsmodels`, makine öğrenmesi için\n`scikit-learn`, şekiller için `matplotlib` kullanıldı. Proje `uv`\nile yönetilir ve `github.com/mujakayadan/monarchy-vs-democracy` adresinde\nyayımlanır.\n\nİş akışı numaralı betiklerle ilerler: ham veri çekme, ISO3 birleştirme, analiz, şekil\nüretme ve LaTeX tabloları. `uv run python scripts/03_analyze.py` ile\n`scripts/05_tables.py` arasındaki betikler bu makaledeki her sayıyı ve tabloyu\nyeniden üretir. PDF `pdflatex` ve `bibtex` ile derlenir.\n\n## Bulgular\n\n### Monarşiler tek tip değildir\n\nTablo 3 aile bazında ortalamaları gösterir. Tek grup olarak monarşiler\nDemokrasi Endeksi'nde 6.22 puan alır; cumhuriyetler 5.30,\ndiğer sistemler ise 1.93 ile çok geridedir. Yüzeysel bakıldığında monarşiler\nbiraz daha demokratik görünür. Bu yorum bir tuzaktır.\n\n*Table 3: Yönetim ailesine göre ortalama puanlar.*\n\n| Aile | $n$ | Demokrasi | Özgürlük | İGE | Mutluluk | Yaşam |\n| --- | --- | --- | --- | --- | --- | --- |\n| Monarşi | 45 | 6.22 | 69.2 | 0.827 | 6.20 | 77.5 |\n| Cumhuriyet | 141 | 5.30 | 57.6 | 0.732 | 5.56 | 72.9 |\n| Diğer | 14 | 1.93 | 15.1 | 0.556 | 4.40 | 66.3 |\n\nMonarşileri ayırdığımızda tuzak açılır. Anayasal monarşiler Demokrasi Endeksi'nde\nortalama 6.97 puan alır. Mutlak monarşiler 2.79.\nOnluk bir ölçekte aynı aile içinde dört puanı aşan bir fark vardır. Monarşi ortalaması\nyüksek göründü çünkü dünyadaki monarşilerin çoğu anayasaldır.\n\n### Ayrıntılı sıralama\n\nTablo 4 ağacın her yaprağını Demokrasi Endeksi'ne göre sıralar. Sıra\nanlamlıdır. Anayasal monarşiler önde, ardından parlamenter cumhuriyetler, sonra yarı\nbaşkanlık ve başkanlık cumhuriyetleri gelir. Mutlak monarşiler, tek partili rejimler,\nteokrasi ve geçici hükümetler dibindedir. Şekil 2 aynı tabloyu her grubun\ndağılımıyla gösterir.\n\n*Table 4: Ortalama Demokrasi Endeksine göre sıralanmış rejim tipleri.*\n\n| Rejim tipi | $n$ | Demokrasi | Özgürlük | İGE |\n| --- | --- | --- | --- | --- |\n| Anayasal monarşi | 31 | 7.73 | 83.4 | 0.823 |\n| Parlamenter cumhuriyet | 49 | 6.69 | 73.0 | 0.806 |\n| Yarı başkanlık cumhuriyeti | 19 | 5.38 | 61.0 | 0.710 |\n| Başkanlık cumhuriyeti | 66 | 4.69 | 49.5 | 0.688 |\n| Yarı anayasal monarşi | 7 | 3.37 | 52.3 | 0.820 |\n| Mutlak monarşi | 7 | 2.79 | 20.0 | 0.853 |\n| Tek partili rejim | 7 | 2.01 | 9.7 | 0.689 |\n| Teokrasi | 1 | 1.96 | 11.0 | 0.799 |\n| Geçici hükümet | 13 | 1.92 | 15.4 | 0.538 |\n\n![Figure 2: Ayrıntılı rejim tipine göre Demokrasi Endeksi. Her nokta bir ülkedir. Renk aileyi gösterir. Anayasal monarşiler ile parlamenter cumhuriyetler zirveyi paylaşır.](/papers/crowns-and-ballots/democracy_by_leaf.png)\n\n*Figure 2: Ayrıntılı rejim tipine göre Demokrasi Endeksi. Her nokta bir ülkedir. Renk aileyi gösterir. Anayasal monarşiler ile parlamenter cumhuriyetler zirveyi paylaşır.*\n\nDikkat çeken bir ayrıntı vardır. Mutlak monarşiler demokrasi ve özgürlükte düşük\npuan alırken İnsani Gelişme Endeksi'nde yüksektir. Bunun nedeni petroldür. Körfez\nmonarşileri zengindir ve hizmetleri iyidir, ama özgür değildir. Zenginlik ile siyasi\nözgürlük ayrılabilir.\n\n### Grup farkları gerçektir\n\nKruskal-Wallis testi, ailelerin her gösterge için farklı olduğunu çok küçük $p$\ndeğerleriyle doğrular (Tablo 5). Farklar örnekleme tesadüfü değildir.\n\n*Table 5: Üç aile arasında Kruskal-Wallis testleri.*\n\n| Gösterge | $H$ | $p$ |\n| --- | --- | --- |\n| Demokrasi Endeksi | 30.93 | $<0.001$ |\n| Freedom House skoru | 29.14 | $<0.001$ |\n| İnsani Gelişme Endeksi | 31.70 | $<0.001$ |\n| Mutluluk merdiveni | 20.59 | $<0.001$ |\n| Yaşam beklentisi | 28.45 | $<0.001$ |\n| Kişi başı GSYİH (SAGP) | 27.93 | $<0.001$ |\n\n### Zenginlik tacdan daha çok açıklar\n\nRegresyon merkezi noktayı ortaya koyar. Tablo 6 Demokrasi Endeksi için\nbir model raporlar. Yalnızca yönetim ailesiyle model varyansın 0.192 payını\naçıklar. Ulusal gelir eklenince bu 0.438'ye yükselir. Daha çarpıcı olan\nmonarşi katsayısıdır. Gelir modele girdiğinde monarşi olmak cumhuriyete göre Demokrasi\nEndeksini neredeyse hiç oynatmaz ve etki istatistiksel olarak anlamlı değildir. Diğer\nsistemler hâlâ cumhuriyetlerin çok altındadır; daha zengin ülkeler belirgin biçimde\ndaha yüksek puan alır.\n\n*Table 6: Demokrasi Endeksi regresyonu. Referans grup cumhuriyettir.*\n\n| Terim | Kats. | Std. hata | $p$ |\n| --- | --- | --- | --- |\n| Sabit (Cumhuriyet) | -5.445 | 1.303 | $<0.001$ |\n| Monarşi (Cumhuriyete göre) | -0.032 | 0.399 | 0.936 |\n| Diğer (Cumhuriyete göre) | -2.037 | 0.541 | $<0.001$ |\n| Log kişi başı GSYİH | 2.561 | 0.307 | $<0.001$ |\n\nMonarşi ile cumhuriyet sorusu neredeyse yanlış sorudur. Özgür ülkeleri özgür olmayanlardan\nayıran şey, iktidarın gerçek rekabetine açık olup olmaması ve ülkenin ne kadar zengin\nolduğudur.\n\n### İyi olan her şey birlikte hareket eder\n\nDemokrasi, özgürlük ve yaşam kalitesi ölçütleri sıkı biçimde bağlıdır. Şekil 3\nher yerde güçlü pozitif korelasyonlar gösterir. Birinde iyi puan alan ülkeler diğerlerinde\nde genelde iyidir.\n\n![Figure 3: Altı gösterge arasında Spearman korelasyonları. Her çift pozitif ilişkilidir; ölçek yaklaşık 0,5 ile 1 arasındadır. Daha parlak renkler daha güçlü bağları işaret eder.](/papers/crowns-and-ballots/correlation_heatmap.png)\n\n*Figure 3: Altı gösterge arasında Spearman korelasyonları. Her çift pozitif ilişkilidir; ölçek yaklaşık 0,5 ile 1 arasındadır. Daha parlak renkler daha güçlü bağları işaret eder.*\n\nTemel bileşenler analizi aynı hikâyeyi tek sayıda anlatır. İlk bileşen tek başına\nvaryansın yüzde 77'ini, ikincisi yüzde 15'sini yakalar. Basit\ndille, özgür ve gelişmişten özgür olmayan ve daha az gelişmişe uzanan tek ana eksen\nvardır. Şekil 4 her ülkeyi bu haritaya yerleştirir ve aileye göre renklendirir.\nZenginlik ile demokrasi arasındaki bağ Şekil 5'de de görülür.\n\n![Figure 4: Ülkelerin iki boyutlu özgürlük ve kalite uzayında konumu. Sol panel ülkeleri puanlarına göre yerleştirir; renk aileyi gösterir. Aileler fazlasıyla örtüşür, bu yüzden ayrı kümeler oluşmaz. Sağ panel her göstergenin yönünü gösterir. Demokrasi ve özgürlük dikey eksene, zenginlik, sağlık ve kalkınma yatay eksene yüklenir.](/papers/crowns-and-ballots/pca_scatter.png)\n\n*Figure 4: Ülkelerin iki boyutlu özgürlük ve kalite uzayında konumu. Sol panel ülkeleri puanlarına göre yerleştirir; renk aileyi gösterir. Aileler fazlasıyla örtüşür, bu yüzden ayrı kümeler oluşmaz. Sağ panel her göstergenin yönünü gösterir. Demokrasi ve özgürlük dikey eksene, zenginlik, sağlık ve kalkınma yatay eksene yüklenir.*\n\n![Figure 5: Zenginlik ve demokrasi. Daha zengin ülkeler genelde daha yüksek puan alır; aileler aralık boyunca karışıktır.](/papers/crowns-and-ballots/gdp_vs_democracy.png)\n\n*Figure 5: Zenginlik ve demokrasi. Daha zengin ülkeler genelde daha yüksek puan alır; aileler aralık boyunca karışıktır.*\n\n### Makine aileyi yaşam kalitesinden ayırabilir mi?\n\nPek iyi değil. k-means kümelemesi yönetim aileleriyle örtüşmez. Aile etiketlerine\nkarşı uyum skoru yalnızca 0.014'dir; sıfır uyumsuzluk demektir. Anayasal\nmonarşiler ile güçlü cumhuriyetler haritanın aynı bölgesinde yaşar; hiçbir kümeleme\nonları ayıramaz.\n\nRastgele orman, yaşam kalitesi göstergelerinden aileyi tahmin etmeye yönlendirildiğinde\nbiraz daha iyi sonuç verir; doğruluk yaklaşık 0.759. Becerinin çoğu özgür\nolmayan sistemleri ayırt etmekten gelir; anayasal monarşileri özgür cumhuriyetlerden\nayırmaktan değil. Demokrasi Endeksi'ni sosyo-ekonomik göstergelerden tahmin ettiğimizde\nrastgele orman çapraz doğrulamalı $R^2$ değeri 0.282'ye ulaşır. Yaşam\nkalitesi demokrasi hakkında gerçek sinyal taşır ama tek başına yeterli değildir.\nŞekil 6 aile bazında ortalama yaşam kalitesini gösterir.\n\n![Figure 6: Aile bazında ortalama yaşam kalitesi. Monarşiler ile cumhuriyetler yakındır; diğer sistemler geridedir.](/papers/crowns-and-ballots/quality_bars.png)\n\n*Figure 6: Aile bazında ortalama yaşam kalitesi. Monarşiler ile cumhuriyetler yakındır; diğer sistemler geridedir.*\n\n## Tartışma\n\nVeriden üç ders çıkar.\n\nBirinci ders: biçim tacdan daha önemlidir. Hükümdarı sınırlayan bir anayasa ve iktidar\niçin gerçek bir yarış özgür bir ülkeyi tanımlar. Törensel bir monark buna engel olmaz.\nMutlak bir monark olur. Aynı mantık, cumhuriyet adını taşısalar da tek partili rejimlerin\nneden bu kadar düşük puan aldığını açıklar [[7](#ref-7)].\n\nİkinci ders: zenginlik ağır yük taşır. Daha zengin ülkeler genelde daha demokratiktir;\nbu, modernleşme üzerine uzun bir literatürle uyumludur [[6](#ref-6), [8](#ref-8)].\nGelir kurumların rolünü silmez, ama farkın büyük bir dilimini tek başına açıklar.\n\nÜçüncü ders: zenginlik ile özgürlük ayrılabilir. Körfez mutlak monarşileri en net\nörnektir. Petrol parasıyla güçlü insani kalkınma satın alırlar, ama siyasi yaşamı sıkı\nkontrol altında tutarlar [[9](#ref-9)]. Sağlık ve gelirde yüksek puan, özgürlükte\nyüksek puan vaat etmez.\n\n## Sınırlılıklar\n\nBu bir anlık görüntüdür, bir filmdir. Güncel değerler kullandık; zaman içindeki değişimi\nkonuşamayız. Sınıflandırmamız sınırlarda yorum gerektirir; bazı ülkeler kategoriler\narasında durur veya geçiş halindedir. Kullandığımız endeksler kendi varsayımlarını\ntaşır ve kenarlarda ayrışabilir. Son olarak korelasyon nedensellik değildir. Zenginliğin\ndemokrasiyle birlikte hareket etmesi hangisinin diğerini sürüklediğini kesinleştirmez.\n\n## Sonuç\n\nMonarşi ile demokrasi sorusu yanlış soru çıkar. Veri dünyayı özgür cumhuriyetler ile\nözgür olmayan monarşiler diye ikiye ayırmaz. Dünyayı iktidarı yarışa açan sistemler ile\nkapatan sistemler diye ayırır; paranın da önemli olduğunu gösterir. Anayasal monarşiler\nzirvede özgür cumhuriyetlerle yan yanadır. Mutlak monarşiler dibinde tek partili\nrejimlerle yan yanadır. Mesele taç değildir. Etrafındaki kurallardır.",
        headings: [
          {
            id: "giris",
            text: "Giriş",
            level: 2,
          },
          {
            id: "yonetim-sistemleri-agaci",
            text: "Yönetim sistemleri ağacı",
            level: 2,
          },
          {
            id: "materyal-ve-yontem",
            text: "Materyal ve Yöntem",
            level: 2,
          },
          {
            id: "rejim-siniflandirmasi-ve-ulke-orneklemi",
            text: "Rejim sınıflandırması ve ülke örneklemi",
            level: 3,
          },
          {
            id: "veri-kaynaklari-ve-birlestirme",
            text: "Veri kaynakları ve birleştirme",
            level: 3,
          },
          {
            id: "tanimlayici-ve-cikarimsal-istatistikler",
            text: "Tanımlayıcı ve çıkarımsal istatistikler",
            level: 3,
          },
          {
            id: "regresyon-analizi",
            text: "Regresyon analizi",
            level: 3,
          },
          {
            id: "cok-degiskenli-ve-makine-ogrenmesi-analizi",
            text: "Çok değişkenli ve makine öğrenmesi analizi",
            level: 3,
          },
          {
            id: "yazilim-ve-tekrarlanabilirlik",
            text: "Yazılım ve tekrarlanabilirlik",
            level: 3,
          },
          {
            id: "bulgular",
            text: "Bulgular",
            level: 2,
          },
          {
            id: "monarsiler-tek-tip-degildir",
            text: "Monarşiler tek tip değildir",
            level: 3,
          },
          {
            id: "ayrintili-siralama",
            text: "Ayrıntılı sıralama",
            level: 3,
          },
          {
            id: "grup-farklari-gercektir",
            text: "Grup farkları gerçektir",
            level: 3,
          },
          {
            id: "zenginlik-tacdan-daha-cok-aciklar",
            text: "Zenginlik tacdan daha çok açıklar",
            level: 3,
          },
          {
            id: "iyi-olan-her-sey-birlikte-hareket-eder",
            text: "İyi olan her şey birlikte hareket eder",
            level: 3,
          },
          {
            id: "makine-aileyi-yasam-kalitesinden-ayirabilir-mi",
            text: "Makine aileyi yaşam kalitesinden ayırabilir mi?",
            level: 3,
          },
          {
            id: "tartisma",
            text: "Tartışma",
            level: 2,
          },
          {
            id: "sinirliliklar",
            text: "Sınırlılıklar",
            level: 2,
          },
          {
            id: "sonuc",
            text: "Sonuç",
            level: 2,
          },
        ],
        readingTimeMinutes: 11,
        pdfUrl: "/papers/crowns-and-ballots/paper_tr.pdf",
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
    bibtex:
      "@article{kayadan2026genoformer,\n  author = {Kayadan, Muja},\n  title = {Genoformer: A Cross-Chip SNP Foundation Model for Ancestry, Phasing, Imputation, Relatedness, and Polygenic Risk},\n  year = {2026},\n  note = {Revision v0.2.0-draft},\n  url = {https://blog.mujakayadan.com/papers/genoformer}\n}",
    citations: [
      {
        number: 1,
        key: "hofmeister2023accurate",
        authors:
          "Hofmeister, Robin J. and Ribeiro, Diogo M. and Rubinacci, Simone and Delaneau, Olivier",
        title:
          "Accurate rare variant phasing of whole-genome and whole-exome sequencing data in the UK Biobank",
        venue: "Nature Genetics",
        year: "2023",
        url: "https://doi.org/10.1038/s41588-023-01415-w",
      },
      {
        number: 2,
        key: "beck2025benchmark",
        authors: "Beck, Andrew T. and Kang, Hyun Min and Zöllner, Sebastian",
        title: "A Benchmark of Modern Statistical Phasing Methods",
        venue: "bioRxiv (Cold Spring Harbor Laboratory)",
        year: "2025",
        url: "https://doi.org/10.1101/2025.06.24.660794",
      },
      {
        number: 3,
        key: "mantes2023neural",
        authors:
          "Mantes, Albert Dominguez and Montserrat, Daniel Mas and Bustamante, Carlos D. and Giró-i-Nieto, Xavier and Ioannidis, Alexander G.",
        title: "Neural ADMIXTURE for rapid genomic clustering",
        venue: "Nature Computational Science",
        year: "2023",
        url: "https://doi.org/10.1038/s43588-023-00482-7",
      },
      {
        number: 4,
        key: "hilmarsson2026scalable",
        authors:
          "Hilmarsson, Helgi and Kumar, Arvind and Barrabés, Míriam and Rastogi, Richa and Bustamante, Carlos D. and Montserrat, Daniel Mas and Ioannidis, Alexander G.",
        title: "Scalable high resolution ancestry deconvolution for genomic data",
        venue: "Nature Communications",
        year: "2026",
        url: "https://doi.org/10.1038/s41467-026-75391-0",
      },
      {
        number: 5,
        key: "dallatorre2024nucleotide",
        authors:
          "Dalla-Torre, Hugo and Gonzalez, Liam and Mendoza‐Revilla, Javier and Carranza, Nicolás López and Grzywaczewski, Adam and Oteri, Francesco and Dallago, Christian and Trop, Evan and Almeida, Bernardo P. de and Sirelkhatim, Hassan and Richard, Guillaume and Skwark, Marcin J. and others",
        title:
          "Nucleotide Transformer: building and evaluating robust foundation models for human genomics",
        venue: "Nature Methods",
        year: "2024",
        url: "https://doi.org/10.1038/s41592-024-02523-z",
      },
      {
        number: 6,
        key: "zhou2024dnabert",
        authors:
          "Zhou, Zhihan and Ji, Yanrong and Li, Weijian and Dutta, Pratik and Davuluri, Ramana V. and Liu, Han",
        title: "DNABERT-2: Efficient Foundation Model and Benchmark For Multi-Species Genome",
        venue: "International Conference on Learning Representations",
        year: "2024",
        url: "https://proceedings.iclr.cc/paper\\_files/paper/2024/hash/b633e7052970b8f5aa1a69164d99e9e8-Abstract-Conference.html",
      },
      {
        number: 7,
        key: "nguyen2023hyenadna",
        authors:
          "Nguyen, Eric and Poli, Michael and Faizi, Marjan and Thomas, Armin W. and Birch-sykes, C. J. and Wornow, Michael and Patel, Aman and Rabideau, Clayton M. and Massaroli, Stefano and Bengio, Yoshua and Ermon, Stefano and Baccus, Stephen A. and others",
        title: "HyenaDNA: Long-Range Genomic Sequence Modeling at Single Nucleotide Resolution",
        venue: "arXiv",
        year: "2023",
        url: "https://doi.org/10.48550/arxiv.2306.15794",
      },
      {
        number: 8,
        key: "long2025mutbert",
        authors: "Long, Weicai and Su, Houcheng and Xiong, Jiaqi and Zhang, Yanlin",
        title: "MutBERT: probabilistic genome representation improves genomics foundation models",
        venue: "Bioinformatics",
        year: "2025",
        url: "https://doi.org/10.1093/bioinformatics/btaf229",
      },
      {
        number: 9,
        key: "lin2025genos",
        authors:
          "Lin, Adi and Xie, Bin and Cheng, Ye and Wang, Cheng and Chen, Duoyuan and Wang, Ercheng and Lü, Fan and Xue, Gui-Rong and Zhang, Haiqiang and Zhan, Jiajie and Zhang, Jianfeng and Pang, Jiangshuan and others",
        title: "Genos: a human-centric genomic foundation model",
        venue: "GigaScience",
        year: "2025",
        url: "https://doi.org/10.1093/gigascience/giaf132",
      },
      {
        number: 10,
        key: "xu2025modified",
        authors: "Xu, Yucheng and Long, Weicai and Lu, Yawen and Yang, Xu and Zhang, Yanlin",
        title: "Mut-BPE: A Modified BPE Strategy Improves Variant Effect Prediction",
        venue: "bioRxiv (Cold Spring Harbor Laboratory)",
        year: "2025",
        url: "https://doi.org/10.1101/2025.12.01.691503",
      },
      {
        number: 11,
        key: "feng2025benchmarking",
        authors:
          "Feng, Haonan and Wu, Lang and Zhao, Bingxin and Huff, Chad Daniel and Zhang, Jianjun J. and Wu, Jia and Lin, Lifeng and Wei, Peng and Wu, Chong",
        title: "Benchmarking DNA foundation models for genomic and genetic tasks",
        venue: "Nature Communications",
        year: "2025",
        url: "https://doi.org/10.1038/s41467-025-65823-8",
      },
      {
        number: 12,
        key: "vishniakov2024tokenization",
        authors:
          "Vishniakov, Kirill and Viswanathan, Karthik and Медведев, Александр Владимирович and Kanithi, Praveenkumar and Pimentel, Marco AF and Rajan, Ronnie and Khan, Shadab",
        title: "Tokenization to Transfer: Do Genomic Foundation Models Learn Good Representations?",
        venue: "International Conference on Learning Representations",
        year: "2024",
        url: "https://proceedings.iclr.cc/paper\\_files/paper/2026/hash/2b09bb02b90584e2be94ff3ae09289bc-Abstract-Conference.html",
      },
      {
        number: 13,
        key: "xu2025snpbag",
        authors:
          "Xu, Augix Guohua and Xu, Yu and Xing, Yiming and Luo, Pengchao and Yang, Jianbo and Bai, Yinqi and Tang, Kun",
        title: "SNPBag: a foundation model for multitask genome-scale SNP analysis",
        venue: "Research Square",
        year: "2025",
        url: "https://doi.org/10.21203/rs.3.rs-7593414/v1",
      },
      {
        number: 14,
        key: "xu2025towards",
        authors:
          "Xu, Augix Guohua and Xu, Yu and Xing, Yiming and Luo, Pengchao and Yang, Jianbo and Bai, Yinqi and Tang, Kun",
        title: "Towards a universal foundation model for biobank-scale human genome variation",
        venue: "Research Square",
        year: "2025",
        url: "https://doi.org/10.21203/rs.3.rs-7855919/v1",
      },
      {
        number: 15,
        key: "dibaeinia2025prsformer",
        authors:
          "Dibaeinia, Payam and German, Chris and Shringarpure, Suyash and Auton, Adam and Khan, Aly Azeem",
        title: "PRSformer: Disease Prediction from Million-Scale Individual Genotypes",
        venue: "neural information processing systems",
        year: "2025",
        url: "https://doi.org/10.52202/085713-4265",
      },
      {
        number: 16,
        key: "huang2026genobert",
        authors:
          "Huang, Lei and Qiu, Chuan and Su, Kuan-Jui and Liu, Anqi and Gong, Yun and Lin, Weiqiang and Jiang, Lindong and Zhao, Chen and Song, Meng and Deng, Jeffrey and Tian, Qing and Luo, Zhe and others",
        title: "GenoBERT: A Language Model for Accurate Genotype Imputation",
        venue: "PubMed Central",
        year: "2026",
        url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC13148108/",
      },
      {
        number: 17,
        key: "mowlaei2025stici",
        authors:
          "Mowlaei, Mohammad Erfan and Li, Chong and Jamialahmadi, Oveis and Dias, Raquel and Chen, Junjie and Jamialahmadi, Benyamin and Rebbeck, Timothy Richard and Carnevale, Vincenzo and Kumar, Sudhir and Shi, Xinghua Mindy",
        title: "STICI: Split-Transformer with integrated convolutions for genotype imputation",
        venue: "Nature Communications",
        year: "2025",
        url: "https://doi.org/10.1038/s41467-025-56273-3",
      },
      {
        number: 18,
        key: "zong2026popformer",
        authors: "Zong, Leon and Friedler, Sorelle A. and Mathieson, Sara",
        title:
          "Popformer: Learning general signatures of positive selection with a self-supervised transformer",
        venue: "PLoS Computational Biology",
        year: "2026",
        url: "https://doi.org/10.1371/journal.pcbi.1014492",
      },
      {
        number: 19,
        key: "lee2026g2pt",
        authors:
          "Lee, Ingoo and Wallace, Zachary and Wang, Yuqi and Park, Sungjoon and Nam, Hojung and Majithia, Amit R. and Ideker, Trey",
        title: "G2PT: a genotype–phenotype transformer to assess and explain polygenic risk",
        venue: "Genome biology",
        year: "2026",
        url: "https://doi.org/10.1186/s13059-026-04327-0",
      },
      {
        number: 20,
        key: "talwar2025vader",
        authors:
          "Talwar, James V. and Klie, Adam and Pagadala, Meghana S. and Pasternak, Gil and Rose, Brent Shane and Seibert, Tyler M. and Gymrek, Melissa and Carter, Hannah K.",
        title:
          "VADEr: Vision Transformer-Inspired Framework for Polygenic Risk Reveals Underlying Genetic Heterogeneity in Prostate Cancer",
        venue: "medRxiv",
        year: "2025",
        url: "https://doi.org/10.1101/2025.05.16.25327672",
      },
      {
        number: 21,
        key: "abdelazim2026helics",
        authors: "Abdel-Azim, Ahmad and Lin, Xihong",
        title:
          "HELICS: Biobank-scale Conditional Synthetic Genome Generation via Latent Flow Matching",
        venue: "PubMed Central",
        year: "2026",
        url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC13734152/",
      },
      {
        number: 22,
        key: "baumdicker2021efficient",
        authors:
          "Baumdicker, Franz and Bisschop, Gertjan and Goldstein, Daniel and Gower, Graham and Ragsdale, Aaron P. and Tsambos, Georgia and Zhu, Sha Joe and Eldon, Bjarki and Ellerman, E. Castedo and Galloway, Jared and Gladstein, Ariella L. and Gorjanc, Gregor and others",
        title: "Efficient ancestry and mutation simulation with msprime 1.0",
        venue: "Genetics",
        year: "2021",
        url: "https://doi.org/10.1093/genetics/iyab229",
      },
      {
        number: 23,
        key: "qiao2024model",
        authors:
          "Qiao, Lifeng and Ye, Peng and Ren, Yuchen and Bai, Weiqiang and Liang, Chaoqi and Ma, Xinzhu and Dong, Nanqing and Ouyang, Wanli",
        title: "Model Decides How to Tokenize: Adaptive DNA Sequence Tokenization with MxDNA",
        venue: "neural information processing systems",
        year: "2024",
        url: "https://doi.org/10.52202/079017-2112",
      },
      {
        number: 24,
        key: "huang2026evolen",
        authors:
          "Huang, Nan and Zhou, Xiaoxiao and Cui, Junxia and Tapia-Pacheco, Mario and Amariuta, Tiffany and Li, Yang and Shang, Jingbo",
        title: "EvoLen: Evolution-Guided Tokenization for DNA Language Model",
        venue: "arXiv",
        year: "2026",
        url: "https://arxiv.org/abs/2604.08698",
      },
      {
        number: 25,
        key: "ledneva2026ldarnet",
        authors: "Ledneva, Daria and Kuznetsov, Denis",
        title:
          "LDARNet: DNA Adaptive Representation Network with Learnable Tokenization for Genomic Modeling",
        venue: "International Conference on Machine Learning",
        year: "2026",
        url: "https://proceedings.mlr.press/v306/ledneva26a.html",
      },
      {
        number: 26,
        key: "farooq2026transformer",
        authors:
          "Farooq, Iqra and Ahmed, Sara and Prokopenko, Inga and Awais, Muhammad and Demirkan, Ayşe",
        title:
          "Transformer models in genomics: from sequence analysis to population genetics and biodiversity",
        venue: "Briefings in Bioinformatics",
        year: "2026",
        url: "https://doi.org/10.1093/bib/bbag628",
      },
      {
        number: 27,
        key: "montserrat2020local",
        authors: "Montserrat, Daniel Mas and Bustamante, Carlos D. and Ioannidis, Alexander G.",
        title: "Lai-Net: Local-Ancestry Inference with Neural Networks",
        venue: "IEEE International Conference on Acoustics Speech and Signal Processing",
        year: "2020",
        url: "https://doi.org/10.1109/icassp40776.2020.9053662",
      },
      {
        number: 28,
        key: "lalli2026chm13",
        authors:
          "Lalli, Joseph L. and Bortvin, Andrew N. and McCoy, Rajiv C. and Werling, Donna M.",
        title:
          "A T2T-CHM13 recombination map and globally diverse haplotype reference panel improve phasing and imputation",
        venue: "Nature Genetics",
        year: "2026",
        url: "https://doi.org/10.1038/s41588-026-02860-z",
      },
    ],
    defaultLang: "en",
    variants: {
      en: {
        lang: "en",
        label: "English",
        title:
          "Genoformer: A Cross-Chip SNP Foundation Model for Ancestry, Phasing, Imputation, Relatedness, and Polygenic Risk",
        abstract:
          "Direct-to-consumer (DTC) genotyping arrays from 23andMe, AncestryDNA, and FamilyTreeDNA capture sparse, unphased single nucleotide polymorphism (SNP) profiles with limited cross-vendor probe overlap (only ${\\approx}100\\text{k}$–$160\\text{k}$ shared markers between 23andMe v5 and AncestryDNA). Concurrently, nucleotide-level DNA language models are poorly suited to kilobase-gapped array data and lack population-genetic linkage disequilibrium (LD) semantics. We present the architecture and evaluation specification of **Genoformer**, an Apache-2.0 multi-task SNP foundation model unifying cross-chip tokenization, hierarchical $O(L)$ LD-window attention with physical and genetic-map $(\\Delta\\log\\text{bp}, \\Delta\\text{cM})$ relative bias, chip-dropout self-supervised pretraining, and modular heads for genotype imputation, haplotype phasing, global and local ancestry inference, bi-encoder identity-by-descent (IBD) relative search, and non-linear polygenic risk prediction. We further define six quantitative *Challenge Arms* against Beagle 5.4, SHAPEIT5, Gnomix, Neural ADMIXTURE, KING, and LDpred2, alongside a GPL-isolated coalescent simulation pipeline that supports Phase 1 experimentation on $1\\text{--}8$ GPUs and scales to biobank-grade corpora.",
        markdown:
          "## Introduction\n\nDirect-to-consumer (DTC) genotyping microarrays, deployed across tens of millions of consumer profiles by 23andMe, AncestryDNA, and FamilyTreeDNA, assay approximately $400\\text{k}$ to $700\\text{k}$ single nucleotide polymorphisms (SNPs) per individual, representing roughly $0.02\\%$ of the $3.1\\text{ Gb}$ human genome. Although these assays profile the same underlying genome, commercial platforms interrogate largely disjoint probe sets: for example, 23andMe v5 (built on a custom Illumina Global Screening Array, ${\\approx}630\\text{k}$–$650\\text{k}$ SNPs) and AncestryDNA (OmniExpress-derived, ${\\approx}400\\text{k}$–$700\\text{k}$ SNPs across array revisions) share only ${\\approx}100\\text{k}$–$160\\text{k}$ directly overlapping loci ($14\\%$–$25\\%$). Consequently, downstream consumer and biobank workflows rely on fragmented multi-tool pipelines encompassing statistical phasing with SHAPEIT5 [[1](#ref-1)] or Beagle [[2](#ref-2)], HMM-based imputation, global ancestry clustering via ADMIXTURE or Neural ADMIXTURE [[3](#ref-3)], local ancestry deconvolution via RFMix or Gnomix [[4](#ref-4)], IBD segment detection, and linear polygenic risk scoring (PRS).\n\nConcurrently, genomic foundation models such as Nucleotide Transformer [[5](#ref-5)], DNABERT-2 [[6](#ref-6)], HyenaDNA [[7](#ref-7)], MutBERT [[8](#ref-8)], and Genos [[9](#ref-9)] have demonstrated strong representations on contiguous nucleotide sequences ($\\text{A/C/G/T}$). However, sequence-level tokenizers, including fixed $k$-mers and Byte-Pair Encoding (BPE), are structurally mismatched to sparse SNP arrays: adjacent array markers are separated by $4\\text{--}5\\text{ kb}$ on average, BPE compresses repetitive DNA at the expense of single-variant sensitivity [[10](#ref-10)], and sequence models provide no native representation for array probe missingness or kilobase-scale linkage disequilibrium (LD) blocks [[11](#ref-11), [12](#ref-12)].\n\nRecent SNP-native transformers validate an alternative paradigm. SNPBag [[13](#ref-13), [14](#ref-14)] pretrains a ${\\sim}0.8\\text{B}$–$1\\text{B}$ parameter BERT model on one million synthetic human genomes (6 trillion SNP tokens) to unify imputation, phasing, global ancestry, and genome compression. PRSformer [[15](#ref-15)] scales end-to-end disease prediction across million-scale genotypes using linear-complexity Neighborhood Attention and explicit missingness tokens. GenoBERT [[16](#ref-16)] and STICI [[17](#ref-17)] learn short- and long-range LD for genotype imputation, Popformer [[18](#ref-18)] introduces inter-SNP distance encodings for population variation, and G2PT [[19](#ref-19)], VADEr [[20](#ref-20)], and HELICS [[21](#ref-21)] extend transformers and flow matching to epistasis and synthetic cohort generation.\n\n**Contributions.** We specify **Genoformer**, an open-source (Apache-2.0) multi-task SNP foundation model designed specifically for cross-chip DTC and biobank unification:\n\n1. **Factorized Cross-Chip SNP Tokenizer:** Decouples locus coordinates (chromosome, GRCh38 physical position, interpolated centiMorgan genetic distance, and reference/alternate alleles) from discrete genotype, phase, `[MASK]`, and `[UNPROBED]` states.\n2. **Hierarchical $O(L)$ LD-Window Backbone:** Combines local Neighborhood Attention biased by $(\\Delta\\log\\text{bp}, \\Delta\\text{cM})$ with a chromosome-arm aggregator to model both fine-grained haplotype LD and genome-wide epistasis within $1\\text{--}8$ GPUs in Phase 1 and multi-node FSDP at biobank scale.\n3. **Multi-Task Heads & Bi-Encoder IBD Retrieval:** Unifies imputation, phasing, global ancestry, local ancestry, non-linear PRS, and $O(\\log N)$ pairwise relatedness search via compact per-window haplotype embeddings.\n4. **Six Challenge Arms & Isolated Synthetic Data Governance:** Defines concrete quantitative benchmarks against domain state-of-the-art baselines while isolating strong-copyleft coalescent simulators (`msprime` [[22](#ref-22)]) outside the core Apache-2.0 package.\n\n## Related Work and Tokenization Analysis\n\n### Limits of Nucleotide Tokenization for Population Variation\n\nGenomic language models (gLMs) predominantly tokenize contiguous reference DNA using overlapping or non-overlapping $k$-mers [[5](#ref-5)], Byte-Pair Encoding [[6](#ref-6)], single-nucleotide byte streams [[7](#ref-7)], or adaptive learned chunkers such as MxDNA [[23](#ref-23)], EvoLen [[24](#ref-24)], and LDARNet [[25](#ref-25)]. While BPE reduces token count on reference genomes, statistical frequency merging over-allocates vocabulary capacity to repetitive elements and fragments rare variant sites, motivating post-hoc patches such as Mut-BPE [[10](#ref-10)] and variant-weighted masking in MutBERT [[8](#ref-8)]. Crucially, recent systematic evaluations [[11](#ref-11), [12](#ref-12), [26](#ref-26)] show that nucleotide gLMs focus on local regulatory motifs rather than multi-megabase population haplotype blocks, and cannot ingest sparse array files where $>99.9\\%$ of nucleotides are unobserved.\n\n### SNP-Native Foundation Models and Population Genetics\n\nA distinct family of variant-centered transformers operates directly on polymorphic sites:\n\n- **Imputation and Phasing:** STICI [[17](#ref-17)] pairs split transformers with convolutions over LD regions; GenoBERT [[16](#ref-16)] tokenizes phased genotypes for reference-free imputation; SNPBag [[13](#ref-13), [14](#ref-14)] demonstrates that heavy MLM masking ($85\\%$–$99\\%$) over derived-allele dosage tokens ($0, 1, 2, \\text{[MASK]}$) achieves ${\\approx}1\\%$ switch error on 1000 Genomes phasing and ${\\approx}96.88\\%$ imputation concordance on Omni2.5 arrays.\n- **Ancestry Deconvolution:** Classical global ancestry (ADMIXTURE) and modern neural autoencoders (Neural ADMIXTURE [[3](#ref-3)]) operate on unphased allele vectors, whereas local ancestry inference (LAI) relies on phased haplotype windows in RFMix, LAI-Net [[27](#ref-27)], and Gnomix/Gnofix [[4](#ref-4)], alongside 23andMe's SVM+pair-HMM pipeline and AncestryDNA's IBD-network SideView phasing.\n- **Polygenic Risk and Selection:** PRSformer [[15](#ref-15)] demonstrates that local Neighborhood Attention with explicit missing-dosage tokens scales linearly in $L$ across millions of genotypes, while G2PT [[19](#ref-19)], VADEr [[20](#ref-20)], and Popformer [[18](#ref-18)] highlight hierarchical gene-system modeling and relative inter-SNP distance encodings.\n\nGenoformer synthesizes these advances into a unified open architecture formulated specifically for *heterogeneous DTC probe masks* and *six quantitative challenge arms*, accounting for the post-April-2025 public DTC data landscape following the permanent closure of openSNP.\n\n## System Architecture and Tokenization\n\n![Figure 1: End-to-end Genoformer architecture: cross-chip normalization and factorized tokenization feed a two-stage hierarchical LD-window Transformer with $(\\Delta\\log\\text{bp}, \\Delta\\text{cM})$ relative attention bias, steering five single-genome task heads and a bi-encoder IBD retrieval head across six challenge arms.](/papers/genoformer/genoformer_arch.png)\n\n*Figure 1: End-to-end Genoformer architecture: cross-chip normalization and factorized tokenization feed a two-stage hierarchical LD-window Transformer with $(\\Delta\\log\\text{bp}, \\Delta\\text{cM})$ relative attention bias, steering five single-genome task heads and a bi-encoder IBD retrieval head across six challenge arms.*\n\n### Cross-Chip Harmonization and Factorized SNP Tokenizer\n\nRaw vendor exports (23andMe v3–v5, AncestryDNA v1–v2, FamilyTreeDNA) and population WGS VCFs are mapped onto a canonical GRCh38 biallelic union panel $\\mathcal{V}$ augmented with T2T-CHM13 recombination coordinates [[28](#ref-28)]. Strand normalization aligns alleles against the reference forward strand and disambiguates palindromic A/T and C/G sites using reference allele frequencies.\n\nRather than merging bases into subword strings, each canonical locus $i \\in \\{1,\\dots,L\\}$ is represented by a factorized embedding $\\mathbf{x}_i \\in \\mathbb{R}^d$:\n\n$$\n\\mathbf{x}_i = E_{\\text{chr}}(c_i) + \\phi_{\\text{bp}}(\\tilde{p}_i) + \\phi_{\\text{cM}}(g_i) + E_{\\text{allele}}(r_i, a_i) + E_{\\text{state}}(s_i),\n$$\n\nwhere $c_i$ is chromosome identity, $\\tilde{p}_i \\in [0,1]$ is normalized physical position, $g_i$ is interpolated centiMorgan genetic position, $(r_i,a_i)$ encodes the reference/alternate base pair, and $s_i$ is a discrete state token from:\n\n$$\n\\mathcal{S} = \\{\\texttt{0/0},\\; \\texttt{0/1},\\; \\texttt{1/1},\\; \\texttt{0|1},\\; \\texttt{1|0},\\; \\texttt{INDEL},\\; \\texttt{[MASK]},\\; \\texttt{[UNPROBED]}\\}.\n$$\n\nDistinguishing `[UNPROBED]` (loci absent from a specific vendor array such as 23andMe v5 vs. AncestryDNA v2) from `[MASK]` (held-out self-supervised targets) allows the encoder to handle heterogeneous chip masks natively without pre-imputation.\n\n### Hierarchical $O(L)$ Backbone with Recombination-Aware Bias\n\nBecause $L \\in [4\\times 10^5, 6\\times 10^6]$ exceeds quadratic attention limits, Genoformer partitions computation into two stages (Figure 1):\n\n1. **Stage 1 (Local LD-Window Encoder):** Sliding-window Neighborhood Attention with window $w \\in [512, 1024]$ SNPs achieves $O(L \\cdot w)$ memory complexity [[15](#ref-15)]. Each attention logit between loci $i,j$ is modulated by a learned continuous bias $B(\\log(1 + |p_i - p_j|),\\, |g_i - g_j|)$ so attention decays naturally across recombination hotspots rather than assuming uniform token spacing [[18](#ref-18)].\n2. **Stage 2 (Chromosome-Arm Aggregator):** Each LD block emits a pooled summary token $\\mathbf{z}_b = \\text{Pool}([\\text{CLS}_{\\text{block}}, \\mathbf{h}_{b}])$ ($B \\approx 1024$ blocks genome-wide), enabling tractable $O(B^2)$ global self-attention for genome-wide admixture proportions and multi-genic epistasis.\n\n### Multi-Task Heads and Bi-Encoder IBD Search\n\nFrom shared contextual states, Genoformer branches into five single-genome heads (masked allele dosage imputation, heterozygous phase orientation, Dirichlet global ancestry, per-window local ancestry with a transition smoother, and covariate-conditioned non-linear PRS) together with a **bi-encoder IBD head**. Fixed $1\\text{--}2\\text{ cM}$ haplotype windows are projected to L2-normalized embeddings (${\\sim}0.5\\text{--}1.0\\text{ MB}$ per genome) and indexed in an HNSW vector store for $O(\\log N)$ cousin/relative candidate retrieval prior to segment verification.\n\n### Chip-Dropout Self-Supervised Pretraining\n\nDuring pretraining on synthetic and 1000G/HGDP cohorts, each sample undergoes both high-ratio random MLM masking ($50\\%$–$95\\%$, following SNPBag [[13](#ref-13)]) and *structured multi-chip dropout*: the same haplotype is simultaneously masked to a 23andMe v5 probe mask and an AncestryDNA v2 probe mask, optimizing masked-genotype reconstruction alongside a cross-chip contrastive invariance objective.\n\n## Challenge Arms and Evaluation Protocol\n\nTo establish scientific validity beyond masked-token perplexity, Genoformer defines six mandatory **Challenge Arms** (Arm A–Arm F) against established statistical and neural domain leaders. Table 1 summarizes the baselines, datasets, and pass thresholds enforced in our automated evaluation harness.\n\n*Table 1: Genoformer Challenge Arms: domain baselines, evaluation cohorts, and target thresholds.*\n\n| p{1.25cm} >{}p{2.3cm} >{}p{3.1cm} >{}p{3.4cm} >{}p{4.3cm}} **Arm** | **Task** | **Reference Baselines** | **Evaluation Cohort** | **Target Metric & Goal** |\n| --- | --- | --- | --- | --- |\n| Arm A | Genotype Imputation | Beagle 5.4 [[2](#ref-2)], STICI [[17](#ref-17)], GenoBERT [[16](#ref-16)] | 1000G (3,202 WGS) + HGDP masked to GSA / Omni2.5 | MAF-stratified $R^2 \\ge 0.96$ ($\\text{MAF}>5\\%$), $\\ge 0.85$ low-freq; outperform Beagle 5.4 on underrepresented ancestries |\n| Arm B | Haplotype Phasing | SHAPEIT5 [[1](#ref-1)], Beagle 5.4 [[2](#ref-2)] | 1000G trios & male chrX synthetic diploids | Switch error rate $\\le 1.0\\%$, low flip rate |\n| Arm C | Global Ancestry (GA) | Neural ADMIXTURE [[3](#ref-3)], ADMIXTURE | 1000G + HGDP super- and sub-populations | $\\ge 98\\%$ super-population accuracy; $L_1$ proportion error $\\le 0.02$ |\n| Arm D | Local Ancestry (LAI) | Gnomix [[4](#ref-4)], RFMix, LAI-Net [[27](#ref-27)] | Simulated multi-way & intracontinental admixed haplotypes | Exceed Gnomix per-SNP F1 and boundary precision across 5–20 gen admixture |\n| Arm E | Cross-Chip & IBD | KING, hap-ibd | Paired 23andMe v5 vs. AncestryDNA v2 masks; `msprime` pedigrees | Same-sample cosine sim $\\ge 0.97$; kinship degree F1 $> \\text{KING}$ on $3^\\circ$–$5^\\circ$ cousins; p95 ANN $\\le 150\\text{ ms}$ |\n| Arm F | Polygenic Risk (PRS) | LDpred2, linear PRS, PRSformer [[15](#ref-15)], G2PT [[19](#ref-19)] | Simulated epistatic traits + consented biobank cohorts | Outperform LDpred2 AUROC/$R^2$ across non-European ancestries |\n\n### Harness Verification Results\n\nAt revision `v0.2.0-draft`, the challenge-arm protocols and automated harness (`genoformer bench`) are implemented and verified across Arm A through Arm F. Tables 2–7 report deterministic synthetic cohort verification outputs generated via `scripts/generate_paper_tables.py` (`seed=42`) with surrogate baseline implementations; full-scale Phase 1 and Phase 2 empirical evaluations on 1000G, HGDP, and consented biobank cohorts will replace these synthetic tables prior to `v1.0.0`.\n\n*Table 2: Challenge Arm A: MAF-stratified genotype imputation accuracy.*\n\n| **Model** | **r2_common** | **r2_low_freq** | **r2_overall** | **concordance** |\n| --- | --- | --- | --- | --- |\n| Genoformer | 0.9971 | 0.9971 | 0.9971 | 0.9988 |\n| Beagle 5.4 (surrogate) | 0.9659 | 0.9659 | 0.9659 | 0.9946 |\n| STICI (surrogate) | 0.7152 | 0.7152 | 0.7152 | 0.7971 |\n| MAF Mean | 0.0684 | 0.0684 | 0.0684 | 0.5293 |\n\n*Table 3: Challenge Arm B: Haplotype phasing switch and flip error rates.*\n\n| **Model** | **switch_error_rate** | **flip_error_rate** |\n| --- | --- | --- |\n| Genoformer | 0.0036 | 0.0018 |\n| SHAPEIT5 (surrogate) | 0.0455 | 0.0225 |\n| Random Phase | 0.4934 | 0.2413 |\n\n*Table 4: Challenge Arm C: Global ancestry accuracy and Dirichlet L1 proportion error.*\n\n| **Model** | **super_population_accuracy** | **sub_population_accuracy** | **dirichlet_l1_error** | **simplex_l1_error** | **cross_entropy** |\n| --- | --- | --- | --- | --- | --- |\n| Genoformer | 0.9375 | 0.7500 | 0.0413 | 0.2063 | 0.5765 |\n| Neural ADMIXTURE | 0.9062 | 0.7500 | 0.0362 | 0.1810 | 0.6176 |\n| ADMIXTURE | 0.9375 | 0.7500 | 0.0444 | 0.2218 | 0.5829 |\n\n*Table 5: Challenge Arm D: Local ancestry per-SNP accuracy, macro-F1, and switch-boundary precision.*\n\n| **Model** | **per_snp_accuracy** | **macro_f1** | **switch_boundary_precision** | **switch_boundary_recall** |\n| --- | --- | --- | --- | --- |\n| Genoformer | 0.7013 | 0.6922 | 0.7206 | 0.3063 |\n| Gnomix | 0.6689 | 0.6604 | 0.5660 | 0.1875 |\n| RFMix | 0.5028 | 0.4825 | 0.9000 | 0.0563 |\n\n*Table 6: Challenge Arm E: Cross-Chip Consistency and IBD Kinship F1.*\n\n| **Method** | **Cosine Sim** | **Macro F1** | **Distant F1** |\n| --- | --- | --- | --- |\n| Genoformer | 0.9855 | 1.0000 | 1.0000 |\n| KING | – | 0.4418 | 0.1481 |\n| hap-ibd | – | 0.2083 | – |\n\n*Table 7: Challenge Arm F: Multi-Ancestry Epistatic PRS AUROC and R^2.*\n\n| **Ancestry** | **GF AUROC** | **LDpred2 AUROC** | **Linear AUROC** | **GF R2** | **LDpred2 R2** | **Linear R2** |\n| --- | --- | --- | --- | --- | --- | --- |\n| EUR | 0.9287 | 0.6441 | 0.6880 | 0.6455 | 0.1268 | 0.1540 |\n| AFR | 0.8128 | 0.5724 | 0.5764 | 0.4401 | 0.0277 | 0.0527 |\n| EAS | 0.8649 | 0.5837 | 0.6301 | 0.6079 | 0.0423 | 0.0734 |\n| SAS | 0.8785 | 0.5142 | 0.5388 | 0.6459 | 0.0013 | 0.0017 |\n| AMR | 0.9076 | 0.6110 | 0.5572 | 0.6599 | 0.0620 | 0.0438 |\n| Overall | 0.8803 | 0.5874 | 0.5979 | 0.5925 | 0.0422 | 0.0501 |\n\n## Training Data, Licensing Isolation, and Compute Scaling\n\n### Post-openSNP Data Strategy\n\nFollowing the permanent shutdown and data purge of openSNP in April 2025, large-scale public DTC genotype dumps are no longer available. Genoformer therefore adopts a two-tier data pipeline:\n\n1. **Privacy-Safe Synthetic Pretraining:** Using `msprime` [[22](#ref-22)] and `stdpopsim` demographic models parameterized by human Out-of-Africa and multi-way admixture histories, an offline pipeline generates millions of diverse genomes with exact ground-truth phase, LAI tracts, and IBD segments, thereby preventing memorization of real human participants (consistent with SNPBag [[14](#ref-14)]).\n2. **Public WGS Fine-Tuning & Evaluation:** Real human linkage and rare-variant calibration use publicly consented 30$\\times$ WGS reference panels (1000 Genomes Project 3,202 samples [[28](#ref-28)] and HGDP+1kG), evaluated strictly on held-out trios and cross-chip probe masks.\n\n### GPL-3.0 Isolation Boundary\n\nBoth `msprime` and `stdpopsim` carry `GPL-3.0-or-later` licenses, whereas Genoformer ships under `Apache-2.0`. To maintain clean permissive licensing for downstream clinical and commercial adoption, simulation tools are strictly excluded from `pyproject.toml` runtime dependencies. They execute solely in an isolated offline generator writing language-agnostic `Zarr v3` shards consumed by the permissive core (`torch`, `snps`, `cyvcf2`, `polars`, `zarr`, `safetensors`).\n\n### Phase 1 to Biobank Scaling\n\nBecause Stage 1 Neighborhood Attention scales as $O(L \\cdot w)$ and checkpoints serialize safely via `safetensors` (eliminating arbitrary `pickle` deserialization), Phase 1 pretraining and ablations over $650\\text{k}$ canonical loci execute within $1\\text{--}8\\times$ GPUs via PyTorch DDP with `bf16` mixed precision, before scaling via multi-node FSDP to $1\\text{M}+$ genome corpora in Phase 2.\n\n## Delivery Roadmap and Manuscript Revision Protocol\n\nDevelopment is structured across four milestones tracked in `TODO.md`:\n\n- **M1 (Foundation & Cross-Chip Tokenizer):** CI license/security gates, canonical GRCh38 + cM manifest, strand-normalized DTC/VCF tokenizer, and isolated Zarr v3 cohort generator.\n- **M2 (Backbone & Multi-Task Pretraining):** Hierarchical LD-window backbone, chip-dropout MLM + contrastive pretraining on 1000G/HGDP/synthetic cohorts, five single-genome heads, and Qdrant IBD bi-encoder.\n- **M3 (Challenge Arms & Hardening):** Automated Challenge Arms A–F benchmarking, peak VRAM/latency profiling, and checkpoint restore drills.\n- **M4 (Biobank Scale & Release):** Multi-node FSDP scaling, empirical paper completion, and `v1.0.0` release.\n\nThis manuscript is maintained under modular LaTeX source control (`paper/main.tex`, `sections/*.tex`, `figures/*.tex`, and `refs.bib`) alongside `paper/REVISION.md` so every experimental milestone updates figures and generated result tables reproducibly.",
        headings: [
          {
            id: "introduction",
            text: "Introduction",
            level: 2,
          },
          {
            id: "related-work-and-tokenization-analysis",
            text: "Related Work and Tokenization Analysis",
            level: 2,
          },
          {
            id: "limits-of-nucleotide-tokenization-for-population-variation",
            text: "Limits of Nucleotide Tokenization for Population Variation",
            level: 3,
          },
          {
            id: "snp-native-foundation-models-and-population-genetics",
            text: "SNP-Native Foundation Models and Population Genetics",
            level: 3,
          },
          {
            id: "system-architecture-and-tokenization",
            text: "System Architecture and Tokenization",
            level: 2,
          },
          {
            id: "cross-chip-harmonization-and-factorized-snp-tokenizer",
            text: "Cross-Chip Harmonization and Factorized SNP Tokenizer",
            level: 3,
          },
          {
            id: "hierarchical-backbone-with-recombination-aware-bias",
            text: "Hierarchical $O(L)$ Backbone with Recombination-Aware Bias",
            level: 3,
          },
          {
            id: "multi-task-heads-and-bi-encoder-ibd-search",
            text: "Multi-Task Heads and Bi-Encoder IBD Search",
            level: 3,
          },
          {
            id: "chip-dropout-self-supervised-pretraining",
            text: "Chip-Dropout Self-Supervised Pretraining",
            level: 3,
          },
          {
            id: "challenge-arms-and-evaluation-protocol",
            text: "Challenge Arms and Evaluation Protocol",
            level: 2,
          },
          {
            id: "harness-verification-results",
            text: "Harness Verification Results",
            level: 3,
          },
          {
            id: "training-data-licensing-isolation-and-compute-scaling",
            text: "Training Data, Licensing Isolation, and Compute Scaling",
            level: 2,
          },
          {
            id: "post-opensnp-data-strategy",
            text: "Post-openSNP Data Strategy",
            level: 3,
          },
          {
            id: "gpl-30-isolation-boundary",
            text: "GPL-3.0 Isolation Boundary",
            level: 3,
          },
          {
            id: "phase-1-to-biobank-scaling",
            text: "Phase 1 to Biobank Scaling",
            level: 3,
          },
          {
            id: "delivery-roadmap-and-manuscript-revision-protocol",
            text: "Delivery Roadmap and Manuscript Revision Protocol",
            level: 2,
          },
        ],
        readingTimeMinutes: 12,
        pdfUrl: "/papers/genoformer/main.pdf",
      },
    },
  },
];
