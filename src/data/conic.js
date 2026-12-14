// 圆锥曲线选填模块完整数据集
// 覆盖：三大定义与第三定义延伸、椭圆/双曲线焦点弦秒杀公式、焦点三角形面积与双曲线内心定值、
//       抛物线焦点弦六大结论与 x1x2=m^2 防坑、焦点三角形求离心率通法、双曲线 c-b-a 特征三角形、
//       代点法求离心率、中点弦点差法与抛物线中点斜率、两线段和差最值、复杂几何构型与中线定理、
//       两曲线上点距离最值全总结、抛物线焦点弦相切圆与阿基米德三角形性质

export const CONIC_CATEGORIES = [
  {
    id: 'conic-1',
    topicId: 'conic',
    title: '1. 圆锥曲线三大定义与第三定义延伸斜率积',
    triggerRule: '选填题中出现双曲线/椭圆关于原点对称的两点与动点连线斜率之积、焦点与准线距离比，或需优先用几何意义求离心率与斜率范围。',
    coreMethod:
      '① **做选填优先几何意义，三大定义刻入骨髓**：\n' +
      '  • **第一定义**：椭圆 $|PF_1| + |PF_2| = 2a$；双曲线 $||PF_1| - |PF_2|| = 2a$。\n' +
      '  • **第二定义**：$\\frac{|PF|}{|PP\'|} = e$（左焦点配左准线 $x = -\\frac{a^2}{c}$，右焦点配右准线 $x = \\frac{a^2}{c}$，抛物线 $e = 1$）；由此立得**坐标焦半径公式** $|PF| = a \\pm ex_0$。\n' +
      '  • **第三定义及延伸**：若 $A, B$ 为椭圆/双曲线上**关于原点对称的任意两点**（特例为长轴/实轴两端点），$P$ 为曲线上异于 $A, B$ 的动点，则斜率乘积恒为定值：\n' +
      '    $$k_{PA} \\cdot k_{PB} = e^2 - 1 = \\begin{cases} -\\frac{b^2}{a^2} & (\\text{焦点在 } x \\text{ 轴椭圆}) \\\\ \\frac{b^2}{a^2} & (\\text{焦点在 } x \\text{ 轴双曲线}) \\end{cases}$$\n' +
      '② **求离心率的底层逻辑**：$a, b, c$ 三个未知数，自带勾股方程（椭圆 $a^2 = b^2 + c^2$，双曲线 $c^2 = a^2 + b^2$），只需再找**任意两个字母的比值**（$\\frac{b}{a}$ 或 $\\frac{c}{b}$），不必死磕直接凑 $\\frac{c}{a}$；选填小题可直接画勾股三角形赋值秒算 $e$！',
    redLines: [
      '使用第三定义延伸结论 $k_{PA}\\cdot k_{PB} = e^2 - 1$ 时，前提必须是焦点在 $x$ 轴上；若焦点在 $y$ 轴上，斜率积变为 $-\\frac{a^2}{b^2}$（椭圆）或 $\\frac{a^2}{b^2}$（双曲线），切勿套反！',
      '第二定义中“左焦点必须配左准线、右焦点必须配右准线”，不可交叉混配。'
    ],
    questions: [
      {
        id: 'q-conic-1-1',
        source: '经典母题 · 第三定义延伸与渐近线斜率联动',
        stem: '已知双曲线 $C: \\frac{x^2}{a^2} - \\frac{y^2}{b^2} = 1$（$a > 0, b > 0$）的一条渐近线方程为 $x - 2y = 0$，$A, B$ 是 $C$ 上关于原点对称的两点，$M$ 是 $C$ 上异于 $A, B$ 的动点，直线 $MA, MB$ 的斜率分别为 $k_1, k_2$，若 $1 \\le k_1 \\le 2$，则 $k_2$ 的取值范围为（ ）。\nA. $\\left[\\frac{1}{8}, \\frac{1}{4}\\right]$　　B. $\\left[\\frac{1}{4}, \\frac{1}{2}\\right]$　　C. $\\left[-\\frac{1}{4}, -\\frac{1}{8}\\right]$　　D. $\\left[-\\frac{1}{2}, -\\frac{1}{4}\\right]$',
        firstStepQuiz: {
          prompt: '看到“$A, B$ 关于原点对称，$M$ 是曲线上动点，求 $k_{MA}$ 与 $k_{MB}$ 的关系”，第一反应是？',
          options: [
            '直接触发第三定义延伸结论：$k_1 \\cdot k_2 = e^2 - 1 = \\frac{b^2}{a^2}$，再用渐近线斜率秒算 $\\frac{b}{a}$',
            '设 $A(x_0, y_0), B(-x_0, -y_0)$ 与 $M(x_1, y_1)$，联立方程消元硬算 $k_2$'
          ],
          correctIndex: 0,
          explain: '中心对称两点与曲线上任意一点连线的斜率之积为定值 $\\frac{b^2}{a^2}$，结合渐近线斜率 $\\frac{b}{a} = \\frac{1}{2}$ 即可 $5$ 秒出答案。'
        },
        steps: [
          '**渐近线读比值**：由渐近线 $x - 2y = 0$ 即 $y = \\frac{1}{2}x$，得 $\\frac{b}{a} = \\frac{1}{2}$，故 $\\frac{b^2}{a^2} = \\frac{1}{4}$。',
          '**套用第三定义延伸**：因为 $A, B$ 关于原点对称，$M$ 在双曲线上，直接有 $k_1 \\cdot k_2 = e^2 - 1 = \\frac{b^2}{a^2} = \\frac{1}{4}$。',
          '**反求范围**：由 $k_1 \\in [1, 2]$，得 $k_2 = \\frac{1}{4k_1} \\in \\left[\\frac{1}{8}, \\frac{1}{4}\\right]$，选 A。'
        ],
        trap: '注意双曲线的斜率积为正值 $+\\frac{b^2}{a^2}$，切勿与椭圆的 $-\\frac{b^2}{a^2}$ 混淆导致误选负数区间 C、D。',
        answer: 'A. $\\left[\\frac{1}{8}, \\frac{1}{4}\\right]$'
      },
      {
        id: 'q-conic-1-2',
        source: '高阶综合 · 第三定义结合直线与圆相切卡斜率',
        stem: '在平面直角坐标系 $xOy$ 中，已知双曲线 $E: x^2 - \\frac{y^2}{4} = 1$ 的左右顶点分别为 $A, B$，点 $P$ 在圆 $C: (x - 3)^2 + (y - 2)^2 = 1$ 上运动，直线 $OP$ 与 $E$ 的右支交于点 $M$，记直线 $MA, MB, MP$ 的斜率分别为 $k_1, k_2, k_3$，则 $k_1 \\cdot k_2 \\cdot k_3$ 的取值范围是 （　）。',
        firstStepQuiz: {
          prompt: '目标式为三斜率乘积 $k_1 \\cdot k_2 \\cdot k_3$，如何瞬间把三个变量化成一个变量？',
          options: [
            '由第三定义得 $k_1 \\cdot k_2 = \\frac{b^2}{a^2} = 4$，且 $O, M, P$ 共线故 $k_3 = k_{OP}$，转化为求过原点切圆 $C$ 的两切线斜率',
            '参数化表示圆上点 $P(3 + \\cos\\theta, 2 + \\sin\\theta)$，联立双曲线求出 $M$ 点坐标再逐个算斜率'
          ],
          correctIndex: 0,
          explain: '第三定义直接把 $k_1 k_2$ 消为常数 $4$，三点共线把 $k_{MP}$ 转化为 $k_{OP}$，问题退化为初等几何“圆心到切线距离等于半径”。'
        },
        steps: [
          '**第三定义消元**：$A, B$ 为双曲线左右顶点，$M$ 在双曲线上，故 $k_1 \\cdot k_2 = \\frac{b^2}{a^2} = 4$。',
          '**共线转化目标**：因为 $O, M, P$ 三点共线，所以 $k_3 = k_{MP} = k_{OP}$，目标式化为 $4k_{OP}$。',
          '**切线卡 $k_{OP}$ 范围**：设过原点的切线为 $kx - y = 0$，圆心 $(3, 2)$ 到切线距离 $d = \\frac{|3k - 2|}{\\sqrt{k^2 + 1}} = 1$，平方整理得 $8k^2 - 12k + 3 = 0$，解得 $k = \\frac{3 \\pm \\sqrt{3}}{4}$。',
          '**锁定最终范围**：$k_{OP} \\in \\left[\\frac{3 - \\sqrt{3}}{4}, \\frac{3 + \\sqrt{3}}{4}\\right]$，乘以 $4$ 得 $k_1 k_2 k_3 \\in [3 - \\sqrt{3}, 3 + \\sqrt{3}]$。'
        ],
        trap: '务必检验两切线斜率均在双曲线渐近线斜率 $(-2, 2)$ 之间，确保直线 $OP$ 与双曲线右支确实有交点 $M$（此处 $\\frac{3 + \\sqrt{3}}{4} < 2$ 满足）。',
        answer: '$[3 - \\sqrt{3}, 3 + \\sqrt{3}]$'
      }
    ]
  },
  {
    id: 'conic-2',
    topicId: 'conic',
    title: '2. 椭圆/双曲线焦点弦秒杀公式（焦半径、弦长与定比分点）',
    triggerRule: '过椭圆或双曲线焦点的直线（已知倾斜角 $\\theta$、斜率 $k$ 或向量比 $\\overrightarrow{AF} = \\lambda\\overrightarrow{FB}$），求焦半径、焦点弦长、离心率或直线斜率。',
    coreMethod:
      '设过椭圆（或双曲线）焦点的直线倾斜角为 $\\theta$，交曲线于 $A, B$ 两点，四条必背秒杀公式（选填直接套用，省去联立韦达）：\n' +
      '① **倾斜角焦半径公式**：$AF = \\frac{b^2}{a + c\\cos\\theta}$，$BF = \\frac{b^2}{a - c\\cos\\theta}$。统一记为 $\\frac{b^2}{a \\pm c\\cos\\theta}$，**看图按长短选加减（分母大则段短，分母小则段长）**！\n' +
      '② **焦点弦长公式**：$AB = \\frac{2ab^2}{a^2 - c^2\\cos^2\\theta}$（当 $\\theta = 90^\\circ$ 时退化为通径 $\\frac{2b^2}{a}$）。\n' +
      '③ **定比分点离心率公式**：若 $\\overrightarrow{AF} = \\lambda\\overrightarrow{FB}$（$\\lambda > 0$ 为两段长度比，无需纠结谁比谁），则：\n' +
      '   $$|e\\cos\\theta| = \\left|\\frac{\\lambda - 1}{\\lambda + 1}\\right|$$\n' +
      '④ **单字母运算心法**：当已知离心率 $e$（如 $e = \\frac{1}{2}$）时，立刻按比例设单字母（$a = 2c, b = \\sqrt{3}c$）代入弦长公式，计算量锐减一半！',
    redLines: [
      '定比分点公式 $|e\\cos\\theta| = \\left|\\frac{\\lambda - 1}{\\lambda + 1}\\right|$ 中，必须确认直线是**过焦点**的弦，且求斜率 $k = \\tan\\theta$ 时要注意题目是否限定 $k > 0$（未限定时有正负双解）。',
      '双曲线焦点弦交于**同一支**时，$A, B$ 在焦点两侧用 $|e\\cos\\theta| = \\left|\\frac{\\lambda - 1}{\\lambda + 1}\\right|$；若交于**左右两支**，则分子分母互换为 $|e\\cos\\theta| = \\left|\\frac{\\lambda + 1}{\\lambda - 1}\\right|$！'
    ],
    questions: [
      {
        id: 'q-conic-2-1',
        source: '经典高考真题 · 焦点弦定比分点秒求斜率',
        stem: '已知椭圆 $C: \\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1$（$a > b > 0$）的离心率为 $\\frac{\\sqrt{3}}{2}$，过右焦点 $F$ 且斜率为 $k$（$k > 0$）的直线与 $C$ 相交于 $A, B$ 两点。若 $\\overrightarrow{AF} = 3\\overrightarrow{FB}$，则 $k =$（ ）。\nA. $1$　　B. $\\sqrt{2}$　　C. $\\sqrt{3}$　　D. $2$',
        firstStepQuiz: {
          prompt: '已知椭圆离心率 $e$ 与焦点弦向量比 $\\overrightarrow{AF} = 3\\overrightarrow{FB}$，最快求出斜率 $k$ 的公式是？',
          options: [
            '直接代焦点弦定比分点公式 $|e\\cos\\theta| = \\left|\\frac{\\lambda - 1}{\\lambda + 1}\\right|$ 求出 $\\cos\\theta$，再转 $\\tan\\theta = k$',
            '设直线 $y = k(x - c)$ 与椭圆联立，用韦达定理结合 $y_1 = -3y_2$ 消元解 $k$'
          ],
          correctIndex: 0,
          explain: '公式 $|e\\cos\\theta| = \\left|\\frac{\\lambda - 1}{\\lambda + 1}\\right|$ 把复杂的联立韦达压缩成一行算术，10 秒即可秒杀。'
        },
        steps: [
          '**代入定比公式**：已知 $e = \\frac{\\sqrt{3}}{2}$，$\\lambda = 3$，由 $|e\\cos\\theta| = \\left|\\frac{\\lambda - 1}{\\lambda + 1}\\right|$ 得 $\\frac{\\sqrt{3}}{2}|\\cos\\theta| = \\frac{3 - 1}{3 + 1} = \\frac{1}{2}$。',
          '**解出余弦与正切**：由 $k > 0$ 知 $\\theta$ 为锐角，故 $\\cos\\theta = \\frac{\\sqrt{3}}{3}$，进而 $\\sin\\theta = \\frac{\\sqrt{6}}{3}$。',
          '**锁定斜率**：$k = \\tan\\theta = \\frac{\\sin\\theta}{\\cos\\theta} = \\sqrt{2}$，选 B。'
        ],
        trap: '算出 $\\cos\\theta = \\frac{\\sqrt{3}}{3}$ 后千万别手滑直接选 C（$\\sqrt{3}$），题目要求的是斜率 $k = \\tan\\theta$！',
        answer: 'B. $\\sqrt{2}$'
      },
      {
        id: 'q-conic-2-2',
        source: '2022新高考一卷 · 焦点弦长公式与中垂线对称性',
        stem: '已知椭圆 $C: \\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1$（$a > b > 0$），$C$ 的上顶点为 $A$，两个焦点为 $F_1, F_2$，离心率为 $\\frac{1}{2}$。过 $F_1$ 且垂直于 $AF_2$ 的直线与 $C$ 交于 $D, E$ 两点，$|DE| = 6$，则 $\\triangle ADE$ 的周长是 （　）。',
        firstStepQuiz: {
          prompt: '本题要求 $\\triangle ADE$ 的周长，为什么不能死算 $D, E$ 坐标，而应先看几何特征？',
          options: [
            '由 $e = \\frac{1}{2}$ 得 $\\triangle AF_1F_2$ 是等边三角形，$DE$ 恰为 $AF_2$ 的中垂线，故周长 $= |DF_2| + |EF_2| + |DE| = 4a$',
            '先设 $a = 2, b = \\sqrt{3}$ 算出一个特例周长，再按比例缩放'
          ],
          correctIndex: 0,
          explain: '发现 $AF_1 = AF_2 = F_1F_2 = a$（等边三角形）是破题灵魂：过 $F_1$ 垂直 $AF_2$ 的直线必是 $AF_2$ 的中垂线，把 $\\triangle ADE$ 周长秒转为焦点弦定义 $4a$，再用弦长公式求 $a$。'
        },
        steps: [
          '**挖掘等边与中垂线**：由 $e = \\frac{c}{a} = \\frac{1}{2}$，得 $a = 2c, b = \\sqrt{3}c$。又 $|AF_1| = |AF_2| = a = 2c = |F_1F_2|$，故 $\\triangle AF_1F_2$ 为等边三角形。',
          '**周长秒转 $4a$**：因为 $DE$ 过 $F_1$ 且垂直于 $AF_2$，由三线合一知 $DE$ 是 $AF_2$ 的中垂线，故 $|AD| = |DF_2|, |AE| = |EF_2|$，从而 $C_{\\triangle ADE} = |DF_2| + |EF_2| + |DE| = 4a$；同时 $DE$ 的倾斜角 $\\theta = 30^\\circ$（$\\cos^2\\theta = \\frac{3}{4}$）。',
          '**单字母代入弦长公式**：$|DE| = \\frac{2ab^2}{a^2 - c^2\\cos^2\\theta} = \\frac{2 \\cdot 2c \\cdot 3c^2}{4c^2 - \\frac{3}{4}c^2} = \\frac{12c^3}{\\frac{13}{4}c^2} = \\frac{48}{13}c = 6$，解得 $c = \\frac{13}{8}$。',
          '**算出周长**：$a = 2c = \\frac{13}{4}$，故 $\\triangle ADE$ 的周长为 $4a = 13$。'
        ],
        trap: '注意直线 $DE$ 垂直于 $AF_2$（$AF_2$ 倾斜角 $120^\\circ$），所以 $DE$ 的倾斜角是 $30^\\circ$ 而不是 $60^\\circ$，代入 $\\cos^2 30^\\circ = \\frac{3}{4}$ 别代错角！',
        answer: '$13$'
      }
    ]
  },
  {
    id: 'conic-3',
    topicId: 'conic',
    title: '3. 焦点三角形面积公式与双曲线内心横坐标定值',
    triggerRule: '求焦点三角形 $\\triangle PF_1F_2$（或中心对称四边形 $PF_1QF_2$）的面积、已知面积反求张角/外接圆，或双曲线焦点三角形涉及内切圆圆心 $I$。',
    coreMethod:
      '① **焦点三角形面积公式**（设 $\\theta = \\angle F_1PF_2$）：\n' +
      '  • **椭圆**：$S_{\\triangle PF_1F_2} = b^2\\tan\\frac{\\theta}{2}$（当 $\\theta = 90^\\circ$ 时面积恰为 $b^2$）；\n' +
      '  • **双曲线**：$S_{\\triangle PF_1F_2} = b^2\\cot\\frac{\\theta}{2} = \\frac{b^2}{\\tan\\frac{\\theta}{2}}$（当 $\\theta = 90^\\circ$ 时面积同样恰为 $b^2$）。\n' +
      '② **两大隐性直角翻译**：看到“$|PQ| = |F_1F_2|$（$P, Q$ 关于原点对称）”$\\Rightarrow$ 对角线相等的平行四边形是矩形 $\\Rightarrow \\angle F_1PF_2 = 90^\\circ$；看到“$|F_1F_2| = 2|OP|$”$\\Rightarrow$ 斜边中线等于斜边一半 $\\Rightarrow \\angle F_1PF_2 = 90^\\circ$。\n' +
      '③ **双曲线焦点三角形内心定值结论**：点 $P$ 在双曲线右支上时，$\\triangle PF_1F_2$ 内切圆圆心 $I$ 的横坐标恒为定值 **$x_I = a$**（左支上为 $-a$），且内切圆与 $x$ 轴切点恰为右顶点 $(a, 0)$！\n' +
      '④ **三角形内切圆两大通法**：① 等面积法 $r = \\frac{2S}{\\text{周长}}$；② 切线长相等。',
    redLines: [
      '椭圆是 $b^2\\tan\\frac{\\theta}{2}$，双曲线是 $b^2\\cot\\frac{\\theta}{2}$，考场切忌张冠李戴！记法：椭圆张角越大面积越大（$\\tan$ 增），双曲线张角越大越靠近渐近线面积越小（$\\cot$ 减）。',
      '已知 $\\cos\\theta$ 求 $\\tan\\frac{\\theta}{2}$ 时，直接用半角公式 $\\tan\\frac{\\theta}{2} = \\sqrt{\\frac{1 - \\cos\\theta}{1 + \\cos\\theta}}$，比先算 $\\sin\\theta$ 再降幂快一倍！'
    ],
    questions: [
      {
        id: 'q-conic-3-1',
        source: '2021全国甲卷文科 · 隐性直角与矩形面积秒杀',
        stem: '已知 $F_1, F_2$ 为椭圆 $C: \\frac{x^2}{16} + \\frac{y^2}{4} = 1$ 的两个焦点，$P, Q$ 为 $C$ 上关于坐标原点对称的两点，且 $|PQ| = |F_1F_2|$，则四边形 $PF_1QF_2$ 的面积为 （　）。',
        firstStepQuiz: {
          prompt: '看到“$P, Q$ 关于原点对称且 $|PQ| = |F_1F_2|$”，如何 $3$ 秒锁定四边形的形状与面积？',
          options: [
            '对角线互相平分且相等 $\\Rightarrow$ 必为矩形，故 $\\angle F_1PF_2 = 90^\\circ$，面积 $= 2S_{\\triangle PF_1F_2} = 2b^2\\tan 45^\\circ$',
            '联立圆 $x^2 + y^2 = c^2$ 与椭圆方程求出 $P$ 点纵坐标 $|y_P|$，再算 $2c \\cdot |y_P|$'
          ],
          correctIndex: 0,
          explain: '认出“矩形”即知 $\\angle F_1PF_2 = 90^\\circ$，直接套 $2b^2\\tan 45^\\circ = 2 \\times 4 = 8$，零计算秒杀。'
        },
        steps: [
          '**判定矩形**：因为 $O$ 既是 $PQ$ 中点也是 $F_1F_2$ 中点，故四边形 $PF_1QF_2$ 是平行四边形；又对角线 $|PQ| = |F_1F_2|$，所以它是矩形，即 $\\angle F_1PF_2 = 90^\\circ$。',
          '**套面积公式**：由椭圆方程知 $b^2 = 4$，故 $S_{\\triangle PF_1F_2} = b^2\\tan\\frac{90^\\circ}{2} = 4$。',
          '**乘 $2$ 得解**：四边形 $PF_1QF_2$ 的面积为 $2S_{\\triangle PF_1F_2} = 8$。'
        ],
        trap: '千万别忘了题目问的是**四边形 $PF_1QF_2$** 的面积，算出 $\\triangle PF_1F_2$ 面积为 $4$ 后必须乘以 $2$！',
        answer: '$8$'
      },
      {
        id: 'q-conic-3-2',
        source: '2023汕头一模 · 知余弦求半角正切算面积',
        stem: '已知点 $P$ 是椭圆 $\\frac{x^2}{9} + \\frac{y^2}{4} = 1$ 上一点，椭圆的左、右焦点分别为 $F_1, F_2$，且 $\\cos\\angle F_1PF_2 = \\frac{1}{3}$，则 $\\triangle PF_1F_2$ 的面积为（ ）。\nA. $6$　　B. $12$　　C. $\\sqrt{2}$　　D. $2\\sqrt{2}$',
        firstStepQuiz: {
          prompt: '已知椭圆方程与 $\\cos\\theta = \\frac{1}{3}$，求 $\\triangle PF_1F_2$ 面积的最优路径是？',
          options: [
            '由 $\\cos\\theta = \\frac{1}{3}$ 直接用半角公式算出 $\\tan\\frac{\\theta}{2} = \\frac{\\sqrt{2}}{2}$，代入 $S = b^2\\tan\\frac{\\theta}{2}$',
            '用余弦定理和 $|PF_1| + |PF_2| = 6$ 联立求出 $|PF_1|\\cdot|PF_2|$，再乘以 $\\frac{1}{2}\\sin\\theta$'
          ],
          correctIndex: 0,
          explain: '熟记面积公式 $S = b^2\\tan\\frac{\\theta}{2}$ 后，根本不需要碰余弦定理，直接从 $\\cos\\theta$ 一步到 $\\tan\\frac{\\theta}{2}$。'
        },
        steps: [
          '**由 $\\cos\\theta$ 求半角正切**：设 $\\theta = \\angle F_1PF_2 \\in (0, \\pi)$，则 $\\frac{\\theta}{2} \\in \\left(0, \\frac{\\pi}{2}\\right)$。由 $\\cos\\theta = \\frac{1}{3}$，得 $\\tan\\frac{\\theta}{2} = \\sqrt{\\frac{1 - \\cos\\theta}{1 + \\cos\\theta}} = \\sqrt{\\frac{2/3}{4/3}} = \\frac{\\sqrt{2}}{2}$。',
          '**代入面积公式**：由椭圆方程知 $b^2 = 4$，故 $S_{\\triangle PF_1F_2} = 4 \\times \\frac{\\sqrt{2}}{2} = 2\\sqrt{2}$，选 D。'
        ],
        trap: '若用 $2\\cos^2\\frac{\\theta}{2} - 1 = \\frac{1}{3}$ 和 $1 - 2\\sin^2\\frac{\\theta}{2} = \\frac{1}{3}$ 分步算，开方时切勿算错分母，直接背 $\\tan\\frac{\\theta}{2} = \\sqrt{\\frac{1 - \\cos\\theta}{1 + \\cos\\theta}}$ 最稳。',
        answer: 'D. $2\\sqrt{2}$'
      },
      {
        id: 'q-conic-3-3',
        source: '经典综合 · 面积反求张角与正弦定理求外接圆',
        stem: '已知椭圆 $C$ 的方程为 $\\frac{x^2}{4} + \\frac{y^2}{3} = 1$，$F_1, F_2$ 为其左、右焦点，$P$ 为 $C$ 上一点，且 $\\triangle F_1PF_2$ 的面积为 $\\sqrt{3}$，则 $\\triangle F_1PF_2$ 外接圆的面积为（ ）。\nA. $\\frac{4}{3}\\pi$　　B. $\\frac{16}{3}\\pi$　　C. $\\frac{4}{\\sqrt{3}}\\pi$　　D. $4\\pi$',
        firstStepQuiz: {
          prompt: '看到“求三角形外接圆面积”，核心桥梁是哪两个公式的接力？',
          options: [
            '先用焦点三角形面积公式 $b^2\\tan\\frac{\\theta}{2} = \\sqrt{3}$ 反求顶角 $\\theta$，再用正弦定理 $\\frac{2c}{\\sin\\theta} = 2R$ 求半径 $R$',
            '先由 $S = \\frac{1}{2} \\cdot 2c \\cdot |y_P|$ 算出 $P$ 点坐标，再代入三点确定圆的方程求半径'
          ],
          correctIndex: 0,
          explain: '凡求三角形外接圆，必触发正弦定理 $\\frac{\\text{对边}}{\\sin\\text{对角}} = 2R$；底边 $2c$ 已知，只需用面积公式秒读对角 $\\theta$。'
        },
        steps: [
          '**面积公式反求顶角**：由 $b^2 = 3$ 且 $S = b^2\\tan\\frac{\\theta}{2} = \\sqrt{3}$，得 $\\tan\\frac{\\theta}{2} = \\frac{\\sqrt{3}}{3} \\Rightarrow \\frac{\\theta}{2} = 30^\\circ \\Rightarrow \\theta = 60^\\circ$。',
          '**正弦定理求外接圆半径**：由 $a^2 = 4, b^2 = 3$ 得 $c = 1$，焦距 $|F_1F_2| = 2c = 2$。由 $\\frac{2c}{\\sin 60^\\circ} = 2R$ 得 $\\frac{2}{\\frac{\\sqrt{3}}{2}} = 2R \\Rightarrow R = \\frac{2}{\\sqrt{3}}$。',
          '**计算外接圆面积**：$S_{\\text{圆}} = \\pi R^2 = \\frac{4}{3}\\pi$，选 A。'
        ],
        trap: '正弦定理右边是直径 $2R$ 而不是半径 $R$！漏除 $2$ 会直接误选 B（$\\frac{16}{3}\\pi$）。',
        answer: 'A. $\\frac{4}{3}\\pi$'
      },
      {
        id: 'q-conic-3-4',
        source: '经典秒杀 · 双曲线焦点三角形内心坐标定值',
        stem: '双曲线 $C: \\frac{x^2}{9} - \\frac{y^2}{16} = 1$ 的右支上一点 $P$ 在第一象限，$F_1, F_2$ 分别为双曲线 $C$ 的左、右焦点，$I$ 为 $\\triangle PF_1F_2$ 的内心，若内切圆 $I$ 的半径为 $1$，直线 $IF_1, IF_2$ 的斜率分别为 $k_1, k_2$，则 $k_1 + k_2$ 的值等于（ ）。\nA. $\\frac{3}{8}$　　B. $-\\frac{3}{8}$　　C. $-\\frac{5}{8}$　　D. $\\frac{5}{8}$',
        firstStepQuiz: {
          prompt: '已知点 $P$ 在双曲线右支第一象限且内切圆半径为 $1$，如何 $2$ 秒写出内心 $I$ 的坐标？',
          options: [
            '由双曲线焦点三角形内心结论直接得 $x_I = a = 3$，又内切圆与 $x$ 轴相切且 $P$ 在第一象限，故 $y_I = r = 1$，即 $I(3, 1)$',
            '设 $P$ 点坐标，先算两条角平分线方程再联立求交点 $I$'
          ],
          correctIndex: 0,
          explain: '双曲线右支焦点三角形的内心横坐标恒等于实半轴长 $a$，而 $x$ 轴是三角形的一边，故纵坐标的绝对值就是内切圆半径 $r$！'
        },
        steps: [
          '**秒定内心坐标**：由方程知 $a = 3, b = 4, c = 5$，故 $F_1(-5, 0), F_2(5, 0)$。点 $P$ 在第一象限右支上，内心横坐标 $x_I = a = 3$，纵坐标 $y_I = r = 1$，即 $I(3, 1)$。',
          '**分别算两斜率**：$k_1 = k_{IF_1} = \\frac{1 - 0}{3 - (-5)} = \\frac{1}{8}$，$k_2 = k_{IF_2} = \\frac{1 - 0}{3 - 5} = -\\frac{1}{2}$。',
          '**求和得解**：$k_1 + k_2 = \\frac{1}{8} - \\frac{1}{2} = -\\frac{3}{8}$，选 B。'
        ],
        trap: '注意 $I$ 在 $F_2(5, 0)$ 左侧，所以 $k_{IF_2}$ 必为负值；若点 $P$ 在第四象限，则 $I$ 坐标为 $(a, -r)$。',
        answer: 'B. $-\\frac{3}{8}$'
      }
    ]
  },
  {
    id: 'conic-4',
    topicId: 'conic',
    title: '4. 抛物线焦点弦六大结论与“$x_1x_2 = m^2$”防坑',
    triggerRule: '过抛物线 $y^2 = 2px$（$p > 0$）焦点 $F$ 的直线（已知倾斜角 $\\theta$、斜率或向量定比），求焦半径、弦长、$\\triangle AOB$ 面积、焦半径线性最值，或判断 $x_1x_2 = \\frac{p^2}{4}$ 的充要条件。',
    coreMethod:
      '设抛物线 $y^2 = 2px$（$p > 0$），过焦点 $F$ 倾斜角为 $\\theta$ 的直线交抛物线于 $A, B$ 两点（以下①~⑤及⑦均**须直线过焦点**）：\n' +
      '① **焦半径**：$AF = \\frac{p}{1 - \\cos\\theta}$，$BF = \\frac{p}{1 + \\cos\\theta}$（按长短选加减：短加长减）；\n' +
      '② **焦点弦长**：$AB = \\frac{2p}{\\sin^2\\theta}$；\n' +
      '③ **焦点三角形面积**：$S_{\\triangle AOB} = \\frac{p^2}{2\\sin\\theta}$；\n' +
      '④ **倒数和定值**：$\\frac{1}{AF} + \\frac{1}{BF} = \\frac{2}{p}$（求 $3AF + 4BF$ 最值时立刻乘“$1$”用均值不等式）；\n' +
      '⑤ **定比分点公式**：若 $\\overrightarrow{AF} = \\lambda\\overrightarrow{FB}$，则 $|\\cos\\theta| = \\left|\\frac{\\lambda - 1}{\\lambda + 1}\\right|$；\n' +
      '⑥ **非焦点推广（必防坑）**：直线不过焦点但横截距为 $m$（过 $(m, 0)$）时，仍有 $x_1 x_2 = m^2$！因此**$AB$ 过 $(m, 0) \\Rightarrow x_1 x_2 = m^2$，但 $x_1 x_2 = m^2 \\Rightarrow AB$ 过 $(m, 0)$ 或 $(-m, 0)$**！',
    redLines: [
      '头号逻辑陷阱：$x_1 x_2 = \\frac{p^2}{4}$ 只是直线 $AB$ 过焦点 $F\\left(\\frac{p}{2}, 0\\right)$ 的**必要不充分条件**，因为过定点 $\\left(-\\frac{p}{2}, 0\\right)$ 的直线同样满足 $x_1 x_2 = \\frac{p^2}{4}$！',
      '遇到向量的数乘关系（如 $\\overrightarrow{CA} = 3\\overrightarrow{BE}$），记住向量**既反映长度比，也反映平行**，立刻触发相似三角形找比例！'
    ],
    questions: [
      {
        id: 'q-conic-4-1',
        source: '经典几何转化 · 抛物线焦半径与等边三角形',
        stem: '过抛物线 $C: y^2 = 4x$ 的焦点 $F$，且斜率为 $\\sqrt{3}$ 的直线交 $C$ 于点 $M$（$M$ 在 $x$ 轴上方），$l$ 为 $C$ 的准线，点 $N$ 在 $l$ 上且 $MN \\perp l$，则 $M$ 到直线 $NF$ 的距离为（ ）。\nA. $\\sqrt{5}$　　B. $2\\sqrt{2}$　　C. $2\\sqrt{3}$　　D. $3\\sqrt{3}$',
        firstStepQuiz: {
          prompt: '选填考抛物线准线垂足 $N$ 与焦点 $F$ 连线，如何 $5$ 秒避开求坐标直接出距离？',
          options: [
            '由定义 $|MN| = |MF|$ 且 $MN \\parallel x$ 轴得 $\\angle NMF = 60^\\circ$，故 $\\triangle NMF$ 为等边三角形，直接算高 $\\frac{\\sqrt{3}}{2}|MF|$',
            '联立 $y = \\sqrt{3}(x - 1)$ 与 $y^2 = 4x$ 求出 $M, N$ 坐标，写出直线 $NF$ 方程套点到直线距离公式'
          ],
          correctIndex: 0,
          explain: '做选填永远优先几何意义：斜率 $\\sqrt{3}$ 给 $60^\\circ$，定义给等腰，瞬间合成等边三角形！'
        },
        steps: [
          '**认出等边三角形**：由抛物线定义 $|NM| = |MF|$；又 $MN \\perp l$ 即 $MN \\parallel x$ 轴，直线 $MF$ 倾斜角为 $60^\\circ$，由内错角得 $\\angle NMF = 60^\\circ$，故 $\\triangle NMF$ 是等边三角形。',
          '**焦半径秒算边长**：由 $y^2 = 4x$ 知 $p = 2$，$M$ 在 $x$ 轴上方（长段），故 $|MF| = \\frac{p}{1 - \\cos 60^\\circ} = \\frac{2}{1 - \\frac{1}{2}} = 4$。',
          '**求等边三角形的高**：$M$ 到 $NF$ 的距离即等边三角形的高 $h = 4 \\times \\frac{\\sqrt{3}}{2} = 2\\sqrt{3}$，选 C。'
        ],
        trap: '注意 $M$ 在 $x$ 轴上方时倾斜角 $60^\\circ$ 对应的是较长焦半径 $\\frac{p}{1 - \\cos\\theta}$；若写成 $1 + \\cos\\theta$ 就会算错边长。',
        answer: 'C. $2\\sqrt{3}$'
      },
      {
        id: 'q-conic-4-2',
        source: '高频母题 · 互相垂直的两条焦点弦之和最值',
        stem: '已知 $F$ 为抛物线 $C: y^2 = 4x$ 的焦点，过 $F$ 作两条互相垂直的直线 $l_1, l_2$，直线 $l_1$ 与 $C$ 交于 $A, B$ 两点，直线 $l_2$ 与 $C$ 交于 $D, E$ 两点，则 $|AB| + |DE|$ 的最小值为（ ）。\nA. $16$　　B. $14$　　C. $12$　　D. $10$',
        firstStepQuiz: {
          prompt: '两条过焦点的弦互相垂直，设 $l_1$ 倾斜角为 $\\theta$，如何把 $|AB| + |DE|$ 化为单角最值？',
          options: [
            '由 $|AB| = \\frac{2p}{\\sin^2\\theta}$、$|DE| = \\frac{2p}{\\cos^2\\theta}$，通分化为 $\\frac{8p}{\\sin^2 2\\theta}$ 秒看最小值 $8p$',
            '设 $l_1$ 斜率为 $k$、$l_2$ 斜率为 $-\\frac{1}{k}$，分别联立韦达求两弦长再套均值不等式'
          ],
          correctIndex: 0,
          explain: '垂直即倾斜角差 $90^\\circ$，把 $\\sin^2(\\theta + 90^\\circ) = \\cos^2\\theta$ 代入弦长公式，通分后一步化成二倍角！'
        },
        steps: [
          '**写出两弦长**：由 $p = 2$，设 $l_1$ 倾斜角为 $\\theta$，则 $|AB| = \\frac{2p}{\\sin^2\\theta} = \\frac{4}{\\sin^2\\theta}$；因为 $l_2 \\perp l_1$，故 $|DE| = \\frac{4}{\\sin^2(\\theta + 90^\\circ)} = \\frac{4}{\\cos^2\\theta}$。',
          '**通分升二倍角**：$|AB| + |DE| = \\frac{4(\\sin^2\\theta + \\cos^2\\theta)}{\\sin^2\\theta\\cos^2\\theta} = \\frac{4}{\\left(\\frac{1}{2}\\sin 2\\theta\\right)^2} = \\frac{16}{\\sin^2 2\\theta}$。',
          '**锁定最小值**：当 $\\sin 2\\theta = 1$（即 $\\theta = 45^\\circ$）时分母最大，$(|AB| + |DE|)_{\\min} = 16$，选 A。'
        ],
        trap: '记住通用二级结论：过焦点两垂直弦之和最小值为 $8p$，面积之和最小值为 $4p^2$，选填可直接验算。',
        answer: 'A. $16$'
      },
      {
        id: 'q-conic-4-3',
        source: '2023三明三检 · 向量平行转相似与定比分点',
        stem: '设抛物线焦点为 $F$，准线与对称轴交于点 $E$，过点 $F$ 的直线交抛物线于 $A, B$ 两点，对称轴上一点 $C$ 满足 $\\overrightarrow{CA} = 3\\overrightarrow{BE}$，若 $\\triangle ACF$ 的面积为 $\\frac{9\\sqrt{3}}{4}$，则 $F$ 到抛物线准线的距离为（ ）。\nA. $\\sqrt{6}$　　B. $\\frac{\\sqrt{6}}{2}$　　C. $\\frac{2\\sqrt{3}}{3}$　　D. $\\frac{\\sqrt{3}}{3}$',
        firstStepQuiz: {
          prompt: '条件 $\\overrightarrow{CA} = 3\\overrightarrow{BE}$ 隐藏了哪两个关键几何信息？',
          options: [
            '$CA \\parallel BE$ 且 $|CA| = 3|BE|$ $\\Rightarrow \\triangle AFC \\sim \\triangle BFE$（相似比 $3:1$），立得 $|AF| = 3|BF|$ 且 $|FC| = 3|FE| = 3p$',
            '直接把 $A, B, C, E$ 四个点全写成坐标形式列出两个向量方程'
          ],
          correctIndex: 0,
          explain: '向量共线定理瞬间送出“平行 + $3:1$ 相似”，把焦点弦定比 $\\lambda = 3$ 与底边 $|FC| = 3p$ 一网打尽！'
        },
        steps: [
          '**相似读出定比与底边**：由 $\\overrightarrow{CA} = 3\\overrightarrow{BE}$ 得 $CA \\parallel BE$ 且 $|CA| = 3|BE|$，故 $\\triangle AFC \\sim \\triangle BFE$，相似比为 $3:1$。由此得 $\\frac{|AF|}{|BF|} = 3$ 且 $|FC| = 3|FE| = 3p$。',
          '**定比分点求倾斜角**：由 $|\\cos\\theta| = \\left|\\frac{\\lambda - 1}{\\lambda + 1}\\right| = \\frac{3 - 1}{3 + 1} = \\frac{1}{2}$，取锐角 $\\theta = 60^\\circ$。',
          '**焦半径算面积解 $p$**：$|AF| = \\frac{p}{1 - \\cos 60^\\circ} = 2p$，则 $S_{\\triangle ACF} = \\frac{1}{2} |AF| \\cdot |FC| \\cdot \\sin 60^\\circ = \\frac{1}{2} \\cdot 2p \\cdot 3p \\cdot \\frac{\\sqrt{3}}{2} = \\frac{3\\sqrt{3}}{2}p^2 = \\frac{9\\sqrt{3}}{4}$。',
          '**解出 $p$**：$p^2 = \\frac{3}{2} \\Rightarrow p = \\frac{\\sqrt{6}}{2}$，即 $F$ 到准线的距离为 $\\frac{\\sqrt{6}}{2}$，选 B。'
        ],
        trap: '注意 $F$ 到准线的距离就是 $p$，而 $|FE| = p$，故 $|FC| = 3p$；别误把 $|FE|$ 当成 $\\frac{p}{2}$！',
        answer: 'B. $\\frac{\\sqrt{6}}{2}$'
      },
      {
        id: 'q-conic-4-4',
        source: '2024保定一模 · $x_1x_2 = m^2$ 双向陷阱',
        stem: '已知抛物线 $y^2 = 2px$ 上两点 $A(x_1, y_1), B(x_2, y_2)$，则 $x_1 x_2 = \\frac{p^2}{4}$ 是直线 $AB$ 过此抛物线焦点的（ ）。\nA. 必要不充分条件　　B. 充分不必要条件　　C. 充要条件　　D. 既不充分也不必要条件',
        firstStepQuiz: {
          prompt: '很多同学看到 $x_1 x_2 = \\frac{p^2}{4}$ 就秒选“充要条件”，为什么一定会掉坑？',
          options: [
            '因为过点 $\\left(-\\frac{p}{2}, 0\\right)$ 的直线交抛物线于两点时，横坐标之积同样等于 $\\left(-\\frac{p}{2}\\right)^2 = \\frac{p^2}{4}$',
            '因为抛物线焦点弦还必须满足 $y_1 y_2 = -2p^2$ 才行'
          ],
          correctIndex: 0,
          explain: '横截距为 $m$ 或 $-m$ 时，$x_1 x_2 = m^2$ 均成立！只有 $y_1 y_2 = -p^2$ 才是直线过焦点的充要条件（前提 $A, B$ 异于原点且连线不垂直 $x$ 轴）。'
        },
        steps: [
          '**验证必要性**：若直线 $AB$ 过焦点 $F\\left(\\frac{p}{2}, 0\\right)$，由横截距结论必有 $x_1 x_2 = \\left(\\frac{p}{2}\\right)^2 = \\frac{p^2}{4}$，故必要性成立。',
          '**证伪充分性**：设直线 $AB$ 过准线与 $x$ 轴交点 $\\left(-\\frac{p}{2}, 0\\right)$ 且与抛物线交于第一象限两点（如 $y^2 = 4x$ 过 $(-1, 0)$ 的直线 $y = \\frac{1}{2}(x + 1)$），此时 $x_1 x_2 = (-1)^2 = 1 = \\frac{p^2}{4}$，但直线不过焦点！',
          '**锁定结论**：必要不充分条件，选 A。'
        ],
        trap: '对比记忆：$x_1 x_2 = \\frac{p^2}{4}$ 是必要不充分条件（正负截距平方相同）；而 $y_1 y_2 = -p^2$ 因为带负号锁定了 $A, B$ 在 $x$ 轴异侧，排除了过 $\\left(-\\frac{p}{2}, 0\\right)$ 的同侧交点！',
        answer: 'A. 必要不充分条件'
      }
    ]
  },
  {
    id: 'conic-5',
    topicId: 'conic',
    title: '5. 焦点三角形求离心率通法（直角赋值、正弦定理与内外接圆）',
    triggerRule: '焦点三角形已知一个或多个内角求离心率，或出现“过原点弦 $PQ$ 配单焦点”、“向量中点垂直条件”及“外接圆与内切圆半径比”。',
    coreMethod:
      '① **直角焦点三角形模型**（$PF_1 \\perp PF_2$，$\\angle PF_1F_2 = \\theta$）：\n' +
      '  • 椭圆 $e = \\frac{1}{\\cos\\theta + \\sin\\theta}$；双曲线 $e = \\frac{1}{|\\cos\\theta - \\sin\\theta|}$。\n' +
      '  • **考场实操特招**：只要直角焦点三角形知道一个特殊角（如 $30^\\circ$），直接赋值斜边 $2c = 2$，口算两直角边 $1$ 与 $\\sqrt{3}$，立得 $e = \\frac{2}{\\sqrt{3} \\pm 1}$！\n' +
      '② **一般焦点三角形正弦定理通法**（知两底角 $\\alpha, \\beta$）：\n' +
      '  • 椭圆：$e = \\frac{\\sin(\\alpha + \\beta)}{\\sin\\alpha + \\sin\\beta}$（两角和正弦除以两角正弦和）；\n' +
      '  • 双曲线：$e = \\frac{\\sin(\\alpha + \\beta)}{|\\sin\\alpha - \\sin\\beta|}$。\n' +
      '③ **必会辅助线**：题目给“过原点的弦 $PQ$ 与一个焦点 $F_2$”，立刻**连接另一个焦点 $F_1$**，利用中心对称构造平行四边形（若以 $PQ$ 为直径的圆过 $F_2$ 则成矩形），将 $\\triangle PF_2Q$ 转化为标准焦点三角形！\n' +
      '④ **向量隐性几何**：$(\\overrightarrow{OP} + \\overrightarrow{OF_2}) \\cdot \\overrightarrow{F_2P} = 0 \\iff$ 中线与底边垂直 $\\iff |OP| = |OF_2| = c \\iff \\triangle F_1PF_2$ 是以 $F_1F_2$ 为斜边的直角三角形！',
    redLines: [
      '遇到双曲线过原点直线交于左右两支于 $P, Q$，连接另一焦点后矩形内的直角边之差才是 $2a$，切勿写成相加！',
      '涉及外接圆半径 $R$ 与内切圆半径 $r$ 的方程，最后一定要整理成关于 $a, c$ 的**二次齐次方程**，同除 $a^2$ 化为关于 $e$ 的一元二次方程求解，并检验范围（椭圆 $0 < e < 1$，双曲线 $e > 1$）。'
    ],
    questions: [
      {
        id: 'q-conic-5-1',
        source: '经典必会 · 补连另一焦点造矩形与直角赋值',
        stem: '已知双曲线 $\\frac{x^2}{a^2} - \\frac{y^2}{b^2} = 1$（$a > 0, b > 0$），过原点作一条倾斜角为 $60^\\circ$ 的直线分别交双曲线左右两支于 $P, Q$ 两点，以线段 $PQ$ 为直径的圆过右焦点 $F_2$，则双曲线的离心率为（ ）。\nA. $2$　　B. $\\sqrt{2} + 1$　　C. $\\sqrt{3} + 1$　　D. $3$',
        firstStepQuiz: {
          prompt: '题干只提到了右焦点 $F_2$ 和过原点的弦 $PQ$，最关键的第一步辅助线是？',
          options: [
            '连接左焦点 $F_1$ 与 $P, Q$，证明 $F_1PF_2Q$ 是矩形，转化为含 $30^\\circ$ 角的直角焦点三角形 $\\triangle F_1QF_2$',
            '把直线 $y = \\sqrt{3}x$ 代入双曲线方程求出 $P, Q$ 坐标，再利用 $\\overrightarrow{F_2P} \\cdot \\overrightarrow{F_2Q} = 0$ 解 $a, b$'
          ],
          correctIndex: 0,
          explain: '“过原点弦 + 单焦点 $\\to$ 连另一焦点”是圆锥曲线选填铁律！一旦化成矩形，$\\triangle F_1QF_2$ 立刻露出 $30^\\circ$ 直角三角形真容。'
        },
        steps: [
          '**补全矩形**：连接 $PF_1, QF_1$。由对称性 $O$ 是 $PQ$ 与 $F_1F_2$ 的公共中点，故 $F_1PF_2Q$ 为平行四边形；又以 $PQ$ 为直径的圆过 $F_2$，得 $\\angle PF_2Q = 90^\\circ$，故 $F_1PF_2Q$ 是矩形，且 $|OF_1| = |OQ|$。',
          '**倒角得 $30^\\circ$**：由直线倾斜角 $\\angle QOF_2 = 60^\\circ$，作为等腰 $\\triangle F_1OQ$ 的外角，立得 $\\angle QF_1F_2 = 30^\\circ$。',
          '**赋值秒算离心率**：在 $\\text{Rt}\\triangle F_1QF_2$ 中令斜边 $2c = 2$，则 $|QF_2| = 1, |QF_1| = \\sqrt{3}$，故 $2a = |QF_1| - |QF_2| = \\sqrt{3} - 1$，从而 $e = \\frac{2c}{2a} = \\frac{2}{\\sqrt{3} - 1} = \\sqrt{3} + 1$，选 C。'
        ],
        trap: '外角关系 $\\angle QOF_2 = 60^\\circ$ 对应的圆周角 $\\angle QF_1F_2$ 是它的一半 $30^\\circ$，切勿误当成 $60^\\circ$！',
        answer: 'C. $\\sqrt{3} + 1$'
      },
      {
        id: 'q-conic-5-2',
        source: '向量几何翻译 · 中点垂直出直角焦点三角形',
        stem: '已知点 $F_1, F_2$ 分别是双曲线 $\\frac{x^2}{4} - \\frac{y^2}{6} = 1$ 的左、右焦点，若双曲线右支上存在一点 $P$，使 $(\\overrightarrow{OP} + \\overrightarrow{OF_2}) \\cdot \\overrightarrow{F_2P} = 0$（$O$ 为坐标原点）且 $|PF_1| = \\lambda|PF_2|$，则实数 $\\lambda$ 的值为（ ）。\nA. $3$　　B. $2$　　C. $\\sqrt{3}$　　D. $2\\sqrt{2}$',
        firstStepQuiz: {
          prompt: '看到向量等式 $(\\overrightarrow{OP} + \\overrightarrow{OF_2}) \\cdot \\overrightarrow{F_2P} = 0$，如何 $2$ 秒完成几何翻译？',
          options: [
            '写成 $(\\overrightarrow{OP} + \\overrightarrow{OF_2}) \\cdot (\\overrightarrow{OP} - \\overrightarrow{OF_2}) = 0 \\Rightarrow |OP| = |OF_2| = c \\Rightarrow \\angle F_1PF_2 = 90^\\circ$',
            '把点 $P(x_0, y_0)$ 和 $F_2(\\sqrt{10}, 0)$ 坐标代入展开求 $x_0, y_0$'
          ],
          correctIndex: 0,
          explain: '平方差展开即 $|OP|^2 - |OF_2|^2 = 0$，立得 $|OP| = c = \\frac{1}{2}|F_1F_2|$，直接锁定 $\\text{Rt}\\triangle F_1PF_2$！'
        },
        steps: [
          '**翻译直角条件**：因为 $\\overrightarrow{F_2P} = \\overrightarrow{OP} - \\overrightarrow{OF_2}$，原式即 $|\\overrightarrow{OP}|^2 - |\\overrightarrow{OF_2}|^2 = 0 \\Rightarrow |OP| = |OF_2| = |OF_1|$，故 $\\angle F_1PF_2 = 90^\\circ$。',
          '**面积法秒算两焦半径**：由方程知 $a = 2, b = \\sqrt{6}$。设 $|PF_1| = m, |PF_2| = n$，由第一定义 $m - n = 2a = 4$；由双曲线直角焦点三角形面积 $S = \\frac{1}{2}mn = b^2 = 6 \\Rightarrow mn = 12$。',
          '**解出比值**：联立 $m - n = 4$ 与 $mn = 12$，口算得 $m = 6, n = 2$，故 $\\lambda = \\frac{m}{n} = 3$，选 A。'
        ],
        trap: '用面积法 $mn = 2b^2 = 12$ 比用勾股定理 $m^2 + n^2 = 4c^2 = 40$ 联立更省算力，两者可互相验算！',
        answer: 'A. $3$'
      },
      {
        id: 'q-conic-5-3',
        source: '经典综合 · 焦点三角形外接圆与内切圆半径联动',
        stem: '设椭圆 $\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1$（$a > b > 0$）的焦点为 $F_1, F_2$，$P$ 是椭圆上一点，且 $\\angle F_1PF_2 = 60^\\circ$，若 $\\triangle F_1PF_2$ 的外接圆和内切圆的半径分别为 $R, r$，当 $R = 4r$ 时，椭圆的离心率为（ ）。\nA. $\\frac{4}{5}$　　B. $\\frac{2}{3}$　　C. $\\frac{1}{2}$　　D. $\\frac{2}{5}$',
        firstStepQuiz: {
          prompt: '要利用 $R = 4r$ 建立关于 $a, b, c$ 的方程，$R$ 和 $r$ 应分别用什么公式表出？',
          options: [
            '$R$ 用正弦定理 $\\frac{2c}{\\sin 60^\\circ} = 2R$，$r$ 用等面积法 $r = \\frac{2S}{2a + 2c} = \\frac{b^2\\tan 30^\\circ}{a + c}$',
            '用余弦定理求出 $|PF_1|, |PF_2|$ 后再用海伦公式分别算 $R$ 和 $r$'
          ],
          correctIndex: 0,
          explain: '正弦定理出 $R$、焦点三角形面积公式配合周长 $2a + 2c$ 出 $r$，全程不涉及点 $P$ 坐标与单边长度！'
        },
        steps: [
          '**正弦定理表 $R$**：由 $\\frac{2c}{\\sin 60^\\circ} = 2R$，得 $R = \\frac{2}{\\sqrt{3}}c$。',
          '**等面积法表 $r$**：$r = \\frac{2S_{\\triangle PF_1F_2}}{2a + 2c} = \\frac{2b^2\\tan 30^\\circ}{2(a + c)} = \\frac{\\sqrt{3}}{3} \\cdot \\frac{b^2}{a + c}$。',
          '**代入 $R = 4r$ 消去 $b^2$**：$\\frac{2\\sqrt{3}}{3}c = 4 \\cdot \\frac{\\sqrt{3}}{3} \\cdot \\frac{b^2}{a + c} \\Rightarrow c(a + c) = 2b^2 = 2(a^2 - c^2)$。',
          '**化齐次方程解 $e$**：整理得 $3c^2 + ac - 2a^2 = 0$，同除 $a^2$ 得 $3e^2 + e - 2 = 0 \\Rightarrow (3e - 2)(e + 1) = 0$，因为 $e > 0$，故 $e = \\frac{2}{3}$，选 B。'
        ],
        trap: '等面积法公式是 $r = \\frac{2S}{\\text{周长}}$，周长是 $2a + 2c$，约去 $2$ 后分母是 $a + c$，分子是 $S = b^2\\tan\\frac{\\theta}{2}$，切勿多乘或少乘 $2$！',
        answer: 'B. $\\frac{2}{3}$'
      }
    ]
  },
  {
    id: 'conic-6',
    topicId: 'conic',
    title: '6. 双曲线必会 $c$-$b$-$a$ 特征三角形与渐近线几何',
    triggerRule: '双曲线焦点到渐近线作垂线、渐近线充当线段垂直平分线，或以原点 $O$ 为圆心 $|OF|$ 为半径的圆与渐近线相交。',
    coreMethod:
      '双曲线选填最高频的两大黄金特征图（见图即秒，无需联立）：\n' +
      '① **焦点向渐近线作垂线模型**：过焦点 $F$ 向渐近线 $y = \\frac{b}{a}x$ 作垂线，垂足为 $H$，则 $\\text{Rt}\\triangle OHF$ 的三边恰好为**斜边 $|OF| = c$、垂线段 $|FH| = b$、原点到垂足 $|OH| = a$**！由此衍生 $\\cos\\theta = \\frac{a}{c} \\Rightarrow e = \\frac{1}{\\cos\\theta}$（$\\theta$ 为渐近线倾斜角）。\n' +
      '② **圆与渐近线交点模型**：以原点 $O$ 为圆心、$c$（$|OF|$）为半径的圆与渐近线在第一象限的交点坐标恰为 **$M(a, b)$**！注意 $M(a, b)$ 与右顶点 $B(a, 0)$ 横坐标相同，立得 **$MB \\perp x$ 轴（$\\angle MBA = 90^\\circ$）**！\n' +
      '③ **自带中点意识**：圆锥曲线中心 $O$ 永远是 $F_1F_2$ 的中点，只要看到另一条线段的中点（如垂直平分线），立刻触发**中位线定理**！',
    redLines: [
      '记忆“焦点到渐近线的距离恒为虚半轴长 $b$，原点到垂足的距离恒为实半轴长 $a$”，切勿把 $a$ 和 $b$ 标反！',
      '若焦点在 $y$ 轴上，焦点到渐近线的距离依然是虚半轴长 $b$（对应分母带负号的那个参数）。'
    ],
    questions: [
      {
        id: 'q-conic-6-1',
        source: '基础必会 · 焦点到渐近线距离秒求离心率',
        stem: '已知 $F_2$ 为双曲线 $C: \\frac{x^2}{a^2} - \\frac{y^2}{b^2} = 1$（$a > 0, b > 0$）的右焦点，$F_2$ 到 $y = \\frac{b}{a}x$ 的距离为 $2a$，则双曲线的离心率为 （　）。',
        firstStepQuiz: {
          prompt: '看到“焦点 $F_2$ 到渐近线 $y = \\frac{b}{a}x$ 的距离为 $2a$”，最直接的翻译是？',
          options: [
            '由 $c$-$b$-$a$ 特征三角形知该距离恒为 $b$，直接得 $b = 2a$，赋值 $a = 1, b = 2 \\Rightarrow c = \\sqrt{5}$',
            '用点到直线距离公式 $\\frac{|bc|}{\\sqrt{a^2 + b^2}} = 2a$ 化简求解'
          ],
          correctIndex: 0,
          explain: '熟记“焦点到渐近线距离 $= b$”可省去点到直线距离化简步骤，直接写出 $b = 2a$ 秒算 $e = \\sqrt{5}$。'
        },
        steps: [
          '**套 $c$-$b$-$a$ 模型**：焦点 $F_2$ 到渐近线的距离恒为 $b$，由题意得 $b = 2a$。',
          '**赋值秒算 $e$**：令 $a = 1, b = 2$，则 $c = \\sqrt{a^2 + b^2} = \\sqrt{5}$，故 $e = \\frac{c}{a} = \\sqrt{5}$。'
        ],
        trap: '注意双曲线勾股关系是 $c^2 = a^2 + b^2$，别误写成椭圆的 $a^2 = b^2 + c^2$！',
        answer: '$\\sqrt{5}$'
      },
      {
        id: 'q-conic-6-2',
        source: '经典高频 · 渐近线作垂直平分线与中位线联动',
        stem: '已知 $F_1, F_2$ 分别为双曲线 $C: \\frac{x^2}{a^2} - \\frac{y^2}{b^2} = 1$（$a > 0, b > 0$）的左焦点和右焦点，$P$ 为 $C$ 上一点，若直线 $y = \\frac{b}{a}x$ 为线段 $PF_2$ 的垂直平分线，则该双曲线的离心率为（ ）。\nA. $\\sqrt{2}$　　B. $\\sqrt{3}$　　C. $\\sqrt{5}$　　D. $\\sqrt{6}$',
        firstStepQuiz: {
          prompt: '渐近线是 $PF_2$ 的垂直平分线（垂足 $H$ 为 $PF_2$ 中点），如何结合中心 $O$ 瞬间读出 $|PF_1|$ 和 $|PF_2|$？',
          options: [
            '$OH$ 是 $\\triangle F_1PF_2$ 的中位线且 $OH = a, HF_2 = b$，故 $|PF_1| = 2a, |PF_2| = 2b$，直接代第一定义 $2b - 2a = 2a$',
            '求出 $F_2(c, 0)$ 关于直线 $y = \\frac{b}{a}x$ 的对称点 $P$ 坐标，代入双曲线方程解 $e$'
          ],
          correctIndex: 0,
          explain: '中位线瞬间给出 $|PF_1| = 2|OH| = 2a$，垂直平分线给出 $|PF_2| = 2|HF_2| = 2b$，一行第一定义秒杀！'
        },
        steps: [
          '**$c$-$b$-$a$ 三角形读半边**：设垂足为 $H$，由特征三角形知 $|OH| = a$，$|HF_2| = b$，且 $H$ 为 $PF_2$ 中点，故 $|PF_2| = 2b$。',
          '**中位线读另一焦半径**：因为 $O$ 为 $F_1F_2$ 中点、$H$ 为 $PF_2$ 中点，所以 $OH$ 是 $\\triangle F_1PF_2$ 的中位线，得 $|PF_1| = 2|OH| = 2a$（且 $PF_1 \\perp PF_2$）。',
          '**第一定义求 $e$**：点 $P$ 在左支上（$|PF_2| > |PF_1|$），故 $2b - 2a = 2a \\Rightarrow b = 2a$，令 $a = 1, b = 2$ 得 $c = \\sqrt{5}$，故 $e = \\sqrt{5}$，选 C。'
        ],
        trap: '不要漏看“$O$ 是 $F_1F_2$ 中点”这一隐含条件！一旦连上 $PF_1$，中位线直接把整道题降维成口算题。',
        answer: 'C. $\\sqrt{5}$'
      },
      {
        id: 'q-conic-6-3',
        source: '模型妙用 · 圆与渐近线交点 $(a, b)$ 隐藏直角',
        stem: '设 $A, B$ 为双曲线 $\\frac{x^2}{4} - y^2 = 1$ 的左、右顶点，$F$ 为双曲线的右焦点，以原点 $O$ 为圆心、$|OF|$ 为半径的圆与双曲线的一条渐近线的一个交点为 $M$，连接 $AM, BM$，则 $\\tan\\angle AMB =$（ ）。\nA. $4$　　B. $\\sqrt{5}$　　C. $2$　　D. $\\sqrt{6}$',
        firstStepQuiz: {
          prompt: '求出交点 $M(a, b)$ 后，为什么求 $\\tan\\angle AMB$ 根本不需要用两直线夹角公式？',
          options: [
            '因为 $M(a, b)$ 与右顶点 $B(a, 0)$ 横坐标相同，故 $MB \\perp x$ 轴，$\\triangle ABM$ 是直角三角形，直接读 $\\tan\\angle AMB = \\frac{|AB|}{|MB|} = \\frac{2a}{b}$',
            '用向量的数量积算出 $\\cos\\angle AMB$ 后再转化为正切'
          ],
          correctIndex: 0,
          explain: '认出 $M(a, b)$ 与 $B(a, 0)$ 竖直对齐（$\\angle MBA = 90^\\circ$），直角三角形对边比邻边 $\\frac{2a}{b} = 4$ 一步秒杀！'
        },
        steps: [
          '**秒定交点 $M$**：由模型二，以 $O$ 为圆心、$c$ 为半径的圆与第一象限渐近线交点恰为 $M(a, b)$（这里 $a = 2, b = 1$，故 $M(2, 1)$）。',
          '**识别直角三角形**：右顶点 $B(a, 0) = (2, 0)$ 与 $M(2, 1)$ 横坐标相等，故 $MB \\perp AB$（$\\angle MBA = 90^\\circ$），且 $|AB| = 2a = 4, |MB| = b = 1$。',
          '**直接读正切**：在 $\\text{Rt}\\triangle ABM$ 中，$\\tan\\angle AMB = \\frac{|AB|}{|MB|} = \\frac{2a}{b} = 4$，选 A。'
        ],
        trap: '切勿把 $\\tan\\angle AMB$ 看反成 $\\frac{b}{2a}$！画简图盯紧角 $\\angle AMB$ 的对边是水平实轴 $AB = 2a$、邻边是竖直线段 $MB = b$。',
        answer: 'A. $4$'
      }
    ]
  },
  {
    id: 'conic-7',
    topicId: 'conic',
    title: '7. 代点法求离心率（消元与齐次方程）',
    triggerRule: '几何条件能把曲线上某个关键点 $P$ 的坐标用 $a, b, c$ 表示出来（常借助面积比、相似三角形或射影定理），求椭圆或双曲线离心率。',
    coreMethod:
      '① **底层通法**：$a, b, c$ 三个未知数自带勾股方程，只要把曲线上一点 $P$ 的坐标用 $a, b, c$ 表示出来**代入曲线方程**，必然得到关于 $a, b, c$ 的齐次方程，消去 $b^2$ 后立刻解出 $e$！\n' +
      '② **两大找坐标利器**：\n' +
      '  • **面积比 $\\to$ 线段比 $\\to$ 相似定坐标**：共底/共高三角形面积比转化为线段分点比，利用“通径半长 $\\frac{b^2}{a}$”按相似比秒写另一交点坐标；\n' +
      '  • **射影定理定坐标**：在双曲线 $c$-$b$-$a$ 直角三角形中，由射影定理 $b^2 = x_Q \\cdot c$ 与面积法 $|y_Q| = \\frac{ab}{c}$，可直接写出点 $Q$ 坐标！\n' +
      '③ **一题双解思维**：能用代点法的矩形/焦点构型题，往往也能用“第一定义 + 中线定理”纯几何秒杀，考场哪条路顺走哪条！',
    redLines: [
      '代点后化简齐次方程时，先去分母并把 $b^2$ 统一替换（椭圆换 $a^2 - c^2$，双曲线换 $c^2 - a^2$），切忌保留三个字母来回倒腾！',
      '利用相似写坐标时务必注意**正负号**（如点在第四象限时纵坐标带负号），虽然平方后不影响结果，但画图定位能防止比例算错。'
    ],
    questions: [
      {
        id: 'q-conic-7-1',
        source: '经典代点母题 · 面积比转相似定坐标求离心率',
        stem: '已知椭圆 $\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1$（$a > b > 0$）的左、右焦点分别为 $F_1, F_2$，过 $F_1$ 且与 $x$ 轴垂直的直线交椭圆于 $A, B$ 两点，直线 $AF_2$ 与椭圆的另一个交点为 $C$，若 $S_{\\triangle ABC} = 3S_{\\triangle BCF_2}$，则椭圆的离心率为（ ）。\nA. $\\frac{3\\sqrt{3}}{10}$　　B. $\\frac{\\sqrt{10}}{5}$　　C. $\\frac{\\sqrt{3}}{3}$　　D. $\\frac{\\sqrt{5}}{5}$',
        firstStepQuiz: {
          prompt: '已知 $A\\left(-c, \\frac{b^2}{a}\\right)$ 且 $S_{\\triangle ABC} = 3S_{\\triangle BCF_2}$，如何用最简方式求出点 $C$ 的坐标？',
          options: [
            '由共高面积比得 $\\frac{|AC|}{|CF_2|} = 3 \\Rightarrow \\frac{|AF_2|}{|CF_2|} = 2$，由相似三角形秒写 $C\\left(2c, -\\frac{b^2}{2a}\\right)$ 代入椭圆方程',
            '写出直线 $AF_2$ 的方程与椭圆联立，用韦达定理求点 $C$ 的横纵坐标'
          ],
          correctIndex: 0,
          explain: '面积比直接转线段比 $2:1$，借助 $A\\left(-c, \\frac{b^2}{a}\\right)$ 和 $F_2(c, 0)$，心算相似即可写出 $C\\left(2c, -\\frac{b^2}{2a}\\right)$，完全跳过联立！'
        },
        steps: [
          '**面积比转线段比**：$\\triangle ABC$ 与 $\\triangle BCF_2$ 同以 $B$ 到直线 $AC$ 的距离为高，故 $\\frac{|AC|}{|CF_2|} = 3$，从而 $\\frac{|AF_2|}{|CF_2|} = \\frac{2}{1}$。',
          '**相似秒写 $C$ 点坐标**：由 $AB \\perp x$ 轴得 $A\\left(-c, \\frac{b^2}{a}\\right)$，$F_1(-c, 0), F_2(c, 0)$。由相似比 $2:1$ 得 $C$ 到 $x$ 轴距离为 $\\frac{b^2}{2a}$，水平距 $F_2$ 为 $\\frac{2c}{2} = c$，故 $C\\left(2c, -\\frac{b^2}{2a}\\right)$。',
          '**代点消元求 $e$**：将 $C$ 代入椭圆方程 $\\frac{4c^2}{a^2} + \\frac{b^2}{4a^2} = 1 \\Rightarrow 16c^2 + (a^2 - c^2) = 4a^2 \\Rightarrow 15c^2 = 3a^2 \\Rightarrow e^2 = \\frac{1}{5} \\Rightarrow e = \\frac{\\sqrt{5}}{5}$，选 D。'
        ],
        trap: '注意 $S_{\\triangle ABC} = 3S_{\\triangle BCF_2}$ 推出的是 $|AC| = 3|CF_2|$，所以 $|AF_2| : |CF_2| = 2 : 1$，千万别错写成 $3:1$！',
        answer: 'D. $\\frac{\\sqrt{5}}{5}$'
      },
      {
        id: 'q-conic-7-2',
        source: '一题双解 · 射影定理代点法 vs 几何中线定理',
        stem: '设双曲线 $C: \\frac{x^2}{a^2} - \\frac{y^2}{b^2} = 1$（$a > 0, b > 0$）的右焦点为 $F$，$O$ 为坐标原点，若双曲线及其渐近线上各存在一点使得四边形 $OPFQ$ 为矩形，则其离心率为（ ）。\nA. $\\sqrt{3}$　　B. $2$　　C. $\\sqrt{5}$　　D. $\\sqrt{6}$',
        firstStepQuiz: {
          prompt: '矩形 $OPFQ$ 中 $P$ 在渐近线上、$Q$ 在双曲线上，且 $OF$ 为对角线，如何快速锁定 $Q$ 的坐标？',
          options: [
            '由矩形与 $c$-$b$-$a$ 特征三角形知 $|OQ| = b, |QF| = a$，用射影定理与面积法秒得 $Q\\left(\\frac{b^2}{c}, -\\frac{ab}{c}\\right)$ 代入双曲线',
            '设 $P(x_1, \\frac{b}{a}x_1)$，由 $OP \\perp PF$ 求 $x_1$ 后再算 $Q$ 坐标'
          ],
          correctIndex: 0,
          explain: '矩形 $OPFQ$ 把 $c$-$b$-$a$ 三角形对称复制到了下方！射影定理一行写出 $Q$ 坐标，代入因式分解秒出 $e = \\sqrt{3}$。'
        },
        steps: [
          '**法一（射影定理代点法）**：因为 $P$ 在渐近线上且 $\\angle OPF = 90^\\circ$，由 $c$-$b$-$a$ 特征三角形得 $|OP| = a, |PF| = b$，故矩形中 $|OQ| = b, |QF| = a$。由射影定理 $b^2 = x_Q \\cdot c \\Rightarrow x_Q = \\frac{b^2}{c}$，由面积法 $|y_Q| = \\frac{ab}{c}$，即 $Q\\left(\\frac{b^2}{c}, -\\frac{ab}{c}\\right)$。',
          '**代入双曲线化简**：$\\frac{b^4}{a^2 c^2} - \\frac{a^2}{c^2} = 1 \\Rightarrow b^4 - a^4 = a^2 c^2 \\Rightarrow (b^2 - a^2)(b^2 + a^2) = a^2 c^2$。因为 $b^2 + a^2 = c^2$，约去 $c^2$ 得 $b^2 = 2a^2 \\Rightarrow c^2 = 3a^2 \\Rightarrow e = \\sqrt{3}$。',
          '**法二（几何中线定理验算）**：连接 $QF_1$，由第一定义 $|QF_1| - |QF| = 2a$ 且 $|QF| = a$ 得 $|QF_1| = 3a$；在 $\\triangle F_1QF$ 中 $O$ 是中点，由中线定理 $(3a)^2 + a^2 = 2(b^2 + c^2) \\Rightarrow 5a^2 = (c^2 - a^2) + c^2 \\Rightarrow e^2 = 3 \\Rightarrow e = \\sqrt{3}$，选 A。'
        ],
        trap: '注意审题顺序“四边形 $OPFQ$”，说明对角线是 $OF$ 和 $PQ$，而不是 $OQ$ 和 $PF$！画图顺序错了会完全偏题。',
        answer: 'A. $\\sqrt{3}$'
      }
    ]
  },
  {
    id: 'conic-8',
    topicId: 'conic',
    title: '8. 中点弦问题：点差法与抛物线中点-斜率公式',
    triggerRule: '题目同时出现“弦的中点”与“弦的斜率”（或隐含共中点条件 $|MA| = |NB|$），求曲线方程、直线方程或抛物线参数 $p$。',
    coreMethod:
      '① **椭圆/双曲线点差法结论**（焦点在 $x$ 轴上，弦 $AB$ 中点为 $P$）：\n' +
      '   $$k_{AB} \\cdot k_{OP} = e^2 - 1 = \\begin{cases} -\\frac{b^2}{a^2} & (\\text{椭圆}) \\\\ \\frac{b^2}{a^2} & (\\text{双曲线}) \\end{cases}$$\n' +
      '  （若焦点在 $y$ 轴上，则对应为 $-\\frac{a^2}{b^2}$ 与 $\\frac{a^2}{b^2}$）。\n' +
      '② **共中点隐性翻译**：直线与曲线交于 $A, B$，与坐标轴（或另一曲线）交于 $M, N$，看到 **$|MA| = |NB|$**，立刻翻译为 **$AB$ 与 $MN$ 共中点 $P$**，直接把 $AB$ 的点差法嫁接到 $MN$ 的截距中点上！\n' +
      '③ **抛物线中点-斜率公式**：\n' +
      '  • 对于 $y^2 = 2px$：$k_{AB} = \\frac{2p}{y_1 + y_2} = \\frac{p}{y_M}$（$y_M$ 为弦 $AB$ 中点纵坐标）；\n' +
      '  • 对于 $x^2 = 2py$：$k_{AB} = \\frac{x_1 + x_2}{2p} = \\frac{x_M}{p}$（$x_M$ 为弦 $AB$ 中点横坐标）。',
    redLines: [
      '点差法用于双曲线求直线方程时，**必须检验直线与双曲线是否真的有两交点**（中点在双曲线“外侧”可能无交点），椭圆中点只要在椭圆内部则必有两交点。',
      '抛物线 $y^2 = 2px$ 的中点斜率公式是 $k_{AB} = \\frac{p}{y_M}$（分母是中点纵坐标 $y_M$，不是 $2y_M$！），推导只需两秒：$\\frac{y_1 - y_2}{\\frac{y_1^2 - y_2^2}{2p}} = \\frac{2p}{y_1 + y_2} = \\frac{p}{y_M}$。'
    ],
    questions: [
      {
        id: 'q-conic-8-1',
        source: '经典母题 · 点差法秒求椭圆方程',
        stem: '已知椭圆 $E: \\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1$（$a > b > 0$）的右焦点为 $F(3, 0)$，过点 $F$ 的直线交椭圆 $E$ 于 $A, B$ 两点。若 $AB$ 的中点坐标为 $(1, -1)$，则 $E$ 的方程为（ ）。\nA. $\\frac{x^2}{45} + \\frac{y^2}{36} = 1$　　B. $\\frac{x^2}{36} + \\frac{y^2}{27} = 1$　　C. $\\frac{x^2}{27} + \\frac{y^2}{18} = 1$　　D. $\\frac{x^2}{18} + \\frac{y^2}{9} = 1$',
        firstStepQuiz: {
          prompt: '已知焦点 $F(3, 0)$ 和弦中点 $P(1, -1)$，怎么 $5$ 秒求出 $\\frac{b^2}{a^2}$？',
          options: [
            '由 $F, P$ 算 $k_{AB} = k_{FP} = \\frac{1}{2}$、由 $O, P$ 算 $k_{OP} = -1$，直接代点差法 $k_{AB} \\cdot k_{OP} = -\\frac{b^2}{a^2}$',
            '写出直线 $FP$ 方程 $y = \\frac{1}{2}(x - 3)$ 与椭圆联立，用韦达定理 $x_1 + x_2 = 2$ 解 $a, b$'
          ],
          correctIndex: 0,
          explain: '触发词“中点 + 直线过已知点（可算斜率）”$\\Rightarrow$ 点差法无脑秒杀！'
        },
        steps: [
          '**算两斜率**：$k_{AB} = k_{FP} = \\frac{-1 - 0}{1 - 3} = \\frac{1}{2}$，$k_{OP} = \\frac{-1 - 0}{1 - 0} = -1$。',
          '**套点差法结论**：$-\\frac{b^2}{a^2} = k_{AB} \\cdot k_{OP} = -\\frac{1}{2} \\Rightarrow a^2 = 2b^2$。',
          '**联立 $c = 3$ 求解**：由 $a^2 - b^2 = c^2 = 9$ 得 $b^2 = 9, a^2 = 18$，故椭圆方程为 $\\frac{x^2}{18} + \\frac{y^2}{9} = 1$，选 D。'
        ],
        trap: '计算 $k_{FP}$ 时别把分子分母顺序写反，也别漏掉点差法公式右边的负号。',
        answer: 'D. $\\frac{x^2}{18} + \\frac{y^2}{9} = 1$'
      },
      {
        id: 'q-conic-8-2',
        source: '2022新高考二卷 · 共中点翻译与点差法',
        stem: '已知直线 $l$ 与椭圆 $\\frac{x^2}{6} + \\frac{y^2}{3} = 1$ 在第一象限交于 $A, B$ 两点，$l$ 与 $x$ 轴、$y$ 轴分别相交于 $M, N$ 两点，且 $|MA| = |NB|$，$|MN| = 2\\sqrt{3}$，则直线 $l$ 的方程为 （　）。',
        firstStepQuiz: {
          prompt: '条件 $|MA| = |NB|$ 怎么转化为点差法的可用条件？',
          options: [
            '推出 $AB$ 与 $MN$ 共中点 $P\\left(\\frac{m}{2}, \\frac{n}{2}\\right)$，立刻用点差法 $k_{MN} \\cdot k_{OP} = -\\frac{b^2}{a^2}$ 求出截距比 $\\frac{n}{m}$',
            '设直线 $y = kx + b$，联立椭圆用弦长公式硬算 $|MA| = |NB|$'
          ],
          correctIndex: 0,
          explain: '“共中点”把 $A, B$ 彻底隐藏掉，直接对截距点 $M(m, 0), N(0, n)$ 用点差法 + 勾股定理，三行出方程！'
        },
        steps: [
          '**共中点设截距**：由 $|MA| = |NB|$ 知 $AB$ 的中点 $P$ 也是 $MN$ 的中点。设 $M(m, 0), N(0, n)$（$m > 0, n > 0$），则 $P\\left(\\frac{m}{2}, \\frac{n}{2}\\right)$，且 $m^2 + n^2 = |MN|^2 = 12$。',
          '**点差法求截距比**：$k_{AB} = k_{MN} = -\\frac{n}{m}$，$k_{OP} = \\frac{n}{m}$。由点差法 $k_{AB} \\cdot k_{OP} = -\\frac{3}{6} = -\\frac{1}{2}$，得 $-\\frac{n^2}{m^2} = -\\frac{1}{2} \\Rightarrow m^2 = 2n^2$。',
          '**解出截距写方程**：联立 $m^2 + n^2 = 12$ 与 $m^2 = 2n^2$，得 $n^2 = 4, m^2 = 8$，即 $n = 2, m = 2\\sqrt{2}$。直线截距式为 $\\frac{x}{2\\sqrt{2}} + \\frac{y}{2} = 1$，即 $y = -\\frac{\\sqrt{2}}{2}x + 2$。'
        ],
        trap: '因为交点在第一象限，所以 $m > 0, n > 0$，斜率必为负值 $-\\frac{\\sqrt{2}}{2}$，别漏负号！',
        answer: '$y = -\\frac{\\sqrt{2}}{2}x + 2$'
      },
      {
        id: 'q-conic-8-3',
        source: '经典母题 · 抛物线中点-斜率公式秒杀',
        stem: '已知抛物线 $C: y^2 = 2px$（$p > 0$），倾斜角为 $\\frac{\\pi}{6}$ 的直线交 $C$ 于 $A, B$ 两点，若线段 $AB$ 中点的纵坐标为 $2\\sqrt{3}$，则 $p$ 的值为（ ）。\nA. $\\frac{1}{2}$　　B. $1$　　C. $2$　　D. $4$',
        firstStepQuiz: {
          prompt: '已知抛物线 $y^2 = 2px$ 弦的倾斜角与中点纵坐标，最快求出 $p$ 的等式是？',
          options: [
            '直接代抛物线中点-斜率公式 $k_{AB} = \\frac{p}{y_M}$，即 $\\frac{\\sqrt{3}}{3} = \\frac{p}{2\\sqrt{3}}$',
            '设直线方程代入 $y^2 = 2px$ 消去 $x$，用韦达定理求 $y_1 + y_2 = 4\\sqrt{3}$ 解 $p$'
          ],
          correctIndex: 0,
          explain: '公式 $k_{AB} = \\frac{p}{y_M}$ 直接一步口算 $p = 2\\sqrt{3} \\times \\frac{\\sqrt{3}}{3} = 2$。'
        },
        steps: [
          '**套用公式**：由抛物线中点-斜率关系 $k_{AB} = \\frac{2p}{y_1 + y_2} = \\frac{p}{y_M}$。',
          '**代入求解**：已知 $k_{AB} = \\tan\\frac{\\pi}{6} = \\frac{\\sqrt{3}}{3}$，$y_M = 2\\sqrt{3}$，故 $\\frac{\\sqrt{3}}{3} = \\frac{p}{2\\sqrt{3}} \\Rightarrow p = 2$，选 C。'
        ],
        trap: '牢记分母是中点纵坐标 $y_M = \\frac{y_1 + y_2}{2}$ 对应分子 $p$；若写 $y_1 + y_2$ 则分子是 $2p$，切勿混用导致差 $2$ 倍！',
        answer: 'C. $2$'
      }
    ]
  },
  {
    id: 'conic-9',
    topicId: 'conic',
    title: '9. 两线段和差最值问题（定义转化与三点共线）',
    triggerRule: '动点 $P$ 在圆锥曲线上，求“$P$ 到焦点距离与 $P$ 到定点（或定直线）距离”的和或差的最值。',
    coreMethod:
      '核心思想：**用第一/第二定义把焦半径“换轨”成折线或到准线距离，再用三角形“两边之和 $\\ge$ 第三边、两边之差 $\\le$ 第三边”（垂线段最短 / 三点共线）一击锁定最值！**\n' +
      '四大必背构型：\n' +
      '① **抛物线内定点 $B$ 求 $(AF + AB)_{\\min}$**：用第二定义换 $AF = AA\'$（到准线距离），则 $(AA\' + AB)_{\\min} = BB\'$（过 $B$ 作准线垂线）；\n' +
      '② **抛物线外定点 $B$ 求 $(AF + AB)_{\\min}$**：$B, F$ 分居抛物线两侧，直接连线段 $BF$，最小值为 $|BF|$；\n' +
      '③ **椭圆求 $(AB - AF_2)_{\\min}$**：用第一定义换 $AF_2 = 2a - AF_1$，化为 $(AB + AF_1)_{\\min} - 2a = |BF_1| - 2a$；\n' +
      '④ **双曲线右支动点求 $(|PF_1| + |PQ|)_{\\min}$**（$Q$ 为 $P$ 在渐近线上射影）：用第一定义换 $|PF_1| = |PF_2| + 2a$，化为 $(|PF_2| + |PQ|)_{\\min} + 2a = b + 2a$（$F_2$ 到渐近线的垂线段长恰为 $b$）！',
    redLines: [
      '转化前**必须画草图判断定点在曲线内部还是外部**！例如抛物线 $y^2 = 4x$ 与定点 $B$，把 $B$ 坐标代入 $y^2 - 4x$：小于 $0$ 在内部（需转准线），大于 $0$ 在外部（直接连 $BF$）！',
      '双曲线换元时要看清动点在**左支还是右支**：右支点满足 $|PF_1| = |PF_2| + 2a$，左支点满足 $|PF_2| = |PF_1| + 2a$，符号别写反。'
    ],
    questions: [
      {
        id: 'q-conic-9-1',
        source: '经典母题 · 抛物线内定点转准线垂距',
        stem: '动点 $A$ 在抛物线 $y^2 = 4x$ 上，定点 $B(2015, 0)$，抛物线的焦点为 $F$，求 $|AF| + |AB|$ 的最小值。',
        firstStepQuiz: {
          prompt: '点 $B(2015, 0)$ 在抛物线内部，求 $|AF| + |AB|$ 最小值的关键转化是？',
          options: [
            '用抛物线定义把 $|AF|$ 换成 $A$ 到准线 $x = -1$ 的距离 $|AA\'|$，最小值为 $B$ 到准线的垂距 $|BB\'|$',
            '直接连接 $BF$，最小值为 $|BF| = 2014$'
          ],
          correctIndex: 0,
          explain: '因为 $B(2015, 0)$ 与 $F(1, 0)$ 都在抛物线内部（线段 $BF$ 与抛物线无交点），不能直接取 $|BF|$，必须通过定义转到准线！'
        },
        steps: [
          '**判定点位**：将 $B(2015, 0)$ 代入 $y^2 - 4x = -8060 < 0$，知 $B$ 在抛物线内部。',
          '**定义转化**：抛物线准线为 $x = -1$，过 $A$ 作准线垂线垂足为 $A\'$，则 $|AF| = |AA\'|$。',
          '**三点共线取最小**：$(|AF| + |AB|)_{\\min} = (|AA\'| + |AB|)_{\\min} = |BB\'| = 2015 - (-1) = 2016$。'
        ],
        trap: '千万别不判点位直接算 $|BF| = 2014$！此时 $A$ 根本取不到线段 $BF$ 上（最小横坐标为 $0$，折线经原点长为 $1 + 2015 = 2016$，与转准线一致）。',
        answer: '$2016$'
      },
      {
        id: 'q-conic-9-2',
        source: '经典综合 · 双曲线定义转化联动 $c$-$b$-$a$ 距离',
        stem: '已知 $P$ 是双曲线 $C: \\frac{x^2}{2} - y^2 = 1$ 右支上一点，直线 $l$ 是双曲线的一条渐近线，$P$ 在 $l$ 上的射影为 $Q$，$F_1$ 是双曲线的左焦点，则 $|PF_1| + |PQ|$ 的最小值是 （　）。',
        firstStepQuiz: {
          prompt: '动点 $P$ 在双曲线右支上，如何把左焦半径 $|PF_1|$ 转化为靠近右支的线段？',
          options: [
            '由第一定义换 $|PF_1| = |PF_2| + 2a$，再用垂线段最短得 $(|PF_2| + |PQ|)_{\\min} = F_2$ 到渐近线距离 $b$',
            '设 $P(\\sqrt{2}\\sec\\theta, \\tan\\theta)$，直接把 $|PF_1| + |PQ|$ 写成 $\\theta$ 的函数求导'
          ],
          correctIndex: 0,
          explain: '定义把左焦半径翻到右焦点 $F_2$，再叠加双曲线“焦点到渐近线距离 $= b$”结论，两步零计算秒杀！'
        },
        steps: [
          '**定义换元**：由方程知 $a = \\sqrt{2}, b = 1$。因为 $P$ 在右支上，故 $|PF_1| = |PF_2| + 2a = |PF_2| + 2\\sqrt{2}$。',
          '**三点共线取垂距**：$|PF_1| + |PQ| = (|PF_2| + |PQ|) + 2\\sqrt{2} \\ge d(F_2, l) + 2\\sqrt{2}$。',
          '**套焦点到渐近线距离**：$F_2$ 到渐近线 $l$ 的距离恒为 $b = 1$（且垂线段必与右支有交点），故最小值为 $1 + 2\\sqrt{2}$。'
        ],
        trap: '注意验证等号能否取到：过 $F_2$ 向渐近线作垂线，垂足坐标在渐近线上且位于双曲线外侧，线段 $F_2H$ 必然穿过双曲线右支，故等号可取！',
        answer: '$1 + 2\\sqrt{2}$'
      }
    ]
  },
  {
    id: 'conic-10',
    topicId: 'conic',
    title: '10. 复杂几何构型转化与中线定理（双余弦、角平分线补全、中线定理）',
    triggerRule: '焦点三角形结合等边/中位线/平行垂直/角平分线垂线，或已知 $\\cos\\angle F_1PF_2$ 求中线 $|OP|$、已知垂足与另一焦点距离求离心率。',
    coreMethod:
      '压轴选填四大几何核武器：\n' +
      '① **第一定义设单参**：遇等边三角形或中位线平行垂直，设最小焦半径为 $m$（或 $a$），用第一定义把全图焦半径全标出来，再代入勾股定理或余弦定理。\n' +
      '② **双余弦模型**：共线互补两角 $\\alpha + \\beta = \\pi \\Rightarrow \\cos\\alpha + \\cos\\beta = 0$，对相邻两个焦点三角形分别写余弦定理，配系数相加直接消去 $\\cos$ 项，一步出 $a, c$ 关系！\n' +
      '③ **角平分线 + 垂线 $\\Rightarrow$ 三线合一补全等腰**：看到 $M$ 在 $\\angle F_1PF_2$ 角平分线上且 $F_1M \\perp MP$，立刻延长 $F_1M$ 交 $PF_2$（或其延长线）于 $S$，立得 $M$ 为 $F_1S$ 中点、$|PS| = |PF_1|$，再用中位线秒得 $|OM| = \\frac{1}{2}|F_2S| = \\frac{1}{2}||PF_1| - |PF_2||$！\n' +
      '④ **中线定理（顶级必背）**：在 $\\triangle PF_1F_2$ 中，$O$ 为 $F_1F_2$ 中点，恒有：\n' +
      '   $$|PF_1|^2 + |PF_2|^2 = 2\\left(|PO|^2 + c^2\\right)$$',
    redLines: [
      '角平分线补全等腰后求 $|OM|$ 范围，若题目限定 $P$ 不在坐标轴上（如 $xy \\neq 0$），焦半径 $|PF_1|$ 只能取开区间 $(a - c, a + c)$，端点值必须剔除！',
      '使用中线定理求 $|OP|$ 时，别急着单求 $m$ 和 $n$，直接利用 $m + n = 2a$ 与余弦定理整体算出 $m^2 + n^2$ 代入中线定理即可！'
    ],
    questions: [
      {
        id: 'q-conic-10-1',
        source: '经典构型 · 等边三角形联动双支定义',
        stem: '已知 $F_1, F_2$ 分别为双曲线 $\\frac{x^2}{a^2} - \\frac{y^2}{b^2} = 1$（$a > 0, b > 0$）的左焦点和右焦点，点 $P$ 在双曲线的左支上，$PF_2$ 与双曲线的右支交于点 $Q$，若 $\\triangle PF_1Q$ 为等边三角形，则该双曲线的离心率为（ ）。\nA. $\\sqrt{2}$　　B. $2$　　C. $\\sqrt{5}$　　D. $\\sqrt{7}$',
        firstStepQuiz: {
          prompt: '点 $P$ 在左支、$Q$ 在右支且 $\\triangle PF_1Q$ 为等边三角形，第一步应如何标注各边长？',
          options: [
            '设等边边长 $|PF_1| = |PQ| = |QF_1| = m$，由 $P$ 的定义先得 $|QF_2| = 2a$，再由 $Q$ 的定义秒得 $m = 4a$',
            '设 $P, Q$ 坐标，利用旋转 $60^\\circ$ 公式解方程'
          ],
          correctIndex: 0,
          explain: '左右两支各用一次第一定义，瞬间把未知边长 $m$ 锁死为 $4a$，然后在 $\\triangle QF_1F_2$ 中用一次 $120^\\circ$ 余弦定理即可收工！'
        },
        steps: [
          '**两次第一定义锁边长**：设 $|PF_1| = |PQ| = |QF_1| = m$。因为 $P$ 在左支，$|PF_2| - |PF_1| = 2a \\Rightarrow (m + |QF_2|) - m = 2a \\Rightarrow |QF_2| = 2a$。又 $Q$ 在右支，$|QF_1| - |QF_2| = 2a \\Rightarrow m - 2a = 2a \\Rightarrow m = 4a$。',
          '**$120^\\circ$ 余弦定理求 $e$**：在 $\\triangle QF_1F_2$ 中，$|QF_1| = 4a, |QF_2| = 2a, |F_1F_2| = 2c$，$\\angle F_1QF_2 = 180^\\circ - 60^\\circ = 120^\\circ$。',
          '**算出离心率**：由余弦定理 $(2c)^2 = (4a)^2 + (2a)^2 - 2(4a)(2a)\\cos 120^\\circ = 16a^2 + 4a^2 + 8a^2 = 28a^2 \\Rightarrow e^2 = 7 \\Rightarrow e = \\sqrt{7}$，选 D。'
        ],
        trap: '余弦定理中 $\\cos 120^\\circ = -\\frac{1}{2}$，减号变加号是 $+8a^2$，切勿算成 $-8a^2$！',
        answer: 'D. $\\sqrt{7}$'
      },
      {
        id: 'q-conic-10-2',
        source: '2025浙江六校联盟5月联考 · 平行中位线与双勾股',
        stem: '已知双曲线 $C: \\frac{x^2}{a^2} - \\frac{y^2}{b^2} = 1$（$a > 0, b > 0$）的左、右焦点分别为 $F_1, F_2$，过 $F_1$ 的直线与 $C$ 的左、右支分别交于 $M, N$ 两点，且 $MN \\perp NF_2$，$OM \\parallel NF_2$，其中 $O$ 为坐标原点，则 $C$ 的离心率为（ ）。\nA. $5$　　B. $\\sqrt{17}$　　C. $4$　　D. $\\sqrt{13}$',
        firstStepQuiz: {
          prompt: '看到“$O$ 是 $F_1F_2$ 中点且 $OM \\parallel NF_2$”，第一时间应挖掘出什么几何结论？',
          options: [
            '$OM$ 是 $\\triangle F_1NF_2$ 的中位线 $\\Rightarrow M$ 为 $F_1N$ 中点，设 $|MF_1| = |MN| = m$，用定义把 $\\text{Rt}\\triangle MNF_2$ 三边全表出',
            '用斜率相等 $k_{OM} = k_{NF_2}$ 联立直线与双曲线方程'
          ],
          correctIndex: 0,
          explain: '中位线推出 $|MF_1| = |MN| = m$，紧接着在 $\\text{Rt}\\triangle MNF_2$ 中勾股解出 $m = 3a$，再对 $\\text{Rt}\\triangle F_1NF_2$ 勾股秒出 $e = \\sqrt{13}$！'
        },
        steps: [
          '**中位线设单参**：由 $O$ 为 $F_1F_2$ 中点且 $OM \\parallel NF_2$，知 $M$ 为 $F_1N$ 中点。设 $|MF_1| = |MN| = m$，则 $|NF_1| = 2m$。',
          '**第一定义表三边**：由 $N$ 在右支得 $|NF_2| = |NF_1| - 2a = 2m - 2a$；由 $M$ 在左支得 $|MF_2| = |MF_1| + 2a = m + 2a$。',
          '**小直角勾股解 $m$**：在 $\\text{Rt}\\triangle MNF_2$ 中，$m^2 + (2m - 2a)^2 = (m + 2a)^2 \\Rightarrow 4m^2 - 12am = 0 \\Rightarrow m = 3a$。',
          '**大直角勾股求 $e$**：在 $\\text{Rt}\\triangle F_1NF_2$ 中，$|NF_1| = 6a, |NF_2| = 4a$，故 $(2c)^2 = (6a)^2 + (4a)^2 = 52a^2 \\Rightarrow c^2 = 13a^2 \\Rightarrow e = \\sqrt{13}$，选 D。'
        ],
        trap: '注意 $M$ 在左支（$|MF_2| - |MF_1| = 2a$），$N$ 在右支（$|NF_1| - |NF_2| = 2a$），两支的减法方向相反！',
        answer: 'D. $\\sqrt{13}$'
      },
      {
        id: 'q-conic-10-3',
        source: '2025云南红河文山5月联考 · 中位线与双余弦模型',
        stem: '已知双曲线 $C: \\frac{x^2}{a^2} - \\frac{y^2}{b^2} = 1$（$a > 0, b > 0$）的两焦点分别为 $F_1, F_2$，过右焦点 $F_2$ 作直线 $l$ 交右支于 $A, B$ 两点，$\\overrightarrow{AB} = 3\\overrightarrow{AF_2}$，$M$ 为 $AF_1$ 中点，且 $||AF_1| - |AF_2|| = 4|OM|$，则双曲线 $C$ 的离心率为（ ）。\nA. $\\frac{\\sqrt{21}}{3}$　　B. $\\frac{\\sqrt{7}}{2}$　　C. $\\frac{7}{3}$　　D. $\\frac{7}{4}$',
        firstStepQuiz: {
          prompt: '由 $M$ 为 $AF_1$ 中点得出 $|AF_2| = a$ 后，全图已知四个焦半径长（$a, 2a, 3a, 4a$），如何一步求出 $c$ 与 $a$ 的关系？',
          options: [
            '对相邻互补的 $\\triangle F_1AF_2$ 与 $\\triangle F_1BF_2$ 分别列余弦定理，利用 $\\cos\\alpha + \\cos\\beta = 0$ 加权消元',
            '先用海伦公式算 $\\triangle F_1AB$ 面积，再反求高与 $c$'
          ],
          correctIndex: 0,
          explain: '共线互补两角用“双余弦模型”加权消去 $\\cos$ 是最稳的通法（也可用焦点弦定比公式 $|e\\cos\\theta| = \\frac{2-1}{2+1} = \\frac{1}{3}$ 配单余弦秒杀）！'
        },
        steps: [
          '**中位线与定义定全边**：$O, M$ 分别为 $F_1F_2, AF_1$ 中点，故 $|OM| = \\frac{1}{2}|AF_2|$。由 $2a = 4|OM| = 2|AF_2|$ 得 $|AF_2| = a$。由 $\\overrightarrow{AB} = 3\\overrightarrow{AF_2}$ 得 $|BF_2| = 2a$；再由右支第一定义得 $|AF_1| = 3a, |BF_1| = 4a$。',
          '**双余弦模型消元**：设 $\\angle BF_2F_1 = \\alpha, \\angle AF_2F_1 = \\beta$（$\\alpha + \\beta = \\pi \\Rightarrow \\cos\\alpha + \\cos\\beta = 0$）：\n  • $\\triangle F_1BF_2$：$(4a)^2 = 4c^2 + (2a)^2 - 8ac\\cos\\alpha$ ①\n  • $\\triangle F_1AF_2$：$(3a)^2 = 4c^2 + a^2 - 4ac\\cos\\beta$ ②',
          '**加权相加求 $e$**：① $+ 2 \\times$ ② 得 $16a^2 + 18a^2 = 12c^2 + 6a^2 \\Rightarrow 28a^2 = 12c^2 \\Rightarrow e^2 = \\frac{7}{3} \\Rightarrow e = \\frac{\\sqrt{21}}{3}$，选 A。'
        ],
        trap: '注意 $M$ 是 $AF_1$ 中点，所以 $OM$ 平行且等于 $\\frac{1}{2}AF_2$；另本题也能用焦点弦定比 $\\lambda = 2 \\Rightarrow e\\cos\\beta = \\frac{1}{3} \\Rightarrow \\cos\\beta = \\frac{a}{3c}$ 直接代入 ② 一步解出 $e^2 = \\frac{7}{3}$！',
        answer: 'A. $\\frac{\\sqrt{21}}{3}$'
      },
      {
        id: 'q-conic-10-4',
        source: '经典模型 · 角平分线加垂线补全等腰求范围',
        stem: '椭圆方程为 $\\frac{x^2}{16} + \\frac{y^2}{8} = 1$，$P$ 为椭圆上的动点（$xy \\neq 0$），$M$ 是 $\\angle F_1PF_2$ 角平分线上一点，且 $\\overrightarrow{F_1M} \\cdot \\overrightarrow{MP} = 0$，则 $|\\overrightarrow{OM}|$ 的取值范围是 （　）。',
        firstStepQuiz: {
          prompt: '看到“角平分线 $PM$ + 垂线 $F_1M \\perp PM$”，大脑瞬间应触发哪四个字？',
          options: [
            '“三线合一”：延长 $F_1M$ 交 $PF_2$ 于 $S$，补全等腰 $\\triangle PF_1S$，再用中位线转化 $|OM| = \\frac{1}{2}||PF_1| - |PF_2||$',
            '用角平分线定理 $\\frac{|PF_1|}{|PF_2|} = \\frac{|F_1D|}{|DF_2|}$ 建系硬算 $M$ 点轨迹'
          ],
          correctIndex: 0,
          explain: '“角平分线 + 垂线 $\\to$ 延长补全等腰三角形 + 中位线”是平面几何与圆锥曲线结合的经典满分套路！'
        },
        steps: [
          '**补全等腰三角形**：延长 $F_1M$ 交 $PF_2$（或其延长线）于点 $S$。因为 $PM$ 平分 $\\angle F_1PS$ 且 $PM \\perp F_1S$，由三线合一知 $M$ 为 $F_1S$ 中点，且 $|PS| = |PF_1|$。',
          '**中位线转化 $|OM|$**：因为 $O$ 为 $F_1F_2$ 中点、$M$ 为 $F_1S$ 中点，故 $|OM| = \\frac{1}{2}|F_2S| = \\frac{1}{2}||PF_1| - |PF_2||$。',
          '**第一定义化单变量**：由 $|PF_2| = 2a - |PF_1|$，得 $|OM| = ||PF_1| - a|$。',
          '**焦半径范围定区间**：由 $a = 4, b = 2\\sqrt{2}, c = 2\\sqrt{2}$ 及 $xy \\neq 0$（排除四顶点），得 $|PF_1| \\in (a - c, a + c)$，且 $|PF_1| \\neq a$（排除短轴端点），故 $|OM| = ||PF_1| - a| \\in (0, c) = (0, 2\\sqrt{2})$。'
        ],
        trap: '条件 $xy \\neq 0$ 排除了长轴顶点（对应 $c$）和短轴顶点（对应 $0$），因此两端均为开区间 $(0, 2\\sqrt{2})$，切勿写成闭区间！',
        answer: '$(0, 2\\sqrt{2})$'
      },
      {
        id: 'q-conic-10-5',
        source: '2023全国甲卷 · 中线定理秒求 $|OP|$',
        stem: '设 $O$ 为坐标原点，$F_1, F_2$ 为椭圆 $C: \\frac{x^2}{9} + \\frac{y^2}{6} = 1$ 的两个焦点，点 $P$ 在 $C$ 上，$\\cos\\angle F_1PF_2 = \\frac{3}{5}$，则 $|OP| =$（ ）。\nA. $\\frac{13}{5}$　　B. $\\frac{\\sqrt{30}}{2}$　　C. $\\frac{14}{5}$　　D. $\\frac{\\sqrt{35}}{2}$',
        firstStepQuiz: {
          prompt: '求焦点三角形中线 $|OP|$ 的长度，最快且最稳的公式组合是？',
          options: [
            '用第一定义与余弦定理整体算出 $|PF_1|^2 + |PF_2|^2$，直接代入中线定理 $|PF_1|^2 + |PF_2|^2 = 2(|OP|^2 + c^2)$',
            '用焦点三角形面积公式算出 $|y_P|$，代入椭圆方程求 $x_P^2$，再算 $\\sqrt{x_P^2 + y_P^2}$'
          ],
          correctIndex: 0,
          explain: '中线定理直接把 $|OP|^2$ 与 $m^2 + n^2$ 绑定，无需开根号找点 $P$ 坐标，计算丝滑零出错！'
        },
        steps: [
          '**读取基本量**：由方程知 $a = 3, b = \\sqrt{6}, c = \\sqrt{3}$，故 $m + n = 2a = 6$，$2c = 2\\sqrt{3}$（设 $m = |PF_1|, n = |PF_2|$）。',
          '**余弦定理整体求 $mn$**：由余弦定理 $(2c)^2 = m^2 + n^2 - 2mn\\cos\\theta = (m + n)^2 - 2mn(1 + \\cos\\theta)$，代入得 $12 = 36 - 2mn \\cdot \\frac{8}{5} \\Rightarrow \\frac{16}{5}mn = 24 \\Rightarrow mn = \\frac{15}{2}$。',
          '**算出 $m^2 + n^2$ 代中线定理**：$m^2 + n^2 = (m + n)^2 - 2mn = 36 - 15 = 21$。由中线定理 $m^2 + n^2 = 2(|OP|^2 + c^2)$ 得 $21 = 2(|OP|^2 + 3) \\Rightarrow |OP|^2 = \\frac{15}{2} \\Rightarrow |OP| = \\frac{\\sqrt{30}}{2}$，选 B。'
        ],
        trap: '把 $m^2 + n^2$ 配成 $(m + n)^2 - 2mn$ 时，与余弦定理原有的 $-2mn\\cos\\theta$ 合并是 $-2mn(1 + \\cos\\theta)$，切勿漏加 $1$！',
        answer: 'B. $\\frac{\\sqrt{30}}{2}$'
      }
    ]
  },
  {
    id: 'conic-11',
    topicId: 'conic',
    title: '11. 两曲线上点距离最值问题全总结（10大构型与切线垂直法）',
    triggerRule: '两动点分别在直线、圆、抛物线、椭圆或函数曲线上求两点距离（或距离平方）最值，或隐藏为多元代数式最值。',
    coreMethod:
      '全题型统一转化框架：\n' +
      '① **动点在圆上**：统统转化为**圆心到目标（直线 / 另一圆心 / 曲线）的距离 $\\pm r$**！\n' +
      '② **动点在椭圆/抛物线/函数曲线，另一点在直线上**（三大通法）：\n' +
      '  • 法一（平行切线法）：设与已知直线平行的切线，联立 $\\Delta = 0$ 求两平行线距离；\n' +
      '  • 法二（导数切点法）：对曲线求导令 $f\'(x) = k$ 秒找切点，再求切点到直线距离；\n' +
      '  • 法三（三角换元法）：椭圆设 $(a\\cos\\theta, b\\sin\\theta)$，代点到直线距离用辅助角公式秒出最值。\n' +
      '③ **水平/斜向截距最短**（如 $y = a$ 截两曲线得 $|AB|$）：过点作垂线转化为**点到直线垂距除以 $\\sin\\theta$**（定比缩放）！\n' +
      '④ **定点（圆心）到曲线最短距离**：用**切线垂直法**（法线过定点，$k_{\\text{切}} \\cdot k_{MP} = -1$）解切点；若是一点在圆上一点在椭圆上（圆心必在坐标轴上），直接写距离平方消去 $x_0^2$ 化为关于 $y_0 \\in [-b, b]$ 的二次函数求最值！\n' +
      '⑤ **代数式几何翻译**：看到 $(x - a)^2 + (\\ln x - b)^2$ 立刻认出是两点距离平方；看到 $|A| + B^2 = 0$ 拆出两条曲线方程！',
    redLines: [
      '用二次函数求圆心到椭圆上点的最值时，**必须检验对称轴是否在定义域 $y_0 \\in [-b, b]$ 内**！若对称轴在区间外，最值在端点处取得。',
      '代数式 $(a - c)^2 + (b - d)^2$ 是两点距离的**平方**，算出最短距离 $d$ 后千万别忘了平方！'
    ],
    questions: [
      {
        id: 'q-conic-11-1',
        source: '一题三法 · 椭圆与直线间最短距离及切点坐标',
        stem: '已知椭圆 $C_1: \\frac{x^2}{3} + y^2 = 1$ 与直线 $C_2: x + y - 4 = 0$，设点 $P$ 在 $C_1$ 上，点 $Q$ 在 $C_2$ 上，求 $|PQ|$ 的最小值及此时点 $P$ 的直角坐标。',
        firstStepQuiz: {
          prompt: '求椭圆上点到直线的最短距离，选填考场最省时的通法是？',
          options: [
            '三角换元设 $P(\\sqrt{3}\\cos\\theta, \\sin\\theta)$，代入点到直线距离公式用辅助角公式一步出最值与 $\\theta$',
            '把 $y = 4 - x$ 移到椭圆中心再作法线求交点'
          ],
          correctIndex: 0,
          explain: '三角换元只需 $3$ 行即可同时给出最短距离与切点坐标；此外“平行切线 $\\Delta = 0$”与“上半椭圆求导 $y\' = -1$”也都是必须掌握的通法。'
        },
        steps: [
          '**法一（三角换元，最快）**：设 $P(\\sqrt{3}\\cos\\theta, \\sin\\theta)$，则 $P$ 到直线距离 $d = \\frac{|\\sqrt{3}\\cos\\theta + \\sin\\theta - 4|}{\\sqrt{2}} = \\frac{\\left|2\\sin\\left(\\theta + \\frac{\\pi}{3}\\right) - 4\\right|}{\\sqrt{2}}$。',
          '**锁定最值与切点**：当 $\\sin\\left(\\theta + \\frac{\\pi}{3}\\right) = 1$（即 $\\theta + \\frac{\\pi}{3} = \\frac{\\pi}{2} \\Rightarrow \\theta = \\frac{\\pi}{6}$）时，$d_{\\min} = \\frac{|2 - 4|}{\\sqrt{2}} = \\sqrt{2}$，此时 $P\\left(\\sqrt{3}\\cos\\frac{\\pi}{6}, \\sin\\frac{\\pi}{6}\\right) = \\left(\\frac{3}{2}, \\frac{1}{2}\\right)$。',
          '**法二（平行切线验算）**：设切线 $y = -x + m$ 与椭圆联立得 $4x^2 - 6mx + 3m^2 - 3 = 0$，由 $\\Delta = 0$ 得 $m = \\pm 2$；取靠近的 $m = 2$，平行线距 $d = \\frac{|2 - 4|}{\\sqrt{2}} = \\sqrt{2}$，切点横坐标 $x = \\frac{6 \\times 2}{8} = \\frac{3}{2}$，$y = \\frac{1}{2}$。'
        ],
        trap: '注意验证三角换元中 $\\sin\\frac{\\pi}{6} = \\frac{1}{2}$，切勿粗心算错纵坐标！',
        answer: '$|PQ|_{\\min} = \\sqrt{2}$，此时 $P\\left(\\frac{3}{2}, \\frac{1}{2}\\right)$'
      },
      {
        id: 'q-conic-11-2',
        source: '经典转化 · 水平截距最值转垂距定比缩放',
        stem: '直线 $y = a$ 分别与直线 $y = 2x + 1$、曲线 $y = \\ln x + x$ 交于 $A, B$ 两点，则 $|AB|$ 的最小值为 （　）。',
        firstStepQuiz: {
          prompt: '$|AB|$ 是两曲线间的水平线段长，为什么不要硬解 $\\ln x + x = a$，而应作垂线转化？',
          options: [
            '过 $B$ 作直线 $y = 2x + 1$ 的垂线垂足为 $B\'$，由固定倾角 $\\tan\\theta = 2$ 得 $|AB| = \\frac{|BB\'|}{\\sin\\theta}$，转化为求点到直线最短垂距',
            '直接令 $2x_1 + 1 = \\ln x_2 + x_2$ 消去 $a$，把 $x_2 - x_1$ 当成二元函数求偏导'
          ],
          correctIndex: 0,
          explain: '水平线段 $|AB|$ 与垂线段 $|BB\'|$ 成固定倍数关系（$\\sin\\theta = \\frac{2\\sqrt{5}}{5}$），转化后用导数求平行切线一步秒杀！'
        },
        steps: [
          '**斜距转垂距**：过 $B$ 作 $BB\' \\perp$ 直线 $y = 2x + 1$。直线倾角满足 $\\tan\\theta = 2 \\Rightarrow \\sin\\theta = \\frac{2\\sqrt{5}}{5}$，故 $|AB| = \\frac{|BB\'|}{\\sin\\theta} = \\frac{\\sqrt{5}}{2}|BB\'|$，只需最小化 $|BB\'|$。',
          '**导数找平行切点**：对 $y = \\ln x + x$ 求导令 $y\' = \\frac{1}{x} + 1 = 2 \\Rightarrow x = 1$，得切点 $B(1, 1)$。',
          '**算垂距反推 $|AB|$**：切点 $(1, 1)$ 到 $2x - y + 1 = 0$ 的距离 $|BB\'|_{\\min} = \\frac{|2 - 1 + 1|}{\\sqrt{5}} = \\frac{2\\sqrt{5}}{5}$，故 $|AB|_{\\min} = \\frac{\\sqrt{5}}{2} \\cdot \\frac{2\\sqrt{5}}{5} = 1$。'
        ],
        trap: '记住 $\\sin\\theta = \\frac{|BB\'|}{|AB|}$，所以 $|AB|$ 是 $|BB\'|$ **除以** $\\sin\\theta$（斜边大于直角边），别乘反了！',
        answer: '$1$'
      },
      {
        id: 'q-conic-11-3',
        source: '经典模型 · 圆到抛物线最短距离（切线垂直法）',
        stem: '已知点 $P$ 在抛物线 $y^2 = x$ 上，点 $Q$ 在圆 $\\left(x + \\frac{1}{2}\\right)^2 + (y - 4)^2 = 1$ 上，则 $|PQ|$ 的最小值为（ ）。\nA. $\\frac{3\\sqrt{5}}{2} - 1$　　B. $\\frac{3\\sqrt{3}}{2} - 1$　　C. $2\\sqrt{3} - 1$　　D. $\\sqrt{10} - 1$',
        firstStepQuiz: {
          prompt: '先转化为 $|PQ|_{\\min} = |PM|_{\\min} - 1$（$M$ 为圆心）后，如何最快求出抛物线上离 $M\\left(-\\frac{1}{2}, 4\\right)$ 最近的点 $P$？',
          options: [
            '设 $P(y_0^2, y_0)$，用切线垂直法 $k_{\\text{切}} \\cdot k_{MP} = -1$（或距离平方求导）得 $y_0^3 + y_0 - 2 = 0$，瞪眼锁唯一实根 $y_0 = 1$',
            '过 $M$ 作抛物线切线，求两切点中点作为最近点 $P$'
          ],
          correctIndex: 0,
          explain: '定点到曲线最短距离必满足连线垂直于切线！列出三次方程 $y_0^3 + y_0 - 2 = 0$，因式分解 $(y_0 - 1)(y_0^2 + y_0 + 2) = 0$ 唯一解 $y_0 = 1$。'
        },
        steps: [
          '**圆上点转圆心**：圆心 $M\\left(-\\frac{1}{2}, 4\\right)$，半径 $r = 1$，故 $|PQ|_{\\min} = |PM|_{\\min} - 1$。',
          '**切线垂直法列方程**：设 $P(y_0^2, y_0)$（$y_0 > 0$，在上半支 $y = \\sqrt{x}$ 上），切线斜率 $k_{\\text{切}} = \\frac{1}{2\\sqrt{x}} = \\frac{1}{2y_0}$，连线斜率 $k_{MP} = \\frac{y_0 - 4}{y_0^2 + \\frac{1}{2}}$。',
          '**解出最近点 $P$**：由 $k_{\\text{切}} \\cdot k_{MP} = -1$ 得 $\\frac{y_0 - 4}{2y_0\\left(y_0^2 + \\frac{1}{2}\\right)} = -1 \\Rightarrow y_0^3 + y_0 - 2 = 0 \\Rightarrow (y_0 - 1)(y_0^2 + y_0 + 2) = 0$，唯一实根 $y_0 = 1$，即 $P(1, 1)$。',
          '**算距离减半径**：$|PM|_{\\min} = \\sqrt{\\left(1 + \\frac{1}{2}\\right)^2 + (1 - 4)^2} = \\frac{3\\sqrt{5}}{2}$，故 $|PQ|_{\\min} = \\frac{3\\sqrt{5}}{2} - 1$，选 A。'
        ],
        trap: '算出 $|PM|_{\\min} = \\frac{3\\sqrt{5}}{2}$ 后千万别忘减半径 $r = 1$！',
        answer: 'A. $\\frac{3\\sqrt{5}}{2} - 1$'
      },
      {
        id: 'q-conic-11-4',
        source: '经典二次消元 · 轴上圆与椭圆间最大距离',
        stem: '设 $P, Q$ 分别为圆 $x^2 + (y - 6)^2 = 2$ 和椭圆 $\\frac{x^2}{10} + y^2 = 1$ 上的点，则 $P, Q$ 两点间的最大距离是（ ）。\nA. $5\\sqrt{2}$　　B. $\\sqrt{46} + \\sqrt{2}$　　C. $7 + \\sqrt{2}$　　D. $6\\sqrt{2}$',
        firstStepQuiz: {
          prompt: '求圆心 $M(0, 6)$ 到椭圆上点 $Q(x_0, y_0)$ 的最大距离，为什么绝不能想当然以为最远点是下顶点 $(0, -1)$？',
          options: [
            '因为椭圆较扁时最远点可能偏离顶点！必须用 $x_0^2 = 10 - 10y_0^2$ 消元化为关于 $y_0 \\in [-1, 1]$ 的二次函数求顶点最大值',
            '因为椭圆对称，最远点一定是左顶点 $(-\\sqrt{10}, 0)$'
          ],
          correctIndex: 0,
          explain: '很多同学直接用 $(0, 6)$ 到 $(0, -1)$ 的距离 $7$ 加 $\\sqrt{2}$ 误选 C！实际抛物线对称轴 $y_0 = -\\frac{2}{3} \\in [-1, 1]$，最大值 $5\\sqrt{2} > 7$！'
        },
        steps: [
          '**圆上点转圆心**：圆心 $M(0, 6)$，半径 $r = \\sqrt{2}$，故 $|PQ|_{\\max} = |QM|_{\\max} + \\sqrt{2}$。',
          '**消去 $x_0^2$ 化二次函数**：设 $Q(x_0, y_0)$（$y_0 \\in [-1, 1]$），由 $x_0^2 = 10 - 10y_0^2$ 得 $|QM|^2 = x_0^2 + (y_0 - 6)^2 = -9y_0^2 - 12y_0 + 46$。',
          '**查对称轴锁最大值**：对称轴 $y_0 = -\\frac{-12}{2 \\times (-9)} = -\\frac{2}{3} \\in [-1, 1]$，故 $|QM|^2_{\\max} = -9 \\cdot \\frac{4}{9} - 12 \\cdot \\left(-\\frac{2}{3}\\right) + 46 = 50 \\Rightarrow |QM|_{\\max} = 5\\sqrt{2}$。',
          '**加半径得解**：$|PQ|_{\\max} = 5\\sqrt{2} + \\sqrt{2} = 6\\sqrt{2}$，选 D。'
        ],
        trap: '千万别凭直觉选下顶点 $(0, -1)$ 错选 C（$7 + \\sqrt{2}$）！遇到轴上圆与椭圆的距离最值，必须老老实实消元看二次函数对称轴。',
        answer: 'D. $6\\sqrt{2}$'
      },
      {
        id: 'q-conic-11-5',
        source: '代数式几何化 · 非负和为零拆双曲线距离平方',
        stem: '若实数 $a, b, c, d$ 满足 $|b + a^2 - 3\\ln a| + (c - d + 2)^2 = 0$，则 $(a - c)^2 + (b - d)^2$ 的最小值为 （　）。',
        firstStepQuiz: {
          prompt: '面对四个字母与绝对值、平方之和为零的条件，如何一眼识破它的几何本质？',
          options: [
            '由非负性得 $b = -a^2 + 3\\ln a$ 与 $d = c + 2$，目标即曲线 $y = -x^2 + 3\\ln x$ 与直线 $y = x + 2$ 上两点距离的平方最小值',
            '用柯西不等式直接对 $(a - c)^2 + (b - d)^2$ 放缩'
          ],
          correctIndex: 0,
          explain: '看到 $|A| + B^2 = 0$ 必拆 $A = 0, B = 0$，再看到 $(a - c)^2 + (b - d)^2$ 必翻译为“两点距离平方”！'
        },
        steps: [
          '**拆解双曲线**：由非负性得 $b = -a^2 + 3\\ln a$（即 $(a, b)$ 在 $y = -x^2 + 3\\ln x$ 上）且 $d = c + 2$（即 $(c, d)$ 在 $y = x + 2$ 上）。',
          '**导数找平行切点**：对 $y = -x^2 + 3\\ln x$（$x > 0$）求导令 $y\' = -2x + \\frac{3}{x} = 1 \\Rightarrow 2x^2 + x - 3 = 0 \\Rightarrow x = 1$（负根舍去），切点为 $P(1, -1)$。',
          '**算距离并平方**：$P(1, -1)$ 到直线 $x - y + 2 = 0$ 的距离 $d_{\\min} = \\frac{|1 - (-1) + 2|}{\\sqrt{2}} = 2\\sqrt{2}$，故距离平方的最小值为 $d_{\\min}^2 = 8$。'
        ],
        trap: '最后一步极易忘记**平方**而误填 $2\\sqrt{2}$！交卷前务必再瞄一眼目标式有没有根号。',
        answer: '$8$'
      }
    ]
  },
  {
    id: 'conic-12',
    topicId: 'conic',
    title: '12. 抛物线焦点弦相切圆与阿基米德三角形性质',
    triggerRule: '以抛物线焦点弦 $AB$ 或焦半径 $AF$ 为直径作圆、过准线上一点作抛物线两条切线（阿基米德三角形），或过焦点作垂直于焦点弦的直线交准线于一点。',
    coreMethod:
      '高考压轴多选高频满分大招（以 $y^2 = 2px$ 为例，焦点 $F\\left(\\frac{p}{2}, 0\\right)$，准线 $x = -\\frac{p}{2}$）：\n' +
      '① **焦点弦直径圆与准线相切**：以焦点弦 $AB$ 为直径的圆必与准线相切于点 $S\'$；对准线上一点 $S\'$，**四条性质完全互推**：\n' +
      '   $$S\'A \\perp S\'B \\iff y_{S\'} = \\frac{y_A + y_B}{2} \\iff S\'A, S\'B \\text{ 为抛物线切线} \\iff FS\' \\perp AB$$\n' +
      '② **焦半径直径圆与 $y$ 轴相切**：以焦半径 $AF$ 为直径的圆必与 $y$ 轴相切于点 $M\'$；对 $y$ 轴上一点 $M\'$，**三条性质完全互推**：\n' +
      '   $$M\'A \\perp M\'F \\iff y_{M\'} = \\frac{y_A}{2} \\iff M\'A \\text{ 为抛物线切线}$$\n' +
      '③ **阿基米德三角形核心公式**（以 $x^2 = 2py$ 为例，点 $P(x_0, y_0)$ 引两切线切于 $A, B$）：\n' +
      '  • 切点弦方程：$x_0 x = p(y + y_0)$；当 $P$ 在准线 $y = -\\frac{p}{2}$ 上时，$AB$ 恒过焦点 $F\\left(0, \\frac{p}{2}\\right)$，且 $x_0 = \\frac{x_A + x_B}{2}$、$PA \\perp PB$、$PF \\perp AB$；\n' +
      '  • **边积联动公式**：在 $\\text{Rt}\\triangle APB$ 中，$|AB| = \\frac{2p}{\\sin^2\\theta}$，$|PF| = \\frac{p}{\\sin\\theta}$，故 $|PA| \\cdot |PB| = |AB| \\cdot |PF| = \\frac{2p^2}{\\sin^3\\theta} \\ge 2p^2$！',
    redLines: [
      '用“以 $MF$ 为直径的圆过 $y$ 轴上某点 $(0, y_0)$”时，因为该圆与 $y$ 轴**相切**，这个交点**只能是唯一的切点**！因此圆心纵坐标直接等于 $y_0$，即 $\\frac{y_M + 0}{2} = y_0 \\Rightarrow y_M = 2y_0$！',
      '在阿基米德直角三角形 $\\triangle AEB$ 中，斜边是焦点弦 $AB$，两直角边是切线 $AE, BE$，斜边高是 $EF$，别把斜边与直角边搞混！'
    ],
    questions: [
      {
        id: 'q-conic-12-1',
        source: '2024江南十校一模多选 · 抛物线切线与光学反射性质',
        stem: '（多选）已知抛物线 $E: y^2 = 2px$（$p > 0$）的焦点为 $F$，从点 $F$ 发出的光线经过抛物线上的点 $P$（原点除外）反射，则反射光线平行于 $x$ 轴。经过点 $F$ 且垂直于 $x$ 轴的直线交抛物线 $E$ 于 $B, C$ 两点，经过点 $P$ 且垂直于 $x$ 轴的直线交 $x$ 轴于点 $Q$；抛物线 $E$ 在点 $P$ 处的切线 $l$ 与 $x$ 轴、$y$ 轴分别交于 $M, N$，则（ ）。\nA. $|PQ|^2 = |BF| \\cdot |QF|$　　B. $|PQ|^2 = |BC| \\cdot |OQ|$　　C. $|PF| = |MF|$　　D. $FN \\perp l$',
        firstStepQuiz: {
          prompt: '面对切线交坐标轴于 $M, N$ 的选项 C、D，如何 $3$ 秒秒判而不必求切线方程？',
          options: [
            '由焦半径圆与 $y$ 轴相切结论，切线交 $y$ 轴于 $N$ 立得 $y_N = \\frac{1}{2}y_P$ 且 $FN \\perp l$（D 对）；由 $N$ 为 $MP$ 中点加中垂线立得 $|PF| = |MF|$（C 对）',
            '对 $y = \\sqrt{2px}$ 求导写出切线方程，求出 $M, N$ 坐标逐个算长度和斜率积'
          ],
          correctIndex: 0,
          explain: '熟记“切线与 $y$ 轴交点 $N$ 是中点且 $FN \\perp$ 切线”，C、D 两个选项直接秒判全对！'
        },
        steps: [
          '**判断 A、B**：设 $P(x_0, y_0)$（$x_0 > 0$），则 $|PQ|^2 = y_0^2 = 2px_0$。通径 $|BC| = 2p$，$|OQ| = x_0$，故 $|BC| \\cdot |OQ| = 2px_0 = |PQ|^2$（B 正确）；而 $|BF| = p, |QF| = \\left|x_0 - \\frac{p}{2}\\right|$，$|BF| \\cdot |QF| = p\\left|x_0 - \\frac{p}{2}\\right| \\neq 2px_0$（A 错误）。',
          '**判断 D**：由抛物线焦半径相切圆结论，切线 $l$ 与 $y$ 轴交点 $N$ 必满足 $y_N = \\frac{1}{2}y_0$ 且 $FN \\perp PN$，即 $FN \\perp l$（D 正确）。',
          '**判断 C**：因为 $y_N = \\frac{1}{2}y_0$ 且 $M$ 在 $x$ 轴上，故 $N$ 为线段 $MP$ 中点；又 $FN \\perp MP$，所以 $FN$ 是 $MP$ 的中垂线，从而 $|MF| = |PF|$（C 正确）。选 BCD。'
        ],
        trap: 'A 选项极易把通径半长 $p$ 与全长 $2p$ 混看，牢记抛物线通径全长 $|BC| = 2p$！',
        answer: 'BCD'
      },
      {
        id: 'q-conic-12-2',
        source: '经典秒杀 · 准线上直角张角与中点斜率联动',
        stem: '已知点 $M(-1, 1)$ 和抛物线 $C: y^2 = 4x$，过 $C$ 的焦点且斜率为 $k$ 的直线与 $C$ 交于 $A, B$ 两点。若 $\\angle AMB = 90^\\circ$，则 $k =$ （　）。',
        firstStepQuiz: {
          prompt: '发现 $M(-1, 1)$ 恰好在准线 $x = -1$ 上且 $\\angle AMB = 90^\\circ$，如何两步秒出斜率 $k$？',
          options: [
            '由互推结论得 $y_M = \\frac{y_A + y_B}{2} = 1$，再代抛物线中点-斜率公式 $k = \\frac{p}{y_M} = \\frac{2}{1} = 2$',
            '设直线 $y = k(x - 1)$ 联立抛物线，用 $\\overrightarrow{MA} \\cdot \\overrightarrow{MB} = 0$ 解关于 $k$ 的方程'
          ],
          correctIndex: 0,
          explain: '认出 $M(-1, 1)$ 在准线上是本题的“开关”！一旦触发互推，中点纵坐标 $= 1$，中点斜率公式 $2$ 秒出答案 $k = 2$。'
        },
        steps: [
          '**识别准线定点**：抛物线 $y^2 = 4x$ 的准线为 $x = -1$，$p = 2$，故 $M(-1, 1)$ 恰在准线上。',
          '**套用互推结论**：因为 $AB$ 是焦点弦且 $MA \\perp MB$，由焦点弦直径圆与准线相切的互推结论，知 $M$ 即切点，故 $\\frac{y_A + y_B}{2} = y_M = 1$。',
          '**中点斜率秒出 $k$**：$k = k_{AB} = \\frac{p}{y_M} = \\frac{2}{1} = 2$。'
        ],
        trap: '本题同时串起了“准线直角 $\\to$ 中点纵坐标”与“抛物线中点斜率公式”两大二级结论，千万别盲目联立浪费 $5$ 分钟！',
        answer: '$2$'
      },
      {
        id: 'q-conic-12-3',
        source: '高频母题 · 焦半径圆与 $y$ 轴唯一切点定方程',
        stem: '设抛物线 $C: y^2 = 2px$（$p > 0$）的焦点为 $F$，点 $M$ 在 $C$ 上，$|MF| = 5$，若以 $MF$ 为直径的圆过点 $(0, 2)$，则 $C$ 的方程为（ ）。\nA. $y^2 = 4x$ 或 $y^2 = 8x$　　B. $y^2 = 2x$ 或 $y^2 = 8x$　　C. $y^2 = 4x$ 或 $y^2 = 16x$　　D. $y^2 = 2x$ 或 $y^2 = 16x$',
        firstStepQuiz: {
          prompt: '“以 $MF$ 为直径的圆过点 $(0, 2)$”，为什么能直接断言 $y_M = 4$？',
          options: [
            '因为以焦半径 $MF$ 为直径的圆与 $y$ 轴相切，$(0, 2)$ 必为唯一切点，故圆心纵坐标 $\\frac{y_M + 0}{2} = 2 \\Rightarrow y_M = 4$',
            '把 $(0, 2)$ 代入以 $MF$ 为直径的圆方程消元求解'
          ],
          correctIndex: 0,
          explain: '“与 $y$ 轴相切”决定了圆与 $y$ 轴只有一个公共点，所以点 $(0, 2)$ 就是切点，直接锁定 $y_M = 4$！'
        },
        steps: [
          '**切点定纵坐标**：以焦半径 $MF$ 为直径的圆必与 $y$ 轴相切，故点 $(0, 2)$ 为唯一切点，圆心纵坐标为 $2$，从而 $\\frac{y_M + 0}{2} = 2 \\Rightarrow y_M = 4$。',
          '**定义定横坐标**：由焦半径定义 $|MF| = x_M + \\frac{p}{2} = 5 \\Rightarrow x_M = 5 - \\frac{p}{2}$。',
          '**代点解 $p$**：将 $M\\left(5 - \\frac{p}{2}, 4\\right)$ 代入 $y^2 = 2px$，得 $16 = 2p\\left(5 - \\frac{p}{2}\\right) \\Rightarrow p^2 - 10p + 16 = 0 \\Rightarrow p = 2$ 或 $p = 8$，故方程为 $y^2 = 4x$ 或 $y^2 = 16x$，选 C。'
        ],
        trap: '注意 $p = 2$ 对应 $2p = 4$，$p = 8$ 对应 $2p = 16$，切勿直接把 $p$ 当成 $x$ 的系数误选 B！',
        answer: 'C. $y^2 = 4x$ 或 $y^2 = 16x$'
      },
      {
        id: 'q-conic-12-4',
        source: '2025新高考一卷多选 · 阿基米德三角形性质综合压轴',
        stem: '（多选）设抛物线 $C: y^2 = 6x$ 的焦点为 $F$，过 $F$ 的直线交 $C$ 于 $A, B$ 两点，过 $F$ 且垂直于 $AB$ 的直线交准线 $l: x = -\\frac{3}{2}$ 于 $E$，过点 $A$ 作准线 $l$ 的垂线，垂足为 $D$，则（ ）。\nA. $|AD| = |AF|$　　B. $|AE| = |AB|$　　C. $|AB| \\ge 6$　　D. $|AE| \\cdot |BE| \\ge 18$',
        firstStepQuiz: {
          prompt: '看到“过 $F$ 垂直于焦点弦 $AB$ 的直线交准线于 $E$”，瞬间解锁哪三条核心性质？',
          options: [
            '$EA, EB$ 为抛物线两条切线、$\\angle AEB = 90^\\circ$、且 $|EF| = \\frac{p}{\\sin\\theta}$ 联动 $|AE|\\cdot|BE| = |AB|\\cdot|EF| = \\frac{2p^2}{\\sin^3\\theta}$',
            '只需设直线 $AB$ 方程为 $x = my + \\frac{3}{2}$，联立韦达逐项硬算 A、B、C、D'
          ],
          correctIndex: 0,
          explain: '认出 $\\triangle AEB$ 是标准阿基米德直角三角形，四个选项全部变成 $3$ 秒口算题！'
        },
        steps: [
          '**判断 A**：由抛物线第一/第二定义，抛物线上点 $A$ 到准线距离等于到焦点距离，故 $|AD| = |AF|$（A 正确）。',
          '**判断 B**：因为 $EF \\perp AB$ 且 $E$ 在准线上，由阿基米德三角形互推性质知 $AE, BE$ 为切线且 $\\angle AEB = 90^\\circ$。在 $\\text{Rt}\\triangle AEB$ 中，$AB$ 为斜边，$AE$ 为直角边，故 $|AE| < |AB|$（B 错误）。',
          '**判断 C**：由 $y^2 = 6x$ 知 $p = 3$，焦点弦长 $|AB| = \\frac{2p}{\\sin^2\\theta} = \\frac{6}{\\sin^2\\theta} \\ge 6$（C 正确）。',
          '**判断 D**：$F$ 到准线距离为 $p = 3$，由倾角关系得 $|EF| = \\frac{3}{\\sin\\theta}$。在 $\\text{Rt}\\triangle AEB$ 中由等面积法 $|AE| \\cdot |BE| = |AB| \\cdot |EF| = \\frac{6}{\\sin^2\\theta} \\cdot \\frac{3}{\\sin\\theta} = \\frac{18}{\\sin^3\\theta} \\ge 18$（D 正确）。选 ACD。'
        ],
        trap: '求 $|EF|$ 时盯紧直角三角形中的角：若 $AB$ 倾斜角为 $\\theta$，则 $EF$ 与 $x$ 轴夹角为 $90^\\circ - \\theta$，故 $|EF| = \\frac{p}{\\cos(90^\\circ - \\theta)} = \\frac{p}{\\sin\\theta}$，别错写成 $\\frac{p}{\\cos\\theta}$！',
        answer: 'ACD'
      }
    ]
  },
  {
    id: 'conic-13',
    topicId: 'conic',
    isGapFill: true,
    title: '13. 【千题册补全】双曲线上点到两渐近线距离之积定值 & 通径直角焦点三角形',
    triggerRule: '双曲线上一点 $P$ 向两条渐近线作垂线求距离之积或 $\\vec{PE}\\cdot\\vec{PF}$；或焦点三角形满足 $AF_2 \\perp x$ 轴（通径）结合内切圆半径求离心率。',
    coreMethod:
      '① **双曲线点到两渐近线距离之积定值（3 秒秒杀）**：设 $P(x_0, y_0)$ 在双曲线 $\\frac{x^2}{a^2} - \\frac{y^2}{b^2} = 1$ 上，到两渐近线 $bx \\pm ay = 0$ 的距离分别为 $d_1, d_2$，则\n' +
      '$$d_1 \\cdot d_2 = \\frac{|b^2 x_0^2 - a^2 y_0^2|}{a^2 + b^2} = \\frac{a^2 b^2}{c^2}$$\n' +
      '   - 进阶求 $\\vec{PE}\\cdot\\vec{PF}$：两渐近线夹角为 $2\\alpha$（$\\tan\\alpha = \\frac{b}{a}$），因 $PE \\perp l_1, PF \\perp l_2$，两垂向量夹角为 $\\pi - 2\\alpha$，故 **$\\vec{PE}\\cdot\\vec{PF} = -d_1 d_2 \\cos 2\\alpha = -\\frac{a^2 b^2(a^2 - b^2)}{c^4}$**（可当场用 $\\cos 2\\alpha = \\frac{a^2 - b^2}{a^2 + b^2}$ 5 秒推出）！\n' +
      '② **通径直角焦点三角形内切圆半径秒杀**：双曲线（或椭圆）中若 $AF_2 \\perp x$ 轴，则 $AF_2 = \\frac{b^2}{a}$，$\\text{Rt}\\triangle AF_1F_2$ 内切圆半径 $r = \\frac{AF_2 + F_1F_2 - AF_1}{2}$——对双曲线直接化简为 **$r = c - a$**！',
    redLines: [
      '算 $\\vec{PE}\\cdot\\vec{PF}$ 时千万别漏掉**负号**！当 $P$ 在含实轴区域内向两渐近线作垂线时，两垂向量夹角与两渐近线夹角**互补**（若 $a > b$，渐近线夹角为锐角 $2\\alpha$，则垂向量夹角为钝角 $\\pi - 2\\alpha$，点乘为负！）。',
      '记住通径全长是 $\\frac{2b^2}{a}$，半通径（点到 $x$ 轴距离）是 $\\frac{b^2}{a}$，别把 $2$ 漏掉或多写！'
    ],
    questions: [
      {
        id: 'q-conic-13-1',
        source: '千题册下册 题196 · 双曲线上点到两渐近线距离之积',
        stem: '已知点 $P$ 是双曲线 $\\frac{x^2}{3} - \\frac{y^2}{1} = 1$ 上的一点，则点 $P$ 到双曲线的两条渐近线的距离之积为（ ）\nA. $\\frac{1}{4}$    B. $\\frac{1}{3}$    C. $\\frac{2}{3}$    D. $\\frac{3}{4}$',
        firstStepQuiz: {
          prompt: '套用定值公式 $d_1 d_2 = \\frac{a^2 b^2}{c^2}$（或者直接取顶点 $P(\\sqrt{3}, 0)$ 特值），3 秒算出多少？',
          options: [
            '$a^2 = 3, b^2 = 1, c^2 = 4 \\implies d_1 d_2 = \\frac{3 \\times 1}{4} = \\frac{3}{4}$！',
            '$\\frac{ab}{c} = \\frac{\\sqrt{3}}{2}$'
          ],
          correctIndex: 0,
          explain: '定值题永远可以**取右顶点 $P(a, 0)$ 特值秒算**：$d_1 = d_2 = \\frac{ab}{c} \\Rightarrow d_1 d_2 = \\frac{a^2 b^2}{c^2} = \\frac{3}{4}$！'
        },
        steps: [
          '由方程得 $a^2 = 3, b^2 = 1, c^2 = a^2 + b^2 = 4$。',
          '由双曲线点到两渐近线距离之积为定值：$d_1 d_2 = \\frac{a^2 b^2}{c^2} = \\frac{3 \\times 1}{4} = \\frac{3}{4}$，选 D。'
        ],
        trap: '万一考场忘了公式，直接取顶点 $(\\sqrt{3}, 0)$ 算它到渐近线 $x - \\sqrt{3}y = 0$ 的距离再平方，5 秒复现！',
        answer: 'D（$\\frac{3}{4}$）'
      },
      {
        id: 'q-conic-13-2',
        source: '2025呼和浩特一模 · 渐近线垂向量点乘定值',
        stem: '已知 $P$ 为双曲线 $\\frac{x^2}{2} - y^2 = 1$ 上的一点，由 $P$ 向两渐近线作垂线，垂足分别为 $E, F$，则 $\\vec{PE} \\cdot \\vec{PF}$ 的值为（ ）\nA. $-\\frac{2}{9}$    B. $0$    C. $\\frac{1}{3}$    D. 不确定',
        firstStepQuiz: {
          prompt: '用“取右顶点 $P(\\sqrt{2}, 0)$ 特值法”秒算 $\\vec{PE}\\cdot\\vec{PF}$：距离积 $d_1 d_2 = \\frac{2}{3}$，两垂向量夹角余弦是？',
          options: [
            '渐近线斜率 $\\tan\\alpha = \\frac{1}{\\sqrt{2}}$，两渐近线夹角 $2\\alpha$ 满足 $\\cos 2\\alpha = \\frac{1 - 1/2}{1 + 1/2} = \\frac{1}{3}$，垂向量夹角为 $\\pi - 2\\alpha$，故点乘 $= \\frac{2}{3} \\times (-\\frac{1}{3}) = -\\frac{2}{9}$！',
            '垂向量夹角也是 $2\\alpha$，点乘为 $+\\frac{2}{9}$'
          ],
          correctIndex: 0,
          explain: '画个右顶点 $(\\sqrt{2}, 0)$ 向两条斜率 $\\pm\\frac{\\sqrt{2}}{2}$ 的直线作垂线，两垂向量一个向左上、一个向左下，夹角明显是钝角 $\\pi - 2\\alpha$，点乘必为负！'
        },
        steps: [
          '由方程得 $a^2 = 2, b^2 = 1, c^2 = 3$，故 $|\\vec{PE}|\\cdot|\\vec{PF}| = \\frac{a^2 b^2}{c^2} = \\frac{2}{3}$。',
          '设渐近线倾斜角为 $\\alpha$，则 $\\tan\\alpha = \\frac{b}{a} = \\frac{1}{\\sqrt{2}}$，由万能公式 $\\cos 2\\alpha = \\frac{1 - \\tan^2\\alpha}{1 + \\tan^2\\alpha} = \\frac{1}{3}$。',
          '由四边形内角和知 $\\langle\\vec{PE}, \\vec{PF}\\rangle = \\pi - 2\\alpha$，故 $\\cos\\langle\\vec{PE}, \\vec{PF}\\rangle = -\\frac{1}{3}$。',
          '因此 $\\vec{PE}\\cdot\\vec{PF} = \\frac{2}{3} \\times (-\\frac{1}{3}) = -\\frac{2}{9}$，选 A。'
        ],
        trap: '本题选项直接给出了唯一负值 A（$-\\frac{2}{9}$），只要画图一眼看出两垂向量成钝角就能 3 秒锁定 A！',
        answer: 'A（$-\\frac{2}{9}$）'
      },
      {
        id: 'q-conic-13-3',
        source: '千题册下册 题194 · 通径直角焦点三角形内切圆求 $e$',
        stem: '已知双曲线 $\\frac{x^2}{a^2} - \\frac{y^2}{b^2} = 1$（$a > 0, b > 0$）的左、右焦点分别为 $F_1, F_2$，点 $A$ 在双曲线上，且 $AF_2 \\perp x$ 轴，若 $\\triangle AF_1F_2$ 的内切圆半径为 $(\\sqrt{3} - 1)a$，则其离心率为（ ）\nA. $\\sqrt{3}$    B. $2$    C. $\\sqrt{3} + 1$    D. $2\\sqrt{3}$',
        firstStepQuiz: {
          prompt: '在直角三角形 $\\text{Rt}\\triangle AF_1F_2$ 中，用“直角三角形内切圆半径 $r = \\frac{\\text{两直角边和} - \\text{斜边}}{2}$”结合双曲线定义 $|AF_1| - |AF_2| = 2a$，一秒化简出 $r = ?$',
          options: [
            '$r = \\frac{|AF_2| + |F_1F_2| - |AF_1|}{2} = \\frac{2c - 2a}{2} = c - a$！立得 $c - a = (\\sqrt{3} - 1)a \\Rightarrow e = \\sqrt{3}$！',
            '必须先算出 $|AF_2| = \\frac{b^2}{a}$ 再用等面积法求 $r$'
          ],
          correctIndex: 0,
          explain: '直角三角形内切圆半径公式遇上双曲线第一定义 $|AF_1| - |AF_2| = 2a$，半通径 $\\frac{b^2}{a}$ 根本不用算直接抵消，秒出 $r = c - a$！'
        },
        steps: [
          '在 $\\text{Rt}\\triangle AF_1F_2$ 中，斜边为 $AF_1$，两直角边为 $AF_2$ 与 $F_1F_2 = 2c$。',
          '由直角三角形内切圆半径公式：$r = \\frac{|AF_2| + |F_1F_2| - |AF_1|}{2}$。',
          '代入双曲线定义 $|AF_1| - |AF_2| = 2a$，得 $r = \\frac{2c - 2a}{2} = c - a$。',
          '由 $c - a = (\\sqrt{3} - 1)a$ 得 $c = \\sqrt{3}a \\Rightarrow e = \\sqrt{3}$，选 A。'
        ],
        trap: '记住双曲线通径直角焦点三角形的内切圆半径恒为 **$r = c - a$**，3 秒出离心率！',
        answer: 'A（$\\sqrt{3}$）'
      }
    ]
  }
]

export const CONIC_FLASHCARDS = [
  {
    id: 'fc-conic-1',
    topicId: 'conic',
    categoryId: 'conic-1',
    front: '椭圆/双曲线上关于原点对称的两点 $A, B$，与曲线上任一动点 $P$ 连线的斜率积 $k_{PA}\\cdot k_{PB}$ 等于什么？',
    action: '第三定义延伸（焦点在 $x$ 轴）：恒等于 $e^2 - 1$，即椭圆为 $-\\frac{b^2}{a^2}$，双曲线为 $+\\frac{b^2}{a^2}$！',
    trap: '若焦点在 $y$ 轴上，斜率积变为 $-\\frac{a^2}{b^2}$（椭圆）或 $+\\frac{a^2}{b^2}$（双曲线），切勿套反！'
  },
  {
    id: 'fc-conic-2',
    topicId: 'conic',
    categoryId: 'conic-1',
    front: '椭圆/双曲线已知点 $P$ 横坐标 $x_0$，如何用第二定义直接写出焦半径 $|PF|$？',
    action: '由 $\\frac{|PF|}{|PP\'|} = e$，椭圆焦半径为 $a \\pm ex_0$（左加右减：$|PF_1| = a + ex_0, |PF_2| = a - ex_0$）！',
    trap: '第二定义必须严格“左焦点配左准线、右焦点配右准线”，不可交叉配对！'
  },
  {
    id: 'fc-conic-3',
    topicId: 'conic',
    categoryId: 'conic-2',
    front: '过椭圆/双曲线焦点的直线倾斜角为 $\\theta$，焦半径 $AF, BF$ 与焦点弦长 $AB$ 的秒杀公式是什么？',
    action: '焦半径 $\\frac{b^2}{a \\pm c\\cos\\theta}$（按图长短选加减：短加长减）；焦点弦长 $AB = \\frac{2ab^2}{a^2 - c^2\\cos^2\\theta}$！',
    trap: '已知离心率 $e$（如 $\\frac{1}{2}$）时，立刻用单字母比例（$a = 2c, b = \\sqrt{3}c$）代入弦长公式，省一半算力！'
  },
  {
    id: 'fc-conic-4',
    topicId: 'conic',
    categoryId: 'conic-2',
    front: '焦点弦满足向量定比 $\\overrightarrow{AF} = \\lambda\\overrightarrow{FB}$（椭圆或双曲线同一支），离心率与倾斜角的关系是？',
    action: '直接套用 $|e\\cos\\theta| = \\left|\\frac{\\lambda - 1}{\\lambda + 1}\\right|$（$\\lambda$ 为两段长度比，无需纠结谁比谁）！',
    trap: '若双曲线焦点弦交于**左右两支**，公式分子分母互换为 $|e\\cos\\theta| = \\left|\\frac{\\lambda + 1}{\\lambda - 1}\\right|$！'
  },
  {
    id: 'fc-conic-5',
    topicId: 'conic',
    categoryId: 'conic-3',
    front: '椭圆与双曲线焦点三角形 $\\triangle PF_1F_2$（顶角 $\\angle F_1PF_2 = \\theta$）的面积公式分别是什么？',
    action: '椭圆 $S = b^2\\tan\\frac{\\theta}{2}$；双曲线 $S = b^2\\cot\\frac{\\theta}{2} = \\frac{b^2}{\\tan\\frac{\\theta}{2}}$（当 $\\theta = 90^\\circ$ 时均为 $b^2$）！',
    trap: '椭圆用 $\\tan$、双曲线用 $\\cot$！已知 $\\cos\\theta$ 直接用 $\\tan\\frac{\\theta}{2} = \\sqrt{\\frac{1 - \\cos\\theta}{1 + \\cos\\theta}}$ 秒求！'
  },
  {
    id: 'fc-conic-6',
    topicId: 'conic',
    categoryId: 'conic-3',
    front: '点 $P$ 在双曲线右支上，焦点三角形 $\\triangle PF_1F_2$ 内切圆圆心 $I$ 的横坐标是多少？',
    action: '恒为定值 $x_I = a$（左支上为 $-a$），切点恰为实轴顶点 $(a, 0)$；若 $P$ 在第一象限，则 $I(a, r)$！',
    trap: '涉及三角形内切圆半径 $r$ 的两大通法：① 等面积法 $r = \\frac{2S}{\\text{周长}}$；② 切线长相等。'
  },
  {
    id: 'fc-conic-7',
    topicId: 'conic',
    categoryId: 'conic-4',
    front: '抛物线 $y^2 = 2px$（$p > 0$）过焦点且倾斜角为 $\\theta$ 的弦 $AB$，焦半径、弦长、面积、倒数和与定比公式是？',
    action: '$AF, BF = \\frac{p}{1 \\mp \\cos\\theta}$；$AB = \\frac{2p}{\\sin^2\\theta}$；$S_{\\triangle AOB} = \\frac{p^2}{2\\sin\\theta}$；$\\frac{1}{AF} + \\frac{1}{BF} = \\frac{2}{p}$；$|\\cos\\theta| = \\left|\\frac{\\lambda - 1}{\\lambda + 1}\\right|$！',
    trap: '以上所有公式都**必须以直线过焦点为前提**！过焦点两垂直弦之和最小值为 $8p$。'
  },
  {
    id: 'fc-conic-8',
    topicId: 'conic',
    categoryId: 'conic-4',
    front: '抛物线 $y^2 = 2px$ 上两点 $A, B$，$x_1 x_2 = \\frac{p^2}{4}$ 是直线 $AB$ 过焦点的什么条件？',
    action: '**必要不充分条件**！因为横截距为 $m$ 时 $x_1 x_2 = m^2$，反过来 $x_1 x_2 = m^2$ 可能过 $(m, 0)$ 也可能过 $(-m, 0)$！',
    trap: '只有 $y_1 y_2 = -p^2$（带负号锁死 $A, B$ 异侧）才能排除过 $\\left(-\\frac{p}{2}, 0\\right)$ 的同侧交点！'
  },
  {
    id: 'fc-conic-9',
    topicId: 'conic',
    categoryId: 'conic-5',
    front: '已知焦点三角形的两个底角 $\\alpha, \\beta$（或直角加一锐角 $\\theta$），如何秒求离心率 $e$？',
    action: '一般型用正弦定理：椭圆 $e = \\frac{\\sin(\\alpha + \\beta)}{\\sin\\alpha + \\sin\\beta}$，双曲线 $e = \\frac{\\sin(\\alpha + \\beta)}{|\\sin\\alpha - \\sin\\beta|}$；直角特殊角直接赋值 $2c = 2$ 口算！',
    trap: '看到“过原点弦 $PQ$ 配单焦点 $F_2$”，务必立刻**补连另一焦点 $F_1$** 构造平行四边形/矩形！'
  },
  {
    id: 'fc-conic-10',
    topicId: 'conic',
    categoryId: 'conic-5',
    front: '焦点三角形中出现向量等式 $(\\overrightarrow{OP} + \\overrightarrow{OF_2}) \\cdot \\overrightarrow{F_2P} = 0$，它等价于什么几何条件？',
    action: '平方差展开得 $|OP| = |OF_2| = c = \\frac{1}{2}|F_1F_2|$，瞬间翻译为 $\\angle F_1PF_2 = 90^\\circ$（直角焦点三角形）！',
    trap: '同样能翻译出 $\\angle F_1PF_2 = 90^\\circ$ 的还有“$|PQ| = |F_1F_2|$（$P, Q$ 关于原点对称）”与“以 $PQ$ 为直径的圆过焦点”。'
  },
  {
    id: 'fc-conic-11',
    topicId: 'conic',
    categoryId: 'conic-6',
    front: '过双曲线焦点 $F$ 向渐近线作垂线（垂足 $H$），$\\text{Rt}\\triangle OHF$ 的三边长分别是什么？',
    action: '经典 $c$-$b$-$a$ 特征三角形：斜边 $|OF| = c$，焦点到渐近线垂距 $|FH| = b$，原点到垂足 $|OH| = a$，且 $e = \\frac{1}{\\cos\\theta}$！',
    trap: '看到渐近线是 $PF_2$ 的垂直平分线时，别忘中心 $O$ 是 $F_1F_2$ 中点，立刻触发中位线得 $|PF_1| = 2a, |PF_2| = 2b$！'
  },
  {
    id: 'fc-conic-12',
    topicId: 'conic',
    categoryId: 'conic-6',
    front: '以原点 $O$ 为圆心、$|OF| = c$ 为半径的圆，与双曲线第一象限渐近线的交点 $M$ 坐标是什么？',
    action: '交点坐标恰为 $M(a, b)$！它与右顶点 $B(a, 0)$ 横坐标相同，立得 $MB \\perp x$ 轴（$\\angle MBA = 90^\\circ$）！',
    trap: '注意这个直角隐藏极深，一旦画出 $M(a, b)$ 和 $B(a, 0)$ 竖直对齐，算 $\\tan\\angle AMB = \\frac{2a}{b}$ 一步秒杀！'
  },
  {
    id: 'fc-conic-13',
    topicId: 'conic',
    categoryId: 'conic-7',
    front: '几何条件能求出曲线上某点 $P$ 的坐标（用 $a, b, c$ 表示）时，求离心率的万能路线是？',
    action: '**代点法**：把点坐标代入曲线方程，将 $b^2$ 换为 $a^2 - c^2$（椭圆）或 $c^2 - a^2$（双曲线），化齐次方程同除 $a^2$ 解 $e$！',
    trap: '找点坐标常用两工具：① 面积比转相似比（配合通径半长 $\\frac{b^2}{a}$）；② 直角三角形射影定理（$b^2 = x_Q \\cdot c$）！'
  },
  {
    id: 'fc-conic-14',
    topicId: 'conic',
    categoryId: 'conic-7',
    front: '椭圆中 $S_{\\triangle ABC} = 3S_{\\triangle BCF_2}$（$A, F_2, C$ 共线），线段比 $|AF_2| : |CF_2|$ 是多少？',
    action: '共高三角形面积比等于底边比：$|AC| : |CF_2| = 3 : 1$，故 $|AF_2| : |CF_2| = 2 : 1$！',
    trap: '千万别错把 $3:1$ 直接当成 $|AF_2| : |CF_2|$！务必画图看清 $F_2$ 在 $A, C$ 之间。'
  },
  {
    id: 'fc-conic-15',
    topicId: 'conic',
    categoryId: 'conic-8',
    front: '看到“弦中点 + 斜率”（或 $|MA| = |NB|$ 共中点），椭圆与双曲线秒杀公式是什么？',
    action: '点差法结论（焦点在 $x$ 轴）：$k_{AB} \\cdot k_{OP} = e^2 - 1$（椭圆 $-\\frac{b^2}{a^2}$，双曲线 $+\\frac{b^2}{a^2}$）！',
    trap: '双曲线用点差法求出直线方程后，务必检验直线与双曲线是否确实存在两个交点！'
  },
  {
    id: 'fc-conic-16',
    topicId: 'conic',
    categoryId: 'conic-8',
    front: '抛物线 $y^2 = 2px$（与 $x^2 = 2py$）中，弦 $AB$ 斜率与弦中点 $M$ 坐标的直接关系是？',
    action: '$y^2 = 2px$ 对应 $k_{AB} = \\frac{p}{y_M}$；$x^2 = 2py$ 对应 $k_{AB} = \\frac{x_M}{p}$！',
    trap: '记住分母是中点坐标 $y_M = \\frac{y_1 + y_2}{2}$ 配分子 $p$；若用两坐标之和 $y_1 + y_2$，分子必须是 $2p$！'
  },
  {
    id: 'fc-conic-17',
    topicId: 'conic',
    categoryId: 'conic-9',
    front: '动点 $A$ 在抛物线上，$B$ 为定点，求 $(|AF| + |AB|)_{\\min}$ 时为什么要先判断 $B$ 在抛物线内还是外？',
    action: '$B$ 在**内部**时，用定义换 $|AF| = |AA\'|$，最小值为 $B$ 到准线的垂距 $|BB\'|$；$B$ 在**外部**时直接连线取 $|BF|$！',
    trap: '把 $B$ 坐标代入 $y^2 - 2px$：$< 0$ 在内部，$> 0$ 在外部，切勿不判位置盲目套用！'
  },
  {
    id: 'fc-conic-18',
    topicId: 'conic',
    categoryId: 'conic-9',
    front: '动点 $P$ 在双曲线右支上，$Q$ 为 $P$ 在渐近线上射影，如何求 $|PF_1| + |PQ|$ 的最小值？',
    action: '第一定义换 $|PF_1| = |PF_2| + 2a$，化为 $(|PF_2| + |PQ|)_{\\min} + 2a = b + 2a$（$F_2$ 到渐近线垂距恒为 $b$）！',
    trap: '椭圆求 $(|AB| - |AF_2|)_{\\min}$ 同理：换 $|AF_2| = 2a - |AF_1|$，化为 $|BF_1| - 2a$！'
  },
  {
    id: 'fc-conic-19',
    topicId: 'conic',
    categoryId: 'conic-10',
    front: '焦点三角形中，已知 $O$ 是 $F_1F_2$ 中点，求中线 $|OP|$ 或涉及 $|PF_1|^2 + |PF_2|^2$ 时用什么神技？',
    action: '**中线定理**：$|PF_1|^2 + |PF_2|^2 = 2\\left(|OP|^2 + c^2\\right)$！结合余弦定理整体求 $m^2 + n^2$ 直接秒杀！',
    trap: '遇到相邻互补角（如过焦点直线交两支得两个三角形），立刻用**双余弦模型**加权消去 $\\cos\\alpha + \\cos\\beta = 0$！'
  },
  {
    id: 'fc-conic-20',
    topicId: 'conic',
    categoryId: 'conic-10',
    front: '看到“$M$ 在 $\\angle F_1PF_2$ 角平分线上且 $F_1M \\perp MP$”，求 $|OM|$ 或其范围的标配辅助线是？',
    action: '**三线合一补全等腰**：延长 $F_1M$ 交 $PF_2$ 于 $S$，得 $M$ 为 $F_1S$ 中点且 $|PS| = |PF_1|$，中位线秒得 $|OM| = \\frac{1}{2}||PF_1| - |PF_2||$！',
    trap: '椭圆中化简为 $|OM| = ||PF_1| - a|$，若 $P$ 不在坐标轴上则范围为开区间 $(0, c)$，双曲线中 $|OM|$ 恒为定值 $a$！'
  },
  {
    id: 'fc-conic-21',
    topicId: 'conic',
    categoryId: 'conic-11',
    front: '两曲线上动点距离最值中，遇到“圆上一点 + 抛物线/函数曲线上一点”或“椭圆 + 直线”分别怎么破？',
    action: '圆上点统统转**圆心 $\\pm r$**！圆心到曲线最短用**切线垂直法**（$k_{\\text{切}} \\cdot k_{MP} = -1$）；椭圆到直线优先**三角换元**设 $(a\\cos\\theta, b\\sin\\theta)$！',
    trap: '轴上圆到椭圆的最值必消 $x_0^2$ 化关于 $y_0 \\in [-b, b]$ 的二次函数，**切忌凭直觉猜顶点**！'
  },
  {
    id: 'fc-conic-22',
    topicId: 'conic',
    categoryId: 'conic-11',
    front: '直线 $y = a$ 截直线 $y = kx + b$ 与曲线 $y = f(x)$ 于 $A, B$ 两点，如何求水平线段 $|AB|$ 的最小值？',
    action: '过 $B$ 作斜线垂线 $BB\'$，利用固定倾角 $\\tan\\theta = k$ 将 $|AB|$ 转化为 $\\frac{|BB\'|}{\\sin\\theta}$，再用导数令 $f\'(x) = k$ 找切点！',
    trap: '如果题目求的是 $(a - c)^2 + (b - d)^2$，算完最短距离 $d_{\\min}$ 后千万别忘了**平方**！'
  },
  {
    id: 'fc-conic-23',
    topicId: 'conic',
    categoryId: 'conic-12',
    front: '抛物线 $y^2 = 2px$ 中，以焦点弦 $AB$（或焦半径 $AF$）为直径的圆分别与哪条直线相切？有哪些互推结论？',
    action: '$AB$ 圆与**准线**相切于 $S\'$（$S\'A \\perp S\'B \\iff y_{S\'} = \\frac{y_A + y_B}{2} \\iff$ 两切线 $\\iff FS\' \\perp AB$）；$AF$ 圆与 **$y$ 轴**相切于 $M\'$（$M\'A \\perp M\'F \\iff y_{M\'} = \\frac{y_A}{2} \\iff$ 切线）！',
    trap: '因为相切只有一个公共点，若题目说“以 $MF$ 为直径的圆过 $(0, 2)$”，$(0, 2)$ 必为唯一切点，立得 $y_M = 4$！'
  },
  {
    id: 'fc-conic-24',
    topicId: 'conic',
    categoryId: 'conic-12',
    front: '阿基米德三角形（过抛物线准线上点 $E$ 引两切线 $EA, EB$）中，$|AE| \\cdot |BE|$ 如何用倾斜角 $\\theta$ 秒表？',
    action: '由 $EA \\perp EB$、$EF \\perp AB$ 及 $|AB| = \\frac{2p}{\\sin^2\\theta}$、$|EF| = \\frac{p}{\\sin\\theta}$，等面积法立得 $|AE| \\cdot |BE| = |AB| \\cdot |EF| = \\frac{2p^2}{\\sin^3\\theta} \\ge 2p^2$！',
    trap: '牢记在 $\\text{Rt}\\triangle AEB$ 中焦点弦 $AB$ 是斜边，切线 $AE, BE$ 是直角边，故必有 $|AE| < |AB|$！'
  },
  {
    id: 'fc-conic-25',
    topicId: 'conic',
    categoryId: 'conic-13',
    front: '【千题册】双曲线 $\\frac{x^2}{a^2} - \\frac{y^2}{b^2} = 1$ 上任意一点 $P$ 到两渐近线的距离之积 $d_1 d_2$ 与垂向量点乘 $\\vec{PE}\\cdot\\vec{PF}$ 分别是？',
    action: '距离之积恒为定值 **$\\frac{a^2 b^2}{c^2}$**（取右顶点 $(a, 0)$ 3 秒现推）；$\\vec{PE}\\cdot\\vec{PF} = -d_1 d_2 \\cos 2\\alpha = -\\frac{a^2 b^2(a^2 - b^2)}{c^4}$！',
    trap: '当 $a > b$ 时两渐近线夹角 $2\\alpha$ 为锐角，故两垂向量夹角 $\\pi - 2\\alpha$ 为钝角，点乘必带**负号**！'
  },
  {
    id: 'fc-conic-26',
    topicId: 'conic',
    categoryId: 'conic-13',
    front: '【千题册】双曲线中若 $AF_2 \\perp x$ 轴（半通径），$\\text{Rt}\\triangle AF_1F_2$ 的内切圆半径 $r$ 等于什么？',
    action: '由 $r = \\frac{|AF_2| + 2c - |AF_1|}{2}$ 及双曲线定义 $|AF_1| - |AF_2| = 2a$，直接秒出 **$r = c - a$**！',
    trap: '根本不用算半通径 $\\frac{b^2}{a}$，直接抵消出 $r = c - a$！'
  }
]

export const CONIC_CHECKLIST = [
  {
    id: 'chk-conic-1',
    topicId: 'conic',
    name: '1. 三大定义与第三定义延伸斜率积',
    defaultStatus: 'todo',
    note: '牢记中心对称两点 $A, B$ 与动点 $P$ 满足 $k_{PA}\\cdot k_{PB} = e^2 - 1$（焦点在 $x$ 轴）；求 $e$ 只需找到任意两字母比值，选填直接赋值。'
  },
  {
    id: 'chk-conic-2',
    topicId: 'conic',
    name: '2. 椭圆/双曲线焦点弦秒杀公式',
    defaultStatus: 'todo',
    note: '背熟焦半径 $\\frac{b^2}{a \\pm c\\cos\\theta}$、弦长 $\\frac{2ab^2}{a^2 - c^2\\cos^2\\theta}$ 与定比 $|e\\cos\\theta| = \\left|\\frac{\\lambda - 1}{\\lambda + 1}\\right|$；双曲线交两支时定比分子分母互换。'
  },
  {
    id: 'chk-conic-3',
    topicId: 'conic',
    name: '3. 焦点三角形面积公式与双曲线内心定值',
    defaultStatus: 'todo',
    note: '椭圆 $S = b^2\\tan\\frac{\\theta}{2}$、双曲线 $S = b^2\\cot\\frac{\\theta}{2}$；双曲线右支焦点三角形内心横坐标恒为 $a$，第一象限时 $I(a, r)$。'
  },
  {
    id: 'chk-conic-4',
    topicId: 'conic',
    name: '4. 抛物线焦点弦六大结论与 $x_1x_2 = m^2$ 防坑',
    defaultStatus: 'blindspot',
    note: '背熟抛物线焦点弦全套倾斜角公式；严防陷阱：$x_1x_2 = \\frac{p^2}{4}$ 只是过焦点的必要不充分条件（反例过 $(-\\frac{p}{2}, 0)$）。'
  },
  {
    id: 'chk-conic-5',
    topicId: 'conic',
    name: '5. 焦点三角形求离心率通法（补连另一焦点 / 正弦定理 / 内外接圆）',
    defaultStatus: 'todo',
    note: '遇过原点弦配单焦点必连另一焦点造矩形；直角特殊角赋值 $2c = 2$；一般角套正弦定理 $e = \\frac{\\sin(\\alpha+\\beta)}{\\sin\\alpha \\pm \\sin\\beta}$。'
  },
  {
    id: 'chk-conic-6',
    topicId: 'conic',
    name: '6. 双曲线必会 $c$-$b$-$a$ 特征三角形与交点 $(a, b)$',
    defaultStatus: 'todo',
    note: '焦点到渐近线垂距恒为 $b$、原点到垂足恒为 $a$；圆 $x^2 + y^2 = c^2$ 与渐近线交点 $M(a, b)$ 与右顶点 $B(a, 0)$ 竖直对齐出直角。'
  },
  {
    id: 'chk-conic-7',
    topicId: 'conic',
    name: '7. 代点法求离心率（相似比与射影定理定坐标）',
    defaultStatus: 'todo',
    note: '用面积比相似或射影定理把曲线上点坐标用 $a, b, c$ 表出，代入曲线方程消去 $b^2$ 化齐次方程秒解 $e$。'
  },
  {
    id: 'chk-conic-8',
    topicId: 'conic',
    name: '8. 中点弦：点差法（共中点翻译）与抛物线中点-斜率公式',
    defaultStatus: 'todo',
    note: '中点+斜率触发 $k_{AB}\\cdot k_{OP} = e^2 - 1$；$|MA| = |NB|$ 翻译为共中点；抛物线 $y^2 = 2px$ 秒套 $k_{AB} = \\frac{p}{y_M}$。'
  },
  {
    id: 'chk-conic-9',
    topicId: 'conic',
    name: '9. 两线段和差最值问题（定义转化与三点共线）',
    defaultStatus: 'todo',
    note: '先判定点在曲线内/外，再用第一/第二定义转化焦半径，结合垂线段最短或三点共线取最值，并验等号可达性。'
  },
  {
    id: 'chk-conic-10',
    topicId: 'conic',
    name: '10. 复杂几何构型（双余弦 / 角平分线补全）与中线定理',
    defaultStatus: 'blindspot',
    note: '熟练运用中线定理 $m^2 + n^2 = 2(|OP|^2 + c^2)$、共线互补双余弦消元，以及“角平分线+垂线 $\\to$ 三线合一补全等腰+中位线”。'
  },
  {
    id: 'chk-conic-11',
    topicId: 'conic',
    name: '11. 两曲线上点距离最值全总结（切线垂直 / 导数 / 三角换元）',
    defaultStatus: 'blindspot',
    note: '圆上点统转圆心 $\\pm r$；椭圆到直线用三角换元；轴上圆到椭圆必消元查二次函数对称轴是否在 $[-b, b]$；代数式距离平方别忘平方。'
  },
  {
    id: 'chk-conic-12',
    topicId: 'conic',
    name: '12. 抛物线焦点弦相切圆与阿基米德三角形性质',
    defaultStatus: 'blindspot',
    note: '背熟焦点弦圆切准线、焦半径圆切 $y$ 轴的四项互推；掌握阿基米德直角三角形 $|AE|\\cdot|BE| = \\frac{2p^2}{\\sin^3\\theta} \\ge 2p^2$。'
  },
  {
    id: 'chk-conic-13',
    topicId: 'conic',
    name: '13. 【千题册补全】双曲线点到两渐近线距离之积定值 & 通径直角焦点三角形',
    defaultStatus: 'blindspot',
    note: '已融入千题册 3 题（含 2025 呼和浩特一模）：$d_1 d_2 = \\frac{a^2b^2}{c^2}$、垂向量点乘带负号，以及双曲线通径焦点三角形 $r = c - a$。'
  }
]
