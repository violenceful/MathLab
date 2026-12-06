(function (global) {
  'use strict';
  global.MathLabSeriesTheory = {
    "examLabels": {
      "1": "Ряды. Свойства сходящихся рядов",
      "2": "Необходимый признак сходимости. Критерии Коши сходимости и расходимости ряда",
      "3": "Критерий сходимости ряда с неотрицательными членами. Первый признак сравнения. Обобщённый гармонический ряд",
      "4": "Ряды с неотрицательными членами. Второй и третий признаки сравнения",
      "5": "Ряды с неотрицательными членами. Признаки Даламбера, Коши",
      "6": "Ряды с неотрицательными членами. Интегральный признак Коши",
      "7": "Абсолютная и условная сходимость. Знакочередующиеся ряды. Признак Лейбница",
      "8": "Теорема Римана. Произведение рядов. Теорема Коши"
    },
    "sections": [
      {
        "id": "series-basics",
        "title": "Ряды и их свойства",
        "items": [
          {
            "id": "sr-c-series",
            "title": "Числовой ряд и частичные суммы",
            "html": "<b>Определение.</b> Пусть \\(\\{a_n\\}\\) — числовая последовательность.<br><b>Числовым рядом</b> называется бесконечная сумма<br>\\[a_1+a_2+\\dots+a_n+\\dots=\\sum_{n=1}^{\\infty}a_n,\\] в которой числа \\(a_n\\) называются <b>членами ряда</b>. Пока \\(\\displaystyle\\sum_{n=1}^{\\infty}\\) — формальный символ.<br><br><b>Определение.</b> Пусть \\(\\displaystyle S_n=\\sum_{k=1}^{n}a_k\\), тогда последовательность \\(\\{S_n\\}\\) называется <b>последовательностью частичных сумм</b>.",
            "examQuestion": 1,
            "q": [
              1
            ],
            "source": {
              "file": "Матанализ Ряды.pdf",
              "printedSlide": 88,
              "pdfPage": 2
            }
          },
          {
            "id": "sr-c-sum",
            "title": "Сходимость и сумма ряда",
            "html": "<b>Определение.</b> Если последовательность \\(\\{S_n\\}\\) для ряда \\(\\displaystyle\\sum_{n=1}^{\\infty}a_n\\) сходится к некоторому числу \\(\\displaystyle S=\\lim_{n\\to\\infty}S_n\\), то ряд называется <b>сходящимся</b>, а \\(S\\) — <b>суммой ряда</b>. Тогда имеет смысл<br>\\[\\sum_{n=1}^{\\infty}a_n=\\lim_{n\\to\\infty}\\sum_{k=1}^{n}a_k=S.\\]",
            "examQuestion": 1,
            "q": [
              1
            ],
            "source": {
              "file": "Матанализ Ряды.pdf",
              "printedSlide": 88,
              "pdfPage": 2
            }
          },
          {
            "id": "sr-c-remainder",
            "title": "Остаток ряда. Расходящийся ряд",
            "html": "Разность \\(S-S_n\\) называется <b>остатком ряда</b>.<br><br><b>Определение.</b> Если последовательность \\(\\{S_n\\}\\) для ряда \\(\\displaystyle\\sum_{n=1}^{\\infty}a_n\\) не имеет предела или он равен \\(\\infty\\), то ряд называется <b>расходящимся</b>.",
            "examQuestion": 1,
            "q": [
              1
            ],
            "source": {
              "file": "Матанализ Ряды.pdf",
              "printedSlide": 88,
              "pdfPage": 2
            }
          },
          {
            "id": "sr-c-finite",
            "title": "Добавление и отбрасывание конечного числа членов",
            "html": "<b>Теорема.</b> Отбрасывание любого конечного числа членов ряда или добавление любого конечного числа новых слагаемых не влияет на его сходимость.",
            "examQuestion": 1,
            "q": [
              1
            ],
            "source": {
              "file": "Матанализ Ряды.pdf",
              "printedSlide": 89,
              "pdfPage": 3
            }
          },
          {
            "id": "sr-c-linearity",
            "title": "Линейность суммы сходящихся рядов",
            "html": "<b>Теорема.</b> Пусть даны два сходящихся ряда \\(\\displaystyle\\sum_{n=1}^{\\infty}a_n=S\\) и \\(\\displaystyle\\sum_{n=1}^{\\infty}b_n=T\\), \\(C\\) — число. Тогда ряды \\(\\displaystyle\\sum_{n=1}^{\\infty}Ca_n\\) и \\(\\displaystyle\\sum_{n=1}^{\\infty}(a_n+b_n)\\) также сходятся и<br>\\[\\sum_{n=1}^{\\infty}Ca_n=CS,\\]\\[\\sum_{n=1}^{\\infty}(a_n+b_n)=S+T.\\]",
            "examQuestion": 1,
            "q": [
              1
            ],
            "source": {
              "file": "Матанализ Ряды.pdf",
              "printedSlide": 89,
              "pdfPage": 3
            }
          }
        ]
      },
      {
        "id": "series-convergence",
        "title": "Необходимый признак и критерии Коши",
        "items": [
          {
            "id": "sr-c-necessary",
            "title": "Необходимый признак сходимости",
            "html": "<b>Теорема.</b> (<b>необходимый признак сходимости</b>)<br>Пусть ряд \\(\\displaystyle\\sum_{n=1}^{\\infty}a_n\\) сходится, тогда \\(a_n\\to0\\) при \\(n\\to\\infty\\).",
            "examQuestion": 2,
            "q": [
              2
            ],
            "source": {
              "file": "Матанализ Ряды.pdf",
              "printedSlide": 89,
              "pdfPage": 3
            }
          },
          {
            "id": "sr-c-cauchy",
            "title": "Критерий Коши сходимости ряда",
            "html": "<b>Теорема.</b> (<b>критерий Коши сходимости ряда</b>)<br>Для сходимости ряда \\(\\displaystyle\\sum_{n=1}^{\\infty}a_n\\) необходимо и достаточно, чтобы<br>\\[\\forall\\varepsilon>0\\;\\exists N=N(\\varepsilon)\\in\\mathbb N:\\]\\[\\forall p\\in\\mathbb N\\;\\forall n>N\\ \\Rightarrow\\]\\[\\lvert S_{n+p}-S_n\\rvert=\\left\\lvert\\sum_{k=n+1}^{n+p}a_k\\right\\rvert<\\varepsilon.\\]",
            "examQuestion": 2,
            "q": [
              2
            ],
            "source": {
              "file": "Матанализ Ряды.pdf",
              "printedSlide": 89,
              "pdfPage": 3
            }
          },
          {
            "id": "sr-c-cauchy-divergence",
            "title": "Критерий Коши расходимости ряда",
            "html": "<b>Теорема.</b> (<b>критерий Коши расходимости ряда</b>)<br>Для расходимости ряда \\(\\displaystyle\\sum_{n=1}^{\\infty}a_n\\) необходимо и достаточно, чтобы<br>\\[\\exists\\varepsilon>0\\;\\forall N\\in\\mathbb N:\\]\\[\\exists p\\in\\mathbb N\\;\\exists n>N\\ \\Rightarrow\\]\\[\\lvert S_{n+p}-S_n\\rvert=\\left\\lvert\\sum_{k=n+1}^{n+p}a_k\\right\\rvert\\ge\\varepsilon.\\]",
            "examQuestion": 2,
            "q": [
              2
            ],
            "source": {
              "file": "Матанализ Ряды.pdf",
              "printedSlide": 90,
              "pdfPage": 4
            }
          }
        ]
      },
      {
        "id": "series-nonnegative",
        "title": "Неотрицательные ряды и первое сравнение",
        "items": [
          {
            "id": "sr-c-nonnegative",
            "title": "Ряд с неотрицательными членами",
            "html": "<b>Определение.</b> Ряд \\(\\displaystyle\\sum_{n=1}^{\\infty}a_n\\) называется <b>рядом с неотрицательными членами</b>, если \\(a_n\\ge0\\ \\forall n\\in\\mathbb N\\).",
            "examQuestion": 3,
            "q": [
              3
            ],
            "source": {
              "file": "Матанализ Ряды.pdf",
              "printedSlide": 90,
              "pdfPage": 4
            }
          },
          {
            "id": "sr-c-bounded",
            "title": "Критерий сходимости неотрицательного ряда",
            "html": "<b>Теорема.</b> (<b>критерий сходимости</b>) Для сходимости ряда с неотрицательными членами необходимо и достаточно ограниченности последовательности частичных сумм.",
            "examQuestion": 3,
            "q": [
              3
            ],
            "source": {
              "file": "Матанализ Ряды.pdf",
              "printedSlide": 90,
              "pdfPage": 4
            }
          },
          {
            "id": "sr-c-compare-first",
            "title": "Первый признак сравнения",
            "html": "<b>Теорема.</b> (<b>первый признак сравнения</b>) Пусть даны \\(\\displaystyle\\sum_{n=1}^{\\infty}a_n\\), \\(\\displaystyle\\sum_{n=1}^{\\infty}b_n\\), \\(0\\le a_n\\le b_n\\ \\forall n\\in\\mathbb N\\). Тогда справедливы следующие утверждения:<br>1) из сходимости ряда \\(\\displaystyle\\sum_{n=1}^{\\infty}b_n\\) следует сходимость ряда \\(\\displaystyle\\sum_{n=1}^{\\infty}a_n\\);<br>2) из расходимости ряда \\(\\displaystyle\\sum_{n=1}^{\\infty}a_n\\) следует расходимость ряда \\(\\displaystyle\\sum_{n=1}^{\\infty}b_n\\).",
            "examQuestion": 3,
            "q": [
              3
            ],
            "source": {
              "file": "Матанализ Ряды.pdf",
              "printedSlide": 90,
              "pdfPage": 4
            }
          },
          {
            "id": "sr-c-p-series",
            "title": "Обобщённый гармонический ряд",
            "html": "<b>Определение.</b> <b>Обобщенным гармоническим рядом</b> называется ряд \\(\\displaystyle\\sum_{n=1}^{\\infty}\\frac{1}{n^s}\\), \\(s\\in\\mathbb R\\). Он сходится при \\(s>1\\) и расходится при \\(s\\le1\\).",
            "examQuestion": 3,
            "q": [
              3
            ],
            "source": {
              "file": "Матанализ Ряды.pdf",
              "printedSlide": 91,
              "pdfPage": 5
            }
          }
        ]
      },
      {
        "id": "series-comparison",
        "title": "Второй и третий признаки сравнения",
        "items": [
          {
            "id": "sr-c-compare-second",
            "title": "Второй признак сравнения",
            "html": "<b>Теорема.</b> (<b>второй признак сравнения</b>) Пусть ряды \\(\\displaystyle\\sum_{n=1}^{\\infty}a_n\\) и \\(\\displaystyle\\sum_{n=1}^{\\infty}b_n\\) (\\(a_n\\ge0\\), \\(b_n>0\\)) такие, что \\(\\displaystyle\\exists\\lim_{n\\to\\infty}\\frac{a_n}{b_n}=K\\), \\(0\\le K\\le\\infty\\). Тогда:<br>1) при \\(K<\\infty\\) из сходимости \\(\\displaystyle\\sum_{n=1}^{\\infty}b_n\\) следует сходимость \\(\\displaystyle\\sum_{n=1}^{\\infty}a_n\\);<br>2) при \\(K>0\\) из расходимости \\(\\displaystyle\\sum_{n=1}^{\\infty}b_n\\) следует расходимость \\(\\displaystyle\\sum_{n=1}^{\\infty}a_n\\).",
            "examQuestion": 4,
            "q": [
              4
            ],
            "source": {
              "file": "Матанализ Ряды.pdf",
              "printedSlide": 91,
              "pdfPage": 5
            }
          },
          {
            "id": "sr-c-compare-third",
            "title": "Третий признак сравнения",
            "html": "<b>Теорема.</b> (<b>третий признак сравнения</b>)<br>Пусть ряды \\(\\displaystyle\\sum_{n=1}^{\\infty}a_n\\) и \\(\\displaystyle\\sum_{n=1}^{\\infty}b_n\\) (\\(a_n>0\\), \\(b_n>0\\)) такие, что, начиная с некоторого \\(N\\), при \\(n>N\\) выполнено \\(\\displaystyle\\frac{a_{n+1}}{a_n}\\le\\frac{b_{n+1}}{b_n}\\). Тогда:<br>1) из сходимости ряда \\(\\displaystyle\\sum_{n=1}^{\\infty}b_n\\) следует сходимость ряда \\(\\displaystyle\\sum_{n=1}^{\\infty}a_n\\);<br>2) из расходимости ряда \\(\\displaystyle\\sum_{n=1}^{\\infty}a_n\\) следует расходимость ряда \\(\\displaystyle\\sum_{n=1}^{\\infty}b_n\\).",
            "examQuestion": 4,
            "q": [
              4
            ],
            "source": {
              "file": "Матанализ Ряды.pdf",
              "printedSlide": 91,
              "pdfPage": 5
            }
          }
        ]
      },
      {
        "id": "series-ratio-root",
        "title": "Признаки Даламбера и Коши",
        "items": [
          {
            "id": "sr-c-ratio",
            "title": "Признак Даламбера",
            "html": "<b>Теорема.</b> (<b>признак Даламбера</b>) Пусть дан ряд \\(\\displaystyle\\sum_{n=1}^{\\infty}a_n\\), \\(a_n>0\\) и существует \\(\\displaystyle\\lim_{n\\to\\infty}\\frac{a_{n+1}}{a_n}=q\\), где \\(q\\) — некоторое число. Тогда ряд сходится при \\(q<1\\), а при \\(q>1\\) ряд расходится.",
            "examQuestion": 5,
            "q": [
              5
            ],
            "source": {
              "file": "Матанализ Ряды.pdf",
              "printedSlide": 92,
              "pdfPage": 6
            }
          },
          {
            "id": "sr-c-root",
            "title": "Признак Коши",
            "html": "<b>Теорема.</b> (<b>признак Коши</b>) Пусть дан ряд \\(\\displaystyle\\sum_{n=1}^{\\infty}a_n\\), \\(a_n\\ge0\\) и существует \\(\\displaystyle\\lim_{n\\to\\infty}\\sqrt[n]{a_n}=q\\), где \\(q\\) — некоторое число. Тогда ряд сходится при \\(q<1\\), а при \\(q>1\\) ряд расходится.",
            "examQuestion": 5,
            "q": [
              5
            ],
            "source": {
              "file": "Матанализ Ряды.pdf",
              "printedSlide": 92,
              "pdfPage": 6
            }
          }
        ]
      },
      {
        "id": "series-integral",
        "title": "Интегральный признак Коши",
        "items": [
          {
            "id": "sr-c-integral",
            "title": "Интегральный признак Коши",
            "html": "<b>Теорема.</b> (<b>интегральный признак Коши</b>) Пусть ряд \\(\\displaystyle\\sum_{n=1}^{\\infty}a_n\\) такой, что \\(a_n=f(n)\\), где функция \\(f(x)\\) непрерывна, положительна и монотонно убывает при \\(x\\ge1\\). Тогда ряд \\(\\displaystyle\\sum_{n=1}^{\\infty}a_n\\) сходится и расходится одновременно с несобственным интегралом \\(\\displaystyle\\int_{1}^{+\\infty}f(x)\\,dx\\).",
            "examQuestion": 6,
            "q": [
              6
            ],
            "source": {
              "file": "Матанализ Ряды.pdf",
              "printedSlide": 92,
              "pdfPage": 6
            }
          }
        ]
      },
      {
        "id": "series-absolute",
        "title": "Абсолютная и условная сходимость",
        "items": [
          {
            "id": "sr-c-absolute",
            "title": "Абсолютная и условная сходимость",
            "html": "<b>Определение.</b> Ряд \\(\\displaystyle\\sum_{n=1}^{\\infty}a_n\\) называется <b>абсолютно сходящимся</b>, если сходится ряд \\(\\displaystyle\\sum_{n=1}^{\\infty}|a_n|\\). Ряд \\(\\displaystyle\\sum_{n=1}^{\\infty}a_n\\) называется <b>условно сходящимся</b>, если он сходится, а ряд \\(\\displaystyle\\sum_{n=1}^{\\infty}|a_n|\\) расходится.",
            "examQuestion": 7,
            "q": [
              7
            ],
            "source": {
              "file": "Матанализ Ряды.pdf",
              "printedSlide": 93,
              "pdfPage": 7
            }
          },
          {
            "id": "sr-c-absolute-implies",
            "title": "Сходимость абсолютно сходящегося ряда",
            "html": "<b>Теорема.</b> Абсолютно сходящийся ряд сходится.",
            "examQuestion": 7,
            "q": [
              7
            ],
            "source": {
              "file": "Матанализ Ряды.pdf",
              "printedSlide": 93,
              "pdfPage": 7
            }
          },
          {
            "id": "sr-c-alternating",
            "title": "Знакочередующийся ряд",
            "html": "<b>Определение.</b> Ряд \\(\\displaystyle\\sum_{n=1}^{\\infty}a_n\\) называется <b>знакочередующимся</b>, если \\(a_n=(-1)^n b_n\\), где \\(b_n>0\\ \\forall n\\in\\mathbb N\\).",
            "examQuestion": 7,
            "q": [
              7
            ],
            "source": {
              "file": "Матанализ Ряды.pdf",
              "printedSlide": 93,
              "pdfPage": 7
            }
          },
          {
            "id": "sr-c-leibniz",
            "title": "Признак Лейбница",
            "html": "<b>Теорема.</b> (<b>признак Лейбница</b>)<br>Если для ряда \\(\\displaystyle\\sum_{n=1}^{\\infty}a_n\\), \\(a_n=(-1)^n b_n\\), \\(b_n>0\\) выполнено:<br>1) \\(b_{n+1}<b_n\\ \\forall n\\),<br>2) \\(\\displaystyle\\lim_{n\\to\\infty}b_n=0\\),<br>то ряд \\(\\displaystyle\\sum_{n=1}^{\\infty}a_n\\) сходится.",
            "examQuestion": 7,
            "q": [
              7
            ],
            "source": {
              "file": "Матанализ Ряды.pdf",
              "printedSlide": 93,
              "pdfPage": 7
            }
          }
        ]
      },
      {
        "id": "series-rearrangements",
        "title": "Перестановки и произведение рядов",
        "items": [
          {
            "id": "sr-c-riemann",
            "title": "Теорема Римана",
            "html": "<b>Теорема.</b> (<b>Римана</b>)<br>Если ряд \\(\\displaystyle\\sum_{n=1}^{\\infty}a_n\\) сходится условно, то \\(\\forall B\\in\\mathbb R\\) можно так переставить члены ряда, чтобы его сумма была равна \\(B\\).",
            "examQuestion": 8,
            "q": [
              8
            ],
            "source": {
              "file": "Матанализ Ряды.pdf",
              "printedSlide": 94,
              "pdfPage": 8
            }
          },
          {
            "id": "sr-c-order",
            "title": "Перестановка абсолютно сходящегося ряда",
            "html": "<b>Замечание.</b> Если ряд \\(\\displaystyle\\sum_{n=1}^{\\infty}a_n\\) сходится абсолютно, то его сумма не зависит от порядка суммирования его членов.",
            "examQuestion": 8,
            "q": [
              8
            ],
            "source": {
              "file": "Матанализ Ряды.pdf",
              "printedSlide": 94,
              "pdfPage": 8
            }
          },
          {
            "id": "sr-c-product",
            "title": "Произведение рядов",
            "html": "<b>Определение.</b> Ряд \\(\\displaystyle\\sum_{n=1}^{\\infty}a_n\\cdot\\sum_{n=1}^{\\infty}b_n\\), полученный путем суммирования всевозможных произведений \\(a_{i_k}b_{j_l}\\) членов рядов \\(\\displaystyle\\sum_{n=1}^{\\infty}a_n\\) и \\(\\displaystyle\\sum_{n=1}^{\\infty}b_n\\), называется <b>произведением рядов</b> \\(\\displaystyle\\sum_{n=1}^{\\infty}a_n\\) и \\(\\displaystyle\\sum_{n=1}^{\\infty}b_n\\). Порядок членов нового ряда определен неоднозначно:<br>\\[\\sum_{n=1}^{\\infty}a_n\\cdot\\sum_{n=1}^{\\infty}b_n=\\sum_{k,l=1}^{\\infty}a_{i_k}b_{j_l},\\] где \\(i_k\\) и \\(j_l\\) — некоторые последовательности, составленные из всех натуральных чисел без повторений.",
            "examQuestion": 8,
            "q": [
              8
            ],
            "source": {
              "file": "Матанализ Ряды.pdf",
              "printedSlide": 95,
              "pdfPage": 9
            }
          },
          {
            "id": "sr-c-cauchy-product",
            "title": "Теорема Коши о произведении",
            "html": "<b>Теорема.</b> (<b>Коши</b>)<br>Если оба ряда \\(\\displaystyle\\sum_{n=1}^{\\infty}a_n\\) и \\(\\displaystyle\\sum_{n=1}^{\\infty}b_n\\) сходятся абсолютно, то их произведение, составленное из произведений \\(a_{i_k}b_{j_l}\\), взятых в любом порядке, также сходится абсолютно и имеет своей суммой произведение сумм.",
            "examQuestion": 8,
            "q": [
              8
            ],
            "source": {
              "file": "Матанализ Ряды.pdf",
              "printedSlide": 95,
              "pdfPage": 9
            }
          }
        ]
      }
    ]
  };
}(window));
