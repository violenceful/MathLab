(function (global) {
  'use strict';
  global.MathLabSeriesTable = {
    "items": [
      {
        "id": "sr-r-sum",
        "sourceId": "sr-c-series",
        "name": "Частичная сумма",
        "formula": "S_n=\\sum_{k=1}^{n}a_k",
        "conditions": "<b>Определение.</b> Пусть \\(\\displaystyle S_n=\\sum_{k=1}^{n}a_k\\), тогда последовательность \\(\\{S_n\\}\\) называется <b>последовательностью частичных сумм</b>.",
        "source": {
          "file": "Матанализ Ряды.pdf",
          "printedSlide": 88,
          "pdfPage": 2
        }
      },
      {
        "id": "sr-r-remainder",
        "sourceId": "sr-c-remainder",
        "name": "Остаток ряда",
        "formula": "R_n=S-S_n",
        "conditions": "Для сходящегося ряда с суммой \\(S\\) число \\(R_n\\) — остаток после первых \\(n\\) членов.",
        "source": {
          "file": "Матанализ Ряды.pdf",
          "printedSlide": 88,
          "pdfPage": 2
        }
      },
      {
        "id": "sr-r-series-limit",
        "sourceId": "sr-c-sum",
        "name": "Сходимость и сумма ряда",
        "formula": "S=\\lim_{n\\to\\infty}S_n,\\qquad S_n=\\sum_{k=1}^{n}a_k",
        "conditions": "Если предел частичных сумм конечен, ряд сходится и этот предел равен его сумме \\(S\\). При отсутствии конечного предела ряд расходится.",
        "source": {
          "file": "Матанализ Ряды.pdf",
          "printedSlide": 88,
          "pdfPage": 2
        }
      },
      {
        "id": "sr-r-linearity",
        "sourceId": "sr-c-linearity",
        "name": "Свойства сходящихся рядов",
        "formula": "\\begin{gathered}\\sum_{n=1}^{\\infty}Ca_n=CS,\\\\ \\sum_{n=1}^{\\infty}(a_n+b_n)=S+T.\\end{gathered}",
        "conditions": "Пусть даны два сходящихся ряда \\(\\displaystyle\\sum_{n=1}^{\\infty}a_n=S\\) и \\(\\displaystyle\\sum_{n=1}^{\\infty}b_n=T\\), \\(C\\) — число.",
        "source": {
          "file": "Матанализ Ряды.pdf",
          "printedSlide": 89,
          "pdfPage": 3
        }
      },
      {
        "id": "sr-r-finite",
        "sourceId": "sr-c-finite",
        "name": "Добавление и удаление членов",
        "formula": "S'=S+A-D",
        "conditions": "Конечное добавление или удаление членов сохраняет сходимость или расходимость. Для сходящегося ряда \\(S\\) — исходная сумма, \\(S'\\) — новая сумма, \\(A\\) — сумма добавленных членов, \\(D\\) — сумма удалённых членов.",
        "source": {
          "file": "Матанализ Ряды.pdf",
          "printedSlide": 89,
          "pdfPage": 3
        }
      },
      {
        "id": "sr-r-cauchy",
        "sourceId": "sr-c-cauchy",
        "name": "Критерий Коши сходимости ряда",
        "formula": "\\begin{gathered}\\forall\\varepsilon>0\\;\\exists N=N(\\varepsilon)\\in\\mathbb N:\\\\ \\forall p\\in\\mathbb N\\;\\forall n>N\\ \\Rightarrow\\\\ \\lvert S_{n+p}-S_n\\rvert=\\left\\lvert\\sum_{k=n+1}^{n+p}a_k\\right\\rvert<\\varepsilon.\\end{gathered}",
        "conditions": "Условие необходимо и достаточно для сходимости ряда. \\(S_n=\\sum_{k=1}^{n}a_k\\), \\(n,p\\in\\mathbb N\\). Один и тот же \\(N\\) подходит для всех длин хвоста \\(p\\).",
        "source": {
          "file": "Матанализ Ряды.pdf",
          "printedSlide": 89,
          "pdfPage": 3
        }
      },
      {
        "id": "sr-r-necessary",
        "sourceId": "sr-c-necessary",
        "name": "Необходимый признак сходимости",
        "formula": "\\sum_{n=1}^{\\infty}a_n\\text{ сходится}\\;\\Rightarrow\\;a_n\\to0",
        "conditions": "Если \\(a_n\\) не стремится к нулю, ряд расходится. Нулевой предел общего члена сам по себе допускает как сходимость, так и расходимость.",
        "source": {
          "file": "Матанализ Ряды.pdf",
          "printedSlide": 89,
          "pdfPage": 3
        }
      },
      {
        "id": "sr-r-cauchy-divergence",
        "sourceId": "sr-c-cauchy-divergence",
        "name": "Критерий Коши расходимости",
        "formula": "\\begin{gathered}\\exists\\varepsilon_0>0\\;\\forall N\\in\\mathbb N\\;\\exists n>N\\;\\exists p\\in\\mathbb N:\\\\ \\left|\\sum_{k=n+1}^{n+p}a_k\\right|\\ge\\varepsilon_0.\\end{gathered}",
        "conditions": "Условие необходимо и достаточно для расходимости. Индексы \\(n,p\\) могут зависеть от \\(N\\), а \\(\\varepsilon_0\\) фиксировано.",
        "source": {
          "file": "Матанализ Ряды.pdf",
          "printedSlide": 90,
          "pdfPage": 4
        }
      },
      {
        "id": "sr-r-nonnegative",
        "sourceId": "sr-c-bounded",
        "name": "Неотрицательные члены",
        "formula": "a_n\\ge0\\ \\forall n\\in\\mathbb N",
        "conditions": "<b>Теорема.</b> (<b>критерий сходимости</b>) Для сходимости ряда с неотрицательными членами необходимо и достаточно ограниченности последовательности частичных сумм.",
        "source": {
          "file": "Матанализ Ряды.pdf",
          "printedSlide": 90,
          "pdfPage": 4
        }
      },
      {
        "id": "sr-r-p-series",
        "sourceId": "sr-c-p-series",
        "name": "Обобщённый гармонический ряд",
        "formula": "\\sum_{n=1}^{\\infty}\\frac{1}{n^s}",
        "conditions": "<b>Определение.</b> <b>Обобщенным гармоническим рядом</b> называется ряд \\(\\displaystyle\\sum_{n=1}^{\\infty}\\frac{1}{n^s}\\), \\(s\\in\\mathbb R\\). Он сходится при \\(s>1\\) и расходится при \\(s\\le1\\).",
        "source": {
          "file": "Матанализ Ряды.pdf",
          "printedSlide": 91,
          "pdfPage": 5
        }
      },
      {
        "id": "sr-r-comparison-first",
        "sourceId": "sr-c-compare-first",
        "name": "Первый признак сравнения",
        "formula": "0\\le a_n\\le b_n\\ \\forall n\\in\\mathbb N",
        "conditions": "<b>Теорема.</b> (<b>первый признак сравнения</b>) Пусть даны \\(\\displaystyle\\sum_{n=1}^{\\infty}a_n\\), \\(\\displaystyle\\sum_{n=1}^{\\infty}b_n\\), \\(0\\le a_n\\le b_n\\ \\forall n\\in\\mathbb N\\). Тогда справедливы следующие утверждения:<br>1) из сходимости ряда \\(\\displaystyle\\sum_{n=1}^{\\infty}b_n\\) следует сходимость ряда \\(\\displaystyle\\sum_{n=1}^{\\infty}a_n\\);<br>2) из расходимости ряда \\(\\displaystyle\\sum_{n=1}^{\\infty}a_n\\) следует расходимость ряда \\(\\displaystyle\\sum_{n=1}^{\\infty}b_n\\).",
        "source": {
          "file": "Матанализ Ряды.pdf",
          "printedSlide": 90,
          "pdfPage": 4
        }
      },
      {
        "id": "sr-r-comparison-second",
        "sourceId": "sr-c-compare-second",
        "name": "Второй признак сравнения",
        "formula": "\\lim_{n\\to\\infty}\\frac{a_n}{b_n}=K",
        "conditions": "<b>Теорема.</b> (<b>второй признак сравнения</b>) Пусть ряды \\(\\displaystyle\\sum_{n=1}^{\\infty}a_n\\) и \\(\\displaystyle\\sum_{n=1}^{\\infty}b_n\\) (\\(a_n\\ge0\\), \\(b_n>0\\)) такие, что \\(\\displaystyle\\exists\\lim_{n\\to\\infty}\\frac{a_n}{b_n}=K\\), \\(0\\le K\\le\\infty\\). Тогда:<br>1) при \\(K<\\infty\\) из сходимости \\(\\displaystyle\\sum_{n=1}^{\\infty}b_n\\) следует сходимость \\(\\displaystyle\\sum_{n=1}^{\\infty}a_n\\);<br>2) при \\(K>0\\) из расходимости \\(\\displaystyle\\sum_{n=1}^{\\infty}b_n\\) следует расходимость \\(\\displaystyle\\sum_{n=1}^{\\infty}a_n\\).",
        "source": {
          "file": "Матанализ Ряды.pdf",
          "printedSlide": 91,
          "pdfPage": 5
        }
      },
      {
        "id": "sr-r-comparison-third",
        "sourceId": "sr-c-compare-third",
        "name": "Третий признак сравнения",
        "formula": "\\frac{a_{n+1}}{a_n}\\le\\frac{b_{n+1}}{b_n}",
        "conditions": "<b>Теорема.</b> (<b>третий признак сравнения</b>)<br>Пусть ряды \\(\\displaystyle\\sum_{n=1}^{\\infty}a_n\\) и \\(\\displaystyle\\sum_{n=1}^{\\infty}b_n\\) (\\(a_n>0\\), \\(b_n>0\\)) такие, что, начиная с некоторого \\(N\\), при \\(n>N\\) выполнено \\(\\displaystyle\\frac{a_{n+1}}{a_n}\\le\\frac{b_{n+1}}{b_n}\\). Тогда:<br>1) из сходимости ряда \\(\\displaystyle\\sum_{n=1}^{\\infty}b_n\\) следует сходимость ряда \\(\\displaystyle\\sum_{n=1}^{\\infty}a_n\\);<br>2) из расходимости ряда \\(\\displaystyle\\sum_{n=1}^{\\infty}a_n\\) следует расходимость ряда \\(\\displaystyle\\sum_{n=1}^{\\infty}b_n\\).",
        "source": {
          "file": "Матанализ Ряды.pdf",
          "printedSlide": 91,
          "pdfPage": 5
        }
      },
      {
        "id": "sr-r-ratio",
        "sourceId": "sr-c-ratio",
        "name": "Признак Даламбера",
        "formula": "\\lim_{n\\to\\infty}\\frac{a_{n+1}}{a_n}=q",
        "conditions": "<b>Теорема.</b> (<b>признак Даламбера</b>) Пусть дан ряд \\(\\displaystyle\\sum_{n=1}^{\\infty}a_n\\), \\(a_n>0\\) и существует \\(\\displaystyle\\lim_{n\\to\\infty}\\frac{a_{n+1}}{a_n}=q\\), где \\(q\\) — некоторое число. Тогда ряд сходится при \\(q<1\\), а при \\(q>1\\) ряд расходится.<br><b>Пояснение.</b> При \\(q=1\\) признак не даёт вывода.",
        "source": {
          "file": "Матанализ Ряды.pdf",
          "printedSlide": 92,
          "pdfPage": 6
        }
      },
      {
        "id": "sr-r-root",
        "sourceId": "sr-c-root",
        "name": "Признак Коши",
        "formula": "\\lim_{n\\to\\infty}\\sqrt[n]{a_n}=q",
        "conditions": "<b>Теорема.</b> (<b>признак Коши</b>) Пусть дан ряд \\(\\displaystyle\\sum_{n=1}^{\\infty}a_n\\), \\(a_n\\ge0\\) и существует \\(\\displaystyle\\lim_{n\\to\\infty}\\sqrt[n]{a_n}=q\\), где \\(q\\) — некоторое число. Тогда ряд сходится при \\(q<1\\), а при \\(q>1\\) ряд расходится.<br><b>Пояснение.</b> При \\(q=1\\) признак не даёт вывода.",
        "source": {
          "file": "Матанализ Ряды.pdf",
          "printedSlide": 92,
          "pdfPage": 6
        }
      },
      {
        "id": "sr-r-integral",
        "sourceId": "sr-c-integral",
        "name": "Интегральный признак Коши",
        "formula": "\\int_{1}^{+\\infty}f(x)\\,dx",
        "conditions": "<b>Теорема.</b> (<b>интегральный признак Коши</b>) Пусть ряд \\(\\displaystyle\\sum_{n=1}^{\\infty}a_n\\) такой, что \\(a_n=f(n)\\), где функция \\(f(x)\\) непрерывна, положительна и монотонно убывает при \\(x\\ge1\\). Тогда ряд \\(\\displaystyle\\sum_{n=1}^{\\infty}a_n\\) сходится и расходится одновременно с несобственным интегралом \\(\\displaystyle\\int_{1}^{+\\infty}f(x)\\,dx\\).",
        "source": {
          "file": "Матанализ Ряды.pdf",
          "printedSlide": 92,
          "pdfPage": 6
        }
      },
      {
        "id": "sr-r-leibniz",
        "sourceId": "sr-c-leibniz",
        "name": "Признак Лейбница",
        "formula": "b_{n+1}<b_n\\ \\forall n,\\quad \\lim_{n\\to\\infty}b_n=0",
        "conditions": "<b>Теорема.</b> (<b>признак Лейбница</b>)<br>Если для ряда \\(\\displaystyle\\sum_{n=1}^{\\infty}a_n\\), \\(a_n=(-1)^n b_n\\), \\(b_n>0\\) выполнено:<br>1) \\(b_{n+1}<b_n\\ \\forall n\\),<br>2) \\(\\displaystyle\\lim_{n\\to\\infty}b_n=0\\),<br>то ряд \\(\\displaystyle\\sum_{n=1}^{\\infty}a_n\\) сходится.",
        "source": {
          "file": "Матанализ Ряды.pdf",
          "printedSlide": 93,
          "pdfPage": 7
        }
      },
      {
        "id": "sr-r-absolute",
        "sourceId": "sr-c-absolute",
        "name": "Абсолютная и условная сходимость",
        "formula": "\\sum_{n=1}^{\\infty}|a_n|\\text{ сходится}\\;\\Rightarrow\\;\\sum_{n=1}^{\\infty}a_n\\text{ сходится}",
        "conditions": "Сходимость ряда модулей означает абсолютную сходимость исходного ряда. Если исходный ряд сходится, а ряд модулей расходится, сходимость условная.",
        "source": {
          "file": "Матанализ Ряды.pdf",
          "printedSlide": 93,
          "pdfPage": 7
        }
      },
      {
        "id": "sr-r-alternating",
        "sourceId": "sr-c-alternating",
        "name": "Знакочередование",
        "formula": "a_n=(-1)^n b_n,\\quad b_n>0,\\quad n\\ge1",
        "conditions": "В лекционной записи первым идёт отрицательный член. Для ряда с противоположными знаками условия применяют к ряду, умноженному на \\(-1\\), что сохраняет сходимость.",
        "source": {
          "file": "Матанализ Ряды.pdf",
          "printedSlide": 93,
          "pdfPage": 7
        }
      },
      {
        "id": "sr-r-product",
        "sourceId": "sr-c-cauchy-product",
        "name": "Произведение рядов",
        "formula": "\\sum_{n=1}^{\\infty}a_n\\cdot\\sum_{n=1}^{\\infty}b_n=\\sum_{k,l=1}^{\\infty}a_{i_k}b_{j_l}",
        "conditions": "<b>Теорема.</b> (<b>Коши</b>)<br>Если оба ряда \\(\\displaystyle\\sum_{n=1}^{\\infty}a_n\\) и \\(\\displaystyle\\sum_{n=1}^{\\infty}b_n\\) сходятся абсолютно, то их произведение, составленное из произведений \\(a_{i_k}b_{j_l}\\), взятых в любом порядке, также сходится абсолютно и имеет своей суммой произведение сумм.<br><b>Пояснение.</b> Для каждого упорядоченного набора индексов \\(i,j\\ge1\\) берут одно слагаемое \\(a_i b_j\\). Даже если значения двух произведений совпали, обе пары индексов учитывают. При абсолютной сходимости обоих рядов произведение сумм равно сумме всех этих слагаемых в любом порядке.",
        "source": {
          "file": "Матанализ Ряды.pdf",
          "printedSlide": 95,
          "pdfPage": 9
        }
      },
      {
        "id": "sr-r-rearrangement",
        "sourceId": "sr-c-riemann",
        "name": "Перестановки членов",
        "formula": "\\sum_{n=1}^{\\infty}a_{\\pi(n)},\\qquad \\pi:\\mathbb N\\to\\mathbb N\\ \\text{биекция}",
        "conditions": "При условной сходимости для каждого заданного \\(B\\in\\mathbb R\\) существует перестановка с суммой \\(B\\). При абсолютной сходимости любая перестановка даёт исходную сумму.",
        "source": {
          "file": "Матанализ Ряды.pdf",
          "printedSlide": 94,
          "pdfPage": 8
        }
      }
    ]
  };
}(window));
