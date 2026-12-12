import { SOLID_CATEGORIES, SOLID_FLASHCARDS, SOLID_CHECKLIST } from './solidGeometry'
import { SEQUENCE_CATEGORIES, SEQUENCE_FLASHCARDS, SEQUENCE_CHECKLIST } from './sequence'

export const ERROR_TAGS = [
  '概念混淆(系数vs二项式系数)',
  '忘减头尾项/边界漏算',
  '下标/第几项(+1/-1)出错',
  '符号/计算跳步出错',
  '没找准第一步切入点',
  '几何转化/建系犹豫',
  '球心定位/模型选错',
  '空间截面/轨迹画偏',
  '首项a1漏验/递推越界',
]

export const TOPICS = [
  {
    id: 'binomial',
    name: '二项式定理',
    badge: '选填必拿 · 8类全覆盖',
    description: '已收录你提供的全部真题样本，并补齐考法清单高频盲区（系数最大项、整除余数）。',
  },
  {
    id: 'solid',
    name: '立体几何',
    badge: '选填重难点 · 9类40题全覆',
    description: '已融合全部手写笔记、检测卷与精选模拟卷，提炼 9 大母题（含位置关系判定）、40 道典型真题脚手架与 20 张核心反射卡。',
  },
  {
    id: 'sequence',
    name: '数列',
    badge: '16类全覆盖 · 11大母题43题',
    description: '已融合手写笔记 16 大核心题型与你实测卷 26 道真题：补齐等差乘积基本量、正负界、等比单调有界、公共项剔除及压轴嵌套/同构。',
  },
  {
    id: 'vector',
    name: '平面向量',
    badge: '选填高频 · 6大母题骨架',
    description: '覆盖线性表示、数量积四大求法、建系硬解、等和线与最值范围，等你后续同步真题。',
  },
]

export const INITIAL_CATEGORIES = [
  // ==================== 二项式定理 ====================
  {
    id: 'bin-1',
    topicId: 'binomial',
    title: '1. 单二项式通项与概念辨析',
    triggerRule: '看到单一括号 $(A+B)^n$ 求特定项、常数项、第 $m$ 项或逆向求参 $n, a$。',
    coreMethod: '写通项 $T_{k+1}=C_n^k A^{n-k} B^k$ → 指数合并令其等于目标次数 → 解 $k$ 并检验 $0 \\le k \\le n$ 且 $k\\in\\mathbb{Z}$。',
    redLines: [
      '问“第 $m$ 项”时，代 $k = m - 1$，别直接代 $m$！',
      '问“二项式系数”只写 $C_n^k$；问“项的系数”必须带上数字和正负号！',
      '若 $C_n^{k_1} = C_n^{k_2}$（$k_1 \\neq k_2$），直接用性质 $n = k_1 + k_2$。',
    ],
    questions: [
      {
        id: 'q-bin-1-1',
        source: '你的样本 · 图1 题1',
        stem: '求 $(2x - \\frac{1}{x^2})^7$ 展开式中 $x^{-2}$ 项的系数。',
        firstStepQuiz: {
          prompt: '看到单二项式求指定项系数，第一步写通项时最容易写错哪里？',
          options: [
            '把 $-\\frac{1}{x^2}$ 写成 $+x^{-2}$，漏掉 $(-1)^k$',
            '把 $2x$ 的系数 $2$ 一起放到 $k$ 次方里',
            '直接令 $k=2$ 代入',
          ],
          correctIndex: 0,
          explain: '必须把负号包进第二项：$(-\\frac{1}{x^2})^k = (-1)^k x^{-2k}$，指数部分是 $7 - k - 2k = 7 - 3k$。',
        },
        steps: [
          '写通项：$T_{k+1} = C_7^k (2x)^{7-k} (-\\frac{1}{x^2})^k = C_7^k \\cdot 2^{7-k} \\cdot (-1)^k \\cdot x^{7-3k}$',
          '令目标指数 $7 - 3k = -2 \\Rightarrow 3k = 9 \\Rightarrow k = 3$（合法）',
          '代入算系数：$C_7^3 \\cdot 2^4 \\cdot (-1)^3 = 35 \\times 16 \\times (-1) = -560$',
        ],
        trap: '千万别漏掉 $(-1)^k$ 的符号，最后一步算完再瞄一眼正负号。',
        answer: '$-560$',
      },
      {
        id: 'q-bin-1-2',
        source: '你的样本 · 图1 29题',
        stem: '二项式 $(1 - 2x)^{10}$ 的展开式中，第 $5$ 项的二项式系数为 ______。',
        firstStepQuiz: {
          prompt: '审题抓关键词！这题问“第 5 项的二项式系数”，结果应包含 $(-2)^4$ 吗？',
          options: [
            '不包含！二项式系数只看组合数 $C_{10}^4$',
            '包含！必须算 $C_{10}^4 \\cdot (-2)^4$',
            '第 5 项对应 $k=5$，所以是 $C_{10}^5$',
          ],
          correctIndex: 0,
          explain: '“第 5 项”对应 $k = 5 - 1 = 4$；“二项式系数”专指 $C_n^k$，与里面的 $-2$ 无关！',
        },
        steps: [
          '第 $5$ 项对应 $k + 1 = 5 \\Rightarrow k = 4$',
          '题目问的是“二项式系数”，只取 $C_{10}^4$',
          '$C_{10}^4 = \\frac{10 \\times 9 \\times 8 \\times 7}{4 \\times 3 \\times 2 \\times 1} = 210$',
        ],
        trap: '两个连环坑：① 第 5 项是 $k=4$ 不是 $5$；② 二项式系数 $\\neq$ 系数。',
        answer: '$210$',
      },
      {
        id: 'q-bin-1-3',
        source: '你的样本 · 图1 底4',
        stem: '$(\\sqrt{x} - \\frac{2}{x})^{2025}$ 展开式中的常数项是第几项？',
        firstStepQuiz: {
          prompt: '算出 $k=675$ 后，最终答案填什么？',
          options: [
            '第 $676$ 项（因为通项是 $T_{k+1}$）',
            '第 $675$ 项',
            '需要再乘 $(-2)^{675}$',
          ],
          correctIndex: 0,
          explain: '通项公式是 $T_{k+1}$，所以 $k=675$ 对应的是第 $675+1=676$ 项。',
        },
        steps: [
          '指数部分：$x^{\\frac{2025-k}{2}} \\cdot x^{-k} = x^{\\frac{2025-3k}{2}}$',
          '令 $\\frac{2025-3k}{2} = 0 \\Rightarrow k = 675$',
          '对应项数为 $k + 1 = 676$',
        ],
        trap: '问“第几项”不是问“常数项的值”，别白算 $(-2)^{675}$，记得 $k+1$。',
        answer: '第 $676$ 项',
      },
      {
        id: 'q-bin-1-4',
        source: '你的样本 · 图2 13题(多选)',
        stem: '已知 $(x - \\frac{2}{x^2})^n$ 的展开式中第 $3$ 项与第 $8$ 项的二项式系数相等，则正确的有（  ）\nA. $n=9$  B. $n=11$  C. 常数项是 $672$  D. 所有项的系数和是 $-1$',
        firstStepQuiz: {
          prompt: '由“第 3 项与第 8 项二项式系数相等”立刻得出什么等式？',
          options: [
            '$C_n^2 = C_n^7 \\Rightarrow n = 2 + 7 = 9$',
            '$C_n^3 = C_n^8 \\Rightarrow n = 11$',
            '$C_n^2 (-2)^2 = C_n^7 (-2)^7$',
          ],
          correctIndex: 0,
          explain: '第 3 项 $k=2$，第 8 项 $k=7$，且是“二项式系数”相等，故 $C_n^2 = C_n^7 \\Rightarrow n=9$。',
        },
        steps: [
          '由 $C_n^2 = C_n^7$ 得 $n = 9$，A 对 B 错',
          '常数项：$x^{9-3k}=1 \\Rightarrow k=3$，系数为 $C_9^3(-2)^3 = 84 \\times (-8) = -672$（C 漏负号，错）',
          '所有项系数和：令 $x=1$，得 $(1-2)^9 = -1$（D 对）',
        ],
        trap: 'C 选项专坑忘带 $(-2)^3$ 负号的人！多选题务必算完正负号再排 C。',
        answer: 'AD',
      },
    ],
  },
  {
    id: 'bin-2',
    topicId: 'binomial',
    title: '2. 整除 / 有理项 / 整数系数项数',
    triggerRule: '看到“系数为整数的项数”、“有理项共有几项”、“无理项有几项”。',
    coreMethod: '写出通项后，重点盯住**带分数指数的底数（如 $x^{k/3}$ 或 $3^{k/3}$）**，列出分数指数为整数时 $k$ 的整除条件，在 $k\\in\\{0,1,\\dots,n\\}$ 中枚举个数。',
    redLines: [
      '不要漏掉 $k = 0$！$0$ 能被任何正整数整除！',
      '区分“有理项”（看 $x$ 的指数是整数）还是“系数为整数的项”（看常数根号的指数是整数）。',
    ],
    questions: [
      {
        id: 'q-bin-2-1',
        source: '你的样本 · 图1 题4',
        stem: '$(1 + \\sqrt[3]{3}x)^8$ 展开式中，系数为整数的项数为 ______。',
        firstStepQuiz: {
          prompt: '通项为 $C_8^k \\cdot 3^{\\frac{k}{3}} x^k$，要让系数为整数，$k$ 必须满足什么？',
          options: [
            '$k$ 是 $3$ 的倍数（别忘了 $k=0$）',
            '$k$ 是 $8$ 的因数',
            '$8-k$ 是 $3$ 的倍数',
          ],
          correctIndex: 0,
          explain: '$C_8^k$ 恒为整数，只需 $3^{k/3}$ 为整数，即 $3 \\mid k$，$k \\in \\{0, 3, 6\\}$ 共 3 项。',
        },
        steps: [
          '$T_{k+1} = C_8^k \\cdot (3^{1/3})^k x^k = C_8^k \\cdot 3^{k/3} x^k$',
          '$C_8^k$ 恒为整数，只需 $\\frac{k}{3} \\in \\mathbb{Z}$',
          '在 $k \\in \\{0,1,\\dots,8\\}$ 中，$k = 0, 3, 6$，共 $3$ 项',
        ],
        trap: '最常漏数 $k=0$，导致少算 1 项。',
        answer: '$3$',
      },
      {
        id: 'q-bin-2-2',
        source: '你的样本 · 图2 16题(中多选)',
        stem: '已知 $(2x + \\frac{1}{\\sqrt[3]{x}})^n$ 的展开式共有 $13$ 项，下列说法正确的有（  ）\nA. 所有奇数项的二项式系数和为 $2^{12}$\nB. 所有项的系数和为 $3^{12}$\nC. 二项式系数最大的项为第 $6$ 项或第 $7$ 项\nD. 有理项共 $5$ 项',
        firstStepQuiz: {
          prompt: '展开式共有 13 项，说明 $n$ 等于多少？奇数项二项式系数和是多少？',
          options: [
            '$n = 12$，奇数项二项式系数和为 $2^{11}$',
            '$n = 13$，奇数项二项式系数和为 $2^{12}$',
            '$n = 12$，奇数项二项式系数和为 $2^{12}$',
          ],
          correctIndex: 0,
          explain: '项数是 $n+1=13 \\Rightarrow n=12$；奇数项二项式系数和与偶数项相等，各占总和 $2^n$ 的一半，即 $2^{n-1}=2^{11}$。',
        },
        steps: [
          '由项数 $n+1=13 \\Rightarrow n=12$',
          'A：奇数项二项式系数和 $= 2^{12-1} = 2^{11}$（A 错）',
          'B：令 $x=1$ 得所有项系数和 $(2+1)^{12}=3^{12}$（B 对）',
          'C：$n=12$ 为偶数，二项式系数最大项只有中间 1 项即第 $7$ 项 $C_{12}^6$（C 错）',
          'D：$x^{12-k} \\cdot x^{-k/3} = x^{12 - \\frac{4}{3}k}$，要求 $3 \\mid k$，$k\\in\\{0,3,6,9,12\\}$ 共 $5$ 项（D 对）',
        ],
        trap: '一道题集齐三大概念坑：项数 $n+1$、奇数项和 $2^{n-1}$、偶数次幂最大项唯一！',
        answer: 'BD',
      },
    ],
  },
  {
    id: 'bin-3',
    topicId: 'binomial',
    title: '3. 两项乘积 / 多式累加拼凑',
    triggerRule: '看到 $(A+B)(C+D)^n$ 或 $(C+D)^n + (E+F)^m$ 求某项系数。',
    coreMethod: '把左边括号拆成几项，分别去找右边二项式通项里能**凑出目标次数**的那一项，算完再相加！',
    redLines: [
      '先看多项式下标顺序！小心像 $(x-1)^3+(x+1)^4 = x^4+a_1x^3+\\dots+a_4$ 这种**倒序标下标**的坑！',
      '凑不出目标次数时（比如要 $x^1$ 但右边通项全是偶次幂），该路贡献就是 $0$，别硬凑。',
    ],
    questions: [
      {
        id: 'q-bin-3-1',
        source: '你的样本 · 图1 底3',
        stem: '$(x + \\frac{1}{x})(1 - 2x)^4$ 展开式中 $x^2$ 的系数为 ______。',
        firstStepQuiz: {
          prompt: '左边拆成 $x$ 和 $\\frac{1}{x}$，右边 $(1-2x)^4$ 分别需要出哪两项来凑 $x^2$？',
          options: [
            '$x$ 配右边的 $x^1$ 项；$\\frac{1}{x}$ 配右边的 $x^3$ 项',
            '$x$ 配右边的 $x^2$ 项；$\\frac{1}{x}$ 配右边的 $x^2$ 项',
            '只需算 $x$ 配右边的 $x^1$ 项',
          ],
          correctIndex: 0,
          explain: '$x \\cdot x^1 = x^2$，$\\frac{1}{x} \\cdot x^3 = x^2$，两条路相加。',
        },
        steps: [
          '$(1-2x)^4$ 通项：$C_4^k (-2)^k x^k$',
          '① $x$ 配 $k=1$：$1 \\cdot C_4^1 (-2)^1 = -8$',
          '② $\\frac{1}{x}$ 配 $k=3$：$1 \\cdot C_4^3 (-2)^3 = 4 \\times (-8) = -32$',
          '相加：$-8 + (-32) = -40$',
        ],
        trap: '两路系数都要带符号算完再相加。',
        answer: '$-40$',
      },
      {
        id: 'q-bin-3-2',
        source: '你的样本 · 图2 33题',
        stem: '已知多项式 $(x - 1)^3 + (x + 1)^4 = x^4 + a_1 x^3 + a_2 x^2 + a_3 x + a_4$，则 $a_3 =$ ______。',
        firstStepQuiz: {
          prompt: '盯紧右侧展开式！$a_3$ 到底是 $x^3$ 的系数还是 $x^1$ 的系数？',
          options: [
            '$a_3$ 是 $x^1$ 的系数！（下标是倒着标的）',
            '$a_3$ 是 $x^3$ 的系数',
          ],
          correctIndex: 0,
          explain: '看右边：$x^4 + a_1x^3 + a_2x^2 + a_3x + a_4$，下标从高次往低次标，所以 $a_3$ 对应一次项 $x$！',
        },
        steps: [
          '确认目标：求 $x^1$ 项的系数',
          '$(x-1)^3$ 中 $x^1$ 系数：$C_3^2 (-1)^2 = 3$',
          '$(x+1)^4$ 中 $x^1$ 系数：$C_4^3 (1)^3 = 4$',
          '相加得 $a_3 = 3 + 4 = 7$',
        ],
        trap: '高考/模考极爱把下标倒着写来阴人，做题前先用手指点一下 $a_3$ 后面的 $x$ 次数！',
        answer: '$7$',
      },
      {
        id: 'q-bin-3-3',
        source: '你的样本 · 图2 16题(上右)',
        stem: '若 $(1 + ax)^5(1 + 2x)$ 的展开式中所有系数之和为 $-3$，则此展开式中不含下列哪一项（  ）\nA. $x$ 项  B. $x^2$ 项  C. $x^3$ 项  D. $x^6$ 项',
        firstStepQuiz: {
          prompt: '第一步由“所有系数之和为 $-3$”怎么求 $a$？',
          options: [
            '令 $x=1$，得 $(1+a)^5 \\cdot 3 = -3 \\Rightarrow a = -2$',
            '令 $x=0$，得 $a = -3$',
            '令 $x=-1$，得 $(1-a)^5(-1) = -3$',
          ],
          correctIndex: 0,
          explain: '所有系数和永远令 $x=1$！解得 $(1+a)^5 = -1 \\Rightarrow a = -2$。',
        },
        steps: [
          '令 $x=1$：$(1+a)^5(1+2) = -3 \\Rightarrow a = -2$',
          '原式为 $(1-2x)^5(1+2x) = (1-2x)^4(1-4x^2)$',
          '算 $x^3$ 系数：$(1-2x)^4$ 的 $x^3$ 配 $1$ 得 $C_4^3(-2)^3 = -32$；$(1-2x)^4$ 的 $x^1$ 配 $-4x^2$ 得 $C_4^1(-2)(-4) = +32$',
          '相加 $-32 + 32 = 0$，故不含 $x^3$ 项',
        ],
        trap: '先用赋值求参，再两项拆配；把 $(1-2x)(1+2x)$ 写成 $1-4x^2$ 可以大幅减少计算量。',
        answer: 'C',
      },
    ],
  },
  {
    id: 'bin-4',
    topicId: 'binomial',
    title: '4. 赋值法求系数和 & 缺项剥离',
    triggerRule: '看到 $a_0 + a_1 x + \\dots + a_n x^n$，求部分系数和、偶/奇项和、或正负交替和。',
    coreMethod: '三把钥匙：**$x=1$**（全加）、**$x=-1$**（正负交替）、**$x=0$**（单抓 $a_0$）；然后把**多余的头尾项**单独算出来减掉！',
    redLines: [
      '算偶次项和 $\\frac{f(1)+f(-1)}{2}$ 后，看清楚题目有没有包含 $a_0$！不含 $a_0$ 必须减去！',
      '算“$a_1+a_2+\\dots+a_{n-1}$”这种掐头去尾的，要同时减掉 $a_0$（令 $x=0$）和 $a_n$（直接看最高次项系数）！',
    ],
    questions: [
      {
        id: 'q-bin-4-1',
        source: '你的样本 · 图1 38题（高频压轴型）',
        stem: '已知多项式 $(2x^2 + 3x + 1)(x - 2)^5 = a_0 + a_1 x + a_2 x^2 + \\dots + a_7 x^7$，则 $a_7 - a_6 + a_5 - a_4 + a_3 - a_2 =$ ______。',
        firstStepQuiz: {
          prompt: '看到交替正负号 $a_7 - a_6 + a_5 - a_4 + a_3 - a_2$，先代哪个值？缺了哪两项？',
          options: [
            '先令 $x = -1$，发现式子里少了 $a_0$ 和 $a_1$',
            '先令 $x = 1$，再减 $a_0$',
            '直接展开 $(x-2)^5$ 硬算每一项',
          ],
          correctIndex: 0,
          explain: '令 $x=-1$ 得到 $a_0 - a_1 + a_2 - a_3 + a_4 - a_5 + a_6 - a_7 = 0$，移项后发现所求式恰好等于 $a_0 - a_1$！',
        },
        steps: [
          '令 $x = -1$：$(2 - 3 + 1)(-3)^5 = 0 \\Rightarrow a_0 - a_1 + (a_2 - a_3 + a_4 - a_5 + a_6 - a_7) = 0$',
          '所求式 $= a_7 - a_6 + a_5 - a_4 + a_3 - a_2 = a_0 - a_1$',
          '求 $a_0$（令 $x=0$）：$1 \\cdot (-2)^5 = -32$',
          '求 $a_1$（$x^1$ 系数）：$3x \\cdot (-2)^5 + 1 \\cdot C_5^1 (-2)^4 x = -96 + 80 = -16$',
          '故所求 $= -32 - (-16) = -16$',
        ],
        trap: '正负号千万别移反！写完 $a_0 - a_1 + \\dots = 0$ 后，把要求的那坨整体移到等号右边。',
        answer: '$-16$',
      },
      {
        id: 'q-bin-4-2',
        source: '你的样本 · 图2 21题',
        stem: '若 $(1 + x)(1 - 2x)^7 = a_0 + a_1 x + a_2 x^2 + \\dots + a_8 x^8$，则 $a_1 + a_2 + \\dots + a_7$ 的值为（  ）\nA. $-2$  B. $-3$  C. $125$  D. $-131$',
        firstStepQuiz: {
          prompt: '令 $x=1$ 算出总和 $-2$ 后，需要剥离掉哪两项？',
          options: [
            '减掉头 $a_0$ 和尾 $a_8$',
            '只减掉头 $a_0$',
            '不用减，直接选 $-2$',
          ],
          correctIndex: 0,
          explain: '题目只要 $a_1$ 到 $a_7$，所以必须算出 $a_0=1$ 和 $a_8 = 1 \\cdot (-2)^7 = -128$，再用 $-2 - 1 - (-128) = 125$。',
        },
        steps: [
          '令 $x=1$：$a_0 + a_1 + \\dots + a_8 = 2 \\times (-1)^7 = -2$',
          '令 $x=0$：$a_0 = 1 \\times 1^7 = 1$',
          '最高次项 $x^8$ 来自 $x \\cdot (-2x)^7$，故 $a_8 = -128$',
          '$a_1 + \\dots + a_7 = -2 - 1 - (-128) = 125$',
        ],
        trap: 'A 选项 $-2$ 就是给忘剥头尾的同学准备的；负负得正 $-(-128)=+128$ 也要稳住。',
        answer: 'C',
      },
    ],
  },
  {
    id: 'bin-5',
    topicId: 'binomial',
    title: '5. 三项展开 & 换元平移展开',
    triggerRule: '看到 $(A+B+C)^n$ 三项式，或者展开式底数是 $(x-1)$、$(x+2)$ 这种平移形式。',
    coreMethod: '① 三项式：两项打包成二项式，或直接用**分配组合思想**（从 $n$ 个括号里挑几个 $x^2$、几个 $x$、几个常数）；② 平移展开：令 $t = x - 1$ 换元，把原底数用 $t$ 表示。',
    redLines: [
      '三项式凑目标次数时，按“高次项取 $0$ 个、$1$ 个、$2$ 个……”分类枚举，绝不会漏！',
      '换元时别忘了把 $x = t + 1$ 代回原式化简后再用通项！',
    ],
    questions: [
      {
        id: 'q-bin-5-1',
        source: '你的样本 · 图1 32题',
        stem: '$(x^2 - 2x - 1)^5$ 的展开式中 $x^3$ 的系数为 ______。',
        firstStepQuiz: {
          prompt: '用“挑括号”思路凑 $x^3$，有几种凑法？',
          options: [
            '2 种：取 0 个 $x^2$ 配 3 个 $(-2x)$；或取 1 个 $x^2$ 配 1 个 $(-2x)$',
            '只有 1 种：取 1 个 $x^2$ 配 1 个 $(-2x)$',
            '3 种：还可以取 2 个 $x^2$',
          ],
          correctIndex: 0,
          explain: '要凑 $x^3$，只能 $0\\times 2 + 3\\times 1$ 或 $1\\times 2 + 1\\times 1$，其余括号全拿 $-1$。',
        },
        steps: [
          '情况①（$0$ 个 $x^2$，$3$ 个 $-2x$，$2$ 个 $-1$）：$C_5^3 (-2)^3 (-1)^2 = 10 \\times (-8) \\times 1 = -80$',
          '情况②（$1$ 个 $x^2$，$1$ 个 $-2x$，$3$ 个 $-1$）：$C_5^1 C_4^1 (1) (-2) (-1)^3 = 5 \\times 4 \\times (-2) \\times (-1) = +40$',
          '合计：$-80 + 40 = -40$',
        ],
        trap: '用“从 5 个括号里选”来算三项式，比套两层通项公式快一倍且不易算错符号！',
        answer: '$-40$',
      },
      {
        id: 'q-bin-5-2',
        source: '你的样本 · 图1 题5',
        stem: '已知 $(2x - 1)^5 = a_0 + a_1(x - 1) + a_2(x - 1)^2 + \\dots + a_5(x - 1)^5$，求 $a_1$。',
        firstStepQuiz: {
          prompt: '右边的展开式是关于 $(x-1)$ 的幂，第一步最稳的做法是？',
          options: [
            '令 $t = x - 1$，把 $2x - 1$ 改写成 $2t + 1$',
            '把左边直接展开再配凑',
            '令 $x = 1$ 直接求',
          ],
          correctIndex: 0,
          explain: '令 $t = x - 1$ 则 $x = t + 1$，左边变成 $(2t + 1)^5$，$a_1$ 就是 $t^1$ 的系数！',
        },
        steps: [
          '换元令 $t = x - 1$，则 $x = t + 1$',
          '左边 $2x - 1 = 2(t + 1) - 1 = 2t + 1$',
          '$(2t + 1)^5$ 中 $t^1$ 的系数：$C_5^1 \\cdot 2^1 \\cdot 1^4 = 10$',
        ],
        trap: '记住“向右看齐”：右边是什么括号，就把左边配成什么括号。',
        answer: '$10$',
      },
    ],
  },
  {
    id: 'bin-6',
    topicId: 'binomial',
    title: '6. 跨模块综合与不等式联动',
    triggerRule: '二项式求完系数后，结合基本不等式求最值，或给出前两项系数联立求 $(n, p)$。',
    coreMethod: '先用二项式通项把系数关系式写出来（如 $ab=1$ 或 $b_1, b_2$ 方程组），再直接切回常规代数求最值或消元解方程。',
    redLines: [
      '求 $a^2+b^2$ 最小值时，只需要 $ab=1$，不一定非要算出 $a, b$ 各自是多少！',
    ],
    questions: [
      {
        id: 'q-bin-6-1',
        source: '你的样本 · 图2 32题',
        stem: '若 $(ax^2 + \\frac{b}{x})^6$ 的展开式中 $x^3$ 项的系数为 $20$，则 $a^2 + b^2$ 的最小值为 ______。',
        firstStepQuiz: {
          prompt: '由 $x^3$ 系数为 $20$，能得到关于 $a, b$ 的什么等式？',
          options: [
            '$20 a^3 b^3 = 20 \\Rightarrow ab = 1$',
            '$C_6^3 a^3 b^3 = 20 \\Rightarrow a + b = 1$',
            '必须先分别解出 $a$ 和 $b$',
          ],
          correctIndex: 0,
          explain: '通项 $x^{12-3k}=x^3 \\Rightarrow k=3$，系数 $C_6^3 a^3 b^3 = 20a^3b^3 = 20 \\Rightarrow ab=1$，再用 $a^2+b^2 \\ge 2|ab|=2$！',
        },
        steps: [
          '$T_{k+1} = C_6^k a^{6-k} b^k x^{12-3k}$，令 $12-3k=3 \\Rightarrow k=3$',
          '$C_6^3 a^3 b^3 = 20 \\Rightarrow 20 a^3 b^3 = 20 \\Rightarrow ab = 1$',
          '由基本不等式 $a^2 + b^2 \\ge 2|ab| = 2$（当 $a=b=\\pm 1$ 取等）',
        ],
        trap: '别卡在“两个未知数只有一个方程”，目标式 $a^2+b^2$ 只需用到 $ab=1$。',
        answer: '$2$',
      },
      {
        id: 'q-bin-6-2',
        source: '你的样本 · 图2 14题',
        stem: '已知 $(1 - px)^n = b_0 + b_1 x + b_2 x^2 + \\dots + b_n x^n$，若 $b_1 = -3$，$b_2 = 4$，则 $p =$（  ）\nA. $1$  B. $\\frac{1}{2}$  C. $\\frac{1}{3}$  D. $\\frac{1}{4}$',
        firstStepQuiz: {
          prompt: '写出 $b_1$ 和 $b_2$ 后，怎么最快消去 $n$ 求 $p$？',
          options: [
            '用 $np = 3$ 整体代入 $\\frac{n(n-1)}{2}p^2 = \\frac{(np)^2 - np^2}{2} = 4$',
            '先猜 $n=6, 9, 12$ 一个个试',
          ],
          correctIndex: 0,
          explain: '把 $n(n-1)p^2$ 展开成 $(np)^2 - n p^2 = (np)^2 - (np)p$，直接把 $np=3$ 代进去秒出 $9 - 3p = 8$！',
        },
        steps: [
          '$b_1 = -C_n^1 p = -np = -3 \\Rightarrow np = 3$',
          '$b_2 = C_n^2 p^2 = \\frac{n(n-1)}{2}p^2 = 4 \\Rightarrow (np)^2 - (np)p = 8$',
          '代入 $np=3$：$9 - 3p = 8 \\Rightarrow p = \\frac{1}{3}$',
        ],
        trap: '记住整体代换 $(np)^2 - (np)p$，10 秒出答案。',
        answer: 'C',
      },
    ],
  },
  {
    id: 'bin-7',
    topicId: 'binomial',
    isGapFill: true,
    title: '7.【高频补漏】系数最大项 vs 二项式系数最大项',
    triggerRule: '题干出现“展开式中系数最大的项”、“二项式系数最大的项”。',
    coreMethod: '① **二项式系数最大**：直接看 $n$ 奇偶（$n$ 偶取中间 1 项 $k=n/2$；$n$ 奇取中间 2 项）。\n② **项的系数最大**：设第 $k+1$ 项系数为 $c_k$，列不等式组 $\\begin{cases} |c_k| \\ge |c_{k-1}| \\\\ |c_k| \\ge |c_{k+1}| \\end{cases}$（若含负号需比较相邻正项！）。',
    redLines: [
      '只要有系数不为 $1$（如 $(1+2x)^n$），“系数最大项”绝对不是中间项！必须列不等式组！',
      '若第二项带负号（如 $(1-2x)^7$），求“系数最大项”必须保证该项本身为正（$k$ 为偶数），不能只比绝对值！',
    ],
    questions: [
      {
        id: 'q-bin-7-1',
        source: '高频补漏 · 高频选填',
        stem: '在 $(1 + 2x)^7$ 的展开式中，系数最大的项是第几项？',
        firstStepQuiz: {
          prompt: '求 $(1+2x)^7$ 的“系数最大项”，能直接说中间第 4、5 项吗？',
          options: [
            '不能！因为有 $2^k$ 权重，必须列 $\\frac{c_k}{c_{k-1}} \\ge 1$ 和 $\\frac{c_k}{c_{k+1}} \\ge 1$',
            '可以，因为 $n=7$ 中间项就是第 4、5 项',
          ],
          correctIndex: 0,
          explain: '那是“二项式系数最大项”！求“系数最大项”必须把 $2^k$ 带进去列比值不等式组。',
        },
        steps: [
          '设第 $k+1$ 项系数 $c_k = C_7^k \\cdot 2^k$',
          '由 $c_k \\ge c_{k-1} \\Rightarrow \\frac{C_7^k 2^k}{C_7^{k-1} 2^{k-1}} = \\frac{2(8-k)}{k} \\ge 1 \\Rightarrow k \\le \\frac{16}{3} = 5.33$',
          '由 $c_k \\ge c_{k+1} \\Rightarrow \\frac{C_7^k 2^k}{C_7^{k+1} 2^{k+1}} = \\frac{k+1}{2(7-k)} \\ge 1 \\Rightarrow k \\ge \\frac{13}{3} = 4.33$',
          '得 $k = 5$，故系数最大项为第 $5+1=6$ 项！',
        ],
        trap: '记住化简技巧：$\\frac{C_n^k}{C_n^{k-1}} = \\frac{n-k+1}{k}$，背下来列不等式组只要 20 秒。',
        answer: '第 $6$ 项（$C_7^5 \\cdot 2^5 x^5 = 672x^5$）',
      },
    ],
  },
  {
    id: 'bin-8',
    topicId: 'binomial',
    isGapFill: true,
    title: '8.【高频补漏】整除、余数与近似估算',
    triggerRule: '看到大数次方求余数（如 $91^{92}$ 除以 $100$ 的余数）或问“$A^n$ 被 $B$ 整除”。',
    coreMethod: '把底数拆成**“$B$ 的倍数 $\\pm 1$”（或 $\\pm$ 小整数）**，展开后前面含 $B$ 的项全被整除，只算最后 $1\\sim 2$ 项！',
    redLines: [
      '余数必须是 $[0, B-1]$ 之间的非负整数！若最后一项算出来是负数（比如 $-9$），必须加一次除数 $B$ 转正！',
    ],
    questions: [
      {
        id: 'q-bin-8-1',
        source: '高频补漏 · 经典余数题',
        stem: '$91^{92}$ 除以 $100$ 的余数是 ______。',
        firstStepQuiz: {
          prompt: '要把 $91$ 拆成与 $100$（或 $10$）相关的二项式，怎么拆最省事？',
          options: [
            '拆成 $(90 + 1)^{92}$（因为 $90^2 = 8100$ 已经能被 $100$ 整除！）',
            '拆成 $(100 - 9)^{92}$，然后最后一项是 $(-9)^{92}$',
          ],
          correctIndex: 0,
          explain: '拆成 $(100-9)^{92}$ 会留下 $(-9)^{92}$ 算不动；拆成 $(90+1)^{92}$，除了最后两项，前面都有 $90^2$ 必被 $100$ 整除！',
        },
        steps: [
          '$91^{92} = (90 + 1)^{92} = C_{92}^0 90^{92} + \\dots + C_{92}^{90} 90^2 + C_{92}^{91} 90^1 + 1$',
          '前面所有含 $90^2$ 的项都是 $100$ 的倍数，整除余 $0$',
          '只看最后两项：$92 \\times 90 + 1 = 8281$',
          '$8281$ 除以 $100$ 的余数为 $81$',
        ],
        trap: '拆成 $(10k \\pm 1)^n$ 是通杀技；如果是 $(100-1)^{92}$ 这种，最后余 $+1$ 也很快，但底数个位是 $1$ 或 $9$ 时优先凑 $\\pm 1$！',
        answer: '$81$',
      },
    ],
  },

  // ==================== 平面向量 ====================
  {
    id: 'vec-1',
    topicId: 'vector',
    title: '1. 线性表示与基底法（三点共线）',
    triggerRule: '图形中给中点、三等分点、重心，或用 $\\vec{a}, \\vec{b}$ 表示 $\\vec{AP}$。',
    coreMethod: '选定一对不共线向量作基底 → 沿三角形/平行四边形走回路；若 $P, A, B$ 三点共线且 $\\vec{OP} = \\lambda\\vec{OA} + \\mu\\vec{OB}$，直接用 **$\\lambda + \\mu = 1$**。',
    redLines: [
      '用 $\\lambda + \\mu = 1$ 时，起点 $O$ 必须统一！如果不是同一个起点，先用减法拆回同一起点。',
    ],
    questions: [
      {
        id: 'q-vec-1-1',
        source: '平面向量母题 · 基底与共线',
        stem: '在 $\\triangle ABC$ 中，$D$ 为 $BC$ 边上一点，且 $\\vec{BD} = 2\\vec{DC}$，若 $\\vec{AD} = \\lambda\\vec{AB} + \\mu\\vec{AC}$，则 $\\lambda - \\mu =$ ______。',
        firstStepQuiz: {
          prompt: '看到 $\\vec{BD}=2\\vec{DC}$，最快写出 $\\vec{AD}$ 的方式是？',
          options: [
            '定比分点权重交叉法：$\\vec{AD} = \\frac{1}{3}\\vec{AB} + \\frac{2}{3}\\vec{AC}$',
            '先建立平面直角坐标系硬算',
          ],
          correctIndex: 0,
          explain: '$D$ 靠近 $C$，所以 $\\vec{AC}$ 占权重 $\\frac{2}{3}$，$\\vec{AB}$ 占权重 $\\frac{1}{3}$（交叉记忆）。',
        },
        steps: [
          '$\\vec{AD} = \\vec{AB} + \\vec{BD} = \\vec{AB} + \\frac{2}{3}(\\vec{AC} - \\vec{AB}) = \\frac{1}{3}\\vec{AB} + \\frac{2}{3}\\vec{AC}$',
          '得 $\\lambda = \\frac{1}{3}, \\mu = \\frac{2}{3}$',
          '$\\lambda - \\mu = -\\frac{1}{3}$',
        ],
        trap: '权重千万别写反！离谁近，谁的系数就大。',
        answer: '$-\\frac{1}{3}$',
      },
    ],
  },
  {
    id: 'vec-2',
    topicId: 'vector',
    title: '2. 数量积四大求法（定义/投影/坐标/极化）',
    triggerRule: '求 $\\vec{a}\\cdot\\vec{b}$ 或 $\\vec{PA}\\cdot\\vec{PB}$。',
    coreMethod: '① 有模长夹角用定义；② 有垂直/等腰用**投影**；③ 矩形/直角直接**建系**；④ 见 $\\vec{PA}\\cdot\\vec{PB}$ 且知中点 $M$，秒用**极化恒等式 $\\vec{PA}\\cdot\\vec{PB} = |\\vec{PM}|^2 - |\\vec{MA}|^2$**。',
    redLines: [
      '求夹角余弦时注意向量起点是否共点！$\\vec{AB}$ 与 $\\vec{BC}$ 的夹角是三角形内角 $B$ 的**补角**！',
    ],
    questions: [
      {
        id: 'q-vec-2-1',
        source: '平面向量母题 · 极化恒等式',
        stem: '已知边长为 $2$ 的等边 $\\triangle ABC$，点 $P$ 在以 $BC$ 为直径的半圆上（不含端点）运动，求 $\\vec{PB}\\cdot\\vec{PC}$ 的值。',
        firstStepQuiz: {
          prompt: '看到 $\\vec{PB}\\cdot\\vec{PC}$ 且 $P$ 在以 $BC$ 为直径的圆上，一眼秒杀用什么？',
          options: [
            '直径所对圆周角为直角 $\\Rightarrow \\vec{PB}\\perp\\vec{PC} \\Rightarrow$ 数量积为 $0$',
            '建系设 $P(\\cos\\theta, \\sin\\theta)$ 慢慢算',
          ],
          correctIndex: 0,
          explain: '即使不用直径直角，用极化恒等式 $|PM|^2 - |MB|^2 = 1^2 - 1^2 = 0$ 也是一秒出！',
        },
        steps: [
          '取 $BC$ 中点 $M$，因为 $BC=2$，半圆半径为 $1$，故 $|PM| = |MB| = 1$',
          '由极化恒等式 $\\vec{PB}\\cdot\\vec{PC} = |PM|^2 - |MB|^2 = 1 - 1 = 0$',
        ],
        trap: '选填题见到共起点的数量积 $\\vec{PA}\\cdot\\vec{PB}$，优先想“取中点用极化恒等式”。',
        answer: '$0$',
      },
    ],
  },
  {
    id: 'vec-3',
    topicId: 'vector',
    title: '3. 模长、夹角与垂直平行参数',
    triggerRule: '给 $|\\vec{a}|, |\\vec{b}|$ 和某组合模长，求 $\\vec{a}\\cdot\\vec{b}$ 或夹角 $\\theta$；或给 $\\vec{a}\\perp\\vec{b}$、$\\vec{a}\\parallel\\vec{b}$ 求参数。',
    coreMethod: '见到模长加减（如 $|\\vec{a}+2\\vec{b}|$），**两边平方**展开出 $\\vec{a}\\cdot\\vec{b}$；坐标下 $\\vec{a}\\perp\\vec{b} \\Leftrightarrow x_1x_2+y_1y_2=0$，$\\vec{a}\\parallel\\vec{b} \\Leftrightarrow x_1y_2 - x_2y_1 = 0$。',
    redLines: [
      '若题目说“夹角为锐角”，除了 $\\vec{a}\\cdot\\vec{b} > 0$，**必须排除同向共线**（$\\theta=0$）！',
    ],
    questions: [
      {
        id: 'q-vec-3-1',
        source: '平面向量母题 · 平方转化',
        stem: '已知 $|\\vec{a}|=1$，$|\\vec{b}|=2$，$|\\vec{a}-\\vec{b}|=\\sqrt{7}$，则 $\\vec{a}$ 与 $\\vec{b}$ 的夹角为 ______。',
        firstStepQuiz: {
          prompt: '已知三个模长求夹角，标准第一动作是？',
          options: [
            '把 $|\\vec{a}-\\vec{b}|=\\sqrt{7}$ 两边平方',
            '先猜夹角为 $60^\\circ$ 验证',
          ],
          correctIndex: 0,
          explain: '平方得 $|\\vec{a}|^2 - 2\\vec{a}\\cdot\\vec{b} + |\\vec{b}|^2 = 7 \\Rightarrow 1 - 2\\vec{a}\\cdot\\vec{b} + 4 = 7 \\Rightarrow \\vec{a}\\cdot\\vec{b} = -1$。',
        },
        steps: [
          '平方：$|\\vec{a}-\\vec{b}|^2 = 1 - 2\\vec{a}\\cdot\\vec{b} + 4 = 7 \\Rightarrow \\vec{a}\\cdot\\vec{b} = -1$',
          '$\\cos\\theta = \\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{a}||\\vec{b}|} = \\frac{-1}{1 \\times 2} = -\\frac{1}{2}$',
          '又 $\\theta \\in [0, \\pi]$，故 $\\theta = \\frac{2\\pi}{3}$（$120^\\circ$）',
        ],
        trap: '注意向量夹角范围是 $[0, \\pi]$，别漏了负号对应的钝角。',
        answer: '$\\frac{2\\pi}{3}$',
      },
    ],
  },
  {
    id: 'vec-4',
    topicId: 'vector',
    title: '4. 建系大法（几何转坐标硬解）',
    triggerRule: '正方形、矩形、直角梯形、等腰/直角三角形，且几何关系绕来绕去不想动脑。',
    coreMethod: '以直角顶点为原点建系，写出各点坐标，所有向量问题直接降维成初中代数计算。',
    redLines: [
      '建系后千万别把终点减起点算反：$\\vec{AB} = B - A$！',
    ],
    questions: [],
  },
  {
    id: 'vec-5',
    topicId: 'vector',
    title: '5. 等和线与三角形“四心”秒杀',
    triggerRule: '出现 $\\vec{OP} = x\\vec{OA} + y\\vec{OB}$，求 $x+y$ 或 $2x+y$ 的最值/范围；或给重心/垂心/外心/内心向量等式。',
    coreMethod: '① **等和线**：连接 $AB$ 为 $x+y=1$ 基准线，平行移动看截距比；若求 $2x+y$，改写为 $(2x)(\\frac{1}{2}\\vec{OA}) + y\\vec{OB}$ 换基准点。\n② **四心**：重心 $\\vec{PA}+\\vec{PB}+\\vec{PC}=\\vec{0}$；垂心 $\\vec{PA}\\cdot\\vec{PB}=\\vec{PB}\\cdot\\vec{PC}$。',
    redLines: [
      '换系数凑等和线时，向量要缩成原来的倒数倍，别把倍数乘反！',
    ],
    questions: [],
  },
  {
    id: 'vec-6',
    topicId: 'vector',
    title: '6. 向量最值与范围（几何轨迹 vs 代数）',
    triggerRule: '动点在圆/线段上运动，求向量模长或数量积的最大/最小值。',
    coreMethod: '① 见 $|\\vec{a}-\\vec{b}|=r$ 立刻翻译成**圆（轨迹法）**，用圆心距 $\\pm r$；\n② 线段上动点设为参数 $t \\in [0, 1]$，写成二次函数求最值。',
    redLines: [
      '二次函数求最值一定要检查对称轴是否在 $t\\in[0,1]$ 内！',
    ],
    questions: [],
  },
  ...SOLID_CATEGORIES,
  ...SEQUENCE_CATEGORIES,
]

export const INITIAL_FLASHCARDS = [
  {
    id: 'fc-bin-1',
    topicId: 'binomial',
    categoryId: 'bin-1',
    front: '看到 $(1-2x)^{10}$ 问“第 5 项的**二项式系数**”，答案要带 $(-2)^4$ 吗？$k$ 取几？',
    action: '$k = 5 - 1 = 4$；**只写 $C_{10}^4 = 210$**，绝对不带 $(-2)^4$！',
    trap: '二项式系数 $\\equiv C_n^k$；只有问“项的系数”时才乘常数和符号。',
  },
  {
    id: 'fc-bin-2',
    topicId: 'binomial',
    categoryId: 'bin-2',
    front: '求 $(1+\\sqrt[3]{3}x)^8$ 系数为整数的项数，列出 $3 \\mid k$ 后，最容易漏掉哪一个 $k$？',
    action: '别漏掉 **$k = 0$**！$k \\in \\{0, 3, 6\\}$ 共 $3$ 项。',
    trap: '$0$ 是任何正整数的倍数，$C_n^0 \\cdot 3^0 = 1$ 是合法的整数项。',
  },
  {
    id: 'fc-bin-3',
    topicId: 'binomial',
    categoryId: 'bin-2',
    front: '若 $(2x + \\frac{1}{\\sqrt[3]{x}})^n$ 展开式共有 $13$ 项，那么 $n=?$，奇数项二项式系数和 $=?$，二项式系数最大是第几项？',
    action: '$n = 12$；奇数项二项式系数和 $= 2^{n-1} = 2^{11}$；第 $7$ 项（$C_{12}^6$）唯一最大。',
    trap: '项数是 $n+1$；奇偶项各占总和 $2^n$ 的一半，即 $2^{n-1}$！',
  },
  {
    id: 'fc-bin-4',
    topicId: 'binomial',
    categoryId: 'bin-3',
    front: '看到 $(x-1)^3+(x+1)^4 = x^4 + a_1 x^3 + a_2 x^2 + a_3 x + a_4$ 求 $a_3$，第一眼先查什么？',
    action: '先查 **$x$ 的次数与下标顺序**！这里下标倒着标，$a_3$ 是 **$x^1$** 的系数！',
    trap: '不要惯性以为 $a_3$ 就是 $x^3$ 的系数！',
  },
  {
    id: 'fc-bin-5',
    topicId: 'binomial',
    categoryId: 'bin-4',
    front: '看到 $(2x^2+3x+1)(x-2)^5 = a_0 + \\dots + a_7x^7$ 求 $a_7 - a_6 + a_5 - a_4 + a_3 - a_2$，怎么 3 秒破局？',
    action: '令 **$x = -1$** 得 $a_0 - a_1 + a_2 - a_3 + a_4 - a_5 + a_6 - a_7 = 0$，移项得所求 $= a_0 - a_1$！',
    trap: '注意正负交替方向，移项时把所求整体移过去，别漏算 $a_0$ 和 $a_1$。',
  },
  {
    id: 'fc-bin-6',
    topicId: 'binomial',
    categoryId: 'bin-4',
    front: '求 $a_1 + a_2 + \\dots + a_{n-1}$（掐头去尾）或 $a_2 + a_4 + a_6$，赋值后必须做什么？',
    action: '算出总和后，**单独算出 $a_0$（令 $x=0$）和 $a_n$（看最高次项）并减掉**！',
    trap: '选项里几乎必有一个“忘减 $a_0$”的干扰项！',
  },
  {
    id: 'fc-bin-7',
    topicId: 'binomial',
    categoryId: 'bin-5',
    front: '看到 $(2x-1)^5 = a_0 + a_1(x-1) + \\dots + a_5(x-1)^5$ 求 $a_1$，怎么最快？',
    action: '换元令 **$t = x - 1$**，把 $2x-1$ 写成 $2t+1$，直接找 $(2t+1)^5$ 中 $t^1$ 系数！',
    trap: '记住“向右括号看齐”，不要硬展开。',
  },
  {
    id: 'fc-bin-8',
    topicId: 'binomial',
    categoryId: 'bin-7',
    front: '【补漏】$(1+2x)^7$ 求“系数最大项”和“二项式系数最大项”写法有什么不同？',
    action: '二项式系数最大看中间项；**系数最大必须列比值不等式组** $\\begin{cases} c_k \\ge c_{k-1} \\\\ c_k \\ge c_{k+1} \\end{cases}$！',
    trap: '记住公式 $\\frac{C_n^k}{C_n^{k-1}} = \\frac{n-k+1}{k}$，可省一半时间。',
  },
  {
    id: 'fc-bin-9',
    topicId: 'binomial',
    categoryId: 'bin-8',
    front: '【补漏】求 $91^{92}$ 除以 $100$ 的余数，底数怎么拆？',
    action: '拆成 **$(90 + 1)^{92}$**，前面含 $90^2$ 的项全被 $100$ 整除，只算最后两项 $C_{92}^{91}\\cdot 90 + 1$！',
    trap: '若最后算出负余数（如 $-9$），必须加除数 $100$ 变成正余数 $91$。',
  },
  {
    id: 'fc-vec-1',
    topicId: 'vector',
    categoryId: 'vec-2',
    front: '在平面向量选填里见到共起点的数量积 $\\vec{PA}\\cdot\\vec{PB}$，且知道 $AB$ 中点 $M$，用什么公式秒杀？',
    action: '**极化恒等式**：$\\vec{PA}\\cdot\\vec{PB} = |\\vec{PM}|^2 - |\\vec{MA}|^2$',
    trap: '必须是**同起点 $P$** 的两个向量；如方向相反先加负号转成同起点。',
  },
  {
    id: 'fc-vec-2',
    topicId: 'vector',
    categoryId: 'vec-3',
    front: '已知 $|\\vec{a}|, |\\vec{b}|$ 和 $|\\vec{a}-\\vec{b}|$ 求夹角，第一步动作是什么？',
    action: '把 $|\\vec{a}-\\vec{b}|$ **两边平方**，展开求出 $\\vec{a}\\cdot\\vec{b}$，再代 $\\cos\\theta$！',
    trap: '向量夹角范围 $[0, \\pi]$；题干说“锐角”时，还必须排除同向共线！',
  },
  ...SOLID_FLASHCARDS,
  ...SEQUENCE_FLASHCARDS,
]

export const INITIAL_TEACHER_CHECKLIST = [
  { id: 'chk-bin-1', topicId: 'binomial', name: '单二项式通项求特定项/常数项', defaultStatus: 'mastered', note: '已通过图1、图2多题验证' },
  { id: 'chk-bin-2', topicId: 'binomial', name: '“二项式系数”与“项的系数”概念辨析', defaultStatus: 'blindspot', note: '图1-29题、图2-13多选高频坑' },
  { id: 'chk-bin-3', topicId: 'binomial', name: '整除/有理项/整数系数项数（含 $k=0$）', defaultStatus: 'mastered', note: '注意 $k=0$ 不要漏数' },
  { id: 'chk-bin-4', topicId: 'binomial', name: '两项乘积配凑 & 多式累加（含倒序下标）', defaultStatus: 'blindspot', note: '图2-33题倒序下标需特别警惕' },
  { id: 'chk-bin-5', topicId: 'binomial', name: '赋值法求系数和 & 交替缺项剥离', defaultStatus: 'blindspot', note: '图1-38题需要剥离 $a_0, a_1$' },
  { id: 'chk-bin-6', topicId: 'binomial', name: '三项展开 & 换元平移展开', defaultStatus: 'mastered', note: '图1-32题、图1-题5已覆盖' },
  { id: 'chk-bin-7', topicId: 'binomial', name: '系数最大项 vs 二项式系数最大项', defaultStatus: 'todo', note: '已为你补齐母题与抽认卡，待巩固' },
  { id: 'chk-bin-8', topicId: 'binomial', name: '整除、余数与近似估算', defaultStatus: 'todo', note: '已为你补齐母题与抽认卡，待巩固' },

  { id: 'chk-vec-1', topicId: 'vector', name: '线性表示、基底法与三点共线定理', defaultStatus: 'todo', note: '等你同步平面向量卷子题' },
  { id: 'chk-vec-2', topicId: 'vector', name: '数量积四大求法（含极化恒等式）', defaultStatus: 'todo', note: '等你同步平面向量卷子题' },
  { id: 'chk-vec-3', topicId: 'vector', name: '模长平方转化与夹角锐/钝角坑', defaultStatus: 'todo', note: '等你同步平面向量卷子题' },
  { id: 'chk-vec-4', topicId: 'vector', name: '建系大法（规则图形硬解）', defaultStatus: 'todo', note: '等你同步平面向量卷子题' },
  { id: 'chk-vec-5', topicId: 'vector', name: '等和线与三角形四心结论', defaultStatus: 'todo', note: '等你同步平面向量卷子题' },
  { id: 'chk-vec-6', topicId: 'vector', name: '向量最值与范围（几何圆轨迹/函数）', defaultStatus: 'todo', note: '等你同步平面向量卷子题' },
  ...SOLID_CHECKLIST,
  ...SEQUENCE_CHECKLIST,
]
