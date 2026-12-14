// 三角函数恒等变换与图象性质模块完整数据集
// 覆盖：弦切配对与直角三角形秒杀、两角和差积整体互求、诱导公式和差替代与凑角、
//       弦切齐次式与 1 的代换、看图求解析式与周期卡参、伸缩平移与异名负角统一、
//       sin±cos 与 sin2x 三角恋、齐次分式值域五大通法、齐次/非齐次最值、左定右动卡 ω 与积化和差现推

export const TRIG_CATEGORIES = [
  {
    id: 'trig-1',
    topicId: 'trig',
    title: '1. 特殊三角配对表与直角三角形秒杀法',
    triggerRule: '已知 $\\sin\\alpha$、$\\cos\\alpha$、$\\tan\\alpha$ 之一求其余弦切值，或遇到 $\\sin\\alpha \\pm k\\cos\\alpha = c$ 型条件（小题求值、定象限）。',
    coreMethod:
      '① **永恒知一求二条件**：$\\sin^2\\alpha + \\cos^2\\alpha = 1$，$\\tan\\alpha = \\frac{\\sin\\alpha}{\\cos\\alpha}$。解答题联立方程规范求解；选填小题直接画 $\\text{Rt}\\triangle$（先忽略正负号标出直角边与斜边，秒读其余三角函数绝对值，再按象限口诀“一全正、二正弦、三正切、四余弦”补符号）。\n' +
      '② **五角星必背黄金弦切配对**：\n' +
      '  • $\\tan\\alpha = \\pm 2$ 或 $\\pm\\frac{1}{2} \\iff (|\\sin\\alpha|, |\\cos\\alpha|)$ 必为 $\\left(\\frac{2\\sqrt{5}}{5}, \\frac{\\sqrt{5}}{5}\\right)$；\n' +
      '  • $\\tan\\alpha = \\pm 3$ 或 $\\pm\\frac{1}{3} \\iff (|\\sin\\alpha|, |\\cos\\alpha|)$ 必为 $\\left(\\frac{3\\sqrt{10}}{10}, \\frac{\\sqrt{10}}{10}\\right)$。\n' +
      '③ **高频根式与四大勾股配对**：根式组 $\\left(\\frac{1}{2}, \\frac{\\sqrt{3}}{2}\\right) \\leftrightarrow \\tan\\alpha = \\pm\\frac{\\sqrt{3}}{3}, \\pm\\sqrt{3}$；$\\left(\\frac{2\\sqrt{2}}{3}, \\frac{1}{3}\\right) \\leftrightarrow \\tan\\alpha = \\pm 2\\sqrt{2}, \\pm\\frac{\\sqrt{2}}{4}$；$\\left(\\frac{\\sqrt{6}}{3}, \\frac{\\sqrt{3}}{3}\\right) \\leftrightarrow \\tan\\alpha = \\pm\\sqrt{2}, \\pm\\frac{\\sqrt{2}}{2}$。四大勾股数组 $(3,4,5)$、$(5,12,13)$、$(8,15,17)$、$(7,24,25)$ 看到分母立刻猜配对！',
    redLines: [
      '直角三角形法只能用于选填小题或草稿验算，解答题必须写出 $\\sin^2\\alpha + \\cos^2\\alpha = 1$ 及角所在象限的符号判定过程！',
      '若题目未给象限（如仅给 $\\tan\\theta = \\frac{1}{3}$），代表 $\\theta$ 在第一或第三象限（$\\sin\\theta$ 与 $\\cos\\theta$ 同正或同负），求一次式会有双解，求二次偶次式（如 $\\cos 2\\theta$）结果唯一。'
    ],
    questions: [
      {
        id: 'q-trig-1-1',
        source: '核心母题 · 勾股数配对与象限定号',
        stem: '若 $\\sin\\alpha = -\\frac{5}{13}$，且 $\\alpha$ 为第四象限角，求 $\\cos\\alpha$ 与 $\\tan\\alpha$ 的值。',
        firstStepQuiz: {
          prompt: '小题看到 $\\sin\\alpha = -\\frac{5}{13}$，最快且零失误的第一反应是？',
          options: [
            '先画直角边为 $5, 12$、斜边为 $13$ 的 $\\text{Rt}\\triangle$ 秒读绝对值，再按第四象限补正负号',
            '把 $\\sin\\alpha = -\\frac{5}{13}$ 代入万能公式设 $t = \\tan\\frac{\\alpha}{2}$ 解一元二次方程'
          ],
          correctIndex: 0,
          explain: '看到分母 $13$、分子 $5$ 立刻触发勾股数组 $(5, 12, 13)$，先读绝对值再定象限符号仅需 $3$ 秒。'
        },
        steps: [
          '**识勾股数读绝对值**：由勾股数组 $(5, 12, 13)$，画 $\\text{Rt}\\triangle$（对边 $5$、邻边 $12$、斜边 $13$），立得 $|\\cos\\alpha| = \\frac{12}{13}$，$|\\tan\\alpha| = \\frac{5}{12}$。',
          '**按象限定正负号**：因为 $\\alpha$ 为第四象限角，第四象限余弦为正、正切为负。',
          '**锁定结果**：$\\cos\\alpha = \\frac{12}{13}$，$\\tan\\alpha = -\\frac{5}{12}$。'
        ],
        trap: '千万别漏看象限直接按 $\\sin\\alpha < 0$ 误把 $\\cos\\alpha$ 也写成负数；第四象限只有 $\\cos\\alpha > 0$。',
        answer: '$\\cos\\alpha = \\frac{12}{13}$，$\\tan\\alpha = -\\frac{5}{12}$'
      },
      {
        id: 'q-trig-1-2',
        source: '经典高考变式 · 五角星配对与二倍角消号',
        stem: '（1）已知 $\\alpha \\in \\left(0, \\frac{\\pi}{2}\\right)$，$\\tan\\alpha = 2$，求 $\\cos\\left(\\alpha - \\frac{\\pi}{4}\\right)$ 的值；（2）若已知 $\\tan\\theta = \\frac{1}{3}$（未限制象限），求 $\\cos 2\\theta$ 的值。',
        firstStepQuiz: {
          prompt: '看到 $\\tan\\alpha = 2$ 且要求含 $\\sin\\alpha, \\cos\\alpha$ 的展开式，第一步应如何操作？',
          options: [
            '触发五角星配对表：由 $\\tan\\alpha = 2$ 且在第一象限，直接写出 $\\sin\\alpha = \\frac{2\\sqrt{5}}{5}, \\cos\\alpha = \\frac{\\sqrt{5}}{5}$',
            '先求 $\\tan\\left(\\alpha - \\frac{\\pi}{4}\\right) = \\frac{1}{3}$，再重新去讨论 $\\alpha - \\frac{\\pi}{4}$ 的范围开根号'
          ],
          correctIndex: 0,
          explain: '熟记 $\\tan = 2 \\leftrightarrow \\left(\\frac{2\\sqrt{5}}{5}, \\frac{\\sqrt{5}}{5}\\right)$ 与 $\\tan = \\frac{1}{3} \\leftrightarrow \\left(\\frac{\\sqrt{10}}{10}, \\frac{3\\sqrt{10}}{10}\\right)$，两问均可一步秒杀。'
        },
        steps: [
          '**第（1）问配对秒读**：由 $\\alpha \\in \\left(0, \\frac{\\pi}{2}\\right)$ 且 $\\tan\\alpha = 2$，配对表直接给出 $\\sin\\alpha = \\frac{2\\sqrt{5}}{5}$，$\\cos\\alpha = \\frac{\\sqrt{5}}{5}$。',
          '**两角差展开代入**：$\\cos\\left(\\alpha - \\frac{\\pi}{4}\\right) = \\frac{\\sqrt{2}}{2}(\\cos\\alpha + \\sin\\alpha) = \\frac{\\sqrt{2}}{2} \\cdot \\frac{3\\sqrt{5}}{5} = \\frac{3\\sqrt{10}}{10}$。',
          '**第（2）问无象限处理**：由 $\\tan\\theta = \\frac{1}{3}$ 知 $\\theta$ 在第一或第三象限，即 $(\\sin\\theta, \\cos\\theta) = \\pm\\left(\\frac{\\sqrt{10}}{10}, \\frac{3\\sqrt{10}}{10}\\right)$；代入二次式 $\\cos 2\\theta = \\cos^2\\theta - \\sin^2\\theta = \\frac{9}{10} - \\frac{1}{10} = \\frac{4}{5}$，正负号平方后自动消除！'
        ],
        trap: '计算 $\\cos\\left(\\alpha - \\frac{\\pi}{4}\\right)$ 展开时中间是加号 $\\cos\\alpha\\cos\\frac{\\pi}{4} + \\sin\\alpha\\sin\\frac{\\pi}{4}$，切勿把余弦差公式的符号写反。',
        answer: '（1）$\\frac{3\\sqrt{10}}{10}$；（2）$\\frac{4}{5}$'
      },
      {
        id: 'q-trig-1-3',
        source: '2023泸州二诊 · 分母特征秒猜勾股组',
        stem: '已知 $\\sin\\beta + \\cos\\beta = \\frac{1}{5}$，$\\beta \\in (0, \\pi)$，求 $\\tan\\beta$ 的值。',
        firstStepQuiz: {
          prompt: '在选填考场上看到 $\\sin\\beta + \\cos\\beta = \\frac{1}{5}$ 且 $\\beta \\in (0, \\pi)$，最快的破题招式是？',
          options: [
            '盯住分母 $5$ 秒猜勾股配对 $\\frac{4}{5}$ 与 $-\\frac{3}{5}$，结合 $\\beta \\in (0, \\pi) \\Rightarrow \\sin\\beta > 0$ 一眼锁定两组值',
            '移项得 $\\cos\\beta = \\frac{1}{5} - \\sin\\beta$，两边平方解繁琐的一元二次方程再求商'
          ],
          correctIndex: 0,
          explain: '分母为 $5$ 的正余弦之和等于 $\\frac{1}{5}$，只可能是 $\\frac{4}{5} + \\left(-\\frac{3}{5}\\right) = \\frac{1}{5}$，配合 $\\sin\\beta > 0$ 零计算秒杀。'
        },
        steps: [
          '**分母特征猜配对**：和式分母为 $5$，关联勾股数 $(3, 4, 5)$，相加得 $\\frac{1}{5}$ 的唯一组合是 $\\frac{4}{5}$ 与 $-\\frac{3}{5}$。',
          '**区间定正负分配**：因为 $\\beta \\in (0, \\pi)$，必有 $\\sin\\beta > 0$，所以 $\\sin\\beta = \\frac{4}{5}$，$\\cos\\beta = -\\frac{3}{5}$（验算平方和 $\\frac{16}{25} + \\frac{9}{25} = 1$ 完全吻合）。',
          '**求正切值**：$\\tan\\beta = \\frac{\\sin\\beta}{\\cos\\beta} = -\\frac{4}{3}$。（规范解答题可平方得 $2\\sin\\beta\\cos\\beta = -\\frac{24}{25} < 0$ 知 $\\beta \\in \\left(\\frac{\\pi}{2}, \\pi\\right)$，再由 $\\sin\\beta - \\cos\\beta = \\frac{7}{5}$ 联立求解。）'
        ],
        trap: '若不注意 $\\beta \\in (0, \\pi)$ 隐含 $\\sin\\beta > 0$，极易把 $\\sin\\beta, \\cos\\beta$ 颠倒算成 $-\\frac{3}{4}$。',
        answer: '$-\\frac{4}{3}$'
      },
      {
        id: 'q-trig-1-4',
        source: '高频母题及变式 · 辅助角最大值反求弦值',
        stem: '设当 $x = \\theta$ 时，函数 $f(x) = \\sin x - 2\\cos x$ 取得最大值，求 $\\cos\\theta$ 的值。（变式：若 $g(x) = \\sin x + 3\\cos x$ 在 $x = \\theta_0$ 处取得最大值，求 $\\cos\\theta_0$。）',
        firstStepQuiz: {
          prompt: '已知 $f(x) = \\sin x - 2\\cos x$ 在 $x = \\theta$ 处取最大值，如何绕开引入辅助角 $\\varphi$ 的繁琐推导？',
          options: [
            '直接写出最大值 $f(\\theta) = \\sin\\theta - 2\\cos\\theta = \\sqrt{1^2 + (-2)^2} = \\sqrt{5}$，用五角星配对表直接凑出 $\\sin\\theta, \\cos\\theta$',
            '强行令 $f(x) = \\sqrt{5}\\sin(x - \\varphi)$，再去查表反推 $\\theta - \\varphi = \\frac{\\pi}{2} + 2k\\pi$ 的诱导公式'
          ],
          correctIndex: 0,
          explain: '最大值就是 $\\sqrt{A^2+B^2}$，直接建立方程 $\\sin\\theta - 2\\cos\\theta = \\sqrt{5}$，配合 $\\left(\\frac{\\sqrt{5}}{5}, -\\frac{2\\sqrt{5}}{5}\\right)$ 一秒凑出唯一解！'
        },
        steps: [
          '**由辅助角定最大值方程**：$f(x) = \\sin x - 2\\cos x$ 的最大值为 $\\sqrt{1^2 + (-2)^2} = \\sqrt{5}$，故取最大值时必满足 $\\sin\\theta - 2\\cos\\theta = \\sqrt{5}$。',
          '**五角星配对凑唯一解**：要使 $\\sin\\theta$ 与 $-2\\cos\\theta$ 同正且相加达极值 $\\sqrt{5}$，由配对 $\\left(\\frac{\\sqrt{5}}{5}, \\frac{2\\sqrt{5}}{5}\\right)$ 知必有 $\\sin\\theta = \\frac{\\sqrt{5}}{5}$，$\\cos\\theta = -\\frac{2\\sqrt{5}}{5}$（检验：$\\frac{\\sqrt{5}}{5} - 2\\left(-\\frac{2\\sqrt{5}}{5}\\right) = \\sqrt{5}$，成立）。',
          '**同理秒解变式**：$g(x) = \\sin x + 3\\cos x$ 最大值为 $\\sqrt{10}$，即 $\\sin\\theta_0 + 3\\cos\\theta_0 = \\sqrt{10}$，配对立得 $\\sin\\theta_0 = \\frac{\\sqrt{10}}{10}$，$\\cos\\theta_0 = \\frac{3\\sqrt{10}}{10}$。（通式结论：$a\\sin x + b\\cos x$ 取最大值时，$\\sin\\theta = \\frac{a}{\\sqrt{a^2+b^2}}$，$\\cos\\theta = \\frac{b}{\\sqrt{a^2+b^2}}$！）'
        ],
        trap: '注意 $f(x) = \\sin x - 2\\cos x$ 中 $\\cos x$ 的系数是 $-2$，取最大值时 $-2\\cos\\theta > 0$，故 $\\cos\\theta$ 必须为负值 $-\\frac{2\\sqrt{5}}{5}$！',
        answer: '$\\cos\\theta = -\\frac{2\\sqrt{5}}{5}$（变式：$\\cos\\theta_0 = \\frac{3\\sqrt{10}}{10}$）'
      }
    ]
  },
  {
    id: 'trig-2',
    topicId: 'trig',
    title: '2. 两角和差“积整体 $(A, B)$”与弦切乘除互求',
    triggerRule: '题干同时出现 $\\sin(\\alpha \\pm \\beta)$ 与 $\\frac{\\tan\\alpha}{\\tan\\beta}$（或 $\\sin\\alpha\\cos\\beta$），或同时出现 $\\cos(\\alpha \\pm \\beta)$ 与 $\\tan\\alpha\\tan\\beta$（或 $\\cos\\alpha\\cos\\beta, \\sin\\alpha\\sin\\beta$）。',
    coreMethod:
      '① **正弦和差 $\\leftrightarrow$ 正切之商（视 $A, B$ 为整体）**：令 $A = \\sin\\alpha\\cos\\beta$，$B = \\cos\\alpha\\sin\\beta$，则：\n' +
      '  • $\\sin(\\alpha + \\beta) = A + B$，$\\sin(\\alpha - \\beta) = A - B$，$\\frac{\\tan\\alpha}{\\tan\\beta} = \\frac{\\sin\\alpha\\cos\\beta}{\\cos\\alpha\\sin\\beta} = \\frac{A}{B}$。三个量知二求一！\n' +
      '② **余弦和差 $\\leftrightarrow$ 正切之积（视 $C, D$ 为整体）**：令 $C = \\cos\\alpha\\cos\\beta$，$D = \\sin\\alpha\\sin\\beta$，则：\n' +
      '  • $\\cos(\\alpha + \\beta) = C - D$，$\\cos(\\alpha - \\beta) = C + D$，$\\tan\\alpha\\tan\\beta = \\frac{\\sin\\alpha\\sin\\beta}{\\cos\\alpha\\cos\\beta} = \\frac{D}{C}$。同样知二求一！',
    redLines: [
      '严禁试图单独去求 $\\sin\\alpha, \\cos\\alpha, \\sin\\beta, \\cos\\beta$ 四个未知数！必须把乘积项 $A, B$（或 $C, D$）打包当成两个线性未知数解二元一次方程组。',
      '余弦和公式是减号 $\\cos(\\alpha + \\beta) = C - D$，余弦差公式才是加号 $\\cos(\\alpha - \\beta) = C + D$，列方程时符号绝不能反！'
    ],
    questions: [
      {
        id: 'q-trig-2-1',
        source: '核心母题 · 正切倍比与正弦和差互求',
        stem: '已知角 $\\alpha, \\beta$ 满足 $\\tan\\alpha = 2\\tan\\beta$，若 $\\sin(\\alpha + \\beta) = \\frac{3}{5}$，求 $\\sin(\\alpha - \\beta)$ 的值。',
        firstStepQuiz: {
          prompt: '看到 $\\tan\\alpha = 2\\tan\\beta$ 与 $\\sin(\\alpha + \\beta) = \\frac{3}{5}$，最高效的切入动作是？',
          options: [
            '切化弦得 $\\sin\\alpha\\cos\\beta = 2\\cos\\alpha\\sin\\beta$，令 $A = \\sin\\alpha\\cos\\beta, B = \\cos\\alpha\\sin\\beta$ 列 $A = 2B$ 与 $A + B = \\frac{3}{5}$',
            '对 $\\sin(\\alpha + \\beta) = \\frac{3}{5}$ 硬凑 $\\cos(\\alpha + \\beta) = \\pm\\frac{4}{5}$ 再展开求 $\\tan(\\alpha + \\beta)$'
          ],
          correctIndex: 0,
          explain: '将 $A = \\sin\\alpha\\cos\\beta, B = \\cos\\alpha\\sin\\beta$ 视为整体，$A = 2B$ 且 $A + B = \\frac{3}{5}$，连根号和象限讨论都完全不需要！'
        },
        steps: [
          '**切化弦转化为积整体**：由 $\\tan\\alpha = 2\\tan\\beta$ 得 $\\frac{\\sin\\alpha}{\\cos\\alpha} = \\frac{2\\sin\\beta}{\\cos\\beta}$，交叉相乘得 $\\sin\\alpha\\cos\\beta = 2\\cos\\alpha\\sin\\beta$。',
          '**设整体解线性方程组**：令 $A = \\sin\\alpha\\cos\\beta$，$B = \\cos\\alpha\\sin\\beta$，则 $A = 2B$，且 $\\sin(\\alpha + \\beta) = A + B = \\frac{3}{5}$，解得 $B = \\frac{1}{5}$，$A = \\frac{2}{5}$。',
          '**回代求差角正弦**：$\\sin(\\alpha - \\beta) = A - B = \\frac{2}{5} - \\frac{1}{5} = \\frac{1}{5}$。'
        ],
        trap: '$\\frac{\\tan\\alpha}{\\tan\\beta} = \\frac{A}{B}$，切勿把分子分母记反写成 $B = 2A$。',
        answer: '$\\frac{1}{5}$'
      },
      {
        id: 'q-trig-2-2',
        source: '2024新高考I卷 · 余弦和差配正切乘积',
        stem: '已知 $\\cos(\\alpha + \\beta) = m$，$\\tan\\alpha\\tan\\beta = 2$，求 $\\cos(\\alpha - \\beta)$（用 $m$ 表示）。',
        firstStepQuiz: {
          prompt: '面对 $\\cos(\\alpha + \\beta) = m$ 与 $\\tan\\alpha\\tan\\beta = 2$，第一步怎么破？',
          options: [
            '令 $C = \\cos\\alpha\\cos\\beta, D = \\sin\\alpha\\sin\\beta$，直接列出 $C - D = m$ 与 $\\frac{D}{C} = 2$',
            '利用 $\\sin^2(\\alpha + \\beta) = 1 - m^2$ 开方讨论正负号再去算 $\\tan(\\alpha + \\beta)$'
          ],
          correctIndex: 0,
          explain: '余弦和差与正切之积天生共享 $C = \\cos\\alpha\\cos\\beta, D = \\sin\\alpha\\sin\\beta$ 两个积整体，两行代数即可秒出结果。'
        },
        steps: [
          '**打包两个余弦/正弦乘积整体**：令 $C = \\cos\\alpha\\cos\\beta$，$D = \\sin\\alpha\\sin\\beta$。',
          '**建立方程组**：由 $\\tan\\alpha\\tan\\beta = \\frac{\\sin\\alpha\\sin\\beta}{\\cos\\alpha\\cos\\beta} = \\frac{D}{C} = 2$ 得 $D = 2C$；又由 $\\cos(\\alpha + \\beta) = C - D = m$，代入得 $C - 2C = m \\Rightarrow C = -m$，从而 $D = -2m$。',
          '**求差角余弦**：$\\cos(\\alpha - \\beta) = C + D = -m + (-2m) = -3m$。'
        ],
        trap: '$\\cos(\\alpha + \\beta) = C - D = -C = m$，因此 $C = -m$ 带负号，最后 $C + D = 3C = -3m$，极易漏掉负号误得 $3m$！',
        answer: '$-3m$'
      },
      {
        id: 'q-trig-2-3',
        source: '2023新高考I卷 · 积整体衔接二倍角余弦',
        stem: '已知 $\\sin(\\alpha - \\beta) = \\frac{1}{3}$，$\\cos\\alpha\\sin\\beta = \\frac{1}{6}$，求 $\\cos(2\\alpha + 2\\beta)$ 的值。',
        firstStepQuiz: {
          prompt: '要求 $\\cos(2\\alpha + 2\\beta)$，观察已知的 $\\sin(\\alpha - \\beta)$ 和 $\\cos\\alpha\\sin\\beta$，最优桥梁是？',
          options: [
            '先由积整体算出 $\\sin(\\alpha + \\beta) = \\frac{2}{3}$，再直接套二倍角公式 $\\cos(2\\alpha + 2\\beta) = 1 - 2\\sin^2(\\alpha + \\beta)$',
            '先去猜 $\\cos(\\alpha - \\beta) = \\pm\\frac{2\\sqrt{2}}{3}$，再试图拆出 $2\\alpha$ 与 $2\\beta$'
          ],
          correctIndex: 0,
          explain: '已知 $A - B = \\frac{1}{3}$ 和 $B = \\frac{1}{6}$，一秒算出 $A + B = \\sin(\\alpha + \\beta)$，而 $2\\alpha + 2\\beta = 2(\\alpha + \\beta)$ 正好是 $\\alpha + \\beta$ 的二倍角！'
        },
        steps: [
          '**积整体求 $\\sin(\\alpha + \\beta)$**：展开 $\\sin(\\alpha - \\beta) = \\sin\\alpha\\cos\\beta - \\cos\\alpha\\sin\\beta = \\frac{1}{3}$，代入 $\\cos\\alpha\\sin\\beta = \\frac{1}{6}$ 得 $\\sin\\alpha\\cos\\beta = \\frac{1}{3} + \\frac{1}{6} = \\frac{1}{2}$。',
          '**相加得和角正弦**：$\\sin(\\alpha + \\beta) = \\sin\\alpha\\cos\\beta + \\cos\\alpha\\sin\\beta = \\frac{1}{2} + \\frac{1}{6} = \\frac{2}{3}$。',
          '**二倍角余弦收官**：$\\cos(2\\alpha + 2\\beta) = \\cos[2(\\alpha + \\beta)] = 1 - 2\\sin^2(\\alpha + \\beta) = 1 - 2 \\times \\left(\\frac{2}{3}\\right)^2 = \\frac{1}{9}$。'
        ],
        trap: '二倍角公式 $\\cos 2\\theta = 1 - 2\\sin^2\\theta$ 不要写反成 $2\\sin^2\\theta - 1$（否则会算成相反数 $-\\frac{1}{9}$）。',
        answer: '$\\frac{1}{9}$'
      }
    ]
  },
  {
    id: 'trig-3',
    topicId: 'trig',
    title: '3. 诱导公式和差替代法、拆角求值与凑角变换',
    triggerRule: '含大角（如 $160^\\circ, 255^\\circ$）、非特殊角和差比大小，或已知某复合角（如 $\\alpha - \\frac{\\pi}{3}$）求另一复合角（如 $2\\alpha - \\frac{\\pi}{6}$）的三角函数值。',
    coreMethod:
      '① **三组本能直觉**：互补 $\\sin(\\pi - x) = \\sin x, \\cos(\\pi - x) = -\\cos x$；互余 $\\sin\\left(\\frac{\\pi}{2} - x\\right) = \\cos x, \\cos\\left(\\frac{\\pi}{2} - x\\right) = \\sin x$；奇偶 $\\sin(-x) = -\\sin x, \\cos(-x) = \\cos x$。\n' +
      '② **诱导公式和差替代法（忘口诀零失误保底大招）**：先把角加减 $2k\\pi$（或 $360^\\circ k$）化小，再直接用两角和差公式展开！因为 $\\frac{k\\pi}{2}$ 的正余弦必有一项为 $0$、一项为 $\\pm 1$，展开后必只剩一项，永远不怕记错“奇变偶不变，符号看象限”。\n' +
      '③ **给角求角“凑角法”**：严禁把 $\\alpha$ 单独拆开！把“已知角”（或其 $2$ 倍角）设为整体 $\\theta$，计算“目标角”与 $\\theta$ 的**和或差**，必能凑出 $\\frac{\\pi}{2}, \\pi, \\frac{\\pi}{3}$ 等特殊角！',
    redLines: [
      '已知 $\\cos\\left(\\alpha - \\frac{\\pi}{3}\\right) = \\frac{1}{3}$ 时，绝对禁止展开成 $\\frac{1}{2}\\cos\\alpha + \\frac{\\sqrt{3}}{2}\\sin\\alpha = \\frac{1}{3}$ 去硬解 $\\alpha$！必须视 $\\alpha - \\frac{\\pi}{3}$ 为不可拆分的整体！',
      '非特殊角三角函数比大小，务必统一化为同一单调区间 $\\left(0^\\circ, 90^\\circ\\right)$ 内的同名函数（如全部化为锐角 $\\sin$）再比较！'
    ],
    questions: [
      {
        id: 'q-trig-3-1',
        source: '2019全国I卷 · 大角化小与特殊角拆角',
        stem: '求 $\\tan 255^\\circ$ 的精确值。',
        firstStepQuiz: {
          prompt: '计算 $\\tan 255^\\circ$ 的最简拆角路径是？',
          options: [
            '先由周期 $\\pi$ 化为 $\\tan(180^\\circ + 75^\\circ) = \\tan 75^\\circ$，再拆成 $\\tan(45^\\circ + 30^\\circ)$ 套和角公式',
            '把 $255^\\circ$ 写成 $\\frac{\\sin 255^\\circ}{\\cos 255^\\circ}$ 再用半角公式从 $510^\\circ$ 开根号'
          ],
          correctIndex: 0,
          explain: '正切函数的最小正周期是 $180^\\circ$，减去 $180^\\circ$ 立得 $\\tan 75^\\circ = \\tan(45^\\circ + 30^\\circ)$。'
        },
        steps: [
          '**利用正切周期化锐角**：$\\tan 255^\\circ = \\tan(180^\\circ + 75^\\circ) = \\tan 75^\\circ$。',
          '**拆为特殊角之和**：$\\tan 75^\\circ = \\tan(45^\\circ + 30^\\circ) = \\frac{\\tan 45^\\circ + \\tan 30^\\circ}{1 - \\tan 45^\\circ\\tan 30^\\circ} = \\frac{1 + \\frac{\\sqrt{3}}{3}}{1 - \\frac{\\sqrt{3}}{3}}$。',
          '**分母有理化**：分子分母同乘 $3$ 再有理化，得 $\\frac{3 + \\sqrt{3}}{3 - \\sqrt{3}} = \\frac{(3 + \\sqrt{3})^2}{6} = \\frac{12 + 6\\sqrt{3}}{6} = 2 + \\sqrt{3}$。（建议直接熟记二级常数：$\\tan 15^\\circ = 2 - \\sqrt{3}$，$\\tan 75^\\circ = 2 + \\sqrt{3}$！）'
        ],
        trap: '两角和的正切公式分母是 $1 - \\tan\\alpha\\tan\\beta$，有理化时注意 $(3 - \\sqrt{3})(3 + \\sqrt{3}) = 9 - 3 = 6$ 而非 $9 - 9 = 0$。',
        answer: '$2 + \\sqrt{3}$'
      },
      {
        id: 'q-trig-3-2',
        source: '2015全国I卷 · 互补角变形逆用和差公式',
        stem: '求 $\\sin 20^\\circ\\cos 10^\\circ - \\cos 160^\\circ\\sin 10^\\circ$ 的值。',
        firstStepQuiz: {
          prompt: '式子中出现了 $20^\\circ, 10^\\circ$ 和突兀的 $160^\\circ$，第一步应该处理谁？',
          options: [
            '发现 $160^\\circ$ 与 $20^\\circ$ 互补，用 $\\cos 160^\\circ = \\cos(180^\\circ - 20^\\circ) = -\\cos 20^\\circ$ 统一角度',
            '把 $\\sin 20^\\circ$ 用二倍角展开成 $2\\sin 10^\\circ\\cos 10^\\circ$ 全部化为 $10^\\circ$'
          ],
          correctIndex: 0,
          explain: '$160^\\circ + 20^\\circ = 180^\\circ$，互补角余弦互为相反数，替换后立刻变成标准的 $\\sin(20^\\circ + 10^\\circ)$！'
        },
        steps: [
          '**互补诱导统一角度**：因为 $160^\\circ = 180^\\circ - 20^\\circ$，所以 $\\cos 160^\\circ = -\\cos 20^\\circ$。',
          '**代入逆用正弦和角公式**：原式 $= \\sin 20^\\circ\\cos 10^\\circ - (-\\cos 20^\\circ)\\sin 10^\\circ = \\sin 20^\\circ\\cos 10^\\circ + \\cos 20^\\circ\\sin 10^\\circ = \\sin(20^\\circ + 10^\\circ)$。',
          '**求特殊角值**：$\\sin 30^\\circ = \\frac{1}{2}$。'
        ],
        trap: '最容易把 $\\cos 160^\\circ$ 错写成 $+\\cos 20^\\circ$，导致凑成 $\\sin(20^\\circ - 10^\\circ) = \\sin 10^\\circ$ 卡死！钝角余弦必为负！',
        answer: '$\\frac{1}{2}$'
      },
      {
        id: 'q-trig-3-3',
        source: '名校模拟典型题 · 和差化简统一锐角正弦比大小',
        stem: '设 $a = \\frac{\\sqrt{2}}{2}(\\sin 56^\\circ - \\cos 56^\\circ)$，$b = \\cos 50^\\circ\\cos 128^\\circ + \\cos 40^\\circ\\cos 38^\\circ$，$c = \\cos 80^\\circ$，试比较 $a, b, c$ 的大小关系。',
        firstStepQuiz: {
          prompt: '比较三个外观迥异的三角数值 $a, b, c$，统一化简的目标是什么？',
          options: [
            '分别用辅助角、互余/互补诱导逆用和差公式，将 $a, b, c$ 全部化为 $(0^\\circ, 90^\\circ)$ 内的 $\\sin\\theta$ 比角度大小',
            '估算 $\\sin 56^\\circ, \\cos 128^\\circ$ 的近似小数进行硬算'
          ],
          correctIndex: 0,
          explain: '$y = \\sin x$ 在 $(0^\\circ, 90^\\circ)$ 上严格单调递增，化为锐角正弦即可秒判大小。'
        },
        steps: [
          '**辅助角化简 $a$**：$a = \\sin 56^\\circ\\cos 45^\\circ - \\cos 56^\\circ\\sin 45^\\circ = \\sin(56^\\circ - 45^\\circ) = \\sin 11^\\circ$。',
          '**诱导加和差化简 $b$**：注意到 $\\cos 128^\\circ = \\cos(90^\\circ + 38^\\circ) = -\\sin 38^\\circ$（或用和差展开验证），且 $\\cos 40^\\circ = \\sin 50^\\circ$，故 $b = -\\cos 50^\\circ\\sin 38^\\circ + \\sin 50^\\circ\\cos 38^\\circ = \\sin(50^\\circ - 38^\\circ) = \\sin 12^\\circ$。',
          '**互余化简 $c$ 并比大小**：$c = \\cos 80^\\circ = \\sin 10^\\circ$。因为在 $(0^\\circ, 90^\\circ)$ 上正弦递增，且 $12^\\circ > 11^\\circ > 10^\\circ$，所以 $b > a > c$。'
        ],
        trap: '化简 $b$ 时，$128^\\circ = 90^\\circ + 38^\\circ$（相差 $90^\\circ$ 变函数名），别误当成 $180^\\circ - 38^\\circ = 142^\\circ$！用和差公式 $\\cos(90^\\circ + 38^\\circ) = \\cos 90^\\circ\\cos 38^\\circ - \\sin 90^\\circ\\sin 38^\\circ = -\\sin 38^\\circ$ 验算最稳。',
        answer: '$b > a > c$'
      },
      {
        id: 'q-trig-3-4',
        source: '高频必考母题 · 二倍角衔接互余凑角法',
        stem: '若 $\\cos\\left(\\alpha - \\frac{\\pi}{3}\\right) = \\frac{1}{3}$，求 $\\sin\\left(2\\alpha - \\frac{\\pi}{6}\\right)$ 的值。',
        firstStepQuiz: {
          prompt: '已知角是 $\\alpha - \\frac{\\pi}{3}$，目标角是 $2\\alpha - \\frac{\\pi}{6}$（含 $2\\alpha$），第一步该怎么凑角？',
          options: [
            '先把已知角翻倍算出 $\\cos\\left(2\\alpha - \\frac{2\\pi}{3}\\right)$，再发现目标角 $\\left(2\\alpha - \\frac{\\pi}{6}\\right) = \\left(2\\alpha - \\frac{2\\pi}{3}\\right) + \\frac{\\pi}{2}$',
            '将 $\\cos\\left(\\alpha - \\frac{\\pi}{3}\\right)$ 展开求 $\\alpha$，再代入 $\\sin\\left(2\\alpha - \\frac{\\pi}{6}\\right)$'
          ],
          correctIndex: 0,
          explain: '已知角的 $2$ 倍是 $2\\alpha - \\frac{2\\pi}{3}$，与目标角 $2\\alpha - \\frac{\\pi}{6}$ 相减恰好等于 $\\frac{\\pi}{2}$，完美触发诱导公式！'
        },
        steps: [
          '**先对已知整体升二倍角**：令 $\\theta = \\alpha - \\frac{\\pi}{3}$，则 $\\cos 2\\theta = \\cos\\left(2\\alpha - \\frac{2\\pi}{3}\\right) = 2\\cos^2\\theta - 1 = 2 \\times \\left(\\frac{1}{3}\\right)^2 - 1 = -\\frac{7}{9}$。',
          '**作差凑特殊角**：比较目标角与 $2\\theta$：$\\left(2\\alpha - \\frac{\\pi}{6}\\right) - \\left(2\\alpha - \\frac{2\\pi}{3}\\right) = \\frac{\\pi}{2}$，即 $2\\alpha - \\frac{\\pi}{6} = 2\\theta + \\frac{\\pi}{2}$。',
          '**和差/诱导收官**：$\\sin\\left(2\\alpha - \\frac{\\pi}{6}\\right) = \\sin\\left(2\\theta + \\frac{\\pi}{2}\\right) = \\cos 2\\theta = -\\frac{7}{9}$。'
        ],
        trap: '$\\sin\\left(u + \\frac{\\pi}{2}\\right) = +\\cos u$（而非 $-\\cos u$）；拿不准符号时直接用和角展开 $\\sin u\\cos\\frac{\\pi}{2} + \\cos u\\sin\\frac{\\pi}{2} = \\cos u$，绝对零失误！',
        answer: '$-\\frac{7}{9}$'
      }
    ]
  },
  {
    id: 'trig-4',
    topicId: 'trig',
    title: '4. 弦切齐次式化切求值与“$1$ 的代换”',
    triggerRule: '已知 $\\tan\\alpha = k$，求关于 $\\sin\\alpha, \\cos\\alpha$ 的一次齐次分式或二次齐次整式（含 $\\sin^2\\alpha, \\cos^2\\alpha, \\sin\\alpha\\cos\\alpha, \\sin 2\\alpha, \\cos 2\\alpha$ 及常数项）。',
    coreMethod:
      '① **一次齐次分式**：形如 $\\frac{a\\sin\\alpha + b\\cos\\alpha}{c\\sin\\alpha + d\\cos\\alpha}$，分子分母同除以 $\\cos\\alpha$，秒化为 $\\frac{a\\tan\\alpha + b}{c\\tan\\alpha + d}$。\n' +
      '② **二次整式“$1$ 的代换”**：形如 $a\\sin^2\\alpha + b\\sin\\alpha\\cos\\alpha + c\\cos^2\\alpha + d$，先将常数 $d$ 改写为 $d(\\sin^2\\alpha + \\cos^2\\alpha)$，并补上分母 $1 = \\sin^2\\alpha + \\cos^2\\alpha$，再分子分母同除以 $\\cos^2\\alpha$ 化为 $\\tan\\alpha$ 的有理式！（选填小题也可直接画 $\\text{Rt}\\triangle$ 代入，因为二次齐次式中同号相乘或平方符号恒正，无需纠结第一或第三象限。）',
    redLines: [
      '若式子中混有常数项（如 $\\sin^2\\alpha + 2\\sin\\alpha\\cos\\alpha + 1$），绝不能漏把常数 $1$ 拆成 $\\sin^2\\alpha + \\cos^2\\alpha$ 就直接同除 $\\cos^2\\alpha$！',
      '遇到 $\\sin 2\\alpha$ 与 $\\cos 2\\alpha$，先化为 $2\\sin\\alpha\\cos\\alpha$ 与 $\\cos^2\\alpha - \\sin^2\\alpha$，它们本质上全都是关于 $\\sin\\alpha, \\cos\\alpha$ 的二次齐次项！'
    ],
    questions: [
      {
        id: 'q-trig-4-1',
        source: '基础必拿母题 · 一次齐次分式同除余弦',
        stem: '若 $\\tan\\alpha = 2$，求 $\\frac{2\\sin\\alpha - \\cos\\alpha}{\\sin\\alpha + 2\\cos\\alpha}$ 的值。',
        firstStepQuiz: {
          prompt: '已知 $\\tan\\alpha = 2$ 求一次齐次分式，最标准的一步变形是？',
          options: [
            '分子分母同时除以 $\\cos\\alpha$，直接化为 $\\frac{2\\tan\\alpha - 1}{\\tan\\alpha + 2}$',
            '由 $\\tan\\alpha = 2$ 分第一象限和第三象限两种情况分别求 $\\sin\\alpha, \\cos\\alpha$'
          ],
          correctIndex: 0,
          explain: '分子分母各项均为 $\\sin\\alpha, \\cos\\alpha$ 的一次项，同除 $\\cos\\alpha$ 一步到位且无需分象限。'
        },
        steps: [
          '**判断条件**：由 $\\tan\\alpha = 2$ 知 $\\cos\\alpha \\neq 0$，且分子分母均为一次齐次式。',
          '**同除 $\\cos\\alpha$ 化切**：$\\frac{2\\sin\\alpha - \\cos\\alpha}{\\sin\\alpha + 2\\cos\\alpha} = \\frac{2\\tan\\alpha - 1}{\\tan\\alpha + 2}$。',
          '**代入求值**：将 $\\tan\\alpha = 2$ 代入，得 $\\frac{2 \\times 2 - 1}{2 + 2} = \\frac{3}{4}$。'
        ],
        trap: '只有分子分母**每一项**都是 $\\sin\\alpha$ 或 $\\cos\\alpha$ 的一次项（无常数项 $+1$）时才能直接同除 $\\cos\\alpha$！',
        answer: '$\\frac{3}{4}$'
      },
      {
        id: 'q-trig-4-2',
        source: '经典高频母题 · 二次整式补分母“$1$ 的代换”',
        stem: '若 $\\tan\\alpha = \\frac{3}{4}$，求 $\\cos^2\\alpha + 2\\sin 2\\alpha$ 的值。',
        firstStepQuiz: {
          prompt: '目标式 $\\cos^2\\alpha + 2\\sin 2\\alpha$ 是整式（没有分母），如何利用 $\\tan\\alpha = \\frac{3}{4}$ 化切？',
          options: [
            '先把 $2\\sin 2\\alpha$ 展开为 $4\\sin\\alpha\\cos\\alpha$，再除以分母 $1 = \\sin^2\\alpha + \\cos^2\\alpha$，分子分母同除 $\\cos^2\\alpha$',
            '直接对整式 $\\cos^2\\alpha + 4\\sin\\alpha\\cos\\alpha$ 除以 $\\cos^2\\alpha$ 写成 $1 + 4\\tan\\alpha$'
          ],
          correctIndex: 0,
          explain: '整式不是等式也不是分式，不能凭空除以 $\\cos^2\\alpha$ 而不除分母！必须先补上分母 $1 = \\sin^2\\alpha + \\cos^2\\alpha$ 保持恒等。'
        },
        steps: [
          '**统一为单角二次齐次项**：$\\cos^2\\alpha + 2\\sin 2\\alpha = \\cos^2\\alpha + 4\\sin\\alpha\\cos\\alpha$。',
          '**补分母 $1$ 同除 $\\cos^2\\alpha$**：原式 $= \\frac{\\cos^2\\alpha + 4\\sin\\alpha\\cos\\alpha}{\\sin^2\\alpha + \\cos^2\\alpha} = \\frac{1 + 4\\tan\\alpha}{\\tan^2\\alpha + 1}$。',
          '**代入运算（附直角三角形秒验）**：代入 $\\tan\\alpha = \\frac{3}{4}$，得 $\\frac{1 + 3}{\\frac{9}{16} + 1} = \\frac{4}{\\frac{25}{16}} = \\frac{64}{25}$。（小题秒验：画 $3, 4, 5$ 的 $\\text{Rt}\\triangle$，取 $\\sin\\alpha = \\frac{3}{5}, \\cos\\alpha = \\frac{4}{5}$，得 $\\frac{16}{25} + 4 \\times \\frac{12}{25} = \\frac{64}{25}$。）'
        ],
        trap: '$2\\sin 2\\alpha = 4\\sin\\alpha\\cos\\alpha$，系数是 $4$ 而不是 $2$；更不能漏写分母 $\\tan^2\\alpha + 1$！',
        answer: '$\\frac{64}{25}$'
      }
    ]
  },
  {
    id: 'trig-5',
    topicId: 'trig',
    title: '5. 看图求解析式 $y = A\\sin(\\omega x + \\varphi) + k$ 与隐含周期卡 $\\omega$',
    triggerRule: '给出正弦型函数 $y = A\\sin(\\omega x + \\varphi) + k$（$A > 0, \\omega > 0$）的部分图象特征（极值点、零点、对称轴、截距或局部单调段），求解析式或特定点函数值。',
    coreMethod:
      '① **先定 $k$ 与 $A$**：平衡位置 $k = \\frac{y_{\\max} + y_{\\min}}{2}$，振幅 $A = \\frac{y_{\\max} - y_{\\min}}{2}$。\n' +
      '② **几何间距定周期 $T = \\frac{2\\pi}{\\omega}$**：相邻波峰与波谷水平距离 $= \\frac{T}{2}$；相邻最值点与零点距离 $= \\frac{T}{4}$；同向相邻零点距离 $= T$；同一波峰（或波谷）两侧等高点 $A, B$ 的中点即对称轴！（注：频率 $f = \\frac{1}{T} = \\frac{\\omega}{2\\pi}$，相位为 $\\omega x + \\varphi$，初相为 $\\varphi$。）\n' +
      '③ **定初相 $\\varphi$ 铁律**：**优先代最值点**（波峰令 $\\omega x_0 + \\varphi = \\frac{\\pi}{2} + 2k\\pi$，波谷令 $\\omega x_0 + \\varphi = \\frac{3\\pi}{2} + 2k\\pi$，零歧义！）；若不得不代零点（或非最值点），**必须看该点处的单调趋势**：上升零点令 $\\omega x_0 + \\varphi = 2k\\pi$，下降零点令 $\\omega x_0 + \\varphi = \\pi + 2k\\pi$！\n' +
      '④ **周期未直接给出时隐含比例卡 $k$**：若由条件解出 $\\omega$ 含整数 $k$，从图象读出已知区间长度与 $T$ 的大小关系（如 $\\frac{3T}{4} < x_0 < T$），建立不等式夹逼出唯一整数 $k$！',
    redLines: [
      '代零点求 $\\varphi$ 时，绝对禁止无脑写 $\\omega x_0 + \\varphi = k\\pi$！那样会把上升零点与下降零点混为一谈，算出的图象上下颠倒！',
      '当 $y$ 轴截距满足 $f(0) = \\frac{A}{2}$ 且 $|\\varphi| < \\frac{\\pi}{2}$ 时，虽可得 $\\varphi = \\frac{\\pi}{6}$，但若 $x = 0$ 处于下降段，则 $\\omega\\cdot 0 + \\varphi = \\frac{5\\pi}{6} + 2k\\pi$，必须结合 $x = 0$ 处的增减性检验！'
    ],
    questions: [
      {
        id: 'q-trig-5-1',
        source: '经典母题 · 相邻最值点定周期与代峰点求 $\\varphi$',
        stem: '已知函数 $y = A\\sin(\\omega x + \\varphi)$（$A > 0, \\omega > 0, |\\varphi| < \\frac{\\pi}{2}$）的部分图象最高点纵坐标为 $2$，最低点纵坐标为 $-2$，且经过相邻的一个最低点 $\\left(-\\frac{\\pi}{6}, -2\\right)$ 和最高点 $\\left(\\frac{\\pi}{3}, 2\\right)$，求该函数的解析式。',
        firstStepQuiz: {
          prompt: '已知相邻最低点 $\\left(-\\frac{\\pi}{6}, -2\\right)$ 和最高点 $\\left(\\frac{\\pi}{3}, 2\\right)$，如何最快求出 $\\omega$ 与 $\\varphi$？',
          options: [
            '由横坐标之差 $= \\frac{T}{2}$ 算出 $T = \\pi \\Rightarrow \\omega = 2$，再代入最高点令 $2 \\times \\frac{\\pi}{3} + \\varphi = \\frac{\\pi}{2} + 2k\\pi$',
            '把两点同时代入 $2\\sin(\\omega x + \\varphi) = \\pm 2$ 联立带 $k_1\\pi, k_2\\pi$ 的二元方程组'
          ],
          correctIndex: 0,
          explain: '相邻波谷到波峰的水平跨度恰好是半个周期 $\\frac{T}{2}$，定出 $\\omega$ 后单代最高点即可一步锁定 $\\varphi$。'
        },
        steps: [
          '**定振幅 $A$ 与周期 $T$**：由最值为 $\\pm 2$ 知 $A = 2$；相邻最低点与最高点横坐标间距 $\\frac{T}{2} = \\frac{\\pi}{3} - \\left(-\\frac{\\pi}{6}\\right) = \\frac{\\pi}{2}$，故 $T = \\pi$，$\\omega = \\frac{2\\pi}{T} = 2$。',
          '**代最高点定初相 $\\varphi$**：将最高点 $\\left(\\frac{\\pi}{3}, 2\\right)$ 代入，令相位 $2 \\times \\frac{\\pi}{3} + \\varphi = \\frac{\\pi}{2} + 2k\\pi$（$k \\in \\mathbb{Z}$），解得 $\\varphi = -\\frac{\\pi}{6} + 2k\\pi$。',
          '**卡范围写解析式**：由 $|\\varphi| < \\frac{\\pi}{2}$，取 $k = 0$ 得 $\\varphi = -\\frac{\\pi}{6}$，故 $y = 2\\sin\\left(2x - \\frac{\\pi}{6}\\right)$。'
        ],
        trap: '波谷到相邻波峰是 $\\frac{T}{2}$ 而不是 $T$！若误当成 $T = \\frac{\\pi}{2}$ 会把 $\\omega$ 算错成 $4$。',
        answer: '$y = 2\\sin\\left(2x - \\frac{\\pi}{6}\\right)$'
      },
      {
        id: 'q-trig-5-2',
        source: '易错对比母题 · 上升零点与下降零点辨析',
        stem: '已知函数 $y = A\\sin(\\omega x + \\varphi)$（$A > 0, \\omega > 0, |\\varphi| < \\frac{\\pi}{2}$）的最大值为 $3$、最小值为 $-3$，在区间 $\\left[-\\frac{\\pi}{6}, \\frac{5\\pi}{6}\\right]$ 上恰好完成一个完整正弦周期：依次经过上升零点 $\\left(-\\frac{\\pi}{6}, 0\\right)$、最高点、下降零点 $\\left(\\frac{\\pi}{3}, 0\\right)$、最低点、上升零点 $\\left(\\frac{5\\pi}{6}, 0\\right)$，求其解析式。',
        firstStepQuiz: {
          prompt: '算出 $A = 3, \\omega = 2$ 后，若代入点 $\\left(\\frac{\\pi}{3}, 0\\right)$ 求 $\\varphi$，正确的相位方程是？',
          options: [
            '因为 $\\left(\\frac{\\pi}{3}, 0\\right)$ 是下降零点（减区间零点），必须令 $2 \\times \\frac{\\pi}{3} + \\varphi = \\pi + 2k\\pi$',
            '只要函数值为 $0$，直接令 $2 \\times \\frac{\\pi}{3} + \\varphi = 0$ 解得 $\\varphi = -\\frac{2\\pi}{3}$ 或随便加 $\\pi$'
          ],
          correctIndex: 0,
          explain: '正弦曲线在 $u = 2k\\pi$ 处上升穿过 $x$ 轴，在 $u = \\pi + 2k\\pi$ 处下降穿过 $x$ 轴，必须严分升降！'
        },
        steps: [
          '**定 $A$ 与 $\\omega$**：由最值 $\\pm 3$ 得 $A = 3$；一个完整周期跨度 $T = \\frac{5\\pi}{6} - \\left(-\\frac{\\pi}{6}\\right) = \\pi$，故 $\\omega = \\frac{2\\pi}{\\pi} = 2$。',
          '**法一（代下降零点严分升降）**：$\\left(\\frac{\\pi}{3}, 0\\right)$ 位于从波峰到波谷的减区间上，对应相位 $2 \\times \\frac{\\pi}{3} + \\varphi = \\pi + 2k\\pi$，得 $\\varphi = \\frac{\\pi}{3} + 2k\\pi$，结合 $|\\varphi| < \\frac{\\pi}{2}$ 得 $\\varphi = \\frac{\\pi}{3}$。',
          '**法二（中点找波峰零失误）**：上升零点 $-\\frac{\\pi}{6}$ 与下降零点 $\\frac{\\pi}{3}$ 的中点即最高点横坐标 $x_0 = \\frac{-\\frac{\\pi}{6} + \\frac{\\pi}{3}}{2} = \\frac{\\pi}{12}$，代入最高点 $2 \\times \\frac{\\pi}{12} + \\varphi = \\frac{\\pi}{2} + 2k\\pi$，同样秒得 $\\varphi = \\frac{\\pi}{3}$！故 $y = 3\\sin\\left(2x + \\frac{\\pi}{3}\\right)$。'
        ],
        trap: '若把下降零点 $\\left(\\frac{\\pi}{3}, 0\\right)$ 误代入 $2x + \\varphi = 2k\\pi$，会得出错误初相，也可通过求相邻两零点中点（最值点）彻底规避零点陷阱！',
        answer: '$y = 3\\sin\\left(2x + \\frac{\\pi}{3}\\right)$'
      },
      {
        id: 'q-trig-5-3',
        source: '高分拉差距母题 · 隐含周期比例夹逼整数 $k$',
        stem: '已知函数 $f(x) = A\\sin(\\omega x + \\varphi)$（$A > 0, \\omega > 0, |\\varphi| < \\frac{\\pi}{2}$）的最大值为 $2$、最小值为 $-2$，图象与 $y$ 轴交于点 $(0, 1)$ 且在 $x = 0$ 处单调递增；在 $y$ 轴右侧，图象依次经过第一个最高点、第一个最低点后，在上升段首次与 $x$ 轴交于点 $\\left(\\frac{11\\pi}{12}, 0\\right)$，求 $f(x)$ 的解析式。',
        firstStepQuiz: {
          prompt: '本题没有直接给出相邻零点或最值点的距离（即 $T$ 未知），定出 $\\varphi = \\frac{\\pi}{6}$ 后如何唯一确定 $\\omega$？',
          options: [
            '由上升零点 $\\left(\\frac{11\\pi}{12}, 0\\right)$ 写出 $\\omega$ 关于整数 $k$ 的通式，再从图象读出 $\\frac{3T}{4} < \\frac{11\\pi}{12} < T$ 卡出唯一的 $k$',
            '默认取 $k = 0$ 或随便猜 $\\omega = 1$ 代入完事'
          ],
          correctIndex: 0,
          explain: '凡是不直接给 $T$ 的图象题，必靠“已画出的波形占一个周期的比例上下界”建立不等式锁定唯一整数 $k$！'
        },
        steps: [
          '**由 $y$ 轴截距与递增性定 $\\varphi$**：$A = 2$；由 $f(0) = 2\\sin\\varphi = 1$ 得 $\\sin\\varphi = \\frac{1}{2}$，结合 $|\\varphi| < \\frac{\\pi}{2}$ 且 $x = 0$ 处递增，得 $\\varphi = \\frac{\\pi}{6}$。',
          '**由上升零点写 $\\omega$ 通式**：$\\left(\\frac{11\\pi}{12}, 0\\right)$ 是上升零点，故 $\\frac{11\\pi}{12}\\omega + \\frac{\\pi}{6} = 2k\\pi$（$k \\in \\mathbb{Z}$），解得 $\\omega = -\\frac{2}{11} + \\frac{24}{11}k$。',
          '**看波形跨度卡周期 $T$**：从 $x = 0$（正值上升点）向右经过第一个波峰、下降零点、第一个波谷再到上升零点 $\\frac{11\\pi}{12}$，该跨度超过 $\\frac{3}{4}$ 个周期但不足 $1$ 个完整周期（因为到 $y = 1$ 才是 $1$ 个周期 $T$），即 $\\frac{3}{4}T < \\frac{11\\pi}{12} < T$。',
          '**解不等式锁死 $k$**：将 $T = \\frac{2\\pi}{\\omega}$ 代入 $\\frac{3}{4} \\cdot \\frac{2\\pi}{\\omega} < \\frac{11\\pi}{12} < \\frac{2\\pi}{\\omega}$，解得 $\\frac{18}{11} < \\omega < \\frac{24}{11}$；对照 $\\omega = -\\frac{2}{11} + \\frac{24}{11}k$，唯有 $k = 1$ 时 $\\omega = \\frac{22}{11} = 2$ 落入区间！故 $f(x) = 2\\sin\\left(2x + \\frac{\\pi}{6}\\right)$。'
        ],
        trap: '解答题绝不能只写“取 $k = 1$ 得 $\\omega = 2$”而漏写 $\\frac{3}{4}T < \\frac{11\\pi}{12} < T$ 的夹逼过程，否则会被扣步骤分甚至漏解！',
        answer: '$f(x) = 2\\sin\\left(2x + \\frac{\\pi}{6}\\right)$'
      },
      {
        id: 'q-trig-5-4',
        source: '2023新高考II卷 · 等高截线段 $|AB|$ 反推周期',
        stem: '已知函数 $f(x) = \\sin(\\omega x + \\varphi)$（$\\omega > 0$），直线 $y = \\frac{1}{2}$ 与曲线 $y = f(x)$ 在同一波峰两侧的两个相邻交点为 $A, B$，若 $|AB| = \\frac{\\pi}{6}$，且曲线经过点 $B$ 后依次经过相邻的下降零点、波谷，并在随后的上升零点 $\\left(\\frac{2\\pi}{3}, 0\\right)$ 处与 $x$ 轴相交，求 $f(\\pi)$ 的值。',
        firstStepQuiz: {
          prompt: '直线 $y = \\frac{1}{2}$ 在同一波峰两侧截曲线所得相邻交点距离 $|AB| = \\frac{\\pi}{6}$，如何直接算出 $\\omega$？',
          options: [
            '在标准 $y = \\sin u$ 中，波峰两侧 $\\sin u = \\frac{1}{2}$ 的相邻相位差为 $\\frac{5\\pi}{6} - \\frac{\\pi}{6} = \\frac{2\\pi}{3}$，由 $\\omega \\cdot |AB| = \\frac{2\\pi}{3}$ 直接得 $\\omega = 4$',
            '设 $A(x_1, \\frac{1}{2}), B(x_2, \\frac{1}{2})$ 强行猜测周期 $T = 2|AB|$'
          ],
          correctIndex: 0,
          explain: '相位差 $\\Delta u = \\omega \\Delta x$！波峰两侧 $y = \\frac{1}{2}$ 对应相位 $\\frac{\\pi}{6}$ 与 $\\frac{5\\pi}{6}$，相位差 $\\frac{2\\pi}{3} = \\omega \\cdot \\frac{\\pi}{6}$，一步秒得 $\\omega = 4$！'
        },
        steps: [
          '**利用相位差秒求 $\\omega$**：在同一波峰两侧，$\\sin u = \\frac{1}{2}$ 的两个相邻相位为 $u_A = \\frac{\\pi}{6} + 2k\\pi$ 与 $u_B = \\frac{5\\pi}{6} + 2k\\pi$，相位差 $\\Delta u = u_B - u_A = \\frac{2\\pi}{3}$。由 $\\omega |AB| = \\omega \\cdot \\frac{\\pi}{6} = \\frac{2\\pi}{3}$，解得 $\\omega = 4$。',
          '**利用上升零点定初相 $\\varphi$**：点 $\\left(\\frac{2\\pi}{3}, 0\\right)$ 为上升零点，故 $4 \\times \\frac{2\\pi}{3} + \\varphi = 2m\\pi$（$m \\in \\mathbb{Z}$），取 $m = 1$ 得 $\\varphi = -\\frac{2\\pi}{3}$。',
          '**求 $f(\\pi)$**：$f(\\pi) = \\sin\\left(4\\pi - \\frac{2\\pi}{3}\\right) = \\sin\\left(-\\frac{2\\pi}{3}\\right) = -\\frac{\\sqrt{3}}{2}$。'
        ],
        trap: '千万别把直线 $y = \\frac{1}{2}$ 截波峰的弦长 $|AB|$ 当成半周期 $\\frac{T}{2}$（只有 $y = 0$ 截出的相邻零点间距才是 $\\frac{T}{2}$，$y = \\frac{1}{2}$ 截波峰跨度仅为 $\\frac{T}{3}$）！',
        answer: '$-\\frac{\\sqrt{3}}{2}$'
      }
    ]
  },
  {
    id: 'trig-6',
    topicId: 'trig',
    title: '6. 三角函数伸缩平移全搞定：异名/负角三招统一与双向平移和为 $T$',
    triggerRule: '函数图象的左右平移、横坐标伸缩变换，尤其是平移前后函数名不同（$\\sin$ 与 $\\cos$）、$x$ 前带负号（如 $\\sin\\left(\\frac{5\\pi}{6} - x\\right)$）或外面带负号、对称变换求参。',
    coreMethod:
      '① **平移伸缩唯一铁律**：**一切左右平移与横向伸缩，永远只针对单独的字母 $x$ 本身！**\n' +
      '  • $y = \\sin(\\omega x + \\varphi)$ 向左平移 $h$ 个单位 $\\to y = \\sin[\\omega(x + h) + \\varphi] = \\sin(\\omega x + \\omega h + \\varphi)$；\n' +
      '  • 横坐标变为原来的 $\\frac{1}{k}$ 倍（纵坐标不变）$\\to$ 仅把 $x$ 换为 $kx$，得 $y = \\sin(k\\omega x + \\varphi)$（$\\varphi$ 不乘 $k$！）。\n' +
      '② **异名/负角/外负号“三招统一法”**（平移对比前，先把两个函数统统化为 $+A\\sin(\\omega x + \\dots), \\omega > 0$）：\n' +
      '  • 第 $1$ 招（$x$ 前有负号）：用 $\\sin u = \\sin(\\pi - u)$ 把 $-x$ 翻正，即 $\\sin(\\varphi - \\omega x) = \\sin(\\omega x + \\pi - \\varphi)$！\n' +
      '  • 第 $2$ 招（外面有负号）：用 $-\\sin u = \\sin(-u)$ 把负号吞进括号，若导致 $x$ 前变负再用第 $1$ 招翻正（或直接 $-\\sin u = \\sin(u + \\pi)$）。\n' +
      '  • 第 $3$ 招（余弦变正弦）：用 $\\cos u = \\sin\\left(\\frac{\\pi}{2} - u\\right)$ 配第 $1$ 招翻正，或直接用 $\\cos u = \\sin\\left(u + \\frac{\\pi}{2}\\right)$。\n' +
      '③ **双向平移黄金二级结论**：同一周期函数变换中，**至少向左平移量 $+$ 至少向右平移量 $= T$（一个最小正周期）**！',
    redLines: [
      '严禁在 $x$ 前系数为负（如 $y = \\sin\\left(\\frac{5\\pi}{6} - x\\right)$）时直接对比常数项猜平移方向！必须先化为 $+\\omega x$！',
      '由 $y = \\sin\\left(x + \\frac{\\pi}{6}\\right)$ 变到 $y = \\sin\\left(2x + \\frac{\\pi}{6}\\right)$ 是横坐标缩短为原来的 $\\frac{1}{2}$；若先变为 $y = \\sin 2x$ 再平移，则只需向左平移 $\\frac{\\pi}{12}$ 而非 $\\frac{\\pi}{6}$！'
    ],
    questions: [
      {
        id: 'q-trig-6-1',
        source: '经典易错母题 · 按周期比例平移只换单独的 $x$',
        stem: '将函数 $y = 2\\sin\\left(2x + \\frac{\\pi}{6}\\right)$ 的图象向右平移 $\\frac{1}{4}$ 个周期后，求所得图象对应的函数解析式。',
        firstStepQuiz: {
          prompt: '向右平移“$\\frac{1}{4}$ 个周期”，第一步必须先算清什么，再替换谁？',
          options: [
            '先算出周期 $T = \\frac{2\\pi}{2} = \\pi$，确定右移量为 $\\frac{T}{4} = \\frac{\\pi}{4}$，再把解析式中的 $x$ 单独替换为 $\\left(x - \\frac{\\pi}{4}\\right)$',
            '直接把相位末尾减去 $\\frac{\\pi}{4}$ 写成 $2\\sin\\left(2x + \\frac{\\pi}{6} - \\frac{\\pi}{4}\\right)$'
          ],
          correctIndex: 0,
          explain: '右移量 $h = \\frac{T}{4} = \\frac{\\pi}{4}$，替换单独的 $x \\to x - \\frac{\\pi}{4}$ 后还要乘外面的 $\\omega = 2$，相位实际减去 $\\frac{\\pi}{2}$！'
        },
        steps: [
          '**计算实际平移距离**：函数最小正周期 $T = \\frac{2\\pi}{2} = \\pi$，故向右平移 $\\frac{1}{4}$ 个周期即向右平移 $h = \\frac{\\pi}{4}$ 个单位长度。',
          '**只对单独的 $x$ 实施“左加右减”**：所得函数为 $y = 2\\sin\\left[2\\left(x - \\frac{\\pi}{4}\\right) + \\frac{\\pi}{6}\\right]$。',
          '**展开化简相位**：$y = 2\\sin\\left(2x - \\frac{\\pi}{2} + \\frac{\\pi}{6}\\right) = 2\\sin\\left(2x - \\frac{\\pi}{3}\\right)$。'
        ],
        trap: '最常见失误一是把“$\\frac{1}{4}$ 个周期”当成平移 $\\frac{1}{4}$ 个单位，二是忘记提取系数 $2$ 直接算 $\\frac{\\pi}{6} - \\frac{\\pi}{4} = -\\frac{\\pi}{12}$。',
        answer: '$y = 2\\sin\\left(2x - \\frac{\\pi}{3}\\right)$'
      },
      {
        id: 'q-trig-6-2',
        source: '高频防坑母题 · $x$ 前带负号的平移陷阱',
        stem: '为了得到函数 $y = \\sin\\left(\\frac{5\\pi}{6} - x\\right)$ 的图象，可以将函数 $y = \\sin x$ 的图象至少向左平移多少个单位长度？（若改为向右平移，至少需要向右平移多少个单位长度？）',
        firstStepQuiz: {
          prompt: '目标函数 $y = \\sin\\left(\\frac{5\\pi}{6} - x\\right)$ 中 $x$ 前面是负号，千万不能直接看 $\\frac{5\\pi}{6}$！正确的第一招是？',
          options: [
            '利用互补诱导公式 $\\sin u = \\sin(\\pi - u)$，先把解析式翻正为 $y = \\sin\\left[\\pi - \\left(\\frac{5\\pi}{6} - x\\right)\\right] = \\sin\\left(x + \\frac{\\pi}{6}\\right)$',
            '直接按 $-x + \\frac{5\\pi}{6}$ 判定把 $y = \\sin x$ 向左平移 $\\frac{5\\pi}{6}$ 个单位'
          ],
          correctIndex: 0,
          explain: '$y = \\sin x$ 无论怎么左右平移，$x$ 前系数永远是 $+1$ 绝不可能变成 $-1$！用 $\\sin u = \\sin(\\pi - u)$ 翻正后真相立现。'
        },
        steps: [
          '**第 $1$ 招把 $-x$ 翻正为 $+x$**：由 $\\sin\\alpha = \\sin(\\pi - \\alpha)$，得 $y = \\sin\\left(\\frac{5\\pi}{6} - x\\right) = \\sin\\left[\\pi - \\left(\\frac{5\\pi}{6} - x\\right)\\right] = \\sin\\left(x + \\frac{\\pi}{6}\\right)$。',
          '**对比标准式读左移量**：由 $y = \\sin x$ 到 $y = \\sin\\left(x + \\frac{\\pi}{6}\\right)$，只需至少向左平移 $\\frac{\\pi}{6}$ 个单位长度！',
          '**用双向平移和为 $T$ 秒求右移量**：因为 $T = 2\\pi$，至少向右平移量 $= T - \\frac{\\pi}{6} = 2\\pi - \\frac{\\pi}{6} = \\frac{11\\pi}{6}$ 个单位长度。'
        ],
        trap: '若提出负号写成 $y = -\\sin\\left(x - \\frac{5\\pi}{6}\\right)$，外面多了一个负号（上下翻转），依然不能直接读平移，必须把外负号也化进相位 $+\\pi$ 变成 $\\sin\\left(x + \\frac{\\pi}{6}\\right)$！',
        answer: '至少向左平移 $\\frac{\\pi}{6}$ 个单位长度（或至少向右平移 $\\frac{11\\pi}{6}$ 个单位长度）'
      },
      {
        id: 'q-trig-6-3',
        source: '经典高考母题及变式 · 辅助角合一与双向最小平移量',
        stem: '函数 $y = \\sin x - \\sqrt{3}\\cos x$ 的图象可由函数 $y = \\sin x + \\sqrt{3}\\cos x$ 的图象至少向右平移多少个单位长度得到？若改为至少向左平移，又是多少个单位长度？',
        firstStepQuiz: {
          prompt: '两个函数都是正余弦和差形式，比较平移量的第一步必须做什么？',
          options: [
            '分别用辅助角公式化为同名同振幅的 $2\\sin\\left(x - \\frac{\\pi}{3}\\right)$ 与 $2\\sin\\left(x + \\frac{\\pi}{3}\\right)$，再对起点函数的 $x$ 设平移量求解',
            '看到 $+\\sqrt{3}\\cos x$ 变成 $-\\sqrt{3}\\cos x$ 直接猜平移半个周期 $\\pi$'
          ],
          correctIndex: 0,
          explain: '先统一为同名正弦型 $2\\sin(x + \\varphi)$，起点与终点谁变谁看清主语，再套双向平移和为 $T$ 秒出另一方向！'
        },
        steps: [
          '**辅助角公式分别化同名**：目标函数 $y_2 = \\sin x - \\sqrt{3}\\cos x = 2\\sin\\left(x - \\frac{\\pi}{3}\\right)$；起始函数 $y_1 = \\sin x + \\sqrt{3}\\cos x = 2\\sin\\left(x + \\frac{\\pi}{3}\\right)$。',
          '**盯准起始函数求右移量**：将 $y_1$ 向右平移 $h$（$h > 0$）得 $2\\sin\\left(x - h + \\frac{\\pi}{3}\\right)$，令 $-h + \\frac{\\pi}{3} = -\\frac{\\pi}{3} - 2k\\pi$，解得 $h = \\frac{2\\pi}{3} + 2k\\pi$，故至少向右平移 $\\frac{2\\pi}{3}$ 个单位长度。',
          '**双向和为 $T$ 秒解左移变式**：函数周期 $T = 2\\pi$，由“至少左移量 $+$ 至少右移量 $= T$”，得至少向左平移量为 $2\\pi - \\frac{2\\pi}{3} = \\frac{4\\pi}{3}$ 个单位长度。'
        ],
        trap: '审题务必划出“谁由谁平移得到”！本题是“$y_2$ 可由 $y_1$ 平移得到”，起点是 $y_1 = 2\\sin\\left(x + \\frac{\\pi}{3}\\right)$，主客颠倒会导致左右方向全反！',
        answer: '至少向右平移 $\\frac{2\\pi}{3}$ 个单位长度；至少向左平移 $\\frac{4\\pi}{3}$ 个单位长度'
      },
      {
        id: 'q-trig-6-4',
        source: '2023厦门三检 · 平移叠加关于 $y$ 轴对称',
        stem: '已知函数 $f(x) = \\sin(2x + \\varphi)$（$-\\frac{\\pi}{2} < \\varphi < \\frac{\\pi}{2}$），将 $f(x)$ 的图象向左平移 $\\frac{\\pi}{6}$ 个单位长度后得到 $g(x)$ 的图象。若 $f(x)$ 与 $g(x)$ 的图象关于 $y$ 轴对称，求 $\\varphi$ 的值。',
        firstStepQuiz: {
          prompt: '“$f(x)$ 与 $g(x)$ 的图象关于 $y$ 轴对称”翻译成代数恒等式是什么，又该如何对齐相位？',
          options: [
            '即 $g(x) = f(-x)$；将 $f(-x) = \\sin(-2x + \\varphi)$ 用 $\\sin u = \\sin(\\pi - u)$ 翻正为 $\\sin(2x + \\pi - \\varphi)$ 与 $g(x)$ 对齐相位',
            '误以为 $g(x)$ 自身关于 $y$ 轴对称（偶函数），直接令 $\\frac{\\pi}{3} + \\varphi = \\frac{\\pi}{2} + k\\pi$'
          ],
          correctIndex: 0,
          explain: '审清题意：是“$f(x)$ 与 $g(x)$ 两个图象互相关于 $y$ 轴对称”即 $g(x) = f(-x)$，翻正 $-2x$ 为 $+2x$ 后相位相差 $2k\\pi$ 一秒出解！'
        },
        steps: [
          '**写出平移后解析式 $g(x)$**：向左平移 $\\frac{\\pi}{6}$ 个单位（只换 $x$），得 $g(x) = \\sin\\left[2\\left(x + \\frac{\\pi}{6}\\right) + \\varphi\\right] = \\sin\\left(2x + \\frac{\\pi}{3} + \\varphi\\right)$。',
          '**写出关于 $y$ 轴对称函数并翻正 $x$ 系数**：$f(x)$ 关于 $y$ 轴对称的图象对应 $f(-x) = \\sin(-2x + \\varphi)$；用第 $1$ 招 $\\sin u = \\sin(\\pi - u)$ 将 $-2x$ 翻正，得 $f(-x) = \\sin[\\pi - (-2x + \\varphi)] = \\sin(2x + \\pi - \\varphi)$。',
          '**对齐相位求解 $\\varphi$**：由 $g(x) = f(-x)$ 对一切 $x$ 恒成立，得 $\\frac{\\pi}{3} + \\varphi = \\pi - \\varphi + 2k\\pi$（$k \\in \\mathbb{Z}$），解得 $\\varphi = \\frac{\\pi}{3} + k\\pi$。结合 $-\\frac{\\pi}{2} < \\varphi < \\frac{\\pi}{2}$，取 $k = 0$ 得 $\\varphi = \\frac{\\pi}{3}$。'
        ],
        trap: '两大高频死穴：① 把“$f$ 与 $g$ 关于 $y$ 轴对称”错看成“$g$ 关于 $y$ 轴对称”（错得 $\\frac{\\pi}{6}$）；② 对齐相位时误加 $k\\pi$ 而不是 $2k\\pi$（两个同名正弦恒等，相位只能相差 $2k\\pi$）！',
        answer: '$\\frac{\\pi}{3}$'
      }
    ]
  },
  {
    id: 'trig-7',
    topicId: 'trig',
    title: '7. 三角函数的“三角恋”：$\\sin x \\pm \\cos x$ 与 $\\sin 2x$ 知一求二',
    triggerRule: '题干出现 $\\sin x + \\cos x$、$\\sin x - \\cos x$、$\\sin 2x$（或 $\\sin x\\cos x$）、$\\sin\\left(x \\pm \\frac{\\pi}{4}\\right)$、$\\cos\\left(\\frac{\\pi}{4} \\mp x\\right)$ 中的任意一个求其余，或双角恒等选填题。',
    coreMethod:
      '① **“三角恋”三大核心恒等式（知一求二）**：\n' +
      '  • $(\\sin x + \\cos x)^2 = 1 + \\sin 2x$；\n' +
      '  • $(\\sin x - \\cos x)^2 = 1 - \\sin 2x$；\n' +
      '  • **黄金平方和**：$(\\sin x + \\cos x)^2 + (\\sin x - \\cos x)^2 = 2$！\n' +
      '② **隐藏马甲识别**：看到 $\\cos\\left(\\frac{\\pi}{4} - \\alpha\\right)$ 或 $\\sin\\left(\\alpha + \\frac{\\pi}{4}\\right)$，本质就是 $\\frac{\\sqrt{2}}{2}(\\sin\\alpha + \\cos\\alpha)$！\n' +
      '③ **开方定号与选填赋值猜角大招**：开平方求 $\\sin x \\pm \\cos x$ 时必按角的区间比较 $\\sin x$ 与 $\\cos x$ 大小定正负；选填遇到满足恒等约束的双角求值/求关系，**直接试猜特殊角（如 $30^\\circ, 60^\\circ, -60^\\circ$）**代回秒杀！',
    redLines: [
      '由 $(\\sin x \\pm \\cos x)^2$ 开方时，必须检验角的范围！在 $\\left(0, \\frac{\\pi}{4}\\right)$ 上 $\\sin x < \\cos x$，在 $\\left(\\frac{\\pi}{4}, \\frac{\\pi}{2}\\right)$ 上 $\\sin x > \\cos x$！',
      '赋值猜特殊角仅限选填小题秒杀，且所猜的 $\\alpha, \\beta$ 必须严格满足题干给定的全部方程和定义域区间！'
    ],
    questions: [
      {
        id: 'q-trig-7-1',
        source: '高频母题 · 识破 $\\frac{\\pi}{4} - \\alpha$ 马甲秒求 $\\sin 2\\alpha$',
        stem: '若 $\\cos\\left(\\frac{\\pi}{4} - \\alpha\\right) = \\frac{3}{5}$，求 $\\sin 2\\alpha$ 的值。',
        firstStepQuiz: {
          prompt: '看到 $\\cos\\left(\\frac{\\pi}{4} - \\alpha\\right) = \\frac{3}{5}$ 要求 $\\sin 2\\alpha$，最敏锐的破题视角是？',
          options: [
            '展开得 $\\sin\\alpha + \\cos\\alpha = \\frac{3\\sqrt{2}}{5}$ 两边平方（或用凑角 $\\sin 2\\alpha = \\cos\\left(\\frac{\\pi}{2} - 2\\alpha\\right) = 2\\cos^2\\left(\\frac{\\pi}{4} - \\alpha\\right) - 1$）',
            '先猜 $\\sin\\left(\\frac{\\pi}{4} - \\alpha\\right) = \\pm\\frac{4}{5}$ 分两种情况展开解 $\\sin\\alpha, \\cos\\alpha$'
          ],
          correctIndex: 0,
          explain: '无论用“展开平方出 $1 + \\sin 2\\alpha$”还是“互余二倍角 $\\frac{\\pi}{2} - 2\\alpha = 2\\left(\\frac{\\pi}{4} - \\alpha\\right)$”，都无需开方讨论正负！'
        },
        steps: [
          '**法一（三角恋平方秒杀）**：展开 $\\cos\\left(\\frac{\\pi}{4} - \\alpha\\right) = \\frac{\\sqrt{2}}{2}(\\cos\\alpha + \\sin\\alpha) = \\frac{3}{5}$，得 $\\sin\\alpha + \\cos\\alpha = \\frac{3\\sqrt{2}}{5}$；两边平方得 $1 + \\sin 2\\alpha = \\frac{18}{25}$，故 $\\sin 2\\alpha = -\\frac{7}{25}$。',
          '**法二（互余二倍角凑角）**：$\\sin 2\\alpha = \\cos\\left(\\frac{\\pi}{2} - 2\\alpha\\right) = \\cos\\left[2\\left(\\frac{\\pi}{4} - \\alpha\\right)\\right] = 2\\cos^2\\left(\\frac{\\pi}{4} - \\alpha\\right) - 1 = 2 \\times \\frac{9}{25} - 1 = -\\frac{7}{25}$。'
        ],
        trap: '两边平方 $\\left(\\frac{3\\sqrt{2}}{5}\\right)^2 = \\frac{18}{25}$ 而非 $\\frac{9}{25}$；移项 $\\frac{18}{25} - 1 = -\\frac{7}{25}$ 注意负号。',
        answer: '$-\\frac{7}{25}$'
      },
      {
        id: 'q-trig-7-2',
        source: '核心母题 · 黄金平方和知差求和',
        stem: '已知 $\\alpha$ 为锐角，且 $\\sin\\alpha - \\cos\\alpha = \\frac{1}{2}$，求 $\\sin\\alpha + \\cos\\alpha$ 的值。',
        firstStepQuiz: {
          prompt: '已知 $\\sin\\alpha - \\cos\\alpha = \\frac{1}{2}$ 求 $\\sin\\alpha + \\cos\\alpha$，最快的一步公式是？',
          options: [
            '直接套黄金平方和 $(\\sin\\alpha + \\cos\\alpha)^2 + (\\sin\\alpha - \\cos\\alpha)^2 = 2$，再由锐角定正号',
            '联立 $\\sin^2\\alpha + \\cos^2\\alpha = 1$ 用求根公式硬算出带根号的 $\\sin\\alpha$ 和 $\\cos\\alpha$ 再相加'
          ],
          correctIndex: 0,
          explain: '正余弦和与差的平方和恒等于 $2$，一行算完平方，再按锐角 $\\sin\\alpha > 0, \\cos\\alpha > 0$ 取正根即可！'
        },
        steps: [
          '**套黄金平方和恒等式**：由 $(\\sin\\alpha + \\cos\\alpha)^2 + (\\sin\\alpha - \\cos\\alpha)^2 = 2$，代入 $\\sin\\alpha - \\cos\\alpha = \\frac{1}{2}$，得 $(\\sin\\alpha + \\cos\\alpha)^2 = 2 - \\frac{1}{4} = \\frac{7}{4}$。',
          '**按角范围定开方符号**：因为 $\\alpha \\in \\left(0, \\frac{\\pi}{2}\\right)$ 为锐角，必有 $\\sin\\alpha > 0$ 且 $\\cos\\alpha > 0$，故 $\\sin\\alpha + \\cos\\alpha > 0$。',
          '**开方得解**：$\\sin\\alpha + \\cos\\alpha = \\frac{\\sqrt{7}}{2}$。'
        ],
        trap: '若反过来已知 $\\sin\\alpha + \\cos\\alpha = \\frac{\\sqrt{7}}{2}$ 求 $\\sin\\alpha - \\cos\\alpha$，在锐角范围内 $\\sin\\alpha - \\cos\\alpha$ 可正可负，没有额外条件就会有 $\\pm\\frac{1}{2}$ 两解！',
        answer: '$\\frac{\\sqrt{7}}{2}$'
      },
      {
        id: 'q-trig-7-3',
        source: '经典高考母题 · 双式平方相加与选填猜角双解',
        stem: '已知 $\\sin\\alpha + \\cos\\beta = 1$，$\\cos\\alpha + \\sin\\beta = 0$，求 $\\sin(\\alpha + \\beta)$ 的值。',
        firstStepQuiz: {
          prompt: '面对双角对称方程组 $\\sin\\alpha + \\cos\\beta = 1$ 与 $\\cos\\alpha + \\sin\\beta = 0$，通法与小题秒杀法分别是什么？',
          options: [
            '通法：两式分别平方再相加消去平方项直接出 $2\\sin(\\alpha + \\beta)$；小题大招：猜 $\\alpha = 30^\\circ, \\beta = -60^\\circ$ 秒验代入',
            '由第二式得 $\\cos\\alpha = -\\sin\\beta$，两边反三角函数求 $\\alpha$ 关于 $\\beta$ 的分段表达式'
          ],
          correctIndex: 0,
          explain: '两式平方相加时，$\\sin^2\\alpha + \\cos^2\\alpha = 1$ 且 $\\cos^2\\beta + \\sin^2\\beta = 1$，交叉项恰好拼成 $2(\\sin\\alpha\\cos\\beta + \\cos\\alpha\\sin\\beta) = 2\\sin(\\alpha + \\beta)$！'
        },
        steps: [
          '**通法（两式平方相加）**：将两式分别平方得 $\\sin^2\\alpha + 2\\sin\\alpha\\cos\\beta + \\cos^2\\beta = 1$ 与 $\\cos^2\\alpha + 2\\cos\\alpha\\sin\\beta + \\sin^2\\beta = 0$。',
          '**合并同角平方和与和角公式**：两式相加得 $(\\sin^2\\alpha + \\cos^2\\alpha) + (\\cos^2\\beta + \\sin^2\\beta) + 2(\\sin\\alpha\\cos\\beta + \\cos\\alpha\\sin\\beta) = 1$，即 $1 + 1 + 2\\sin(\\alpha + \\beta) = 1$，解得 $\\sin(\\alpha + \\beta) = -\\frac{1}{2}$。',
          '**选填赋值秒杀法**：观察 $\\frac{1}{2} + \\frac{1}{2} = 1$ 与 $\\frac{\\sqrt{3}}{2} - \\frac{\\sqrt{3}}{2} = 0$，直接取 $\\alpha = 30^\\circ, \\beta = -60^\\circ$，两式完美成立！代入 $\\sin(\\alpha + \\beta) = \\sin(-30^\\circ) = -\\frac{1}{2}$，$5$ 秒搞定！'
        ],
        trap: '选填猜角时不要误猜成 $\\alpha = 0^\\circ, \\beta = 0^\\circ$（此时第二式 $\\cos 0^\\circ + \\sin 0^\\circ = 1 \\neq 0$ 不满足条件），必须两个方程都验过！',
        answer: '$-\\frac{1}{2}$'
      },
      {
        id: 'q-trig-7-4',
        source: '经典高考变式 · 半角升幂化切与特殊角秒杀',
        stem: '设 $\\alpha \\in \\left(0, \\frac{\\pi}{2}\\right)$，$\\beta \\in \\left(0, \\frac{\\pi}{2}\\right)$，且 $\\tan\\alpha = \\frac{1 + \\sin\\beta}{\\cos\\beta}$，在关系式 $3\\alpha - \\beta = \\frac{\\pi}{2}$、$3\\alpha + \\beta = \\frac{\\pi}{2}$、$2\\alpha - \\beta = \\frac{\\pi}{2}$、$2\\alpha + \\beta = \\frac{\\pi}{2}$ 中找出正确的一项并加以证明。',
        firstStepQuiz: {
          prompt: '在选填考场上遇到这道求 $\\alpha, \\beta$ 恒等关系题，最快锁定答案的操作是？',
          options: [
            '直接令特殊角 $\\beta = \\frac{\\pi}{6}$，算出 $\\tan\\alpha = \\frac{1 + \\frac{1}{2}}{\\frac{\\sqrt{3}}{2}} = \\sqrt{3} \\Rightarrow \\alpha = \\frac{\\pi}{3}$，代入四个关系式一秒锁定 $2\\alpha - \\beta = \\frac{\\pi}{2}$',
            '把 $\\tan\\alpha$ 平方后再去解关于 $\\sin\\beta$ 的高次方程'
          ],
          correctIndex: 0,
          explain: '选填题取 $\\beta = \\frac{\\pi}{6}$ 得 $\\alpha = \\frac{\\pi}{3}$，$2\\alpha - \\beta = \\frac{2\\pi}{3} - \\frac{\\pi}{6} = \\frac{\\pi}{2}$ 唯一成立！严谨证明则用半角公式化为 $\\tan\\left(\\frac{\\pi}{4} + \\frac{\\beta}{2}\\right)$。'
        },
        steps: [
          '**小题特殊值秒杀**：取 $\\beta = \\frac{\\pi}{6} \\in \\left(0, \\frac{\\pi}{2}\\right)$，则 $\\tan\\alpha = \\frac{1 + \\frac{1}{2}}{\\frac{\\sqrt{3}}{2}} = \\sqrt{3}$；因 $\\alpha \\in \\left(0, \\frac{\\pi}{2}\\right)$，得 $\\alpha = \\frac{\\pi}{3}$。检验四个式子，唯有 $2\\alpha - \\beta = \\frac{2\\pi}{3} - \\frac{\\pi}{6} = \\frac{\\pi}{2}$ 成立！',
          '**通法严谨证明（半角三角恋约分）**：将分子改写为 $1 + \\sin\\beta = \\left(\\sin\\frac{\\beta}{2} + \\cos\\frac{\\beta}{2}\\right)^2$，分母改写为 $\\cos\\beta = \\cos^2\\frac{\\beta}{2} - \\sin^2\\frac{\\beta}{2} = \\left(\\cos\\frac{\\beta}{2} - \\sin\\frac{\\beta}{2}\\right)\\left(\\cos\\frac{\\beta}{2} + \\sin\\frac{\\beta}{2}\\right)$。',
          '**约分化切定角**：约去正数因式 $\\cos\\frac{\\beta}{2} + \\sin\\frac{\\beta}{2}$ 后分子分母同除 $\\cos\\frac{\\beta}{2}$，得 $\\tan\\alpha = \\frac{1 + \\tan\\frac{\\beta}{2}}{1 - \\tan\\frac{\\beta}{2}} = \\tan\\left(\\frac{\\pi}{4} + \\frac{\\beta}{2}\\right)$。由 $\\alpha, \\frac{\\pi}{4} + \\frac{\\beta}{2} \\in \\left(0, \\frac{\\pi}{2}\\right)$，得 $\\alpha = \\frac{\\pi}{4} + \\frac{\\beta}{2}$，即 $2\\alpha - \\beta = \\frac{\\pi}{2}$。'
        ],
        trap: '半角约分时要注意 $\\cos\\beta = \\cos^2\\frac{\\beta}{2} - \\sin^2\\frac{\\beta}{2}$（余弦平方在前），别把分子分母符号约反！',
        answer: '$2\\alpha - \\beta = \\frac{\\pi}{2}$'
      }
    ]
  },
  {
    id: 'trig-8',
    topicId: 'trig',
    title: '8. 齐次分式值域五大通法与三角“次数”判定',
    triggerRule: '求分式型三角函数（如 $y = \\frac{a\\cos x + b}{c\\sin x + d}$、含半角 $\\sin^2\\frac{x}{2}$ 或二倍角 $\\sin 2x, \\cos 2x$ 的分式）的值域或最值。',
    coreMethod:
      '① **三角函数“次数”透视法**（以 $\\sin x, \\cos x$ 为一次基本单元）：\n' +
      '  • **一次族**：$\\sin x, \\cos x, \\sin\\left(x + \\frac{\\pi}{3}\\right)$，以及半角二次 $\\sin^2\\frac{x}{2} = \\frac{1 - \\cos x}{2}, \\cos^2\\frac{x}{2} = \\frac{1 + \\cos x}{2}, \\sin\\frac{x}{2}\\cos\\frac{x}{2} = \\frac{1}{2}\\sin x$（本质均可与一次互化！）；\n' +
      '  • **二次族**：$\\sin^2 x, \\cos^2 x, \\sin x\\cos x, \\sin 2x, \\cos 2x, \\sin\\left(2x + \\frac{\\pi}{3}\\right)$ 以及**常数 $1 = \\sin^2 x + \\cos^2 x$**！凡分子分母同属二次族（或同属半角二次族），均可同除 $\\cos^2 x$（或 $\\cos^2\\frac{x}{2}$）化为关于 $t = \\tan x$（或 $\\tan\\frac{x}{2}$）的 $\\frac{\\text{二次}}{\\text{二次}}$ 分式求值域！\n' +
      '② **万能公式**（令 $t = \\tan\\frac{x}{2}$）：$\\sin x = \\frac{2t}{1 + t^2}$，$\\cos x = \\frac{1 - t^2}{1 + t^2}$，$\\tan x = \\frac{2t}{1 - t^2}$（注意必须单独检验 $x = \\pi + 2k\\pi$ 时点值！）。\n' +
      '③ **分式 $y = \\frac{a\\cos x + b}{c\\sin x + d}$ 五大通法**：法一**单位圆几何斜率法**（选填最快）；法二**去分母辅助角有界法**（解答题最稳：化为 $A\\sin x + B\\cos x = C$，利用 $|C| \\le \\sqrt{A^2 + B^2}$ 两边平方）；法三半角齐次化切；法四万能公式；法五单周期 $[0, 2\\pi]$ 求导法。',
    redLines: [
      '用“去分母辅助角有界法”列 $|C| \\le \\sqrt{A^2 + B^2}$ 时，若直接写 $C \\le \\sqrt{A^2 + B^2}$ 而不加绝对值就两边平方，在 $C$ 可正可负时会犯逻辑大忌！务必写成 $C^2 \\le A^2 + B^2$！',
      '凡是令 $t = \\tan x$ 或 $t = \\tan\\frac{x}{2}$ 换元求值域，因正切在 $\\frac{\\pi}{2} + k\\pi$ 处不存在，最后必须补验 $\\cos x = 0$（或 $x = \\pi$）处的函数值是否漏掉！'
    ],
    questions: [
      {
        id: 'q-trig-8-1',
        source: '核心母题 · 分式值域三大主力通法精讲',
        stem: '求函数 $y = \\frac{\\sqrt{3}\\cos x}{2 + \\sin x}$ 的值域。',
        firstStepQuiz: {
          prompt: '求分式 $y = \\frac{\\sqrt{3}\\cos x}{2 + \\sin x}$ 的值域，在选填题与解答题中分别首选哪两招？',
          options: [
            '选填提 $\\sqrt{3}$ 看作单位圆 $(\\sin x, \\cos x)$ 与 $(-2, 0)$ 连线斜率相切秒杀；解答题去分母化为 $y\\sin x - \\sqrt{3}\\cos x = -2y$ 套辅助角有界性',
            '把 $\\cos x$ 写成 $\\pm\\sqrt{1 - \\sin^2 x}$ 带着正负号硬套均值不等式'
          ],
          correctIndex: 0,
          explain: '几何斜率法画圆相切 $5$ 秒出答案，去分母辅助角法 $C^2 \\le A^2 + B^2$ 严谨干净无死角，两者互为验算神器！'
        },
        steps: [
          '**法一（解答题首选：去分母辅助角有界法）**：因 $2 + \\sin x \\ge 1 > 0$，去分母整理得 $y\\sin x - \\sqrt{3}\\cos x = -2y$，由辅助角公式化为 $\\sqrt{y^2 + 3}\\sin(x - \\varphi) = -2y$。',
          '**利用正弦有界性解不等式**：由 $|\\sin(x - \\varphi)| = \\frac{|-2y|}{\\sqrt{y^2 + 3}} \\le 1$，两边平方（分子分母均非负）得 $4y^2 \\le y^2 + 3 \\Rightarrow y^2 \\le 1$，解得 $-1 \\le y \\le 1$。',
          '**法二（选填秒杀：单位圆斜率法）**：改写为 $y = \\sqrt{3} \\cdot \\frac{\\cos x - 0}{\\sin x - (-2)}$，其中 $\\frac{\\cos x - 0}{\\sin x - (-2)}$ 表示单位圆 $X^2 + Y^2 = 1$ 上的动点 $P(\\sin x, \\cos x)$ 与定点 $M(-2, 0)$ 连线的斜率 $k$；由 $|OM| = 2, r = 1$ 知相切时倾斜角为 $\\pm 30^\\circ$，即 $k \\in \\left[-\\frac{\\sqrt{3}}{3}, \\frac{\\sqrt{3}}{3}\\right]$，乘 $\\sqrt{3}$ 立得 $y \\in [-1, 1]$！（法三：在 $[0, 2\\pi]$ 求导令 $y\' = \\frac{-\\sqrt{3}(2\\sin x + 1)}{(2 + \\sin x)^2} = 0$ 得 $\\sin x = -\\frac{1}{2}$，代入 $x = \\frac{7\\pi}{6}, \\frac{11\\pi}{6}$ 同样得最值 $\\pm 1$。）'
        ],
        trap: '用几何斜率法时，$P$ 点横纵坐标必须与分子分母一一对应：这里分子是 $\\cos x$、分母是 $\\sin x + 2$，所以应设 $P(\\sin x, \\cos x)$ 配定点 $(-2, 0)$，千万别把定点标成 $(0, -2)$！',
        answer: '$[-1, 1]$'
      },
      {
        id: 'q-trig-8-2',
        source: '综合拔高母题 · 半角混搭分式升幂/化切求值域',
        stem: '求函数 $y = \\frac{\\sin x + 3}{3\\sin^2\\frac{x}{2} + \\cos x}$ 的值域。',
        firstStepQuiz: {
          prompt: '分式中同时混有 $\\sin x, \\cos x$、半角二次 $\\sin^2\\frac{x}{2}$ 和常数 $3$，如何利用“次数透视”统一？',
          options: [
            '把 $\\sin^2\\frac{x}{2} = \\frac{1 - \\cos x}{2}$ 降幂（升角）化为 $x$ 的一次分式去分母套辅助角，或全部化为半角 $\\frac{x}{2}$ 的二次齐次分式令 $t = \\tan\\frac{x}{2}$ 用判别式法',
            '认为次数不同无法化简，直接代 $x = 0$ 和 $x = \\pi$ 当作最大值和最小值'
          ],
          correctIndex: 0,
          explain: '$\\sin^2\\frac{x}{2}$ 与 $\\sin x, \\cos x$ 在三角次数上完全同级！既可升角化为 $\\frac{\\sin x + 3}{\\frac{3 - \\cos x}{2}}$ 用辅助角，也可降角化为 $t = \\tan\\frac{x}{2}$ 的有理分式！'
        },
        steps: [
          '**路径一（升角为 $x$ 套辅助角，零漏点最稳）**：利用 $\\sin^2\\frac{x}{2} = \\frac{1 - \\cos x}{2}$，分母化为 $\\frac{3(1 - \\cos x)}{2} + \\cos x = \\frac{3 - \\cos x}{2} > 0$。去分母得 $\\frac{3}{2}y - \\frac{y}{2}\\cos x = \\sin x + 3$，即 $\\sin x + \\frac{y}{2}\\cos x = \\frac{3}{2}y - 3$。',
          '**有界性平方求解**：由辅助角有界性得 $\\left(\\frac{3}{2}y - 3\\right)^2 \\le 1^2 + \\left(\\frac{y}{2}\\right)^2$，展开 $\\frac{9}{4}y^2 - 9y + 9 \\le 1 + \\frac{1}{4}y^2$，整理得 $2y^2 - 9y + 8 \\le 0$，解得 $\\frac{9 - \\sqrt{17}}{4} \\le y \\le \\frac{9 + \\sqrt{17}}{4}$。',
          '**路径二（半角齐次化切 + 判别式验算）**：分子 $= 2\\sin\\frac{x}{2}\\cos\\frac{x}{2} + 3\\left(\\sin^2\\frac{x}{2} + \\cos^2\\frac{x}{2}\\right)$，分母 $= 2\\sin^2\\frac{x}{2} + \\cos^2\\frac{x}{2}$。当 $\\cos\\frac{x}{2} \\neq 0$ 时令 $t = \\tan\\frac{x}{2} \\in \\mathbb{R}$，得 $y = \\frac{3t^2 + 2t + 3}{2t^2 + 1} \\Rightarrow (2y - 3)t^2 - 2t + (y - 3) = 0$，由 $\\Delta = 4 - 4(2y - 3)(y - 3) \\ge 0$（且补验 $y = \\frac{3}{2}$ 及 $\\cos\\frac{x}{2} = 0$ 时 $y = \\frac{3}{2}$ 均在区间内）同样得 $2y^2 - 9y + 8 \\le 0$！'
        ],
        trap: '若走判别式法 $(2y - 3)t^2 - 2t + (y - 3) = 0$，必须检验二次项系数 $2y - 3 = 0$（即 $y = \\frac{3}{2}$）时一次方程是否有解，以及 $\\cos\\frac{x}{2} = 0$（$x = \\pi + 2k\\pi$）时的点值！',
        answer: '$\\left[\\frac{9 - \\sqrt{17}}{4}, \\frac{9 + \\sqrt{17}}{4}\\right]$'
      }
    ]
  },
  {
    id: 'trig-9',
    topicId: 'trig',
    title: '9. 齐次与非齐次三角函数和差最值（降幂辅助角 / 换元 / 求导）',
    triggerRule: '求整式型三角函数（一次和差、二次乘积/平方和差、二倍角配单角、$\\sin x \\pm \\cos x$ 配 $\\sin 2x$、$\\sin x$ 配 $\\sin 2x$）的最值或值域。',
    coreMethod:
      '① **齐次式必走“降幂 + 辅助角”**：一次和差（如 $\\sin x + \\sin\\left(x + \\frac{\\pi}{3}\\right)$）直接展开合并套辅助角；二次乘积或平方（如 $\\sin x\\sin\\left(x + \\frac{\\pi}{3}\\right)$）先展开，再用降幂公式 $\\sin^2 x = \\frac{1 - \\cos 2x}{2}, \\cos^2 x = \\frac{1 + \\cos 2x}{2}, \\sin x\\cos x = \\frac{1}{2}\\sin 2x$ 全部统一为 $2x$ 的一次式套辅助角！\n' +
      '② **非齐次式三大必杀技（次数无法统一时严禁硬凑辅助角）**：\n' +
      '  • **单角二次换元**：$\\cos 2x$ 配 $\\sin x$（或 $\\cos x$），用 $\\cos 2x = 1 - 2\\sin^2 x$（或 $2\\cos^2 x - 1$）化为二次函数 $g(t), t \\in [-1, 1]$；\n' +
      '  • **三角恋整体换元**：$\\sin x + \\cos x$（或其马甲 $\\sin\\left(x + \\frac{\\pi}{4}\\right)$）配 $\\sin 2x$，令 $t = \\sin x + \\cos x \\in [-\\sqrt{2}, \\sqrt{2}]$，则 $\\sin 2x = t^2 - 1$，化为二次函数！\n' +
      '  • **三角求导法**：如 $f(x) = a\\sin x + b\\sin 2x$（既不能单换元也不是三角恋），直接在单周期 $[0, 2\\pi]$ 内求导 $f\'(x) = a\\cos x + 2b(2\\cos^2 x - 1)$，因式分解找极值点！',
    redLines: [
      '换元必标新元范围！$t = \\sin x$ 的范围是 $[-1, 1]$，而 $t = \\sin x \\pm \\cos x$ 的范围是 $[-\\sqrt{2}, \\sqrt{2}]$（绝不是 $[-2, 2]$ 也不是 $[-1, 1]$）！',
      '遇到 $f(x) = 2\\sin x + \\sin 2x$ 千万别强行设 $t = \\sin x$ 把 $\\sin 2x$ 拆成 $\\pm 2t\\sqrt{1 - t^2}$，直接对 $x$ 求导化成 $\\cos x$ 的二次因式分解只需 $15$ 秒！'
    ],
    questions: [
      {
        id: 'q-trig-9-1',
        source: '高考解三角形高频子母题 · 异角正弦乘积降幂求值域',
        stem: '求函数 $f(x) = \\sin x\\sin\\left(x + \\frac{\\pi}{3}\\right)$（$x \\in \\mathbb{R}$）的值域。（对比思考：若改为一次和 $g(x) = \\sin x + \\sin\\left(x + \\frac{\\pi}{3}\\right)$，值域又是多少？）',
        firstStepQuiz: {
          prompt: '化简二次乘积 $f(x) = \\sin x\\sin\\left(x + \\frac{\\pi}{3}\\right)$ 的标准三步流水线是？',
          options: [
            '先和角展开 $\\sin\\left(x + \\frac{\\pi}{3}\\right)$ $\\to$ 再对 $\\sin^2 x$ 与 $\\sin x\\cos x$ 降幂升二倍角 $\\to$ 最后对 $2x$ 套辅助角公式',
            '直接令 $\\sin x = 1$ 且 $\\sin\\left(x + \\frac{\\pi}{3}\\right) = 1$ 得出最大值为 $1$'
          ],
          correctIndex: 0,
          explain: '$\\sin x$ 与 $\\sin\\left(x + \\frac{\\pi}{3}\\right)$ 不可能同时取到 $1$！必须展开降幂为单一复合角 $2x - \\frac{\\pi}{6}$ 才能求最值。'
        },
        steps: [
          '**和角展开**：$f(x) = \\sin x\\left(\\frac{1}{2}\\sin x + \\frac{\\sqrt{3}}{2}\\cos x\\right) = \\frac{1}{2}\\sin^2 x + \\frac{\\sqrt{3}}{2}\\sin x\\cos x$。',
          '**降幂升二倍角**：代入 $\\sin^2 x = \\frac{1 - \\cos 2x}{2}$ 与 $\\sin x\\cos x = \\frac{1}{2}\\sin 2x$，得 $f(x) = \\frac{1 - \\cos 2x}{4} + \\frac{\\sqrt{3}}{4}\\sin 2x = \\frac{\\sqrt{3}}{4}\\sin 2x - \\frac{1}{4}\\cos 2x + \\frac{1}{4}$。',
          '**辅助角合一求值域**：提取 $\\frac{1}{2}$ 得 $f(x) = \\frac{1}{2}\\sin\\left(2x - \\frac{\\pi}{6}\\right) + \\frac{1}{4}$。因 $\\sin\\left(2x - \\frac{\\pi}{6}\\right) \\in [-1, 1]$，故 $f(x) \\in \\left[-\\frac{1}{4}, \\frac{3}{4}\\right]$。（对比：一次和 $g(x) = \\frac{3}{2}\\sin x + \\frac{\\sqrt{3}}{2}\\cos x = \\sqrt{3}\\sin\\left(x + \\frac{\\pi}{6}\\right) \\in [-\\sqrt{3}, \\sqrt{3}]$。）'
        ],
        trap: '降幂后常数项 $\\frac{1}{4}$ 千万别漏加！最终最值是 $\\pm\\frac{1}{2} + \\frac{1}{4}$ 得到 $\\left[-\\frac{1}{4}, \\frac{3}{4}\\right]$，而非 $\\left[-\\frac{1}{2}, \\frac{1}{2}\\right]$。',
        answer: '$\\left[-\\frac{1}{4}, \\frac{3}{4}\\right]$（一次和 $g(x)$ 值域为 $[-\\sqrt{3}, \\sqrt{3}]$）'
      },
      {
        id: 'q-trig-9-2',
        source: '经典高考母题 · 诱导转化后单角二次换元',
        stem: '求函数 $f(x) = \\cos 2x + 6\\cos\\left(\\frac{\\pi}{2} - x\\right)$ 的最大值。',
        firstStepQuiz: {
          prompt: '面对 $\\cos 2x$ 与 $6\\cos\\left(\\frac{\\pi}{2} - x\\right)$ 的组合，第一步该如何统一变量？',
          options: [
            '先由互余诱导得 $6\\sin x$，再用 $\\cos 2x = 1 - 2\\sin^2 x$ 统一令 $t = \\sin x \\in [-1, 1]$ 化为二次函数',
            '把 $\\cos 2x$ 写成 $2\\cos^2 x - 1$，硬着头皮处理 $\\cos^2 x$ 和 $\\sin x$ 两个不同变量'
          ],
          correctIndex: 0,
          explain: '$\\cos 2x$ 既能化 $\\sin x$ 也能化 $\\cos x$，谁是一次项就迁就谁！一次项是 $6\\sin x$，故必须用 $\\cos 2x = 1 - 2\\sin^2 x$ 迁就 $\\sin x$。'
        },
        steps: [
          '**诱导公式化简一次项**：$\\cos\\left(\\frac{\\pi}{2} - x\\right) = \\sin x$，故 $f(x) = \\cos 2x + 6\\sin x$。',
          '**二倍角迁就一次项并换元**：代入 $\\cos 2x = 1 - 2\\sin^2 x$，令 $t = \\sin x \\in [-1, 1]$，得 $g(t) = -2t^2 + 6t + 1$。',
          '**闭区间二次函数看对称轴**：抛物线开口向下，对称轴为 $t = \\frac{3}{2}$；因 $t \\in [-1, 1]$ 在对称轴左侧，$g(t)$ 在 $[-1, 1]$ 上单调递增，故当 $t = 1$ 时取得最大值 $g(1) = -2 + 6 + 1 = 5$。'
        ],
        trap: '对称轴 $t = \\frac{3}{2} \\notin [-1, 1]$！若不检查 $t \\in [-1, 1]$ 直接代顶点公式 $g\\left(\\frac{3}{2}\\right) = \\frac{11}{2}$ 就会掉进出题人挖好的坑！',
        answer: '$5$'
      },
      {
        id: 'q-trig-9-3',
        source: '高频易错母题 · 三角恋整体换元求最值',
        stem: '求函数 $f(x) = \\sqrt{2}\\sin\\left(x + \\frac{\\pi}{4}\\right) + \\sin 2x$ 的最小值。',
        firstStepQuiz: {
          prompt: '看到 $\\sqrt{2}\\sin\\left(x + \\frac{\\pi}{4}\\right)$ 与 $\\sin 2x$ 同框，标准换元动作及新元范围是？',
          options: [
            '展开得 $\\sin x + \\cos x + \\sin 2x$，令 $t = \\sin x + \\cos x \\in [-\\sqrt{2}, \\sqrt{2}]$，并将 $\\sin 2x$ 换为 $t^2 - 1$',
            '令 $t = \\sin x + \\cos x \\in [-1, 1]$ 或 $[-2, 2]$，代入 $t^2 + t - 1$ 求端点值'
          ],
          correctIndex: 0,
          explain: '$t = \\sin x + \\cos x = \\sqrt{2}\\sin\\left(x + \\frac{\\pi}{4}\\right)$ 的有界范围严格为 $[-\\sqrt{2}, \\sqrt{2}]$，且 $\\sin 2x = t^2 - 1$。'
        },
        steps: [
          '**展开马甲实施三角恋换元**：$\\sqrt{2}\\sin\\left(x + \\frac{\\pi}{4}\\right) = \\sin x + \\cos x$。令 $t = \\sin x + \\cos x$，则 $t \\in [-\\sqrt{2}, \\sqrt{2}]$，且 $t^2 = 1 + \\sin 2x \\Rightarrow \\sin 2x = t^2 - 1$。',
          '**化为闭区间二次函数**：$g(t) = t + (t^2 - 1) = t^2 + t - 1 = \\left(t + \\frac{1}{2}\\right)^2 - \\frac{5}{4}$，$t \\in [-\\sqrt{2}, \\sqrt{2}]$。',
          '**检验对称轴位置求最小值**：开口向上，对称轴 $t = -\\frac{1}{2}$ 恰好落在区间 $[-\\sqrt{2}, \\sqrt{2}]$ 内部！故当 $t = -\\frac{1}{2}$ 时，$f(x)$ 取得最小值 $-\\frac{5}{4}$。'
        ],
        trap: '若求该函数的最大值，则应取离对称轴 $t = -\\frac{1}{2}$ 最远的右端点 $t = \\sqrt{2}$，得最大值 $1 + \\sqrt{2}$（此时若把范围写错成 $[-1, 1]$ 就会全盘皆输）！',
        answer: '$-\\frac{5}{4}$'
      },
      {
        id: 'q-trig-9-4',
        source: '导数三角融合母题 · $\\sin x$ 配 $\\sin 2x$ 求导秒杀最值',
        stem: '已知函数 $f(x) = 2\\sin x + \\sin 2x$，求 $f(x)$ 的最小值。',
        firstStepQuiz: {
          prompt: '$f(x) = 2\\sin x + \\sin 2x$ 中 $\\sin 2x = 2\\sin x\\cos x$ 同时含 $\\sin x$ 与 $\\cos x$，无法用常规换元化二次函数，最佳解法是？',
          options: [
            '利用周期性限定 $x \\in [0, 2\\pi]$，直接求导 $f\'(x) = 2\\cos x + 2\\cos 2x$，化为 $\\cos x$ 的二次式因式分解找极值点',
            '猜测当 $\\sin x = -1$ 时取最小值 $-2 + 0 = -2$'
          ],
          correctIndex: 0,
          explain: '$\\sin x$ 与 $\\sin 2x$ 求导后分别变成 $\\cos x$ 与 $2\\cos 2x = 2(2\\cos^2 x - 1)$，导函数天然是关于 $\\cos x$ 的二次三项式！'
        },
        steps: [
          '**求导并统一为 $\\cos x$ 因式分解**：因 $f(x)$ 周期为 $2\\pi$，只需考察 $x \\in [0, 2\\pi]$。求导得 $f\'(x) = 2\\cos x + 2\\cos 2x = 2\\cos x + 2(2\\cos^2 x - 1) = 2(2\\cos^2 x + \\cos x - 1) = 2(2\\cos x - 1)(\\cos x + 1)$。',
          '**判号找单调区间与极值点**：在 $[0, 2\\pi]$ 内，令 $f\'(x) = 0$ 得 $\\cos x = \\frac{1}{2}$（即 $x = \\frac{\\pi}{3}$ 或 $\\frac{5\\pi}{3}$）或 $\\cos x = -1$（即 $x = \\pi$，此处 $\\cos x + 1 \\ge 0$ 恒非负不变号）。在 $\\left[0, \\frac{\\pi}{3}\\right)$ 上 $f\'(x) > 0$ 递增；在 $\\left(\\frac{\\pi}{3}, \\frac{5\\pi}{3}\\right)$ 上 $f\'(x) \\le 0$ 递减；在 $\\left(\\frac{5\\pi}{3}, 2\\pi\\right]$ 上 $f\'(x) > 0$ 递增。',
          '**代入极小值点（奇函数对称双验）**：在 $x = \\frac{5\\pi}{3}$ 处取极小值即最小值：$f\\left(\\frac{5\\pi}{3}\\right) = 2\\sin\\frac{5\\pi}{3} + \\sin\\frac{10\\pi}{3} = 2\\left(-\\frac{\\sqrt{3}}{2}\\right) + \\left(-\\frac{\\sqrt{3}}{2}\\right) = -\\frac{3\\sqrt{3}}{2}$。（又因 $f(-x) = -f(x)$ 为奇函数，$f_{\\max} = f\\left(\\frac{\\pi}{3}\\right) = \\frac{3\\sqrt{3}}{2}$，故 $f_{\\min} = -f_{\\max} = -\\frac{3\\sqrt{3}}{2}$！）'
        ],
        trap: '注意因式 $(\\cos x + 1) \\ge 0$ 恒成立，所以在 $x = \\pi$ 两侧导数符号都是负的（驻点而非极值点，$f(\\pi) = 0$ 不是最值），真正的最小点在 $x = \\frac{5\\pi}{3}$！',
        answer: '$-\\frac{3\\sqrt{3}}{2}$'
      }
    ]
  },
  {
    id: 'trig-10',
    topicId: 'trig',
    title: '10. “左定右动”卡 $\\omega$ 范围与积化和差、和差化积现推法',
    triggerRule: '已知 $f(x) = \\sin(\\omega x + \\varphi)$（$\\omega > 0$）在 $[0, a]$ 或 $(0, a)$ 上的单调性、值域、零点/最值个数求 $\\omega$ 范围；或遇到异角正余弦乘积/同名加减方程。',
    coreMethod:
      '① **卡 $\\omega$ 必杀技——“左定右动”三步法**（当左端点为 $0$ 且 $\\omega > 0$ 时）：\n' +
      '  • 第一步（整体换元）：令 $t = \\omega x + \\varphi$，当 $x \\in [0, a]$ 时，$t \\in [\\varphi, \\omega a + \\varphi]$——**左端点 $\\varphi$ 死死固定，右端点 $\\omega a + \\varphi$ 随 $\\omega$ 向右拉伸**！\n' +
      '  • 第二步（画图锁左端）：画出标准 $y = \\sin t$（或 $\\cos t$）曲线，用实心/空心点标死左端点 $t = \\varphi$；\n' +
      '  • 第三步（右端拉动卡临界）：把右端点向右拉到刚好满足条件与即将破坏条件的两个临界位置，**单独把等号代入检验开闭区间是否满足题意**！\n' +
      '② **积化和差与和差化积 $3$ 秒考场现推法（拒背拗口口诀）**：\n' +
      '  • **积化和差**：看到 $\\sin A\\sin B$ 或 $\\cos A\\cos B$，脑中立刻调出 $\\cos(A - B)$ 与 $\\cos(A + B)$ 展开相减/相加！牢记核心母式：**$2\\sin x\\sin y = \\cos(x - y) - \\cos(x + y)$**；\n' +
      '  • **和差化积**：看到同名加减 $\\cos u - \\cos v$ 或 $\\sin u + \\sin v$，**求两角的中点角 $M = \\frac{u + v}{2}$ 与半差角 $\\Delta = \\frac{u - v}{2}$**，改写为 $(M + \\Delta)$ 与 $(M - \\Delta)$ 用和差展开立消一项！',
    redLines: [
      '卡 $\\omega$ 最惨痛的失分点全在**临界点等号取还是不取**！诀窍：别凭感觉猜，直接把右端点等于临界值代入原开/闭区间，检验零点是否包含在内、值域端点能否取到！',
      '若区间是 $[-a, a]$ 等左右都含 $\\omega$ 的“双动区间”，先用周期条件 $T \\ge 2a$（单调区间不超半周期等）缩窄 $\\omega$，再对称卡两端点！'
    ],
    questions: [
      {
        id: 'q-trig-10-1',
        source: '经典高频母题 · 左定右动卡闭区间值域求 $\\omega$',
        stem: '若函数 $f(x) = \\sin\\left(\\omega x - \\frac{\\pi}{6}\\right)$（$\\omega > 0$）在区间 $[0, \\pi]$ 上的值域为 $\\left[-\\frac{1}{2}, 1\\right]$，求 $\\omega$ 的取值范围及最小值。',
        firstStepQuiz: {
          prompt: '使用“左定右动”法求 $\\omega$ 范围，换元 $t = \\omega x - \\frac{\\pi}{6}$ 后的区间是什么，右端点该如何卡？',
          options: [
            '$t \\in \\left[-\\frac{\\pi}{6}, \\omega\\pi - \\frac{\\pi}{6}\\right]$；左端 $\\sin\\left(-\\frac{\\pi}{6}\\right) = -\\frac{1}{2}$ 已取到最小值，右端必须盖住波峰 $\\frac{\\pi}{2}$ 且不能越过右侧等高点 $\\frac{7\\pi}{6}$',
            '认为必须盖住第一个波谷 $\\frac{3\\pi}{2}$ 才能有最小值，列 $\\omega\\pi - \\frac{\\pi}{6} \\ge \\frac{3\\pi}{2}$'
          ],
          correctIndex: 0,
          explain: '左端点 $t = -\\frac{\\pi}{6}$ 处函数值恰好就是 $-\\frac{1}{2}$，所以右端点往右走一旦超过 $\\sin t = -\\frac{1}{2}$ 的对称点 $\\frac{7\\pi}{6}$，最小值就会跌破 $-\\frac{1}{2}$！'
        },
        steps: [
          '**换元锁死左端点**：当 $x \\in [0, \\pi]$ 时，因 $\\omega > 0$，相位 $t = \\omega x - \\frac{\\pi}{6} \\in \\left[-\\frac{\\pi}{6}, \\omega\\pi - \\frac{\\pi}{6}\\right]$。在左端点 $t = -\\frac{\\pi}{6}$ 处，$\\sin\\left(-\\frac{\\pi}{6}\\right) = -\\frac{1}{2}$ 已取到值域下界。',
          '**向右拉动右端点卡上下界**：要使 $\\sin t$ 在该闭区间上最大值为 $1$，右端点至少要到达第一个波峰 $t = \\frac{\\pi}{2}$；同时为保证最小值不小于 $-\\frac{1}{2}$，右端点不能超过波峰右侧满足 $\\sin t = -\\frac{1}{2}$ 的第一个点 $t = \\pi + \\frac{\\pi}{6} = \\frac{7\\pi}{6}$。',
          '**检验临界等号解出 $\\omega$**：因原区间为闭区间，右端点取 $\\frac{\\pi}{2}$ 时恰能取到 $1$，取 $\\frac{7\\pi}{6}$ 时最小值仍为 $-\\frac{1}{2}$，两端等号均成立！故 $\\frac{\\pi}{2} \\le \\omega\\pi - \\frac{\\pi}{6} \\le \\frac{7\\pi}{6}$，解得 $\\frac{2}{3} \\le \\omega \\le \\frac{4}{3}$，$\\omega$ 的最小值为 $\\frac{2}{3}$。'
        ],
        trap: '最易把右临界点错看成下降零点 $\\pi$（在 $(\\pi, \\frac{7\\pi}{6}]$ 段函数值在 $[-\\frac{1}{2}, 0)$ 之间，并没有跌破 $-\\frac{1}{2}$，所以右界是 $\\frac{7\\pi}{6}$ 而非 $\\pi$）！',
        answer: '$\\omega \\in \\left[\\frac{2}{3}, \\frac{4}{3}\\right]$，最小值为 $\\frac{2}{3}$'
      },
      {
        id: 'q-trig-10-2',
        source: '2022贵阳二模 · 开区间单调性卡 $\\omega$ 与最多零点个数',
        stem: '已知函数 $f(x) = \\sin\\left(\\omega x + \\frac{\\pi}{3}\\right)$（$\\omega > 0$）在区间 $\\left(0, \\frac{\\pi}{12}\\right)$ 内单调递增，求 $f(x)$ 在区间 $(0, 2\\pi)$ 内的零点个数的最大值。',
        firstStepQuiz: {
          prompt: '先由 $\\left(0, \\frac{\\pi}{12}\\right)$ 内单调递增卡 $\\omega$ 的上界，临界点 $\\frac{\\pi}{2}$ 处的等号能不能取？',
          options: [
            '能取！当 $x \\in \\left(0, \\frac{\\pi}{12}\\right)$ 时 $t \\in \\left(\\frac{\\pi}{3}, \\frac{\\pi}{12}\\omega + \\frac{\\pi}{3}\\right)$，即使右端点等于 $\\frac{\\pi}{2}$，开区间 $\\left(\\frac{\\pi}{3}, \\frac{\\pi}{2}\\right)$ 上依然严格单调递增，故 $\\omega \\le 2$',
            '因为是开区间所以列严格不等号 $\\frac{\\pi}{12}\\omega + \\frac{\\pi}{3} < \\frac{\\pi}{2}$ 得 $\\omega < 2$'
          ],
          correctIndex: 0,
          explain: '开区间的右端点等于波峰 $\\frac{\\pi}{2}$ 时，区间内部完全落在增区间内，因此等号必须取上，得 $\\omega_{\\max} = 2$！'
        },
        steps: [
          '**单调递增卡 $\\omega$ 最大值**：当 $x \\in \\left(0, \\frac{\\pi}{12}\\right)$ 时，$t = \\omega x + \\frac{\\pi}{3} \\in \\left(\\frac{\\pi}{3}, \\frac{\\pi}{12}\\omega + \\frac{\\pi}{3}\\right)$。因左端点 $\\frac{\\pi}{3} \\in \\left(-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right)$，要使 $y = \\sin t$ 在该开区间内单调递增，必有 $\\frac{\\pi}{12}\\omega + \\frac{\\pi}{3} \\le \\frac{\\pi}{2}$，解得 $0 < \\omega \\le 2$。',
          '**取最大 $\\omega = 2$ 考察 $(0, 2\\pi)$ 相位跨度**：$\\omega$ 越大周期越短、零点越多。当 $x \\in (0, 2\\pi)$ 时，$t = \\omega x + \\frac{\\pi}{3} \\in \\left(\\frac{\\pi}{3}, 2\\pi\\omega + \\frac{\\pi}{3}\\right)$；由 $\\omega \\le 2$ 知右端点 $2\\pi\\omega + \\frac{\\pi}{3} \\le \\frac{13\\pi}{3}$。',
          '**在开区间内数 $\\pi$ 的整数倍**：当 $\\omega = 2$ 时，$t \\in \\left(\\frac{\\pi}{3}, \\frac{13\\pi}{3}\\right)$，令 $\\sin t = 0 \\iff t = k\\pi$（$k \\in \\mathbb{Z}$），落在 $\\left(\\frac{\\pi}{3}, \\frac{13\\pi}{3}\\right)$ 内的有 $\\pi, 2\\pi, 3\\pi, 4\\pi$，共 $4$ 个零点！'
        ],
        trap: '若第一步误把等号丢掉得出 $\\omega < 2$，虽然此题 $\\frac{13\\pi}{3} > 4\\pi$ 恰好不影响个数 $4$，但若右端点恰好卡在 $4\\pi$ 上（开区间不含端点），丢掉等号就会直接少算 $1$ 个零点！',
        answer: '$4$'
      },
      {
        id: 'q-trig-10-3',
        source: '2025宜春二模压轴填空 · 积化和差与中点角和差化积现推',
        stem: '若 $\\cos\\alpha = 2\\sin\\frac{\\pi}{9}\\sin\\left(\\alpha - \\frac{2\\pi}{9}\\right)$，且 $0 < \\alpha < \\pi$，求 $\\alpha$ 的值。',
        firstStepQuiz: {
          prompt: '右边出现非特殊角 $\\frac{\\pi}{9}$ 与 $\\alpha - \\frac{2\\pi}{9}$ 的正弦乘积 $2\\sin A\\sin B$，发现两角之和/差有什么玄机？',
          options: [
            '$\\frac{\\pi}{9} - \\left(\\alpha - \\frac{2\\pi}{9}\\right) = \\frac{\\pi}{3} - \\alpha$ 恰好凑出特殊角 $\\frac{\\pi}{3}$！立刻套 $2\\sin A\\sin B = \\cos(A - B) - \\cos(A + B)$ 积化和差',
            '把 $\\sin\\left(\\alpha - \\frac{2\\pi}{9}\\right)$ 硬展开，陷入 $\\sin\\frac{\\pi}{9}, \\cos\\frac{2\\pi}{9}$ 无法消去的死胡同'
          ],
          correctIndex: 0,
          explain: '两角作差 $\\frac{\\pi}{9} - \\left(\\alpha - \\frac{2\\pi}{9}\\right) = \\frac{\\pi}{3} - \\alpha$ 出现特殊角 $\\frac{\\pi}{3}$！积化和差后再用中点角和差化积即可彻底消掉所有系数解出 $\\alpha$。'
        },
        steps: [
          '**现推积化和差凑特殊角**：利用 $2\\sin x\\sin y = \\cos(x - y) - \\cos(x + y)$，将右边化为 $\\cos\\left[\\frac{\\pi}{9} - \\left(\\alpha - \\frac{2\\pi}{9}\\right)\\right] - \\cos\\left[\\frac{\\pi}{9} + \\left(\\alpha - \\frac{2\\pi}{9}\\right)\\right] = \\cos\\left(\\frac{\\pi}{3} - \\alpha\\right) - \\cos\\left(\\alpha - \\frac{\\pi}{9}\\right)$。',
          '**移项并用“中点角法”和差化积**：原方程化为 $\\cos\\left(\\frac{\\pi}{3} - \\alpha\\right) - \\cos\\alpha = \\cos\\left(\\alpha - \\frac{\\pi}{9}\\right)$。左边两角 $\\frac{\\pi}{3} - \\alpha$ 与 $\\alpha$ 的中点角为 $\\frac{\\pi}{6}$、半差角为 $\\frac{\\pi}{6} - \\alpha$，故左边 $= \\cos\\left[\\frac{\\pi}{6} + \\left(\\frac{\\pi}{6} - \\alpha\\right)\\right] - \\cos\\left[\\frac{\\pi}{6} - \\left(\\frac{\\pi}{6} - \\alpha\\right)\\right] = -2\\sin\\frac{\\pi}{6}\\sin\\left(\\frac{\\pi}{6} - \\alpha\\right) = \\sin\\left(\\alpha - \\frac{\\pi}{6}\\right)$。',
          '**异名化同名解三角方程**：将右边用互余诱导化为正弦：$\\cos\\left(\\alpha - \\frac{\\pi}{9}\\right) = \\sin\\left[\\frac{\\pi}{2} - \\left(\\alpha - \\frac{\\pi}{9}\\right)\\right] = \\sin\\left(\\frac{11\\pi}{18} - \\alpha\\right)$，得 $\\sin\\left(\\alpha - \\frac{\\pi}{6}\\right) = \\sin\\left(\\frac{11\\pi}{18} - \\alpha\\right)$。因两角之和为 $\\frac{4\\pi}{9} \\neq \\pi + 2k\\pi$，故必有 $\\alpha - \\frac{\\pi}{6} = \\frac{11\\pi}{18} - \\alpha + 2k\\pi$，结合 $0 < \\alpha < \\pi$ 解得唯一解 $\\alpha = \\frac{7\\pi}{18}$。'
        ],
        trap: '积化和差公式 $2\\sin x\\sin y = \\cos(x - y) - \\cos(x + y)$ 千万注意是 $\\cos(x - y)$ **减去** $\\cos(x + y)$（因为 $\\cos(x - y)$ 展开含 $+\\sin x\\sin y$，而 $\\cos(x + y)$ 展开含 $-\\sin x\\sin y$，考场现推 $2$ 秒绝不会错）！',
        answer: '$\\frac{7\\pi}{18}$'
      }
    ]
  },
  {
    id: 'trig-11',
    topicId: 'trig',
    title: '11. 【实测补漏】三角图像几何构型（直角/钝角三角形）与倒数绝对值三角',
    triggerRule: '三角曲线的峰谷点或相邻交点构成直角/钝角/等腰三角形求 $\\omega$，或遇到 $f(x)=\\frac{a}{|\\sin x|}+\\frac{b}{|\\cos x|}$ 型倒数绝对值三角求最值与多根之和。',
    coreMethod:
      '① **峰谷/交点构型三步秒杀**：写出三个相邻特征点坐标（横向间距常为 $\\frac{T}{2}=\\frac{\\pi}{\\omega}$，纵向落差为 $h$）$\\to$ 识别等腰三角形（直角/钝角必在顶角！）$\\to$ 直接套几何比或向量点积：\n' +
      '  • 等腰直角三角形 $\\iff h = \\frac{1}{2}$ 底边 $= \\frac{\\pi}{\\omega}$；\n' +
      '  • 等腰钝角三角形 $\\iff h < \\frac{1}{2}$ 底边 $= \\frac{\\pi}{\\omega}$（即两腰向量点积 $<0$）；\n' +
      '② **倒数绝对值三角 $f(x)=\\frac{a}{|\\sin x|}+\\frac{b}{|\\cos x|}$（$a,b>0$）**：\n' +
      '  • 求导或用权方和/赫尔德结论秒得最小值 **$(a^{2/3}+b^{2/3})^{3/2}$**（在 $\\tan x = \\sqrt[3]{\\frac{a}{b}}$ 处取到！）；\n' +
      '  • 求 $f(x)=m$ 在 $(0,2\\pi)$ 上所有根之和，先判每个象限对称与根数，再用整体对称轴 $x=\\pi$ 两两配对秒算总和！',
    redLines: [
      '两曲线 $y=\\cos\\omega x$ 与 $y=\\cos(\\omega x-\\varphi)$ 的交点由 $\\omega x + (\\omega x - \\varphi) = 2k\\pi$ 解出（同余弦异角只能相加得 $2k\\pi$），相邻两交点横坐标差恰为 $\\frac{\\pi}{\\omega}$！',
      '遇到 $\\frac{a}{|\\sin x|}+\\frac{b}{|\\cos x|}$ 且 $a\\neq b$ 时，图象**不再关于 $x=\\frac{\\pi}{4}$ 对称**，但仍关于 $x=\\frac{\\pi}{2}$ 和 $x=\\pi$ 轴对称！'
    ],
    questions: [
      {
        id: 'q-trig-11-1',
        source: '你的实测卷 · 图6 题7（相邻三交点构成直角三角形）',
        stem: '已知 $\\omega > 0$，曲线 $y = \\cos\\omega x$ 与 $y = \\cos\\left(\\omega x - \\frac{\\pi}{3}\\right)$ 相邻的三个交点构成一个直角三角形，则 $\\omega =$（  ）\nA. $\\frac{\\sqrt{3}}{3}\\pi$  B. $\\frac{\\sqrt{2}}{2}\\pi$  C. $\\sqrt{2}\\pi$  D. $\\sqrt{3}\\pi$',
        firstStepQuiz: {
          prompt: '求 $y=\\cos\\omega x$ 与 $y=\\cos\\left(\\omega x-\\frac{\\pi}{3}\\right)$ 的交点横坐标，第一步怎么解方程最精准？',
          options: [
            '利用余弦相等必有两角之和为 $2k\\pi$，即 $\\omega x + \\left(\\omega x - \\frac{\\pi}{3}\\right) = 2k\\pi \\Rightarrow \\omega x = k\\pi + \\frac{\\pi}{6}$',
            '把 $\\cos\\left(\\omega x - \\frac{\\pi}{3}\\right)$ 展开成 $\\frac{1}{2}\\cos\\omega x + \\frac{\\sqrt{3}}{2}\\sin\\omega x$ 再平方消元'
          ],
          correctIndex: 0,
          explain: '$\\cos\\alpha = \\cos\\beta$ 且 $\\alpha\\neq\\beta+2k\\pi$ 时，必有 $\\alpha+\\beta=2k\\pi$，一秒写出全部交点通式！'
        },
        steps: [
          '**秒解相邻三交点坐标**：由 $\\cos\\omega x = \\cos\\left(\\omega x - \\frac{\\pi}{3}\\right)$ 得 $2\\omega x - \\frac{\\pi}{3} = 2k\\pi \\Rightarrow \\omega x = k\\pi + \\frac{\\pi}{6}$（$k\\in\\mathbb{Z}$）；取 $k=0, 1, 2$ 得相邻三点：$A\\left(\\frac{\\pi}{6\\omega}, \\frac{\\sqrt{3}}{2}\\right)$、$B\\left(\\frac{7\\pi}{6\\omega}, -\\frac{\\sqrt{3}}{2}\\right)$、$C\\left(\\frac{13\\pi}{6\\omega}, \\frac{\\sqrt{3}}{2}\\right)$。',
          '**等腰直角定高与底**：由对称性知 $|BA|=|BC|$，直角只能在顶角 $B$；底边 $|AC| = \\frac{13\\pi}{6\\omega} - \\frac{\\pi}{6\\omega} = \\frac{2\\pi}{\\omega}$，高 $h = \\frac{\\sqrt{3}}{2} - \\left(-\\frac{\\sqrt{3}}{2}\\right) = \\sqrt{3}$。',
          '**列式秒出 $\\omega$**：等腰直角三角形斜边上的高等于斜边的一半，即 $\\sqrt{3} = \\frac{1}{2}\\cdot\\frac{2\\pi}{\\omega} = \\frac{\\pi}{\\omega} \\Rightarrow \\omega = \\frac{\\sqrt{3}}{3}\\pi$（亦可用向量 $\\vec{BA}\\cdot\\vec{BC} = -\\frac{\\pi^2}{\\omega^2} + 3 = 0$ 验证）。'
        ],
        trap: '算出 $y$ 坐标 $\\pm\\frac{\\sqrt{3}}{2}$ 时，注意三角形的高是纵坐标之差 $\\frac{\\sqrt{3}}{2} - \\left(-\\frac{\\sqrt{3}}{2}\\right) = \\sqrt{3}$，切勿漏乘 $2$ 误把高当成 $\\frac{\\sqrt{3}}{2}$！',
        answer: 'A'
      },
      {
        id: 'q-trig-11-2',
        source: '你的实测卷 · 图10 题5（峰谷三点构成钝角三角形卡 ω）',
        stem: '已知函数 $f(x) = \\frac{1}{2}\\sin\\omega x$（$\\omega > 0$）的图象在 $[0, \\pi]$ 上恰好有 $2$ 个最高点、$1$ 个最低点，且这 $3$ 个点可以组成一个钝角三角形，则实数 $\\omega$ 的取值范围是（  ）\nA. $\\left(\\pi, \\frac{7}{2}\\right)$  B. $\\left[\\frac{5}{2}, \\frac{7}{2}\\right)$  C. $\\left[\\frac{5}{2}, \\pi\\right)$  D. $\\left[\\pi, \\frac{9}{2}\\right)$',
        firstStepQuiz: {
          prompt: '本题同时卡了“峰谷个数”与“钝角三角形”两个条件，转化“钝角三角形”最快且不出错的式子是？',
          options: [
            '三点为等腰三角形，顶角（最低点 $Q$）为钝角 $\\iff$ 两腰向量点积 $\\vec{QP_1}\\cdot\\vec{QP_2} = -\\frac{\\pi^2}{\\omega^2} + 1 < 0 \\iff \\omega < \\pi$',
            '直接令底边长小于高，即 $\\frac{2\\pi}{\\omega} < 1 \\Rightarrow \\omega > 2\\pi$'
          ],
          correctIndex: 0,
          explain: '三角形越“矮胖”顶角越钝！高 $h=1$ 必须小于底边的一半 $\\frac{\\pi}{\\omega}$，即 $\\omega < \\pi$！'
        },
        steps: [
          '**左定右动卡峰谷个数**：令 $t = \\omega x \\in [0, \\omega\\pi]$，$\\sin t$ 最高点在 $\\frac{\\pi}{2}, \\frac{5\\pi}{2}, \\dots$，最低点在 $\\frac{3\\pi}{2}, \\frac{7\\pi}{2}, \\dots$；恰有 $2$ 个最高点和 $1$ 个最低点 $\\iff \\frac{5\\pi}{2} \\le \\omega\\pi < \\frac{7\\pi}{2} \\iff \\frac{5}{2} \\le \\omega < \\frac{7}{2}$。',
          '**向量点积卡钝角**：三个峰谷点依次为 $P_1\\left(\\frac{\\pi}{2\\omega}, \\frac{1}{2}\\right)$、$Q\\left(\\frac{3\\pi}{2\\omega}, -\\frac{1}{2}\\right)$、$P_2\\left(\\frac{5\\pi}{2\\omega}, \\frac{1}{2}\\right)$；由对称性钝角必在顶角 $Q$，故 $\\vec{QP_1}\\cdot\\vec{QP_2} = \\left(-\\frac{\\pi}{\\omega}, 1\\right)\\cdot\\left(\\frac{\\pi}{\\omega}, 1\\right) = 1 - \\frac{\\pi^2}{\\omega^2} < 0 \\iff \\omega < \\pi$。',
          '**取交集定范围**：因 $\\frac{5}{2} < \\pi \\approx 3.14 < \\frac{7}{2}$，两条件取交集得 $\\omega \\in \\left[\\frac{5}{2}, \\pi\\right)$。'
        ],
        trap: '千万别忘检验左端点 $\\frac{5}{2}$ 可取等号（闭区间 $[0,\\pi]$ 右端点恰能取到第二个最高点 $\\frac{5\\pi}{2}$），而右端点 $\\pi$ 处恰为直角三角形必须开区间！',
        answer: 'C'
      },
      {
        id: 'q-trig-11-3',
        source: '你的实测卷 · 图1 题11（倒数绝对值三角最值与多根之和）',
        stem: '（多选）设函数 $f(x) = \\frac{1}{|\\sin x|} + \\frac{8}{|\\cos x|}$，则（  ）\nA. $f(x)$ 的定义域为 $\\left\\{x \\middle| x \\neq \\frac{k\\pi}{2}, k \\in \\mathbb{Z}\\right\\}$\nB. $f(x)$ 的图象关于直线 $x = \\frac{\\pi}{4}$ 对称\nC. $f(x)$ 的最小值为 $5\\sqrt{5}$\nD. 方程 $f(x) = 12$ 在 $(0, 2\\pi)$ 上所有根的和为 $8\\pi$',
        firstStepQuiz: {
          prompt: '求 $f(x) = \\frac{1}{|\\sin x|} + \\frac{8}{|\\cos x|}$ 的最小值（选项 C），最快且最稳的做法是？',
          options: [
            '只需研究 $x\\in\\left(0,\\frac{\\pi}{2}\\right)$，求导令 $f\'(x)=0$ 得 $\\tan^3 x = \\frac{1}{8} \\Rightarrow \\tan x = \\frac{1}{2}$，配合五角星配对表秒出 $5\\sqrt{5}$',
            '直接对两项套均值不等式 $\\frac{1}{|\\sin x|} + \\frac{8}{|\\cos x|} \\ge 2\\sqrt{\\frac{8}{|\\sin x\\cos x|}} = 8$'
          ],
          correctIndex: 0,
          explain: '均值不等式取等需要 $|\\cos x| = 8|\\sin x|$ 且 $|\\sin x\\cos x|$ 同时取最大，两个取等条件冲突！求导得出 $\\tan x = \\frac{1}{2}$ 再用配对表秒杀才是王道！'
        },
        steps: [
          '**判定义域与对称轴（A、B）**：分母不为 $0 \\iff \\sin 2x \\neq 0 \\iff x \\neq \\frac{k\\pi}{2}, k\\in\\mathbb{Z}$（A 正确）；验证 $f\\left(\\frac{\\pi}{2}-x\\right) = \\frac{1}{|\\cos x|} + \\frac{8}{|\\sin x|} \\neq f(x)$（分子 $1\\neq 8$），故不关于 $x=\\frac{\\pi}{4}$ 对称（B 错误），但满足 $f(\\pi-x)=f(x)$ 与 $f(2\\pi-x)=f(x)$。',
          '**求导 + 配对表秒杀最小值（C）**：在 $\\left(0,\\frac{\\pi}{2}\\right)$ 上 $f\'(x) = -\\frac{\\cos x}{\\sin^2 x} + \\frac{8\\sin x}{\\cos^2 x} = \\frac{8\\sin^3 x - \\cos^3 x}{\\sin^2 x\\cos^2 x}$，令 $f\'(x)=0$ 得 $\\tan x = \\frac{1}{2}$；由五角星配对 $\\sin x = \\frac{\\sqrt{5}}{5}, \\cos x = \\frac{2\\sqrt{5}}{5}$，得 $f_{\\min} = \\sqrt{5} + 4\\sqrt{5} = 5\\sqrt{5}$（亦可记住通式 $(a^{2/3}+b^{2/3})^{3/2} = (1+4)^{3/2} = 5\\sqrt{5}$，C 正确）。',
          '**象限计数 + 对称配对求和（D）**：因 $5\\sqrt{5} = \\sqrt{125} < 12$，且 $f(x)$ 在 $\\left(0,\\frac{\\pi}{2}\\right)$ 上先减后增（两端趋于 $+\\infty$），故方程 $f(x)=12$ 在每个象限各有 $2$ 个根，在 $(0, 2\\pi)$ 内共 $8$ 个根；由 $f(2\\pi - x) = f(x)$ 知这 $8$ 个根两两关于 $x=\\pi$ 对称，总和 $= 4 \\times 2\\pi = 8\\pi$（D 正确）。'
        ],
        trap: '求 $\\frac{a}{|\\sin x|}+\\frac{b}{|\\cos x|}$ 最小值时，**绝对不能直接用两项均值不等式**（取等条件与 $\\sin 2x\\le 1$ 矛盾）！牢记通式 $\\left(a^{2/3}+b^{2/3}\\right)^{3/2}$ 或直接求导得 $\\tan^3 x = \\frac{a}{b}$！',
        answer: 'ACD'
      }
    ]
  },
  {
    id: 'trig-12',
    topicId: 'trig',
    isGapFill: true,
    title: '12. 【千题册补全】扇形与弧度制 & 三角杂糅函数对称性判定',
    triggerRule: '题干出现扇形周长/面积/弧长/圆心角弧度数，或出现非标准三角函数（如 $\\sin x + \\frac{1}{\\sin x}$、$\\cos x \\cdot \\sin 2x$）判断对称轴/对称中心/奇偶周期。',
    coreMethod:
      '① **扇形弧度制三大公式**：弧长 $l = |\\alpha| r$，周长 $C = 2r + l = (2 + |\\alpha|)r$，面积 $S = \\frac{1}{2} l r = \\frac{1}{2}|\\alpha| r^2$。\n' +
      '   - **定周长求最大面积秒杀结论**：周长 $C$ 一定时，当 **$l = 2r$（即圆心角 $\\alpha = 2$ 弧度）** 时，面积最大为 $\\frac{C^2}{16}$！\n' +
      '② **三角杂糅函数对称性验算法（100% 零失误）**：\n' +
      '   - 验轴对称 $x = a$：直接算 **$f(2a - x) = f(x)$**（如 $x = \\frac{\\pi}{2}$ 即验 $f(\\pi - x) = f(x)$）；\n' +
      '   - 验中心对称 $(a, 0)$：直接算 **$f(2a - x) = -f(x)$**（如 $(\\pi, 0)$ 即验 $f(2\\pi - x) = -f(x)$）；\n' +
      '   - 求杂糅函数最值（如 $\\cos x \\cdot \\sin 2x = 2\\sin x\\cos^2 x = 2\\sin x(1 - \\sin^2 x)$）：立刻换元 $t = \\sin x \\in [-1, 1]$ 求导秒杀！',
    redLines: [
      '扇形周长公式是 **$C = 2r + l$**，千万别漏掉两条半径 $2r$！',
      '遇到 $f(x) = \\sin x + \\frac{1}{\\sin x}$ 千万别盲用均值不等式说最小值是 $2$——因为 $\\sin x$ 可以取负数，当 $\\sin x < 0$ 时 $f(x) \\le -2$，函数**无最小值**！'
    ],
    questions: [
      {
        id: 'q-trig-12-1',
        source: '千题册上册 题001 & 2026雅礼月考 · 扇形弧度制双题',
        stem: '（1）已知扇形的周长是 $6\\text{ cm}$，面积是 $2\\text{ cm}^2$，则扇形的圆心角的弧度数是（ ）\nA. $1$    B. $4$    C. $1$ 或 $4$    D. $2$ 或 $4$\n（2）甲、乙两个扇形的半径相等，圆心角之和为 $3$ 弧度，面积比为 $\\frac{S_甲}{S_乙} = 2$，则周长比 $\\frac{C_甲}{C_乙} = $ ______。',
        firstStepQuiz: {
          prompt: '（1）由 $2r + l = 6$ 和 $\\frac{1}{2}lr = 2$ 解出 $(r, l)$ 有几组？（2）半径相等时，周长比怎么写？',
          options: [
            '（1）两组：$(r=1, l=4 \\Rightarrow \\alpha=4)$ 和 $(r=2, l=2 \\Rightarrow \\alpha=1)$，选 C；（2）$C = (2 + \\alpha)r$，由 $\\alpha_甲=2, \\alpha_乙=1$ 得 $\\frac{4}{3}$',
            '（1）只能取 $\\alpha = 1$；（2）周长比等于圆心角比 $2$'
          ],
          correctIndex: 0,
          explain: '两组解都满足 $0 < \\alpha < 2\\pi$ 均合法！第（2）问别忘了周长包含 $2r$，所以是 $\\frac{2+2}{2+1} = \\frac{4}{3}$！'
        },
        steps: [
          '（1）列方程组 $\\begin{cases} 2r + l = 6 \\\\ \\frac{1}{2}lr = 2 \\end{cases} \\Rightarrow r(6 - 2r) = 4 \\Rightarrow r^2 - 3r + 2 = 0$，得 $r = 1, l = 4$（$\\alpha = 4$）或 $r = 2, l = 2$（$\\alpha = 1$），均在 $(0, 2\\pi)$ 内，选 C。',
          '（2）半径相等时 $S = \\frac{1}{2}\\alpha r^2 \\propto \\alpha$，故 $\\frac{\\alpha_甲}{\\alpha_乙} = 2$，结合 $\\alpha_甲 + \\alpha_乙 = 3$ 得 $\\alpha_甲 = 2, \\alpha_乙 = 1$。',
          '周长 $C = (2 + \\alpha)r$，故 $\\frac{C_甲}{C_乙} = \\frac{2 + 2}{2 + 1} = \\frac{4}{3}$。'
        ],
        trap: '扇形周长一定包含两条半径 $2r$，算周长比时千万别错当成弧长比！',
        answer: '（1）C（$1$ 或 $4$）；（2）$\\frac{4}{3}$'
      },
      {
        id: 'q-trig-12-2',
        source: '千题册上册 题099 · 三角杂糅函数对称性与正负坑',
        stem: '设函数 $f(x) = \\sin x + \\frac{1}{\\sin x}$，则（ ）\nA. $f(x)$ 的最小值为 $2$    B. $f(x)$ 的图像关于 $y$ 轴对称    C. $f(x)$ 的图像关于直线 $x = \\pi$ 对称    D. $f(x)$ 的图像关于直线 $x = \\frac{\\pi}{2}$ 对称',
        firstStepQuiz: {
          prompt: '为什么 A 选项“最小值为 $2$”是错的？如何 3 秒验出 D 正确？',
          options: [
            '$\\sin x$ 可取负数（如 $-1$ 时 $f(x) = -2$）故 A 错；验 D：$f(\\pi - x) = \\sin(\\pi-x) + \\frac{1}{\\sin(\\pi-x)} = f(x)$ 恒成立！',
            '因为 $\\sin x = 1$ 不能取到，所以 A 错'
          ],
          correctIndex: 0,
          explain: '$\\sin x$ 既正又负，均值不等式要求“一正”！而 $\\sin(\\pi - x) = \\sin x$，故任何只含 $\\sin x$ 的函数天然关于 $x = \\frac{\\pi}{2}$ 轴对称！'
        },
        steps: [
          'A：当 $\\sin x = -1$ 时 $f(x) = -2 < 2$，且值域为 $(-\\infty, -2] \\cup [2, +\\infty)$，无最小值（A 错）。',
          'B：$f(-x) = -f(x)$ 为奇函数，关于原点对称而非 $y$ 轴（B 错）。',
          'C：$f(2\\pi - x) = -f(x)$，关于点 $(\\pi, 0)$ 中心对称（C 错）。',
          'D：$f(\\pi - x) = \\sin(\\pi - x) + \\frac{1}{\\sin(\\pi - x)} = f(x)$，关于 $x = \\frac{\\pi}{2}$ 轴对称（D 对）。'
        ],
        trap: '速记：只含 $\\sin x$ 的复合函数天然继承 $\\sin x$ 的对称轴 $x = \\frac{\\pi}{2} + k\\pi$！',
        answer: 'D'
      },
      {
        id: 'q-trig-12-3',
        source: '2013大纲卷 · 乘积型三角杂糅对称性与最值',
        stem: '已知函数 $f(x) = \\cos x \\cdot \\sin 2x$，下列结论错误的是（ ）\nA. $y = f(x)$ 的图像关于 $(\\pi, 0)$ 中心对称    B. $y = f(x)$ 的图像关于 $x = \\frac{\\pi}{2}$ 对称    C. $f(x)$ 的最大值为 $\\frac{\\sqrt{3}}{2}$    D. $f(x)$ 既是奇函数，又是周期函数',
        firstStepQuiz: {
          prompt: '求 $f(x) = \\cos x \\cdot \\sin 2x = 2\\sin x(1 - \\sin^2 x)$ 的最大值，换元 $t = \\sin x \\in [-1, 1]$ 求导得极值点是？',
          options: [
            '$g(t) = 2t - 2t^3$，$g\'(t) = 2 - 6t^2 = 0 \\Rightarrow t = \\frac{\\sqrt{3}}{3}$，最大值为 $\\frac{4\\sqrt{3}}{9} \\ne \\frac{\\sqrt{3}}{2}$，故 C 错误！',
            '最大值为 $1 \\times 1 = 1$'
          ],
          correctIndex: 0,
          explain: '先用二倍角化成单函数 $2t - 2t^3$ 求导，算出真实最大值是 $\\frac{4\\sqrt{3}}{9}$！而 A、B、D 代入诱导公式全部成立！'
        },
        steps: [
          'D：$f(-x) = \\cos(-x)\\sin(-2x) = -f(x)$（奇函数），且最小正周期为 $2\\pi$（D 对）。',
          'A：$f(2\\pi - x) = \\cos(2\\pi - x)\\sin(4\\pi - 2x) = -f(x)$，关于 $(\\pi, 0)$ 中心对称（A 对）。',
          'B：$f(\\pi - x) = (-\\cos x)(-\\sin 2x) = f(x)$，关于 $x = \\frac{\\pi}{2}$ 轴对称（B 对）。',
          'C：$f(x) = 2\\sin x\\cos^2 x = 2\\sin x(1 - \\sin^2 x)$，令 $t = \\sin x \\in [-1, 1]$，$g(t) = 2t - 2t^3$，$g\'(t) = 2 - 6t^2 = 0 \\Rightarrow t = \\frac{\\sqrt{3}}{3}$，故 $f_{\\max} = g(\\frac{\\sqrt{3}}{3}) = \\frac{4\\sqrt{3}}{9} \\ne \\frac{\\sqrt{3}}{2}$（C 错）。'
        ],
        trap: '注意 $f(\\pi - x) = (-\\cos x)(-\\sin 2x) = +f(x)$，负负得正所以关于 $x = \\frac{\\pi}{2}$ 轴对称！',
        answer: 'C'
      }
    ]
  }
]

export const TRIG_FLASHCARDS = [
  {
    id: 'fc-trig-1',
    topicId: 'trig',
    categoryId: 'trig-1',
    front: '看到 $\\tan\\alpha = \\pm 2$（或 $\\pm\\frac{1}{2}$）以及 $\\tan\\alpha = \\pm 3$（或 $\\pm\\frac{1}{3}$）',
    action: '瞬间调出五角星弦切配对表：$(|\\sin\\alpha|, |\\cos\\alpha|)$ 必分别为 $\\left(\\frac{2\\sqrt{5}}{5}, \\frac{\\sqrt{5}}{5}\\right)$ 与 $\\left(\\frac{3\\sqrt{10}}{10}, \\frac{\\sqrt{10}}{10}\\right)$，再按象限补正负号！',
    trap: '绝对值的大小与 $|\\tan\\alpha|$ 大小同向：$|\\tan\\alpha| = 2 > 1$ 时 $|\\sin\\alpha| > |\\cos\\alpha|$，别把 $\\frac{2\\sqrt{5}}{5}$ 和 $\\frac{\\sqrt{5}}{5}$ 给反了！'
  },
  {
    id: 'fc-trig-2',
    topicId: 'trig',
    categoryId: 'trig-1',
    front: '函数 $f(x) = a\\sin x + b\\cos x$ 在 $x = \\theta$ 处取得最大值 $\\sqrt{a^2 + b^2}$，求 $\\sin\\theta, \\cos\\theta$',
    action: '直接列 $a\\sin\\theta + b\\cos\\theta = \\sqrt{a^2 + b^2}$，秒得 $\\sin\\theta = \\frac{a}{\\sqrt{a^2 + b^2}}$，$\\cos\\theta = \\frac{b}{\\sqrt{a^2 + b^2}}$！',
    trap: '务必带上前系数 $a, b$ 自身的正负号！如 $\\sin x - 2\\cos x$ 取最大值时，$b = -2 < 0 \\Rightarrow \\cos\\theta = -\\frac{2\\sqrt{5}}{5}$ 为负！'
  },
  {
    id: 'fc-trig-3',
    topicId: 'trig',
    categoryId: 'trig-2',
    front: '同时出现 $\\sin(\\alpha \\pm \\beta)$ 与 $\\frac{\\tan\\alpha}{\\tan\\beta}$，或 $\\cos(\\alpha \\pm \\beta)$ 与 $\\tan\\alpha\\tan\\beta$',
    action: '把乘积打包当整体：正弦配切商设 $A = \\sin\\alpha\\cos\\beta, B = \\cos\\alpha\\sin\\beta$（$\\frac{\\tan\\alpha}{\\tan\\beta} = \\frac{A}{B}$）；余弦配切积设 $C = \\cos\\alpha\\cos\\beta, D = \\sin\\alpha\\sin\\beta$（$\\tan\\alpha\\tan\\beta = \\frac{D}{C}$）解二元一次方程组！',
    trap: '余弦和是减号 $\\cos(\\alpha + \\beta) = C - D$，余弦差才是加号 $\\cos(\\alpha - \\beta) = C + D$，正负号千万别弄反！'
  },
  {
    id: 'fc-trig-4',
    topicId: 'trig',
    categoryId: 'trig-3',
    front: '考场紧张吃不准 $\\sin\\left(\\frac{3\\pi}{2} - \\alpha\\right)$ 或 $\\cos\\left(\\alpha + \\frac{\\pi}{2}\\right)$ 等诱导公式的正负号',
    action: '启用“诱导公式和差替代法”：直接用两角和差公式展开！其中一项必乘 $0$ 消失，另一项乘 $\\pm 1$，两秒锁定结果且 $100\\%$ 零失误！',
    trap: '大角（如 $255^\\circ, -\\frac{19\\pi}{6}$）先加减 $360^\\circ k$（正切加减 $180^\\circ k$）化小后再展开；牢记 $\\tan 15^\\circ = 2 - \\sqrt{3}, \\tan 75^\\circ = 2 + \\sqrt{3}$。'
  },
  {
    id: 'fc-trig-5',
    topicId: 'trig',
    categoryId: 'trig-3',
    front: '已知复合角（如 $\\cos\\left(\\alpha - \\frac{\\pi}{3}\\right) = \\frac{1}{3}$）求另一复合角（如 $\\sin\\left(2\\alpha - \\frac{\\pi}{6}\\right)$）',
    action: '凑角法：严禁拆开 $\\alpha$！先把已知角翻倍得 $2\\alpha - \\frac{2\\pi}{3}$，再算目标角与它的和或差，必凑出 $\\frac{\\pi}{2}$ 或 $\\pi$！',
    trap: '把已知复合角强行展开成 $\\sin\\alpha, \\cos\\alpha$ 是此类题的头号死胡同！'
  },
  {
    id: 'fc-trig-6',
    topicId: 'trig',
    categoryId: 'trig-4',
    front: '已知 $\\tan\\alpha = k$，求二次整式 $a\\sin^2\\alpha + b\\sin\\alpha\\cos\\alpha + c\\cos^2\\alpha + d$',
    action: '“$1$ 的代换”：把常数 $d$ 乘上 $(\\sin^2\\alpha + \\cos^2\\alpha)$，并补上分母 $1 = \\sin^2\\alpha + \\cos^2\\alpha$，分子分母同除 $\\cos^2\\alpha$ 化切！',
    trap: '整式没有分母时绝不能白除 $\\cos^2\\alpha$ 而不补分母 $\\tan^2\\alpha + 1$！'
  },
  {
    id: 'fc-trig-7',
    topicId: 'trig',
    categoryId: 'trig-5',
    front: '看图求 $y = A\\sin(\\omega x + \\varphi)$（$A > 0, \\omega > 0$）的初相 $\\varphi$',
    action: '首选代波峰（$\\omega x_0 + \\varphi = \\frac{\\pi}{2} + 2k\\pi$）或波谷（$\\frac{3\\pi}{2} + 2k\\pi$）；若代零点，必须看走势：上升零点 $= 2k\\pi$，下降零点 $= \\pi + 2k\\pi$！',
    trap: '严禁对零点无脑列 $\\omega x_0 + \\varphi = k\\pi$！不分升降零点有 $50\\%$ 概率把图象颠倒！'
  },
  {
    id: 'fc-trig-8',
    topicId: 'trig',
    categoryId: 'trig-5',
    front: '看图求解析式未直接给周期 $T$，解出 $\\omega$ 含整数参数 $k$',
    action: '看图中已知区间包含了几个四分之一周期（如 $\\frac{3}{4}T < x_0 < T$），代入 $T = \\frac{2\\pi}{\\omega}$ 建立关于 $\\omega$ 的不等式，夹逼出唯一整数 $k$！',
    trap: '解答题只写“取 $k = 1$”不写周期不等式夹逼理由会被判跳步扣分！'
  },
  {
    id: 'fc-trig-9',
    topicId: 'trig',
    categoryId: 'trig-6',
    front: '函数 $y = \\sin(\\omega x + \\varphi)$ 左右平移 $h$ 个单位或横坐标变为原来的 $\\frac{1}{k}$ 倍',
    action: '一切平移与横向伸缩**只针对单独的字母 $x$**！平移换成 $\\omega(x \\pm h) + \\varphi$；横向伸缩换成 $(k\\omega)x + \\varphi$（$\\varphi$ 不变）！',
    trap: '先有 $\\omega$ 再平移 $h$ 时，相位实际加减的是 $\\omega h$ 而不是 $h$！'
  },
  {
    id: 'fc-trig-10',
    topicId: 'trig',
    categoryId: 'trig-6',
    front: '平移对比时遇到 $x$ 前带负号（如 $\\sin\\left(\\frac{5\\pi}{6} - x\\right)$）、外带负号或 $\\sin/\\cos$ 异名',
    action: '三招统一化为 $+A\\sin(+\\omega x + \\dots)$：① $-x$ 用 $\\sin u = \\sin(\\pi - u)$ 翻正；② 外负号用 $-\\sin u = \\sin(u + \\pi)$ 吞入；③ 余弦用 $\\cos u = \\sin\\left(u + \\frac{\\pi}{2}\\right)$ 化正弦！',
    trap: '$x$ 前是负号时直接对比常数项看左右平移必错无疑！且牢记：**至少左移量 $+$ 至少右移量 $= T$**！'
  },
  {
    id: 'fc-trig-11',
    topicId: 'trig',
    categoryId: 'trig-7',
    front: '看到 $\\sin x + \\cos x$、$\\sin x - \\cos x$、$\\sin 2x$、$\\cos\\left(\\frac{\\pi}{4} \\mp x\\right)$ 中的任意一个',
    action: '启动“三角恋”知一求二：$(\\sin x \\pm \\cos x)^2 = 1 \\pm \\sin 2x$，以及黄金平方和 $(\\sin x + \\cos x)^2 + (\\sin x - \\cos x)^2 = 2$！',
    trap: '开平方求 $\\sin x - \\cos x$ 时必须看角在 $\\frac{\\pi}{4}$ 哪一侧定正负号！'
  },
  {
    id: 'fc-trig-12',
    topicId: 'trig',
    categoryId: 'trig-7',
    front: '选填题遇到双角对称约束求值或求恒等关系（如 $\\tan\\alpha = \\frac{1 + \\sin\\beta}{\\cos\\beta}$）',
    action: '优先试猜满足约束条件的特殊角（如 $\\beta = 30^\\circ$ 或 $\\alpha = 30^\\circ, \\beta = -60^\\circ$）秒杀选项；解答题则用平方相加或半角升幂约分！',
    trap: '所猜特殊角必须同时满足题干给定的所有等式和角的范围！'
  },
  {
    id: 'fc-trig-13',
    topicId: 'trig',
    categoryId: 'trig-8',
    front: '求分式 $y = \\frac{a\\cos x + b}{c\\sin x + d}$ 的值域',
    action: '选填用**单位圆斜率法**（动点 $(\\sin x, \\cos x)$ 与定点连线相切）；解答题用**去分母辅助角有界法**（化为 $A\\sin x + B\\cos x = C$，列 $C^2 \\le A^2 + B^2$）！',
    trap: '用辅助角有界性时必须带绝对值 $|C| \\le \\sqrt{A^2 + B^2}$（即直接写 $C^2 \\le A^2 + B^2$），切忌不判断 $C$ 正负就无绝对值平方！'
  },
  {
    id: 'fc-trig-14',
    topicId: 'trig',
    categoryId: 'trig-8',
    front: '分式中混有 $\\sin^2\\frac{x}{2}, \\cos^2\\frac{x}{2}$ 与 $\\sin x, \\cos x$，或混有 $\\sin 2x, \\cos 2x$ 与 $\\sin^2 x, 1$',
    action: '三角次数透视：半角二次与单角一次同级（用 $\\sin^2\\frac{x}{2} = \\frac{1 - \\cos x}{2}$ 互化）；二倍角一次、单角二次与常数 $1$ 同属二次族（同除 $\\cos^2 x$ 化切）！',
    trap: '凡用 $t = \\tan x$ 或 $t = \\tan\\frac{x}{2}$ 换元求值域，最后必须补验正切不存在（$\\cos = 0$）时的点值！'
  },
  {
    id: 'fc-trig-15',
    topicId: 'trig',
    categoryId: 'trig-9',
    front: '求二次乘积 $f(x) = \\sin x\\sin\\left(x + \\frac{\\pi}{3}\\right)$ 或平方和差的值域',
    action: '先和差展开 $\\to$ 再用降幂公式（$\\sin^2 x = \\frac{1 - \\cos 2x}{2}, \\sin x\\cos x = \\frac{1}{2}\\sin 2x$）升为 $2x$ 的一次式 $\\to$ 套辅助角公式！',
    trap: '降幂产生的常数项（如 $+\\frac{1}{4}$）千万别漏加！'
  },
  {
    id: 'fc-trig-16',
    topicId: 'trig',
    categoryId: 'trig-9',
    front: '求非齐次函数最值：① $\\cos 2x + k\\sin x$；② $\\sqrt{2}\\sin\\left(x + \\frac{\\pi}{4}\\right) + \\sin 2x$；③ $a\\sin x + b\\sin 2x$',
    action: '① 令 $t = \\sin x \\in [-1, 1]$ 化二次；② 令 $t = \\sin x + \\cos x \\in [-\\sqrt{2}, \\sqrt{2}]$（$\\sin 2x = t^2 - 1$）化二次；③ 直接对 $x$ 求导化 $\\cos x$ 二次因式分解！',
    trap: '混淆 $t = \\sin x \\in [-1, 1]$ 与 $t = \\sin x + \\cos x \\in [-\\sqrt{2}, \\sqrt{2}]$ 的新元定义域是头号丢分重灾区！'
  },
  {
    id: 'fc-trig-17',
    topicId: 'trig',
    categoryId: 'trig-10',
    front: '已知 $f(x) = \\sin(\\omega x + \\varphi)$（$\\omega > 0$）在 $[0, a]$ 或 $(0, a)$ 上的性质求 $\\omega$ 范围',
    action: '“左定右动”三步法：换元 $t \\in [\\varphi, \\omega a + \\varphi]$ $\\to$ 画 $y = \\sin t$ 钉死左端点 $\\varphi$ $\\to$ 向右拉右端点卡住前后两个临界值并**单独代入检验等号**！',
    trap: '别看原区间是开就无脑写 $<$、是闭就无脑写 $\\le$！必须把临界值代回区间看条件是否依然满足！'
  },
  {
    id: 'fc-trig-18',
    topicId: 'trig',
    categoryId: 'trig-10',
    front: '遇到异角乘积 $2\\sin A\\sin B$ 或同名差 $\\cos u - \\cos v$ 而记不住积化和差/和差化积公式',
    action: '考场 $3$ 秒现推：乘积直接用 $2\\sin x\\sin y = \\cos(x - y) - \\cos(x + y)$；同名加减找**中点角 $M = \\frac{u + v}{2}$ 与半差角 $\\Delta = \\frac{u - v}{2}$** 拆成 $(M \\pm \\Delta)$ 展开抵消！',
    trap: '$2\\sin x\\sin y$ 等于 $\\cos(x - y)$ **减** $\\cos(x + y)$，差角余弦在前、和角余弦在后！'
  },
  {
    id: 'fc-trig-19',
    topicId: 'trig',
    categoryId: 'trig-11',
    front: '三角曲线相邻三个峰谷点或相邻三个交点构成等腰**直角 / 钝角**三角形，怎么 3 秒列关于 $\\omega$ 的方程？',
    action: '底边长恰为一个周期 $\\frac{2\\pi}{\\omega}$（半底为 $\\frac{\\pi}{\\omega}$），纵坐标落差为 $h$：直角 $\\iff h = \\frac{\\pi}{\\omega}$；钝角 $\\iff h < \\frac{\\pi}{\\omega}$（矮胖为钝）！',
    trap: '高 $h$ 是最高点与最低点纵坐标之差（如 $\\frac{\\sqrt{3}}{2}-(-\\frac{\\sqrt{3}}{2})=\\sqrt{3}$），别忘了乘 $2$！'
  },
  {
    id: 'fc-trig-20',
    topicId: 'trig',
    categoryId: 'trig-11',
    front: '遇到 $f(x)=\\frac{a}{|\\sin x|}+\\frac{b}{|\\cos x|}$（$a,b>0$），为什么不能直接用均值不等式？真实最小值是多少？',
    action: '均值不等式取等条件冲突！求导得 $\\tan x = \\sqrt[3]{\\frac{a}{b}}$，直接背通式：最小值 $= \\left(a^{2/3}+b^{2/3}\\right)^{3/2}$（如 $a=1,b=8 \\Rightarrow 5\\sqrt{5}$）！',
    trap: '当 $a\\neq b$ 时图象**不再关于 $x=\\frac{\\pi}{4}$ 对称**，但仍关于 $x=\\frac{\\pi}{2}$ 和 $x=\\pi$ 轴对称！'
  },
  {
    id: 'fc-trig-21',
    topicId: 'trig',
    categoryId: 'trig-12',
    front: '【千题册】扇形周长 $C$ 一定时，圆心角 $\\alpha$ 取多少弧度面积最大？周长公式最易漏什么？',
    action: '当 **$l = 2r$（即 $\\alpha = 2$ 弧度）** 时面积最大为 $\\frac{C^2}{16}$！周长 $C = 2r + l = (2 + |\\alpha|)r$，**绝不能漏 $2r$**！',
    trap: '已知两扇形半径相等、面积比 $2:1$ 时，周长比是 $(2+\\alpha_1):(2+\\alpha_2)$ 而不是 $\\alpha_1:\\alpha_2$！'
  },
  {
    id: 'fc-trig-22',
    topicId: 'trig',
    categoryId: 'trig-12',
    front: '【千题册】如何 3 秒检验杂糅三角函数（如 $\\cos x\\sin 2x$）关于 $x = \\frac{\\pi}{2}$ 轴对称或 $(\\pi, 0)$ 中心对称？',
    action: '直接代诱导公式验算：**轴对称验 $f(\\pi - x) = f(x)$**；**中心对称验 $f(2\\pi - x) = -f(x)$**！',
    trap: '求 $\\cos x\\sin 2x = 2\\sin x(1-\\sin^2 x)$ 最值时，换元 $t = \\sin x \\in [-1, 1]$ 求导得最大值 $\\frac{4\\sqrt{3}}{9}$！'
  }
]

export const TRIG_CHECKLIST = [
  {
    id: 'chk-trig-1',
    topicId: 'trig',
    name: '1. 特殊弦切配对表与直角三角形秒杀法',
    defaultStatus: 'todo',
    note: '背熟 $\\tan = \\pm 2 \\leftrightarrow \\left(\\frac{2\\sqrt{5}}{5}, \\frac{\\sqrt{5}}{5}\\right)$、$\\tan = \\pm 3 \\leftrightarrow \\left(\\frac{3\\sqrt{10}}{10}, \\frac{\\sqrt{10}}{10}\\right)$ 与四大勾股数；解答题必写 $\\sin^2\\alpha + \\cos^2\\alpha = 1$ 及象限符号。'
  },
  {
    id: 'chk-trig-2',
    topicId: 'trig',
    name: '2. 两角和差“积整体 $(A, B)$”与弦切乘除互求',
    defaultStatus: 'todo',
    note: '将 $\\sin\\alpha\\cos\\beta, \\cos\\alpha\\sin\\beta$（配切商）或 $\\cos\\alpha\\cos\\beta, \\sin\\alpha\\sin\\beta$（配切积）打包解二元一次方程组，绝不拆求单角。'
  },
  {
    id: 'chk-trig-3',
    topicId: 'trig',
    name: '3. 诱导公式和差替代法与整体凑角变换',
    defaultStatus: 'todo',
    note: '吃不准诱导符号时直接用两角和差展开验证；给角求角坚持拿目标角与已知角（或其 $2$ 倍角）作和差凑 $\\frac{\\pi}{2}, \\pi$。'
  },
  {
    id: 'chk-trig-4',
    topicId: 'trig',
    name: '4. 弦切齐次式化切与二次整式“$1$ 的代换”',
    defaultStatus: 'todo',
    note: '一次齐次分式同除 $\\cos\\alpha$；二次整式或含常数项必先补分母 $1 = \\sin^2\\alpha + \\cos^2\\alpha$ 再同除 $\\cos^2\\alpha$。'
  },
  {
    id: 'chk-trig-5',
    topicId: 'trig',
    name: '5. 看图求解析式：升降零点定 $\\varphi$ 与隐含周期卡 $k$',
    defaultStatus: 'blindspot',
    note: '求 $\\varphi$ 优先代最值点；代零点必须严分“上升零点 $2k\\pi$”与“下降零点 $\\pi + 2k\\pi$”；未给周期时必列波形占 $T$ 比例不等式卡唯一整数 $k$。'
  },
  {
    id: 'chk-trig-6',
    topicId: 'trig',
    name: '6. 伸缩平移铁律、异名负角三招统一与双向平移和为 $T$',
    defaultStatus: 'blindspot',
    note: '平移伸缩只换单独的 $x$；遇到 $\\sin(\\varphi - \\omega x)$ 必先用 $\\sin u = \\sin(\\pi - u)$ 翻正 $+\\omega x$ 再读平移；牢记至少左移量 $+$ 至少右移量 $= T$。'
  },
  {
    id: 'chk-trig-7',
    topicId: 'trig',
    name: '7. $\\sin x \\pm \\cos x$ 与 $\\sin 2x$ 三角恋及选填猜角',
    defaultStatus: 'todo',
    note: '熟用 $(\\sin x \\pm \\cos x)^2 = 1 \\pm \\sin 2x$ 与平方和等于 $2$；开方盯紧 $\\frac{\\pi}{4}$ 分界定正负；选填双角恒等优先试猜特殊角秒杀。'
  },
  {
    id: 'chk-trig-8',
    topicId: 'trig',
    name: '8. 分式值域五大通法（斜率法 / 去分母辅助角 / 次数透视）',
    defaultStatus: 'blindspot',
    note: '选填用单位圆斜率相切秒杀；解答题去分母用 $C^2 \\le A^2 + B^2$；用 $t = \\tan x$ 或 $\\tan\\frac{x}{2}$ 换元必补验 $\\cos = 0$ 处的端点值。'
  },
  {
    id: 'chk-trig-9',
    topicId: 'trig',
    name: '9. 齐次降幂辅助角与非齐次最值（换元 / 三角求导）',
    defaultStatus: 'todo',
    note: '二次乘积先展开再降幂升 $2x$；非齐次严分 $t = \\sin x \\in [-1, 1]$、$t = \\sin x + \\cos x \\in [-\\sqrt{2}, \\sqrt{2}]$ 与 $a\\sin x + b\\sin 2x$ 直接求导法。'
  },
  {
    id: 'chk-trig-10',
    topicId: 'trig',
    name: '10. “左定右动”卡 $\\omega$ 临界等号与积化和差考场现推',
    defaultStatus: 'blindspot',
    note: '换元 $t \\in [\\varphi, \\omega a + \\varphi]$ 锁左拉右，临界值必须单独代回检验开闭等号；熟记 $2\\sin x\\sin y = \\cos(x - y) - \\cos(x + y)$ 与中点角展开消元。'
  },
  {
    id: 'chk-trig-11',
    topicId: 'trig',
    name: '11. 【实测补漏】三角图像几何构型（直角/钝角三角形）与倒数绝对值三角',
    defaultStatus: 'blindspot',
    note: '已融入实测卷 3 题：相邻峰谷/交点构型秒列高与半底比值，以及 $\\frac{a}{|\\sin x|}+\\frac{b}{|\\cos x|}$ 最小值 $(a^{2/3}+b^{2/3})^{3/2}$ 与多根对称求和。'
  },
  {
    id: 'chk-trig-12',
    topicId: 'trig',
    name: '12. 【千题册补全】扇形与弧度制 & 三角杂糅函数对称性判定',
    defaultStatus: 'blindspot',
    note: '已融入千题册 3 题：扇形定周长最大面积 $\\alpha=2$、周长别漏 $2r$，以及 $f(\\pi-x)=f(x)$ 与 $f(2\\pi-x)=-f(x)$ 对称验算。'
  }
]
