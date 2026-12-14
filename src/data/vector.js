// 平面向量模块完整数据集
// 融合《2027高考数学高分必刷千题册·经典重点册（中）》平面向量全16大题型（79道母题精华）
// 覆盖：线性运算与三点共线、坐标平行垂直与钝锐角防坑、平方求模与隐含垂直、点乘几何意义与投影向量、
//       建系思想与圆轨最值、极化恒等式、向量几何意义与正弦定理、三向量和为零、拆分好算向量、等和线与四心

export const VECTOR_CATEGORIES = [
  {
    id: 'vec-1',
    topicId: 'vector',
    title: '1. 线性运算、基底表示与三点共线（无系）',
    triggerRule: '图形中出现中点、三等分点、矩形/平行四边形对角线，或出现 $\\vec{OP} = \\lambda\\vec{OA} + \\mu\\vec{OB}$ 与三点共线判定。',
    coreMethod:
      '① **定比分点交叉权重法**：若 $D$ 在线段 $BC$ 上且 $\\vec{BD} = k\\vec{DC}$，则 $\\vec{AD} = \\frac{1}{k+1}\\vec{AB} + \\frac{k}{k+1}\\vec{AC}$（**离谁近，谁的系数就大**）。\n' +
      '② **三点共线铁律**：起点统一时，$P, A, B$ 三点共线 $\\iff \\vec{OP} = \\lambda\\vec{OA} + \\mu\\vec{OB}$ 且 **$\\lambda + \\mu = 1$**；无系两向量平行 $\\vec{c} \\parallel \\vec{d} \\iff \\vec{c} = \\lambda\\vec{d}$，对比不共线基底系数相等列方程。\n' +
      '③ **中线基底秒杀**：$AD$ 为 $\\triangle ABC$ 的 $BC$ 边中线，则 $\\vec{AD} = \\frac{1}{2}(\\vec{AB} + \\vec{AC})$，且 **$\\vec{AD}\\cdot\\vec{BC} = \\frac{1}{2}(|\\vec{AC}|^2 - |\\vec{AB}|^2)$**（平方差秒出）。',
    redLines: [
      '用 $\\lambda + \\mu = 1$ 判三点共线前，**起点必须统一**！若起点不同，先用减法拆回同一起点。',
      '算 $\\vec{AD}\\cdot\\vec{BC} = \\frac{1}{2}(|\\vec{AC}|^2 - |\\vec{AB}|^2)$ 时，注意 $\\vec{BC} = \\vec{AC} - \\vec{AB}$ 是**终点减起点**，正负号别写反！',
      '已知 $\\vec{BD} = 2\\vec{DA}$ 求 $\\vec{CB}$ 时，优先统一以 $C$ 为起点拆成 $\\vec{CD} - \\vec{CB} = 2(\\vec{CA} - \\vec{CD})$，一步移项绝不出错。'
    ],
    questions: [
      {
        id: 'q-vec-1-1',
        source: '2022新高考1卷 · 线性运算母题',
        stem: '在 $\\triangle ABC$ 中，点 $D$ 在边 $AB$ 上，$BD = 2DA$，记 $\\vec{CA} = \\vec{m}$，$\\vec{CD} = \\vec{n}$，则 $\\vec{CB} = $（ ）\nA. $3\\vec{m} - 2\\vec{n}$    B. $-2\\vec{m} + 3\\vec{n}$    C. $3\\vec{m} + 2\\vec{n}$    D. $2\\vec{m} + 3\\vec{n}$',
        firstStepQuiz: {
          prompt: '已知 $BD = 2DA$ 且所有已知/所求向量都以 $C$ 为起点，最稳的第一步动作是？',
          options: [
            '把 $\\vec{BD} = 2\\vec{DA}$ 全部改写成以 $C$ 为起点的减法：$\\vec{CD} - \\vec{CB} = 2(\\vec{CA} - \\vec{CD})$',
            '先在图上猜 $\\vec{CB}$ 的方向再凑系数'
          ],
          correctIndex: 0,
          explain: '统一用目标起点 $C$ 改写 $\\vec{BD} = \\vec{CD} - \\vec{CB}$、$\\vec{DA} = \\vec{CA} - \\vec{CD}$，移项一步到位，零失误！'
        },
        steps: [
          '由点 $D$ 在边 $AB$ 上且 $BD = 2DA$，得向量等式 $\\vec{BD} = 2\\vec{DA}$。',
          '统一改写为以 $C$ 为起点：$\\vec{CD} - \\vec{CB} = 2(\\vec{CA} - \\vec{CD})$。',
          '移项整理：$\\vec{CB} = 3\\vec{CD} - 2\\vec{CA} = -2\\vec{m} + 3\\vec{n}$，选 B。'
        ],
        trap: '千万别把 $\\vec{BD} = 2\\vec{DA}$ 写成 $\\vec{BD} = 2\\vec{AD}$！方向必须同向（$B \\to D \\to A$）。',
        answer: 'B（$-2\\vec{m} + 3\\vec{n}$）'
      },
      {
        id: 'q-vec-1-2',
        source: '千题册中册 题003 · 矩形对角线基底',
        stem: '矩形 $ABCD$ 的对角线相交于点 $O$，$E$ 为 $AO$ 的中点，若 $\\vec{DE} = \\lambda\\vec{AB} + \\mu\\vec{AD}$（$\\lambda, \\mu \\in \\mathbb{R}$），则 $\\lambda + \\mu = $（ ）\nA. $-\\frac{1}{2}$    B. $\\frac{1}{2}$    C. $1$    D. $-1$',
        firstStepQuiz: {
          prompt: '要把 $\\vec{DE}$ 用基底 $\\vec{AB}, \\vec{AD}$ 表示，怎么走回路最快？',
          options: [
            '沿 $D \\to A \\to E$ 走：$\\vec{DE} = \\vec{DA} + \\vec{AE} = -\\vec{AD} + \\frac{1}{4}\\vec{AC}$',
            '先设矩形边长为 $a, b$ 建系再求坐标'
          ],
          correctIndex: 0,
          explain: '$O$ 是 $AC$ 中点，$E$ 是 $AO$ 中点，故 $\\vec{AE} = \\frac{1}{4}\\vec{AC} = \\frac{1}{4}(\\vec{AB} + \\vec{AD})$，三秒出答案！'
        },
        steps: [
          '由 $O$ 为 $AC$ 中点、$E$ 为 $AO$ 中点，得 $\\vec{AE} = \\frac{1}{4}\\vec{AC} = \\frac{1}{4}(\\vec{AB} + \\vec{AD})$。',
          '走回路：$\\vec{DE} = \\vec{DA} + \\vec{AE} = -\\vec{AD} + \\frac{1}{4}\\vec{AB} + \\frac{1}{4}\\vec{AD} = \\frac{1}{4}\\vec{AB} - \\frac{3}{4}\\vec{AD}$。',
          '得 $\\lambda = \\frac{1}{4}, \\mu = -\\frac{3}{4}$，故 $\\lambda + \\mu = -\\frac{1}{2}$，选 A。'
        ],
        trap: '$\\vec{DA} = -\\vec{AD}$ 的负号最容易丢，写完后用特值法（设 $A(0,0), B(4,0), D(0,4)$）心算 3 秒即可复核。',
        answer: 'A（$-\\frac{1}{2}$）'
      },
      {
        id: 'q-vec-1-3',
        source: '千题册中册 题007 · 无系三点共线',
        stem: '已知向量 $\\vec{i}$ 与 $\\vec{j}$ 不共线，且 $\\vec{AB} = \\vec{i} + m\\vec{j}$，$\\vec{AD} = n\\vec{i} + \\vec{j}$，若 $A, B, D$ 三点共线，则实数 $m, n$ 应满足的条件是（ ）\nA. $m + n = 1$    B. $m + n = -1$    C. $mn = 1$    D. $mn = -1$',
        firstStepQuiz: {
          prompt: '$A, B, D$ 三点共线翻译成向量语言是什么？',
          options: [
            '$\\vec{AB} \\parallel \\vec{AD} \\iff \\vec{AB} = \\lambda\\vec{AD}$，即对应基底系数成比例 $\\frac{1}{n} = \\frac{m}{1}$',
            '直接套用 $m + n = 1$'
          ],
          correctIndex: 0,
          explain: '注意这里是 $\\vec{AB}$ 和 $\\vec{AD}$ 用基底 $\\vec{i}, \\vec{j}$ 表示，共线条件是对应系数成比例（交叉相乘相等），不是系数和为 $1$！'
        },
        steps: [
          '$A, B, D$ 三点共线 $\\iff$ 存在实数 $\\lambda$ 使 $\\vec{AB} = \\lambda\\vec{AD}$。',
          '代入得 $\\vec{i} + m\\vec{j} = \\lambda n\\vec{i} + \\lambda\\vec{j}$。',
          '由 $\\vec{i}, \\vec{j}$ 不共线得 $\\begin{cases} \\lambda n = 1 \\\\ \\lambda = m \\end{cases} \\Rightarrow mn = 1$，选 C。'
        ],
        trap: '别把“三点共线系数和为 $1$”与“两向量共线系数成比例”混用！后者是 $\\vec{AB} \\parallel \\vec{AD}$。',
        answer: 'C（$mn = 1$）'
      },
      {
        id: 'q-vec-1-4',
        source: '2025汕头二模 · 中线基底数量积秒杀',
        stem: '在 $\\triangle ABC$ 中，$AD$ 为 $BC$ 边上的中线，$AB = 3$，$AC = 2$，则 $\\vec{AD} \\cdot \\vec{BC}$ 的值为（ ）\nA. $\\frac{1}{2}$    B. $-\\frac{1}{2}$    C. $\\frac{5}{2}$    D. $-\\frac{5}{2}$',
        firstStepQuiz: {
          prompt: '不知道 $\\angle A$ 怎么算 $\\vec{AD} \\cdot \\vec{BC}$？',
          options: [
            '选 $\\vec{AB}, \\vec{AC}$ 为基底：$\\vec{AD} = \\frac{1}{2}(\\vec{AB}+\\vec{AC})$，$\\vec{BC} = \\vec{AC}-\\vec{AB}$，相乘直接凑出平方差',
            '用余弦定理先设 $BC = x$ 表示出 $\\cos A$'
          ],
          correctIndex: 0,
          explain: '$\\frac{1}{2}(\\vec{AC}+\\vec{AB})\\cdot(\\vec{AC}-\\vec{AB}) = \\frac{1}{2}(|\\vec{AC}|^2 - |\\vec{AB}|^2)$，交叉项完全抵消，根本不需要 $\\angle A$！'
        },
        steps: [
          '用基底表示：$\\vec{AD} = \\frac{1}{2}(\\vec{AB} + \\vec{AC})$，$\\vec{BC} = \\vec{AC} - \\vec{AB}$。',
          '作点乘：$\\vec{AD} \\cdot \\vec{BC} = \\frac{1}{2}(\\vec{AC} + \\vec{AB}) \\cdot (\\vec{AC} - \\vec{AB}) = \\frac{1}{2}(|\\vec{AC}|^2 - |\\vec{AB}|^2)$。',
          '代入 $AB = 3, AC = 2$：$\\frac{1}{2}(2^2 - 3^2) = -\\frac{5}{2}$，选 D。'
        ],
        trap: 'C 选项 $\\frac{5}{2}$ 是把 $\\vec{BC}$ 误写成 $\\vec{AB} - \\vec{AC}$ 的头号陷阱！牢记 $\\vec{BC} = \\vec{AC} - \\vec{AB}$。',
        answer: 'D（$-\\frac{5}{2}$）'
      }
    ]
  },
  {
    id: 'vec-2',
    topicId: 'vector',
    title: '2. 坐标法：平行垂直、模长与夹角锐钝角防坑',
    triggerRule: '题干直接给出向量坐标 $(x, y)$，求平行/垂直参数、模长、夹角余弦，或“夹角为锐角/钝角求参数范围”。',
    coreMethod:
      '① **坐标公式口诀**：$\\vec{a} \\perp \\vec{b} \\iff x_1 x_2 + y_1 y_2 = 0$（**对应相乘再相加**）；$\\vec{a} \\parallel \\vec{b} \\iff x_1 y_2 - x_2 y_1 = 0$（**交叉相乘再相减**）。\n' +
      '② **锐角/钝角必排共线**：\n' +
      '   - 夹角为**锐角** $\\iff \\vec{a}\\cdot\\vec{b} > 0$ **且**排除**同向共线**；\n' +
      '   - 夹角为**钝角** $\\iff \\vec{a}\\cdot\\vec{b} < 0$ **且**排除**反向共线**！\n' +
      '③ **等夹角巧解**：若 $\\langle\\vec{a}, \\vec{c}\\rangle = \\langle\\vec{b}, \\vec{c}\\rangle$，直接列 $\\frac{\\vec{a}\\cdot\\vec{c}}{|\\vec{a}|} = \\frac{\\vec{b}\\cdot\\vec{c}}{|\\vec{b}|}$（两边约掉 $|\\vec{c}|$，免开根号！）。',
    redLines: [
      '求夹角为锐角/钝角参数范围，**90% 的失分都是忘了挖掉共线点**！算完 $\\vec{a}\\cdot\\vec{b} > 0$ 或 $< 0$ 后必须解一次 $x_1 y_2 = x_2 y_1$！',
      '已知 $\\vec{a} = (1, 1), \\vec{b} = (1, -1)$ 这种天然垂直且等长的向量，直接展开 $(\\vec{a}+\\lambda\\vec{b})\\cdot(\\vec{a}+\\mu\\vec{b}) = 2 + 2\\lambda\\mu = 0$，比先算坐标更快！',
      '求 $\\cos\\langle\\vec{a}, \\vec{c}\\rangle = \\cos\\langle\\vec{b}, \\vec{c}\\rangle$ 时，直接约掉公共分母 $|\\vec{c}|$，避免写复杂的根号方程！'
    ],
    questions: [
      {
        id: 'q-vec-2-1',
        source: '2023新高考1卷 · 坐标垂直参数',
        stem: '已知向量 $\\vec{a} = (1, 1)$，$\\vec{b} = (1, -1)$，若 $(\\vec{a} + \\lambda\\vec{b}) \\perp (\\vec{a} + \\mu\\vec{b})$，则（ ）\nA. $\\lambda + \\mu = 1$    B. $\\lambda + \\mu = -1$    C. $\\lambda\\mu = 1$    D. $\\lambda\\mu = -1$',
        firstStepQuiz: {
          prompt: '看到 $\\vec{a}=(1,1)$ 和 $\\vec{b}=(1,-1)$，最快一眼看出什么隐含性质？',
          options: [
            '$\\vec{a} \\perp \\vec{b}$ 且 $|\\vec{a}|^2 = |\\vec{b}|^2 = 2$，直接点乘展开秒得 $2 + 2\\lambda\\mu = 0$',
            '先硬算出两个新向量坐标再展开四个括号'
          ],
          correctIndex: 0,
          explain: '发现 $\\vec{a}\\cdot\\vec{b} = 0$ 且 $|\\vec{a}|^2 = |\\vec{b}|^2 = 2$ 后，展开只需一步：$2 + 2\\lambda\\mu = 0 \\Rightarrow \\lambda\\mu = -1$！'
        },
        steps: [
          '由坐标得 $\\vec{a} + \\lambda\\vec{b} = (1 + \\lambda, 1 - \\lambda)$，$\\vec{a} + \\mu\\vec{b} = (1 + \\mu, 1 - \\mu)$。',
          '垂直即点乘为 $0$：$(1 + \\lambda)(1 + \\mu) + (1 - \\lambda)(1 - \\mu) = 0$。',
          '展开合并：$2 + 2\\lambda\\mu = 0 \\Rightarrow \\lambda\\mu = -1$，选 D。'
        ],
        trap: '注意也可以直接由 $\\vec{a}\\cdot\\vec{b}=0, |\\vec{a}|^2=|\\vec{b}|^2=2$ 展开得 $|\\vec{a}|^2 + \\lambda\\mu|\\vec{b}|^2 = 0 \\Rightarrow \\lambda\\mu = -1$。',
        answer: 'D（$\\lambda\\mu = -1$）'
      },
      {
        id: 'q-vec-2-2',
        source: '千题册中册 题028 · 钝角范围必挖共线点',
        stem: '已知 $\\vec{a} = (-2, -1)$，$\\vec{b} = (\\lambda, 1)$，若 $\\vec{a}$ 与 $\\vec{b}$ 的夹角为钝角，则 $\\lambda$ 的取值范围是（ ）\nA. $(-\\frac{1}{2}, 2) \\cup (2, +\\infty)$    B. $(2, +\\infty)$    C. $(-\\frac{1}{2}, +\\infty)$    D. $(-\\infty, -\\frac{1}{2})$',
        firstStepQuiz: {
          prompt: '算完 $\\vec{a}\\cdot\\vec{b} = -2\\lambda - 1 < 0 \\Rightarrow \\lambda > -\\frac{1}{2}$ 后，能直接选 C 吗？',
          options: [
            '绝对不能！必须解反向共线 $-2 \\times 1 = -1 \\times \\lambda \\Rightarrow \\lambda = 2$ 并挖掉它',
            '可以，因为点乘小于 $0$ 就是钝角'
          ],
          correctIndex: 0,
          explain: '当 $\\lambda = 2$ 时，$\\vec{b} = (2, 1) = -\\vec{a}$，两向量夹角是 $180^\\circ$（平角），不是钝角！'
        },
        steps: [
          '夹角为钝角首先满足 $\\vec{a}\\cdot\\vec{b} < 0$：$-2\\lambda - 1 < 0 \\Rightarrow \\lambda > -\\frac{1}{2}$。',
          '排除反向共线：令 $-2 \\times 1 - (-1) \\times \\lambda = 0 \\Rightarrow \\lambda = 2$（此时 $\\vec{b} = -\\vec{a}$，夹角为 $\\pi$）。',
          '挖掉 $\\lambda = 2$，得 $\\lambda \\in (-\\frac{1}{2}, 2) \\cup (2, +\\infty)$，选 A。'
        ],
        trap: 'C 选项就是专门收割“忘排共线”的考生！见到“锐角/钝角”四字，条件反射立刻加一句“排共线”！',
        answer: 'A（$(-\\frac{1}{2}, 2) \\cup (2, +\\infty)$）'
      },
      {
        id: 'q-vec-2-3',
        source: '2022新高考2卷 · 等夹角约分秒杀',
        stem: '已知向量 $\\vec{a} = (3, 4)$，$\\vec{b} = (1, 0)$，$\\vec{c} = \\vec{a} + t\\vec{b}$，若 $\\langle\\vec{a}, \\vec{c}\\rangle = \\langle\\vec{b}, \\vec{c}\\rangle$，则 $t = $（ ）\nA. $-6$    B. $-5$    C. $5$    D. $6$',
        firstStepQuiz: {
          prompt: '利用 $\\cos\\langle\\vec{a}, \\vec{c}\\rangle = \\cos\\langle\\vec{b}, \\vec{c}\\rangle$ 列式时，哪一步能帮你省掉所有根号运算？',
          options: [
            '两边分母都有 $|\\vec{c}|$ 直接约掉，只算 $\\frac{\\vec{a}\\cdot\\vec{c}}{|\\vec{a}|} = \\frac{\\vec{b}\\cdot\\vec{c}}{|\\vec{b}|}$',
            '把 $|\\vec{c}| = \\sqrt{(3+t)^2 + 16}$ 带进去两边平方'
          ],
          correctIndex: 0,
          explain: '约掉 $|\\vec{c}|$ 后直接变成一元一次方程，10 秒口算完！'
        },
        steps: [
          '写出坐标：$\\vec{c} = (3 + t, 4)$，且 $|\\vec{a}| = 5$，$|\\vec{b}| = 1$。',
          '由夹角相等得 $\\frac{\\vec{a}\\cdot\\vec{c}}{|\\vec{a}|} = \\frac{\\vec{b}\\cdot\\vec{c}}{|\\vec{b}|}$，即 $\\frac{3(3+t) + 16}{5} = \\frac{3 + t}{1}$。',
          '化简：$25 + 3t = 15 + 5t \\Rightarrow 2t = 10 \\Rightarrow t = 5$，选 C。'
        ],
        trap: '几何直觉校验：$\\vec{c} = \\vec{a} + t\\vec{b}$ 平分 $\\vec{a}, \\vec{b}$ 夹角 $\\iff$ 菱形对角线 $\\Rightarrow |t\\vec{b}| = |\\vec{a}| = 5$ 且 $t > 0$，一秒看出 $t = 5$！',
        answer: 'C（$5$）'
      },
      {
        id: 'q-vec-2-4',
        source: '千题册中册 题023 · 坐标模长混合平方',
        stem: '已知向量 $\\vec{a} = (2, 1)$，$\\vec{a} \\cdot \\vec{b} = 10$，$|\\vec{a} + \\vec{b}| = 5\\sqrt{2}$，则 $|\\vec{b}| = $（ ）\nA. $\\sqrt{5}$    B. $\\sqrt{10}$    C. $5$    D. $25$',
        firstStepQuiz: {
          prompt: '题目没给 $\\vec{b}$ 的坐标，需要设 $\\vec{b} = (x, y)$ 吗？',
          options: [
            '不需要！直接算 $|\\vec{a}|^2 = 5$，再把 $|\\vec{a} + \\vec{b}| = 5\\sqrt{2}$ 两边平方立出 $|\\vec{b}|^2$',
            '必须设 $\\vec{b} = (x, y)$ 解二元二次方程组'
          ],
          correctIndex: 0,
          explain: '千万别盲目设坐标！已知 $|\\vec{a}|, \\vec{a}\\cdot\\vec{b}, |\\vec{a}+\\vec{b}|$，平方展开一步出 $|\\vec{b}|^2 = 25$。'
        },
        steps: [
          '由 $\\vec{a} = (2, 1)$ 得 $|\\vec{a}|^2 = 2^2 + 1^2 = 5$。',
          '两边平方：$|\\vec{a} + \\vec{b}|^2 = |\\vec{a}|^2 + 2\\vec{a}\\cdot\\vec{b} + |\\vec{b}|^2 = 50$。',
          '代入已知：$5 + 2 \\times 10 + |\\vec{b}|^2 = 50 \\Rightarrow |\\vec{b}|^2 = 25 \\Rightarrow |\\vec{b}| = 5$，选 C。'
        ],
        trap: '别忘最后开根号！D 选项 $25$ 是 $|\\vec{b}|^2$ 的干扰项。',
        answer: 'C（$5$）'
      }
    ]
  },
  {
    id: 'vec-3',
    topicId: 'vector',
    title: '3. 平方处理线性组合模长 & 隐含垂直给法',
    triggerRule: '出现 $|\\vec{a} \\pm \\lambda\\vec{b}|$ 的等式或模长最值，或出现 $|\\vec{a}+\\vec{b}| = |\\vec{a}-\\vec{b}|$、$|\\vec{a}+\\vec{b}|^2 = |\\vec{a}|^2 + |\\vec{b}|^2$。',
    coreMethod:
      '① **遇模必平方**：看到 $|\\vec{a} + k\\vec{b}|$ 立刻平方展开为 $|\\vec{a}|^2 + 2k\\vec{a}\\cdot\\vec{b} + k^2|\\vec{b}|^2$；若有两条模长方程，**联立消去交叉项 $\\vec{a}\\cdot\\vec{b}$**（2023新高考2卷核心套路）。\n' +
      '② **四大隐含垂直翻译**：\n' +
      '   - $|\\vec{a}+\\vec{b}| = |\\vec{a}-\\vec{b}| \\iff \\vec{a} \\perp \\vec{b}$（矩形对角线相等）；\n' +
      '   - $|\\vec{a}+\\vec{b}|^2 = |\\vec{a}|^2 + |\\vec{b}|^2 \\iff \\vec{a} \\perp \\vec{b}$（勾股定理）；\n' +
      '   - $(\\vec{a}+\\vec{b}) \\perp (\\vec{a}-\\vec{b}) \\iff |\\vec{a}| = |\\vec{b}|$（菱形对角线垂直）；\n' +
      '   - $|\\vec{a}-\\lambda\\vec{e}| = r$ 对某 $\\lambda$ 成立时，平方整理成关于 $\\lambda$ 的**二次函数**求 $|\\vec{a}|$ 最值！',
    redLines: [
      '不要见到 $|\\vec{a}+\\vec{b}| = |2\\vec{a}-\\vec{b}|$ 就卡在“未知数太多”，平方后把 $2\\vec{a}\\cdot\\vec{b}$ 当整体代回另一式，未知数会自动抵消！',
      '求夹角时注意 $\\theta \\in [0, \\pi]$，算出 $\\cos\\theta = -\\frac{1}{2}$ 对应 $\\frac{2\\pi}{3}$ 而不是 $\\frac{\\pi}{3}$！'
    ],
    questions: [
      {
        id: 'q-vec-3-1',
        source: '2023新高考2卷 · 平方联立整体消元',
        stem: '已知向量 $\\vec{a}, \\vec{b}$ 满足 $|\\vec{a} - \\vec{b}| = \\sqrt{3}$，$|\\vec{a} + \\vec{b}| = |2\\vec{a} - \\vec{b}|$，则 $|\\vec{b}| = $ ______。',
        firstStepQuiz: {
          prompt: '两个模长条件里有 $|\\vec{a}|, |\\vec{b}|, \\vec{a}\\cdot\\vec{b}$ 三个未知量，破题第一步是？',
          options: [
            '把第二个等式两边平方，解出 $2\\vec{a}\\cdot\\vec{b} = |\\vec{a}|^2$，整体代入第一个等式的平方中',
            '先猜 $|\\vec{a}| = 1$ 代入试算'
          ],
          correctIndex: 0,
          explain: '第二个等式平方后 $|\\vec{b}|^2$ 抵消，直接得到 $2\\vec{a}\\cdot\\vec{b} = |\\vec{a}|^2$，代回第一式 $|\\vec{a}|^2$ 又自动抵消，秒出 $|\\vec{b}|^2 = 3$！'
        },
        steps: [
          '将 $|\\vec{a} + \\vec{b}| = |2\\vec{a} - \\vec{b}|$ 两边平方：$|\\vec{a}|^2 + 2\\vec{a}\\cdot\\vec{b} + |\\vec{b}|^2 = 4|\\vec{a}|^2 - 4\\vec{a}\\cdot\\vec{b} + |\\vec{b}|^2$。',
          '化简得 $6\\vec{a}\\cdot\\vec{b} = 3|\\vec{a}|^2 \\Rightarrow 2\\vec{a}\\cdot\\vec{b} = |\\vec{a}|^2$。',
          '将 $|\\vec{a} - \\vec{b}| = \\sqrt{3}$ 两边平方：$|\\vec{a}|^2 - 2\\vec{a}\\cdot\\vec{b} + |\\vec{b}|^2 = 3$。',
          '整体代入 $2\\vec{a}\\cdot\\vec{b} = |\\vec{a}|^2$，得 $|\\vec{b}|^2 = 3 \\Rightarrow |\\vec{b}| = \\sqrt{3}$。'
        ],
        trap: '别被“少条件”吓住！遇到双模长等式，果断双平方再消交叉项，出题人一定设计好了自动抵消！',
        answer: '$\\sqrt{3}$'
      },
      {
        id: 'q-vec-3-2',
        source: '2022全国乙卷 · 平方求数量积',
        stem: '已知向量 $\\vec{a}, \\vec{b}$ 满足 $|\\vec{a}| = 1$，$|\\vec{b}| = \\sqrt{3}$，$|\\vec{a} - 2\\vec{b}| = 3$，则 $\\vec{a} \\cdot \\vec{b} = $（ ）\nA. $-2$    B. $-1$    C. $1$    D. $2$',
        firstStepQuiz: {
          prompt: '已知两向量模长及组合模长求点乘，标准第一动作是？',
          options: [
            '把 $|\\vec{a} - 2\\vec{b}| = 3$ 两边平方展开',
            '用余弦定理画三角形'
          ],
          correctIndex: 0,
          explain: '平方展开得 $|\\vec{a}|^2 - 4\\vec{a}\\cdot\\vec{b} + 4|\\vec{b}|^2 = 9$，一步解出 $\\vec{a}\\cdot\\vec{b} = 1$。'
        },
        steps: [
          '将 $|\\vec{a} - 2\\vec{b}| = 3$ 两边平方：$|\\vec{a}|^2 - 4\\vec{a}\\cdot\\vec{b} + 4|\\vec{b}|^2 = 9$。',
          '代入 $|\\vec{a}| = 1, |\\vec{b}| = \\sqrt{3}$：$1 - 4\\vec{a}\\cdot\\vec{b} + 12 = 9$。',
          '解得 $4\\vec{a}\\cdot\\vec{b} = 4 \\Rightarrow \\vec{a}\\cdot\\vec{b} = 1$，选 C。'
        ],
        trap: '展开 $(2\\vec{b})^2$ 时别忘了系数 $2$ 也要平方成 $4|\\vec{b}|^2 = 12$！',
        answer: 'C（$1$）'
      },
      {
        id: 'q-vec-3-3',
        source: '2024燕博园三月测试 · 平方转二次函数最值',
        stem: '已知 $\\vec{e}$ 为单位向量，向量 $\\vec{a}$ 满足 $\\vec{a} \\cdot \\vec{e} = 2$，$|\\vec{a} - \\lambda\\vec{e}| = 1$，则 $|\\vec{a}|$ 的最大值为（ ）\nA. $1$    B. $2$    C. $\\sqrt{5}$    D. $4$',
        firstStepQuiz: {
          prompt: '含参数 $\\lambda$ 的模长等式 $|\\vec{a} - \\lambda\\vec{e}| = 1$，怎么转化为求 $|\\vec{a}|$ 的最大值？',
          options: [
            '两边平方整理出 $|\\vec{a}|^2 = -\\lambda^2 + 4\\lambda + 1$，用二次函数配方求最大值',
            '直接令 $\\lambda = 0$ 得 $|\\vec{a}| = 1$'
          ],
          correctIndex: 0,
          explain: '平方后 $|\\vec{a}|^2$ 直接写成关于 $\\lambda$ 的开口向下二次函数 $-(\\lambda - 2)^2 + 5 \\le 5$，秒出 $\\sqrt{5}$！'
        },
        steps: [
          '将 $|\\vec{a} - \\lambda\\vec{e}| = 1$ 两边平方：$|\\vec{a}|^2 - 2\\lambda(\\vec{a}\\cdot\\vec{e}) + \\lambda^2|\\vec{e}|^2 = 1$。',
          '代入 $\\vec{a}\\cdot\\vec{e} = 2$ 与 $|\\vec{e}| = 1$：$|\\vec{a}|^2 - 4\\lambda + \\lambda^2 = 1$。',
          '移项配方：$|\\vec{a}|^2 = -\\lambda^2 + 4\\lambda + 1 = -(\\lambda - 2)^2 + 5 \\le 5$。',
          '当 $\\lambda = 2$ 时取等，故 $|\\vec{a}|_{\\max} = \\sqrt{5}$，选 C。'
        ],
        trap: '几何验证：$\\vec{a}$ 在 $\\vec{e}$ 上投影恒为 $2$，终点在直线 $x=2$ 上，到点 $(\\lambda, 0)$ 距离为 $1$，最大纵坐标为 $1$，故 $|\\vec{a}|_{\\max} = \\sqrt{2^2 + 1^2} = \\sqrt{5}$！',
        answer: 'C（$\\sqrt{5}$）'
      },
      {
        id: 'q-vec-3-4',
        source: '千题册中册 题039 · 隐含垂直模型',
        stem: '已知非零向量 $\\vec{a}, \\vec{b}$ 满足 $|\\vec{a} + \\vec{b}| = |\\vec{a} - \\vec{b}|$，且 $|\\vec{a}| = |\\vec{b}|$，则 $\\vec{a}$ 与 $\\vec{b} - \\vec{a}$ 的夹角为（ ）\nA. $\\frac{\\pi}{6}$    B. $\\frac{\\pi}{3}$    C. $\\frac{\\pi}{4}$    D. $\\frac{3\\pi}{4}$',
        firstStepQuiz: {
          prompt: '看到 $|\\vec{a}+\\vec{b}| = |\\vec{a}-\\vec{b}|$ 且 $|\\vec{a}| = |\\vec{b}|$，立刻翻译成什么图形？',
          options: [
            '正方形（$\\vec{a} \\perp \\vec{b}$ 且等长），注意 $\\vec{a}$ 与 $\\vec{b} - \\vec{a}$ 起点平移后夹角是钝角 $\\frac{3\\pi}{4}$',
            '等腰直角三角形，夹角直接读 $\\frac{\\pi}{4}$'
          ],
          correctIndex: 0,
          explain: '$\\vec{a}\\cdot(\\vec{b}-\\vec{a}) = 0 - |\\vec{a}|^2 < 0$，所以夹角必为钝角 $\\frac{3\\pi}{4}$！'
        },
        steps: [
          '由 $|\\vec{a}+\\vec{b}| = |\\vec{a}-\\vec{b}|$ 平方得 $\\vec{a}\\cdot\\vec{b} = 0$（即 $\\vec{a} \\perp \\vec{b}$）。',
          '设 $|\\vec{a}| = |\\vec{b}| = 1$，则 $|\\vec{b} - \\vec{a}| = \\sqrt{1 + 1} = \\sqrt{2}$。',
          '$\\cos\\theta = \\frac{\\vec{a}\\cdot(\\vec{b}-\\vec{a})}{|\\vec{a}||\\vec{b}-\\vec{a}|} = \\frac{-1}{1 \\times \\sqrt{2}} = -\\frac{\\sqrt{2}}{2}$，故 $\\theta = \\frac{3\\pi}{4}$，选 D。'
        ],
        trap: 'C 选项 $\\frac{\\pi}{4}$ 是看图不看向量箭头方向的经典坑！求夹角务必验证点乘正负号！',
        answer: 'D（$\\frac{3\\pi}{4}$）'
      }
    ]
  },
  {
    id: 'vec-4',
    topicId: 'vector',
    title: '4. 数量积几何意义（投影）与投影向量公式',
    triggerRule: '动点在多边形/圆内求 $\\vec{AP}\\cdot\\vec{AB}$ 范围，出现外接圆圆心 $O$（外心），或直接问“$\\vec{a}$ 在 $\\vec{b}$ 上的投影向量”。',
    coreMethod:
      '① **投影几何意义秒杀最值**：$\\vec{AP}\\cdot\\vec{AB} = |\\vec{AB}| \\times$（$P$ 在直线 $AB$ 方向上的有向投影长度）。做 $AB$ 的垂线平行移动，扫过图形的**最左/最右顶点**即为最值！\n' +
      '② **外心/垂径定理投影黄金结论**：若 $M$ 为 $\\triangle ABC$ 外接圆圆心，则 $M$ 在 $AB$ 上的投影恰好是 $AB$ 中点，故 **$\\vec{AM}\\cdot\\vec{AB} = \\frac{1}{2}|\\vec{AB}|^2$**，$\\vec{AM}\\cdot\\vec{AC} = \\frac{1}{2}|\\vec{AC}|^2$！\n' +
      '③ **投影向量铁公式**：$\\vec{a}$ 在 $\\vec{b}$ 方向上的投影向量 $= \\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{b}|^2}\\vec{b}$（注意分母是 **$|\\vec{b}|^2$**，结果是一个**向量**而非实数！）。',
    redLines: [
      '区分“投影（实数 $\\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{b}|}$）”与“投影向量（向量 $\\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{b}|^2}\\vec{b}$）”！分母差一个 $|\\vec{b}|$！',
      '算 $\\vec{AP}\\cdot\\vec{AB}$ 范围时，看清题干说“多边形**内部**”（开区间）还是“内部及边界”（闭区间）！',
      '外心投影结论 $\\vec{AO}\\cdot\\vec{AB} = \\frac{1}{2}|\\vec{AB}|^2$ 要求两个向量**共起点 $A$**；若题目给 $\\vec{OA}\\cdot\\vec{AB}$，加负号变 $-\\frac{1}{2}|\\vec{AB}|^2$！'
    ],
    questions: [
      {
        id: 'q-vec-4-1',
        source: '千题册中册 题042 · 正六边形投影范围',
        stem: '已知 $P$ 是边长为 $2$ 的正六边形 $ABCDEF$ 内的一点，则 $\\vec{AP} \\cdot \\vec{AB}$ 的取值范围是（ ）\nA. $(-2, 6)$    B. $(-6, 2)$    C. $(-2, 4)$    D. $(-4, 6)$',
        firstStepQuiz: {
          prompt: '动点 $P$ 在正六边形内，$\\vec{AP}\\cdot\\vec{AB}$ 什么时候取到最小和最大？',
          options: [
            '看 $P$ 向直线 $AB$ 作垂线的投影：最左端在 $F$（投影 $-1$），最右端在 $C$（投影 $3$），再乘 $|\\vec{AB}| = 2$',
            '把六个顶点坐标全部算出来逐个代入'
          ],
          correctIndex: 0,
          explain: '正六边形内角 $120^\\circ$，过 $F$ 向 $AB$ 延长线作垂线投影为 $-2\\cos 60^\\circ = -1$；过 $C$ 作垂线投影为 $2 + 2\\cos 60^\\circ = 3$，乘以 $2$ 即得 $(-2, 6)$！'
        },
        steps: [
          '由数量积几何意义：$\\vec{AP}\\cdot\\vec{AB} = |\\vec{AB}| \\cdot$（$\\vec{AP}$ 在 $\\vec{AB}$ 方向上的投影）。',
          '正六边形边长为 $2$，内角 $120^\\circ$：$F$ 点在 $AB$ 反向延长线上投影为 $-2\\cos 60^\\circ = -1$；$C$ 点在 $AB$ 延长线上投影为 $2 + 2\\cos 60^\\circ = 3$。',
          '因 $P$ 在正六边形内部（不含边界），投影范围为 $(-1, 3)$，乘以 $|\\vec{AB}| = 2$ 得 $(-2, 6)$，选 A。'
        ],
        trap: '注意 $P$ 在 $F$ 处投影为负值（与 $\\vec{AB}$ 反向），别漏负号！',
        answer: 'A（$(-2, 6)$）'
      },
      {
        id: 'q-vec-4-2',
        source: '2023朝阳一模 · 外接圆圆心投影秒杀',
        stem: '圆 $M$ 为 $\\triangle ABC$ 的外接圆，$AB = 4$，$AC = 6$，$N$ 为边 $BC$ 的中点，则 $\\vec{AN} \\cdot \\vec{AM} = $（ ）\nA. $5$    B. $10$    C. $13$    D. $26$',
        firstStepQuiz: {
          prompt: '条件只给了 $AB=4, AC=6$，连 $\\triangle ABC$ 形状都没定，怎么 5 秒秒杀 $\\vec{AN}\\cdot\\vec{AM}$？',
          options: [
            '把 $\\vec{AN}$ 拆成 $\\frac{1}{2}(\\vec{AB}+\\vec{AC})$，直接套外心投影结论 $\\vec{AB}\\cdot\\vec{AM} = \\frac{1}{2}AB^2$ 和 $\\vec{AC}\\cdot\\vec{AM} = \\frac{1}{2}AC^2$',
            '设外接圆半径为 $R$ 再用正弦定理推导'
          ],
          correctIndex: 0,
          explain: '外心到弦的垂足就是弦中点！故 $\\vec{AN}\\cdot\\vec{AM} = \\frac{1}{2}(\\frac{1}{2}\\cdot 4^2 + \\frac{1}{2}\\cdot 6^2) = \\frac{1}{4}(16 + 36) = 13$！'
        },
        steps: [
          '因 $N$ 为 $BC$ 中点，故 $\\vec{AN} = \\frac{1}{2}(\\vec{AB} + \\vec{AC})$。',
          '因 $M$ 为外接圆圆心，$M$ 在 $AB$ 上投影为 $AB$ 中点，故 $\\vec{AB}\\cdot\\vec{AM} = \\frac{1}{2}|\\vec{AB}|^2 = 8$；同理 $\\vec{AC}\\cdot\\vec{AM} = \\frac{1}{2}|\\vec{AC}|^2 = 18$。',
          '$\\vec{AN}\\cdot\\vec{AM} = \\frac{1}{2}(8 + 18) = 13$，选 C。'
        ],
        trap: '记住“外心点乘弦 $= \\frac{1}{2}\\text{弦长}^2$”，是高考选填高频 5 秒秒杀神技！',
        answer: 'C（$13$）'
      },
      {
        id: 'q-vec-4-3',
        source: '千题册中册 题046 · 投影向量多选辨析',
        stem: '（多选）已知向量 $\\vec{a} = (-1, 2)$，$\\vec{b} = (3, 4)$，则下列说法正确的是（ ）\nA. $\\vec{a} \\parallel \\vec{b}$    B. $\\vec{a} \\perp (\\vec{a} - \\vec{b})$    C. $\\vec{a}$ 与 $\\vec{b}$ 夹角的余弦值为 $\\frac{\\sqrt{5}}{5}$    D. $\\vec{a}$ 在 $\\vec{b}$ 上的投影向量为 $(\\frac{3}{5}, \\frac{4}{5})$',
        firstStepQuiz: {
          prompt: '算 D 选项“$\\vec{a}$ 在 $\\vec{b}$ 上的投影向量”时，分母应该是 $|\\vec{b}| = 5$ 还是 $|\\vec{b}|^2 = 25$？',
          options: [
            '分母是 $|\\vec{b}|^2 = 25$！投影向量 $= \\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{b}|^2}\\vec{b} = \\frac{5}{25}(3, 4) = (\\frac{3}{5}, \\frac{4}{5})$',
            '分母是 $|\\vec{b}| = 5$，直接用 $\\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{b}|}\\vec{b}$'
          ],
          correctIndex: 0,
          explain: '投影长度 $\\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{b}|}$ 再乘以 $\\vec{b}$ 的单位向量 $\\frac{\\vec{b}}{|\\vec{b}|}$，合并就是 $\\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{b}|^2}\\vec{b}$！'
        },
        steps: [
          'A：$(-1)\\times 4 - 2\\times 3 = -10 \\ne 0$，不平行（A 错）。',
          'B：$\\vec{a} - \\vec{b} = (-4, -2)$，$\\vec{a}\\cdot(\\vec{a}-\\vec{b}) = (-1)(-4) + 2(-2) = 0$，垂直（B 对）。',
          'C：$\\vec{a}\\cdot\\vec{b} = -3 + 8 = 5$，$|\\vec{a}| = \\sqrt{5}$，$|\\vec{b}| = 5$，$\\cos\\theta = \\frac{5}{5\\sqrt{5}} = \\frac{\\sqrt{5}}{5}$（C 对）。',
          'D：投影向量 $= \\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{b}|^2}\\vec{b} = \\frac{5}{25}(3, 4) = (\\frac{3}{5}, \\frac{4}{5})$（D 对）。'
        ],
        trap: '求投影向量最常犯两个错：① 分母忘平方；② 把“$\\vec{a}$ 在 $\\vec{b}$ 上”和“$\\vec{b}$ 在 $\\vec{a}$ 上”搞反！',
        answer: 'BCD'
      }
    ]
  },
  {
    id: 'vec-5',
    topicId: 'vector',
    title: '5. 建系大法（几何图形 / 单位向量 / 圆轨转坐标）',
    triggerRule: '出现矩形、正方形、等腰直角三角形、已知夹角的定长向量（如 $|\\vec{a}|=|\\vec{b}|=2$ 夹角 $60^\\circ$），或几何关系复杂不想绕弯。',
    coreMethod:
      '① **直角建系**：矩形/直角三角形直接以直角顶点为原点建系，所有几何点变坐标，降维成代数计算。\n' +
      '② **无图也能建系（定长+夹角）**：见到 $|\\vec{a}| = |\\vec{b}| = 2$ 且夹角 $60^\\circ$，直接设 $\\vec{a} = (2, 0)$、$\\vec{b} = (1, \\sqrt{3})$；若再有 $|\\vec{c} - \\vec{a}| \\le 1$，立刻变成“点 $C$ 在圆 $(x-2)^2 + y^2 \\le 1$ 内”，用**点到直线距离 / 参数方程**秒杀最值！\n' +
      '③ **单位向量动点建系**：若 $|\\vec{a}| = |\\vec{b}| = |\\vec{c}| = 1$，固定 $\\vec{a}, \\vec{b}$ 坐标，把 $\\vec{c}$ 写成 $(\\cos\\theta, \\sin\\theta)$ 或用 $|\\vec{v}\\cdot\\vec{c}| \\le |\\vec{v}|$ 秒杀！',
    redLines: [
      '建系后千万别把向量方向减反：$\\vec{AB} = B - A$（终点减起点）！',
      '遇到“求 $\\vec{v}\\cdot\\vec{c}$ 最值（$|\\vec{c}| = 1$）”不需要设 $\\theta$ 展开，直接用柯西/夹角结论：$-|\\vec{v}| \\le \\vec{v}\\cdot\\vec{c} \\le |\\vec{v}|$！'
    ],
    questions: [
      {
        id: 'q-vec-5-1',
        source: '千题册中册 题047 · 矩形建系秒杀',
        stem: '在矩形 $ABCD$ 中，$AB = \\sqrt{2}$，$BC = 2$，点 $E$ 为 $BC$ 的中点，点 $F$ 在边 $CD$ 上，若 $\\vec{AB} \\cdot \\vec{AF} = \\sqrt{2}$，则 $\\vec{AE} \\cdot \\vec{BF}$ 的值是（ ）\nA. $2 - \\sqrt{2}$    B. $1$    C. $\\sqrt{2}$    D. $2$',
        firstStepQuiz: {
          prompt: '在矩形里出现边上动点 $F$ 和两个数量积，最快最稳的做法是？',
          options: [
            '以 $A$ 为原点、$AB$ 为 $x$ 轴、$AD$ 为 $y$ 轴建系，设 $F(x, 2)$ 直接解出 $x = 1$',
            '把 $\\vec{AE}, \\vec{BF}$ 全部拆成基底 $\\vec{AB}, \\vec{AD}$'
          ],
          correctIndex: 0,
          explain: '矩形天生适合建系！由 $\\vec{AB}\\cdot\\vec{AF} = \\sqrt{2}x = \\sqrt{2}$ 一秒得 $x = 1$，后续纯口算！'
        },
        steps: [
          '以 $A$ 为原点建系：$A(0,0), B(\\sqrt{2}, 0), C(\\sqrt{2}, 2), D(0, 2), E(\\sqrt{2}, 1)$，设 $F(x, 2)$。',
          '由 $\\vec{AB}\\cdot\\vec{AF} = (\\sqrt{2}, 0)\\cdot(x, 2) = \\sqrt{2}x = \\sqrt{2}$，得 $x = 1$，即 $F(1, 2)$。',
          '算坐标：$\\vec{AE} = (\\sqrt{2}, 1)$，$\\vec{BF} = (1 - \\sqrt{2}, 2)$。',
          '作点乘：$\\vec{AE}\\cdot\\vec{BF} = \\sqrt{2}(1 - \\sqrt{2}) + 1 \\times 2 = \\sqrt{2} - 2 + 2 = \\sqrt{2}$，选 C。'
        ],
        trap: '矩形建系最怕把 $BC$ 和 $AB$ 的长度标反，建完系立刻对照题干复核 $B, C, D$ 坐标。',
        answer: 'C（$\\sqrt{2}$）'
      },
      {
        id: 'q-vec-5-2',
        source: '2021安庆二模 · 无图建系+圆域最值',
        stem: '已知 $|\\vec{a}| = |\\vec{b}| = 2$，且 $\\vec{a}, \\vec{b}$ 的夹角为 $60^\\circ$，若向量 $\\vec{c}$ 满足 $|\\vec{c} - \\vec{a}| \\le 1$，则 $\\vec{b} \\cdot \\vec{c}$ 的取值范围是（ ）\nA. $[-4, 4]$    B. $[-2\\sqrt{3}, 2\\sqrt{3}]$    C. $[0, 2\\sqrt{3}]$    D. $[0, 4]$',
        firstStepQuiz: {
          prompt: '看到 $|\\vec{c} - \\vec{a}| \\le 1$ 且求 $\\vec{b}\\cdot\\vec{c}$ 范围，除了建系还能怎么一秒拆开？',
          options: [
            '把 $\\vec{c}$ 拆成 $\\vec{a} + (\\vec{c} - \\vec{a})$，则 $\\vec{b}\\cdot\\vec{c} = \\vec{b}\\cdot\\vec{a} + \\vec{b}\\cdot(\\vec{c} - \\vec{a}) = 2 + \\vec{b}\\cdot\\vec{u}$（$|\\vec{u}| \\le 1$）',
            '把 $|\\vec{c} - \\vec{a}| \\le 1$ 平方后硬凑 $\\vec{b}\\cdot\\vec{c}$'
          ],
          correctIndex: 0,
          explain: '换元 $\\vec{u} = \\vec{c} - \\vec{a}$（$|\\vec{u}| \\le 1$），立刻化为 $2 + \\vec{b}\\cdot\\vec{u} \\in [2 - |\\vec{b}|, 2 + |\\vec{b}|] = [0, 4]$，5 秒秒杀！（建系设 $\\vec{a}=(2,0), \\vec{b}=(1,\\sqrt{3})$ 同样轻松得出 $[0,4]$）'
        },
        steps: [
          '法一（换元秒杀）：令 $\\vec{u} = \\vec{c} - \\vec{a}$，则 $|\\vec{u}| \\le 1$ 且 $\\vec{c} = \\vec{a} + \\vec{u}$。',
          '$\\vec{b}\\cdot\\vec{c} = \\vec{b}\\cdot\\vec{a} + \\vec{b}\\cdot\\vec{u} = 2 \\times 2 \\cos 60^\\circ + \\vec{b}\\cdot\\vec{u} = 2 + \\vec{b}\\cdot\\vec{u}$。',
          '因 $|\\vec{b}| = 2, |\\vec{u}| \\le 1$，故 $\\vec{b}\\cdot\\vec{u} \\in [-2, 2]$，从而 $\\vec{b}\\cdot\\vec{c} \\in [0, 4]$，选 D。'
        ],
        trap: '建系法也完全通用：设 $\\vec{b}=(2,0), \\vec{a}=(1,\\sqrt{3}), \\vec{c}=(x,y)$，由 $(x-1)^2+(y-\\sqrt{3})^2 \\le 1$ 得 $x \\in [0, 2]$，故 $\\vec{b}\\cdot\\vec{c} = 2x \\in [0, 4]$！',
        answer: 'D（$[0, 4]$）'
      },
      {
        id: 'q-vec-5-3',
        source: '2022福州一检 · 三单位向量最值',
        stem: '已知平面向量 $\\vec{a}, \\vec{b}, \\vec{c}$ 均为单位向量，且 $|\\vec{a} - \\vec{b}| = 1$，则 $(\\vec{a} - \\vec{b}) \\cdot (\\vec{b} - \\vec{c})$ 的最大值为（ ）\nA. $\\frac{1}{4}$    B. $\\frac{1}{2}$    C. $1$    D. $\\frac{3}{2}$',
        firstStepQuiz: {
          prompt: '看到 $|\\vec{a}| = |\\vec{b}| = |\\vec{a} - \\vec{b}| = 1$，立刻读出什么几何信息？',
          options: [
            '$\\vec{a}, \\vec{b}, \\vec{a}-\\vec{b}$ 构成边长为 $1$ 的等边三角形，故 $\\vec{a}\\cdot\\vec{b} = \\frac{1}{2}$',
            '$\\vec{a} \\perp \\vec{b}$'
          ],
          correctIndex: 0,
          explain: '三边都是 $1$ 必是等边三角形！然后把 $(\\vec{a}-\\vec{b})\\cdot(\\vec{b}-\\vec{c})$ 拆成定值减 $(\\vec{a}-\\vec{b})\\cdot\\vec{c}$ 即可秒杀！'
        },
        steps: [
          '由 $|\\vec{a}| = |\\vec{b}| = |\\vec{a} - \\vec{b}| = 1$，知 $\\langle\\vec{a}, \\vec{b}\\rangle = 60^\\circ$，故 $\\vec{a}\\cdot\\vec{b} = \\frac{1}{2}$。',
          '拆开所求式：$(\\vec{a} - \\vec{b})\\cdot(\\vec{b} - \\vec{c}) = \\vec{a}\\cdot\\vec{b} - |\\vec{b}|^2 - (\\vec{a} - \\vec{b})\\cdot\\vec{c} = -\\frac{1}{2} - (\\vec{a} - \\vec{b})\\cdot\\vec{c}$。',
          '因 $|\\vec{a} - \\vec{b}| = 1$ 且 $|\\vec{c}| = 1$，故 $(\\vec{a} - \\vec{b})\\cdot\\vec{c} \\in [-1, 1]$。',
          '当 $\\vec{c}$ 与 $\\vec{a}-\\vec{b}$ 反向时取最大值：$-\\frac{1}{2} - (-1) = \\frac{1}{2}$，选 B。'
        ],
        trap: '千万别把 $-(\\vec{a}-\\vec{b})\\cdot\\vec{c}$ 的最大误算成 $-\\frac{1}{2} + 0$，反向时点乘为 $-1$，减去 $-1$ 等于 $+1$！',
        answer: 'B（$\\frac{1}{2}$）'
      },
      {
        id: 'q-vec-5-4',
        source: '千题册中册 题057 · 垂直+单位向量建系+基本不等式',
        stem: '已知 $\\vec{AB} \\perp \\vec{AC}$，$|\\vec{AB}| = \\frac{1}{t}$，$|\\vec{AC}| = t$，若点 $P$ 是 $\\triangle ABC$ 所在平面内的一点，且 $\\vec{AP} = \\frac{\\vec{AB}}{|\\vec{AB}|} + \\frac{4\\vec{AC}}{|\\vec{AC}|}$，则 $\\vec{PB} \\cdot \\vec{PC}$ 的最大值等于（ ）\nA. $13$    B. $15$    C. $19$    D. $21$',
        firstStepQuiz: {
          prompt: '$\\vec{AB} \\perp \\vec{AC}$ 且出现单位向量 $\\frac{\\vec{AB}}{|\\vec{AB}|}$ 和 $\\frac{\\vec{AC}}{|\\vec{AC}|}$，建系后点 $P$ 的坐标直接是多少？',
          options: [
            '$P(1, 4)$ 是个定点！再算 $\\vec{PB}\\cdot\\vec{PC}$ 用基本不等式求最值',
            '$P$ 的坐标和 $t$ 有关，是动点'
          ],
          correctIndex: 0,
          explain: '两个单位向量就是 $(1, 0)$ 和 $(0, 1)$！所以 $P(1, 4)$ 是定点，瞬间看透全题！'
        },
        steps: [
          '以 $A$ 为原点、$AB, AC$ 为 $x, y$ 轴建系：$A(0,0), B(\\frac{1}{t}, 0), C(0, t)$（$t > 0$）。',
          '由单位向量定义得 $\\vec{AP} = (1, 0) + 4(0, 1) = (1, 4)$，即 $P(1, 4)$。',
          '$\\vec{PB} = (\\frac{1}{t} - 1, -4)$，$\\vec{PC} = (-1, t - 4)$。',
          '$\\vec{PB}\\cdot\\vec{PC} = (1 - \\frac{1}{t}) + (16 - 4t) = 17 - (4t + \\frac{1}{t}) \\le 17 - 2\\sqrt{4t \\cdot \\frac{1}{t}} = 13$（$t = \\frac{1}{2}$ 取等），选 A。'
        ],
        trap: '注意 $t > 0$，用基本不等式 $4t + \\frac{1}{t} \\ge 4$ 时记得前面有负号，所以是最大值 $17 - 4 = 13$！',
        answer: 'A（$13$）'
      }
    ]
  },
  {
    id: 'vec-6',
    topicId: 'vector',
    title: '6. 极化恒等式秒杀共起点数量积与最值',
    triggerRule: '出现共起点数量积 $\\vec{PA} \\cdot \\vec{PB}$（$P$ 为动点，$A, B$ 为定点），或仅知 $|\\vec{a} - \\vec{b}|$ 求 $\\vec{a}\\cdot\\vec{b}$ 最小值。',
    coreMethod:
      '① **几何版极化恒等式**：取定点 $A, B$ 的中点 $M$，则\n' +
      '$$\\vec{PA} \\cdot \\vec{PB} = |\\vec{PM}|^2 - |\\vec{MA}|^2$$\n' +
      '瞬间把双动向量点乘转化为“**动点 $P$ 到定点 $M$ 的单距离最值**”！\n' +
      '② **代数版极化恒等式**：\n' +
      '$$\\vec{a} \\cdot \\vec{b} = \\frac{1}{4}\\left(|\\vec{a} + \\vec{b}|^2 - |\\vec{a} - \\vec{b}|^2\\right)$$\n' +
      '已知 $|\\vec{a} - \\vec{b}| = k$ 时，立得 $\\vec{a}\\cdot\\vec{b} \\ge -\\frac{k^2}{4}$（当 $\\vec{a} + \\vec{b} = \\vec{0}$ 时取等）！',
    redLines: [
      '用极化恒等式 $\\vec{PA}\\cdot\\vec{PB} = |PM|^2 - |MA|^2$ 时，必须确认是**共起点 $P$**（或共终点 $\\vec{AP}\\cdot\\vec{BP}$ 也一样，负负得正）！若一正一反（$\\vec{PA}\\cdot\\vec{BP}$），先提负号！',
      '当动点 $P$ 在圆弧（而非整圆）上运动时，$|PM|_{\\max}$ 或 $|PM|_{\\min}$ 要结合**圆心距 $\\pm r$ 与圆弧端点**一起比较，别想当然直接用圆心距 $+ r$！'
    ],
    questions: [
      {
        id: 'q-vec-6-1',
        source: '2022北京高考 · 极化恒等式+圆轨迹',
        stem: '在 $\\triangle ABC$ 中，$AC = 3$，$BC = 4$，$\\angle C = 90^\\circ$，$P$ 为 $\\triangle ABC$ 所在平面内的动点，且 $PC = 1$，则 $\\vec{PA} \\cdot \\vec{PB}$ 的取值范围是（ ）\nA. $[-5, 3]$    B. $[-3, 5]$    C. $[-6, 4]$    D. $[-4, 6]$',
        firstStepQuiz: {
          prompt: '看到 $\\vec{PA}\\cdot\\vec{PB}$ 且 $P$ 在以 $C$ 为圆心、半径 $1$ 的圆上，第一步用什么秒杀？',
          options: [
            '取 $AB$ 中点 $M$，用极化恒等式 $\\vec{PA}\\cdot\\vec{PB} = |PM|^2 - |MA|^2$，再用圆心距 $MC \\pm 1$ 算 $|PM|$ 范围',
            '以 $C$ 为原点建系设 $P(\\cos\\theta, \\sin\\theta)$ 展开再用辅助角公式'
          ],
          correctIndex: 0,
          explain: '直角三角形斜边中线 $MC = MA = \\frac{5}{2}$，极化恒等式把题目变成 10 秒口算题！'
        },
        steps: [
          '取斜边 $AB$ 中点 $M$，由 $AC=3, BC=4, \\angle C=90^\\circ$ 得 $AB=5$，故 $MA = MB = MC = \\frac{5}{2}$。',
          '由极化恒等式：$\\vec{PA}\\cdot\\vec{PB} = |PM|^2 - |MA|^2 = |PM|^2 - \\frac{25}{4}$。',
          '因 $P$ 在以 $C$ 为圆心、半径 $1$ 的圆上，故 $|PM| \\in [MC - 1, MC + 1] = [\\frac{3}{2}, \\frac{7}{2}]$。',
          '代入得 $\\vec{PA}\\cdot\\vec{PB} \\in [\\frac{9}{4} - \\frac{25}{4}, \\frac{49}{4} - \\frac{25}{4}] = [-4, 6]$，选 D。'
        ],
        trap: '别忘减去 $|MA|^2 = \\frac{25}{4}$！',
        answer: 'D（$[-4, 6]$）'
      },
      {
        id: 'q-vec-6-2',
        source: '2021盐城三模 · 代数极化恒等式',
        stem: '若向量 $\\vec{a}, \\vec{b}$ 满足 $|\\vec{a} - \\vec{b}| = \\sqrt{3}$，则 $\\vec{a} \\cdot \\vec{b}$ 的最小值为 ______。',
        firstStepQuiz: {
          prompt: '只给了一个条件 $|\\vec{a} - \\vec{b}| = \\sqrt{3}$，怎么直接卡出 $\\vec{a}\\cdot\\vec{b}$ 的下界？',
          options: [
            '直接套代数极化恒等式 $\\vec{a}\\cdot\\vec{b} = \\frac{1}{4}(|\\vec{a}+\\vec{b}|^2 - |\\vec{a}-\\vec{b}|^2) \\ge -\\frac{3}{4}$',
            '把 $|\\vec{a}-\\vec{b}|^2 = 3$ 展开后无法消去 $|\\vec{a}|^2 + |\\vec{b}|^2$'
          ],
          correctIndex: 0,
          explain: '展开也可以用 $|\\vec{a}|^2 + |\\vec{b}|^2 \\ge -2\\vec{a}\\cdot\\vec{b}$ 得 $-4\\vec{a}\\cdot\\vec{b} \\le 3$，但代数极化恒等式一步看出取等条件 $\\vec{a} + \\vec{b} = \\vec{0}$！'
        },
        steps: [
          '套用代数极化恒等式：$\\vec{a}\\cdot\\vec{b} = \\frac{1}{4}(|\\vec{a} + \\vec{b}|^2 - |\\vec{a} - \\vec{b}|^2)$。',
          '代入 $|\\vec{a} - \\vec{b}| = \\sqrt{3}$：$\\vec{a}\\cdot\\vec{b} = \\frac{1}{4}|\\vec{a} + \\vec{b}|^2 - \\frac{3}{4} \\ge -\\frac{3}{4}$。',
          '当且仅当 $\\vec{a} + \\vec{b} = \\vec{0}$ 且 $|\\vec{a}| = |\\vec{b}| = \\frac{\\sqrt{3}}{2}$ 时取等，最小值为 $-\\frac{3}{4}$。'
        ],
        trap: '别忘了系数 $\\frac{1}{4}$！',
        answer: '$-\\frac{3}{4}$'
      },
      {
        id: 'q-vec-6-3',
        source: '千题册中册 题069 · 正方形半圆弧动点极化',
        stem: '设正方形 $ABCD$ 的边长为 $4$，动点 $P$ 在以 $AB$ 为直径的半圆弧 $\\widehat{APB}$（在正方形内）上运动，则 $\\vec{PC} \\cdot \\vec{PD}$ 的取值范围是 ______。',
        firstStepQuiz: {
          prompt: '取 $CD$ 中点 $E$ 后，$\\vec{PC}\\cdot\\vec{PD} = |PE|^2 - 4$，动点 $P$ 在半圆弧上时 $|PE|$ 的最大值在圆弧最高点还是端点 $A, B$？',
          options: [
            '在端点 $A$ 或 $B$ 处取最大！因为圆心 $O$ 到 $E$ 距离为 $4$，但半圆弧在正方形内，离 $E$ 最远的点是直径端点 $A, B$',
            '直接用圆心距 $OE + r = 4 + 2 = 6$'
          ],
          correctIndex: 0,
          explain: '大坑预警！半圆弧在正方形内部，离 $E$ 最远不是 $OE + r$（那在正方形外！），而是端点 $A, B$，$|EA| = \\sqrt{4^2 + 2^2} = 2\\sqrt{5}$！'
        },
        steps: [
          '取 $CD$ 中点 $E$，则 $EC = ED = 2$，由极化恒等式：$\\vec{PC}\\cdot\\vec{PD} = |PE|^2 - 4$。',
          '取 $AB$ 中点 $O$（半圆圆心），则 $OE = 4$，半圆半径 $r = 2$。',
          '最小值：半圆弧最高点在 $OE$ 上，故 $|PE|_{\\min} = OE - r = 4 - 2 = 2$。',
          '最大值：半圆弧在正方形内，离 $E$ 最远的是端点 $A, B$，$|PE|_{\\max} = |EA| = \\sqrt{4^2 + 2^2} = 2\\sqrt{5}$。',
          '故 $\\vec{PC}\\cdot\\vec{PD} \\in [2^2 - 4, (2\\sqrt{5})^2 - 4] = [0, 16]$。'
        ],
        trap: '半圆弧不是整圆！不画草图直接套 $OE + r = 6$ 算出 $[0, 32]$ 就掉进出题人最大的陷阱里了！',
        answer: '$[0, 16]$'
      }
    ]
  },
  {
    id: 'vec-7',
    topicId: 'vector',
    title: '7. 向量的几何意义（特殊图形与正弦定理求模最值）',
    triggerRule: '给出纯模长关系（如 $|\\vec{a}| = |\\vec{b}| = |\\vec{c}|$ 且 $\\vec{a}+\\vec{b}=\\vec{c}$，或 $|\\vec{a}+\\vec{b}| = |\\vec{a}-\\vec{b}| = 2|\\vec{a}|$），或已知 $|\\vec{b}|$ 和 $\\vec{a}$ 与 $\\vec{b}-\\vec{a}$ 夹角求 $|\\vec{a}|$ 最值。',
    coreMethod:
      '① **画三角形看几何意义**：把 $\\vec{a}, \\vec{b}, \\vec{a}\\pm\\vec{b}$ 画成闭合三角形或平行四边形，一眼认出**等边三角形（$60^\\circ / 120^\\circ$）、$30^\\circ\\text{-}60^\\circ\\text{-}90^\\circ$ 直角三角形、等腰三角形**，免去繁琐代数！\n' +
      '② **定边定角转外接圆（正弦定理秒杀模最值）**：已知 $|\\vec{b}| = m$ 及 $\\vec{a}$ 与 $\\vec{b} - \\vec{a}$ 的夹角 $\\alpha$，画向量三角形（三边为 $\\vec{a}, \\vec{b}-\\vec{a}, \\vec{b}$），定边 $\\vec{b}$ 所对内角为 **$\\pi - \\alpha$**（注意首尾相接取补角！），立刻得外接圆直径 $2R = \\frac{|\\vec{b}|}{\\sin(\\pi - \\alpha)}$，故 **$|\\vec{a}|_{\\max} = 2R$**！',
    redLines: [
      '把 $\\vec{a}$ 与 $\\vec{b} - \\vec{a}$ 画成首尾相接的三角形时，向量夹角是**外角**，三角形内角是它的**补角**（如向量夹角 $150^\\circ \\Rightarrow$ 三角形内角 $30^\\circ$）！',
      '看到 $|\\vec{a}| = |\\vec{b}| = |\\vec{a}+\\vec{b}|$ 时，夹角是 **$120^\\circ$** 而不是 $60^\\circ$！（菱形短对角线等于边长，说明两邻边夹角为 $120^\\circ$）'
    ],
    questions: [
      {
        id: 'q-vec-7-1',
        source: '千题册中册 题058 · 菱形几何意义',
        stem: '设非零向量 $\\vec{a}, \\vec{b}, \\vec{c}$ 满足 $|\\vec{a}| = |\\vec{b}| = |\\vec{c}|$，$\\vec{a} + \\vec{b} = \\vec{c}$，则 $\\langle\\vec{a}, \\vec{b}\\rangle = $（ ）\nA. $150^\\circ$    B. $120^\\circ$    C. $60^\\circ$    D. $30^\\circ$',
        firstStepQuiz: {
          prompt: '以 $\\vec{a}, \\vec{b}$ 为邻边作平行四边形，条件 $|\\vec{a}| = |\\vec{b}| = |\\vec{a}+\\vec{b}|$ 说明图形是？',
          options: [
            '由两个等边三角形拼成的菱形，短对角线为 $\\vec{a}+\\vec{b}$，故 $\\vec{a}, \\vec{b}$ 夹角为 $120^\\circ$',
            '等边三角形，故 $\\vec{a}, \\vec{b}$ 夹角为 $60^\\circ$'
          ],
          correctIndex: 0,
          explain: '注意是 $\\vec{a} + \\vec{b}$ 等于边长（短对角线），所以 $\\langle\\vec{a}, \\vec{b}\\rangle = 120^\\circ$！只有 $|\\vec{a}-\\vec{b}| = |\\vec{a}| = |\\vec{b}|$ 时夹角才是 $60^\\circ$！'
        },
        steps: [
          '几何法：作平行四边形 $OACB$（$\\vec{OA}=\\vec{a}, \\vec{OB}=\\vec{b}, \\vec{OC}=\\vec{a}+\\vec{b}$），因 $OA=OB=OC=AC$，故 $\\triangle OAC$ 为等边三角形，$\\angle AOC = 60^\\circ$，从而 $\\angle AOB = 120^\\circ$。',
          '代数复核：$|\\vec{a}+\\vec{b}|^2 = |\\vec{a}|^2 \\Rightarrow 1 + 2\\cos\\theta + 1 = 1 \\Rightarrow \\cos\\theta = -\\frac{1}{2} \\Rightarrow \\theta = 120^\\circ$，选 B。'
        ],
        trap: 'C 选项 $60^\\circ$ 是最常见惯性错选！记住“和等边长是 $120^\\circ$，差等边长是 $60^\\circ$”。',
        answer: 'B（$120^\\circ$）'
      },
      {
        id: 'q-vec-7-2',
        source: '2021毕节二诊 · 定边定角正弦定理秒杀',
        stem: '已知平面向量 $\\vec{a}, \\vec{b}$，其中 $|\\vec{b}| = 2$，向量 $\\vec{a}$ 与 $\\vec{b} - \\vec{a}$ 的夹角为 $150^\\circ$，则 $|\\vec{a}|$ 的最大值为（ ）\nA. $2\\sqrt{3}$    B. $3$    C. $4$    D. $\\frac{4\\sqrt{3}}{3}$',
        firstStepQuiz: {
          prompt: '画出由 $\\vec{a}$、$\\vec{b}-\\vec{a}$、$\\vec{b}$ 围成的三角形，定边 $\\vec{b}$ 对面的内角是多少度？',
          options: [
            '$30^\\circ$（因为 $\\vec{a}$ 与 $\\vec{b}-\\vec{a}$ 首尾相接，向量夹角 $150^\\circ$ 是外角，内角为 $180^\\circ - 150^\\circ = 30^\\circ$）',
            '$150^\\circ$，直接套 $\\frac{2}{\\sin 150^\\circ}$'
          ],
          correctIndex: 0,
          explain: '内角为 $30^\\circ$，外接圆直径 $2R = \\frac{2}{\\sin 30^\\circ} = 4$，弦长 $|\\vec{a}|$ 最大就是直径 $4$！'
        },
        steps: [
          '令 $\\vec{OA} = \\vec{a}$，$\\vec{OB} = \\vec{b}$，则 $\\vec{AB} = \\vec{b} - \\vec{a}$，构成 $\\triangle OAB$。',
          '因 $\\vec{OA}$ 与 $\\vec{AB}$ 首尾相接，它们的夹角为 $150^\\circ$，故 $\\angle OAB = 180^\\circ - 150^\\circ = 30^\\circ$。',
          '在 $\\triangle OAB$ 中，定边 $OB = 2$ 对定角 $\\angle OAB = 30^\\circ$，由正弦定理得外接圆直径 $2R = \\frac{OB}{\\sin 30^\\circ} = 4$。',
          '$|\\vec{a}| = OA = 2R\\sin B \\le 2R = 4$（当 $B = 90^\\circ$ 时取等），选 C。'
        ],
        trap: '如果夹角给的是锐角（如 $60^\\circ$），则内角是 $120^\\circ$（钝角），外接圆直径仍是 $\\frac{2}{\\sin 120^\\circ}$，但要注意另两角之和只有 $60^\\circ$，不能取到 $90^\\circ$！本题内角 $30^\\circ$，另一角可取 $90^\\circ$，故能取满直径 $4$。',
        answer: 'C（$4$）'
      },
      {
        id: 'q-vec-7-3',
        source: '2025邯郸三调 · 等腰三角形几何秒杀',
        stem: '已知非零向量 $\\vec{a}, \\vec{b}$ 满足 $|\\vec{a}| = |\\vec{a} - 2\\vec{b}|$，且向量 $\\vec{a}, \\vec{b}$ 的夹角为 $60^\\circ$，则向量 $\\vec{a}$ 与 $\\vec{a} + 2\\vec{b}$ 的夹角为 ______。',
        firstStepQuiz: {
          prompt: '把 $|\\vec{a}| = |\\vec{a} - 2\\vec{b}|$ 两边平方，能立刻得到 $|\\vec{a}|$ 和 $|\\vec{b}|$ 的什么比例关系？',
          options: [
            '展开得 $4|\\vec{b}|^2 = 4\\vec{a}\\cdot\\vec{b} = 2|\\vec{a}||\\vec{b}| \\Rightarrow |\\vec{a}| = 2|\\vec{b}|$，立刻变成菱形！',
            '看不出比例，只能设坐标'
          ],
          correctIndex: 0,
          explain: '发现 $|\\vec{a}| = |2\\vec{b}|$ 后，$\\vec{a}$ 与 $2\\vec{b}$ 等长且夹角 $60^\\circ$，菱形对角线 $\\vec{a} + 2\\vec{b}$ 平分 $60^\\circ$，一秒出 $30^\\circ$！'
        },
        steps: [
          '平方：$|\\vec{a}|^2 = |\\vec{a}|^2 - 4\\vec{a}\\cdot\\vec{b} + 4|\\vec{b}|^2 \\Rightarrow \\vec{a}\\cdot\\vec{b} = |\\vec{b}|^2$。',
          '由夹角 $60^\\circ$：$|\\vec{a}||\\vec{b}|\\cdot\\frac{1}{2} = |\\vec{b}|^2 \\Rightarrow |\\vec{a}| = 2|\\vec{b}| = |2\\vec{b}|$。',
          '因为 $\\vec{a}$ 与 $2\\vec{b}$ 模长相等且夹角为 $60^\\circ$，以它们为邻边的平行四边形是菱形，对角线 $\\vec{a} + 2\\vec{b}$ 平分夹角。',
          '故 $\\langle\\vec{a}, \\vec{a} + 2\\vec{b}\\rangle = \\frac{60^\\circ}{2} = 30^\\circ$（即 $\\frac{\\pi}{6}$）。'
        ],
        trap: '看到 $|\\vec{a}| = |2\\vec{b}|$ 立刻联想菱形对角线平分夹角，比硬算 $\\cos\\theta$ 快 5 倍！',
        answer: '$\\frac{\\pi}{6}$（或 $30^\\circ$）'
      }
    ]
  },
  {
    id: 'vec-8',
    topicId: 'vector',
    title: '8. 三向量和为零 / 线性关系经典考法',
    triggerRule: '题干给出 $p\\vec{a} + q\\vec{b} + r\\vec{c} = \\vec{0}$ 及三个模长，求某两向量点乘或 $\\vec{a}\\cdot\\vec{b} + \\vec{b}\\cdot\\vec{c} + \\vec{c}\\cdot\\vec{a}$。',
    coreMethod:
      '① **留谁移谁（求单个点乘）**：求 $\\vec{a}\\cdot\\vec{b}$，就把含 $\\vec{c}$ 的项**单独移到等号另一边**，再两边平方！\n' +
      '② **直接整体平方（求轮换和）**：求 $\\vec{a}\\cdot\\vec{b} + \\vec{b}\\cdot\\vec{c} + \\vec{c}\\cdot\\vec{a}$ 且已知 $\\vec{a}+\\vec{b}+\\vec{c}=\\vec{0}$，直接把 $(\\vec{a}+\\vec{b}+\\vec{c})^2 = 0$ 展开，一步得 $-\\frac{1}{2}(|\\vec{a}|^2 + |\\vec{b}|^2 + |\\vec{c}|^2)$！\n' +
      '③ **勾股数敏感度**：遇到 $3\\vec{a} + 2\\vec{b} + \\vec{c} = \\vec{0}$ 且 $|\\vec{a}|=1, |\\vec{b}|=2, |\\vec{c}|=5$，立刻发现 $|3\\vec{a}|=3, |2\\vec{b}|=4, |\\vec{c}|=5$ 凑成 **$3\\text{-}4\\text{-}5$ 直角三角形**，秒得 $\\vec{a} \\perp \\vec{b}$！',
    redLines: [
      '“留谁移谁”千万别移错人：要算 $\\vec{a}\\cdot\\vec{b}$ 就把 $\\vec{c}$ 移到右边，绝不要直接把三项一起平方（会混出三个未知点乘）！',
      '算完 $|\\vec{a}|^2 + |\\vec{b}|^2 + |\\vec{c}|^2$ 后别忘除以 $-2$！'
    ],
    questions: [
      {
        id: 'q-vec-8-1',
        source: '2021新高考2卷 · 三向量轮换点乘和',
        stem: '已知向量 $\\vec{a} + \\vec{b} + \\vec{c} = \\vec{0}$，$|\\vec{a}| = 1$，$|\\vec{b}| = |\\vec{c}| = 2$，则 $\\vec{a}\\cdot\\vec{b} + \\vec{b}\\cdot\\vec{c} + \\vec{c}\\cdot\\vec{a} = $ ______。',
        firstStepQuiz: {
          prompt: '看到 $\\vec{a} + \\vec{b} + \\vec{c} = \\vec{0}$ 求三个点乘之和，第一步动作是？',
          options: [
            '直接把 $|\\vec{a} + \\vec{b} + \\vec{c}|^2 = 0$ 展开',
            '分别移项算三次再相加'
          ],
          correctIndex: 0,
          explain: '三项完全平方公式直接包含 $2(\\vec{a}\\cdot\\vec{b} + \\vec{b}\\cdot\\vec{c} + \\vec{c}\\cdot\\vec{a})$，一步秒杀！'
        },
        steps: [
          '由 $\\vec{a} + \\vec{b} + \\vec{c} = \\vec{0}$ 两边平方：$|\\vec{a}|^2 + |\\vec{b}|^2 + |\\vec{c}|^2 + 2(\\vec{a}\\cdot\\vec{b} + \\vec{b}\\cdot\\vec{c} + \\vec{c}\\cdot\\vec{a}) = 0$。',
          '代入 $|\\vec{a}| = 1, |\\vec{b}| = |\\vec{c}| = 2$：$1 + 4 + 4 + 2(\\vec{a}\\cdot\\vec{b} + \\vec{b}\\cdot\\vec{c} + \\vec{c}\\cdot\\vec{a}) = 0$。',
          '解得 $\\vec{a}\\cdot\\vec{b} + \\vec{b}\\cdot\\vec{c} + \\vec{c}\\cdot\\vec{a} = -\\frac{9}{2}$。'
        ],
        trap: '千万别漏掉负号和系数 $2$！',
        answer: '$-\\frac{9}{2}$'
      },
      {
        id: 'q-vec-8-2',
        source: '2026长郡二十校联考 · 移项平方单求点乘',
        stem: '已知单位向量 $\\vec{a}, \\vec{b}, \\vec{c}$ 满足 $\\vec{a} - \\vec{b} + 2\\vec{c} = \\vec{0}$，则 $\\vec{a} \\cdot \\vec{b} = $（ ）\nA. $-2$    B. $-1$    C. $1$    D. $2$',
        firstStepQuiz: {
          prompt: '要求 $\\vec{a}\\cdot\\vec{b}$，第一步怎么移项？',
          options: [
            '把 $2\\vec{c}$ 移到等号右边得 $\\vec{a} - \\vec{b} = -2\\vec{c}$，再两边平方',
            '直接三项一起平方'
          ],
          correctIndex: 0,
          explain: '把无关向量 $\\vec{c}$ 孤立到右边，平方后右边直接是常数 $4|\\vec{c}|^2 = 4$，秒出 $\\vec{a}\\cdot\\vec{b} = -1$！'
        },
        steps: [
          '移项孤立 $\\vec{c}$：$\\vec{a} - \\vec{b} = -2\\vec{c}$。',
          '两边平方：$|\\vec{a}|^2 - 2\\vec{a}\\cdot\\vec{b} + |\\vec{b}|^2 = 4|\\vec{c}|^2$。',
          '代入单位向量模长为 $1$：$1 - 2\\vec{a}\\cdot\\vec{b} + 1 = 4 \\Rightarrow \\vec{a}\\cdot\\vec{b} = -1$，选 B。'
        ],
        trap: '结果 $\\vec{a}\\cdot\\vec{b} = -1$ 说明 $\\vec{a} = -\\vec{b} = -\\vec{c}$，验证 $-2\\vec{b} + 2\\vec{b} = \\vec{0}$ 完美成立！',
        answer: 'B（$-1$）'
      },
      {
        id: 'q-vec-8-3',
        source: '2026顺德5月调研 · 勾股数三向量秒杀',
        stem: '已知向量 $\\vec{a}, \\vec{b}, \\vec{c}$ 满足 $|\\vec{a}| = 1$，$|\\vec{b}| = 2$，$|\\vec{c}| = 5$，$3\\vec{a} + 2\\vec{b} + \\vec{c} = \\vec{0}$，则 $\\vec{a}\\cdot\\vec{b} + \\vec{a}\\cdot\\vec{c} + \\vec{b}\\cdot\\vec{c} = $（ ）\nA. $-11$    B. $-8$    C. $11$    D. $12$',
        firstStepQuiz: {
          prompt: '看到 $3\\vec{a} + 2\\vec{b} + \\vec{c} = \\vec{0}$ 且 $|\\vec{a}|=1, |\\vec{b}|=2, |\\vec{c}|=5$，最亮眼的突破口是？',
          options: [
            '算模长发现 $|3\\vec{a}| = 3, |2\\vec{b}| = 4, |\\vec{c}| = 5$ 满足 $3^2 + 4^2 = 5^2$，故 $\\vec{a} \\perp \\vec{b}$！',
            '直接把 $3\\vec{a} + 2\\vec{b} + \\vec{c} = \\vec{0}$ 整体平方'
          ],
          correctIndex: 0,
          explain: '发现 $3\\text{-}4\\text{-}5$ 直角三角形立得 $\\vec{a}\\cdot\\vec{b} = 0$，再把 $\\vec{c} = -3\\vec{a} - 2\\vec{b}$ 代入后两项，10 秒全出！'
        },
        steps: [
          '孤立 $\\vec{c}$ 得 $3\\vec{a} + 2\\vec{b} = -\\vec{c}$，两边平方：$9|\\vec{a}|^2 + 12\\vec{a}\\cdot\\vec{b} + 4|\\vec{b}|^2 = |\\vec{c}|^2$。',
          '代入模长：$9 + 12\\vec{a}\\cdot\\vec{b} + 16 = 25 \\Rightarrow \\vec{a}\\cdot\\vec{b} = 0$（即 $\\vec{a} \\perp \\vec{b}$）。',
          '由 $\\vec{c} = -3\\vec{a} - 2\\vec{b}$：$\\vec{a}\\cdot\\vec{c} = -3|\\vec{a}|^2 = -3$，$\\vec{b}\\cdot\\vec{c} = -2|\\vec{b}|^2 = -8$。',
          '相加得 $0 + (-3) + (-8) = -11$，选 A。'
        ],
        trap: '系数不同时千万别直接整体平方，先两两孤立（或直接识别勾股数）求出一个点乘，再代换另外两个！',
        answer: 'A（$-11$）'
      }
    ]
  },
  {
    id: 'vec-9',
    topicId: 'vector',
    title: '9. 数量积拆分大法（拆成垂直 / 好算向量）',
    triggerRule: '两个向量看起来毫不相干（如外作正方形对角线、高与中线端点连线、三棱锥异面棱），直接算夹角极难。',
    coreMethod:
      '① **拆成“垂直项 + 已知项”**：把陌生的向量沿**已知边长和夹角（尤其是垂直！）的棱或边**拆开，垂直项点乘直接为 $0$，剩余项自动抵消或直接可算！\n' +
      '② **高线消失术**：在 $\\triangle ABC$ 中，$AM$ 是 $BC$ 边上的高，$N$ 是 $BC$ 中点，求 $\\vec{MN}\\cdot\\vec{BC}$ 时，把 $\\vec{MN}$ 拆成 $\\vec{AN} - \\vec{AM}$，由于 $\\vec{AM} \\perp \\vec{BC}$，高线瞬间消失，化为 $\\vec{AN}\\cdot\\vec{BC} = \\frac{1}{2}(AC^2 - AB^2)$！',
    redLines: [
      '拆完展开做点乘时，一定要注意两个向量是否**共起点**，夹角别把锐角钝角搞反！',
      '立体几何/空间三棱锥中的点乘（如 $\\vec{AB}\\cdot\\vec{PC}$），同样适用拆分法：统一以顶点 $P$ 为起点拆成 $(\\vec{PB} - \\vec{PA})\\cdot\\vec{PC}$！'
    ],
    questions: [
      {
        id: 'q-vec-9-1',
        source: 'T8第二次联考 · 双正方形拆分抵消',
        stem: '在同一平面内沿平行四边形 $ABCD$ 两边 $AB, AD$ 向外分别作正方形 $ABEF, ADMN$，其中 $AB = 2$，$AD = 1$，$\\angle BAD = \\frac{\\pi}{4}$，则 $\\vec{AC} \\cdot \\vec{FN} = $（ ）\nA. $-2\\sqrt{2}$    B. $2\\sqrt{2}$    C. $0$    D. $-1$',
        firstStepQuiz: {
          prompt: '$\\vec{AC}$ 和 $\\vec{FN}$ 毫无直接联系，怎么拆分最优雅？',
          options: [
            '统一以 $A$ 为起点拆分：$\\vec{AC} = \\vec{AB} + \\vec{AD}$，$\\vec{FN} = \\vec{AN} - \\vec{AF}$，展开后利用正方形垂直消掉两项',
            '用余弦定理分别算出 $AC$ 和 $FN$ 的长度'
          ],
          correctIndex: 0,
          explain: '拆成 $A$ 为起点的四条边后，$\\vec{AB}\\perp\\vec{AF}$、$\\vec{AD}\\perp\\vec{AN}$ 立刻消去两项，剩下两项模长和夹角完全相同相减为 $0$！'
        },
        steps: [
          '以 $A$ 为起点拆分：$\\vec{AC} = \\vec{AB} + \\vec{AD}$，$\\vec{FN} = \\vec{AN} - \\vec{AF}$。',
          '展开：$\\vec{AC}\\cdot\\vec{FN} = \\vec{AB}\\cdot\\vec{AN} - \\vec{AB}\\cdot\\vec{AF} + \\vec{AD}\\cdot\\vec{AN} - \\vec{AD}\\cdot\\vec{AF}$。',
          '由正方形垂直得 $\\vec{AB}\\cdot\\vec{AF} = 0$，$\\vec{AD}\\cdot\\vec{AN} = 0$。',
          '又 $|\\vec{AB}| = |\\vec{AF}| = 2$，$|\\vec{AD}| = |\\vec{AN}| = 1$，且 $\\langle\\vec{AB}, \\vec{AN}\\rangle = \\langle\\vec{AD}, \\vec{AF}\\rangle = \\frac{\\pi}{4} + \\frac{\\pi}{2} = \\frac{3\\pi}{4}$。',
          '故 $\\vec{AC}\\cdot\\vec{FN} = 2\\cdot 1\\cdot\\cos\\frac{3\\pi}{4} - 1\\cdot 2\\cdot\\cos\\frac{3\\pi}{4} = 0$，选 C。'
        ],
        trap: '这题说明只要是向外作正方形，无论 $AB, AD$ 多长、夹角多大，$\\vec{AC} \\perp \\vec{FN}$ 永远成立！',
        answer: 'C（$0$）'
      },
      {
        id: 'q-vec-9-2',
        source: '2023金丽衢十二校二模 · 高线消失拆分术',
        stem: '在 $\\triangle ABC$ 中，$AB = 7$，$BC = 8$，$AC = 9$，$AM$ 和 $AN$ 分别是 $BC$ 边上的高和中线，则 $\\vec{MN} \\cdot \\vec{BC} = $（ ）\nA. $14$    B. $15$    C. $16$    D. $17$',
        firstStepQuiz: {
          prompt: '算 $\\vec{MN}\\cdot\\vec{BC}$ 需要先用余弦定理算 $BM$ 的长度吗？',
          options: [
            '根本不用！把 $\\vec{MN}$ 拆成 $\\vec{AN} - \\vec{AM}$，高线 $\\vec{AM}\\cdot\\vec{BC} = 0$ 直接消失！',
            '需要用余弦定理算出 $\\cos B$ 再求 $BM$ 和 $MN$'
          ],
          correctIndex: 0,
          explain: '$\\vec{MN}\\cdot\\vec{BC} = (\\vec{AN} - \\vec{AM})\\cdot\\vec{BC} = \\vec{AN}\\cdot\\vec{BC} = \\frac{1}{2}(AC^2 - AB^2) = \\frac{1}{2}(81 - 49) = 16$，5 秒出答案！'
        },
        steps: [
          '拆分：$\\vec{MN} = \\vec{AN} - \\vec{AM}$。',
          '因 $AM \\perp BC$，故 $\\vec{AM}\\cdot\\vec{BC} = 0$，从而 $\\vec{MN}\\cdot\\vec{BC} = \\vec{AN}\\cdot\\vec{BC}$。',
          '由中线基底公式：$\\vec{AN}\\cdot\\vec{BC} = \\frac{1}{2}(\\vec{AC} + \\vec{AB})\\cdot(\\vec{AC} - \\vec{AB}) = \\frac{1}{2}(9^2 - 7^2) = 16$，选 C。'
        ],
        trap: '注意 $BC = 8$ 根本用不上（只要满足三角形三边不等式即可）！拆分消垂直是向量压轴最常用提速技。',
        answer: 'C（$16$）'
      },
      {
        id: 'q-vec-9-3',
        source: '2022乌鲁木齐二模 · 空间三棱锥起点拆分',
        stem: '在三棱锥 $P\\text{-}ABC$ 中，$PB = PC = 1$，$\\angle APB = \\angle APC = 90^\\circ$，$\\angle BPC = 60^\\circ$，则 $\\vec{AB} \\cdot \\vec{PC} = $（ ）\nA. $\\frac{1}{2}$    B. $\\frac{\\sqrt{3}}{2}$    C. $1$    D. $\\sqrt{2}$',
        firstStepQuiz: {
          prompt: '题目连 $PA$ 的长度都没给，怎么求 $\\vec{AB}\\cdot\\vec{PC}$？',
          options: [
            '以顶点 $P$ 为起点拆 $\\vec{AB} = \\vec{PB} - \\vec{PA}$，利用 $\\vec{PA} \\perp \\vec{PC}$ 让 $\\vec{PA}$ 自动消失',
            '设 $PA = x$ 建空间直角坐标系'
          ],
          correctIndex: 0,
          explain: '$(\\vec{PB} - \\vec{PA})\\cdot\\vec{PC} = \\vec{PB}\\cdot\\vec{PC} - 0 = 1 \\times 1 \\times \\cos 60^\\circ = \\frac{1}{2}$，3 秒秒杀！'
        },
        steps: [
          '以顶点 $P$ 为起点拆分：$\\vec{AB} = \\vec{PB} - \\vec{PA}$。',
          '$\\vec{AB}\\cdot\\vec{PC} = \\vec{PB}\\cdot\\vec{PC} - \\vec{PA}\\cdot\\vec{PC}$。',
          '由 $\\angle APC = 90^\\circ$ 得 $\\vec{PA}\\cdot\\vec{PC} = 0$，故原式 $= 1 \\times 1 \\times \\cos 60^\\circ = \\frac{1}{2}$，选 A。'
        ],
        trap: '没给 $PA$ 长度正是出题人在疯狂暗示你“拆出 $\\vec{PA}$ 并用垂直消掉它”！',
        answer: 'A（$\\frac{1}{2}$）'
      }
    ]
  },
  {
    id: 'vec-10',
    topicId: 'vector',
    title: '10.【高频拓展】等和线与三角形“四心”秒杀',
    isGapFill: true,
    triggerRule: '出现 $\\vec{OP} = x\\vec{OA} + y\\vec{OB}$ 求 $x + y$ 或 $2x + y$ 的最值/范围，或出现重心/垂心/外心/内心向量等式。',
    coreMethod:
      '① **等和线秒杀系数和**：连接 $AB$ 作为 $x + y = 1$ 的基准线，过动点 $P$ 作 $AB$ 的平行线，则 **$x + y = \\frac{\\text{平行线到 } O \\text{ 的距离}}{AB \\text{ 到 } O \\text{ 的距离}}$**（同侧为正，异侧为负）；若求 $2x + y$，改写为 $(2x)(\\frac{1}{2}\\vec{OA}) + y\\vec{OB}$，把基准点 $A$ 缩到中点 $A\'$！\n' +
      '② **三角形“四心”向量翻译速记**：\n' +
      '   - **重心 $G$**：$\\vec{GA} + \\vec{GB} + \\vec{GC} = \\vec{0}$；\n' +
      '   - **外心 $O$**：$|\\vec{OA}| = |\\vec{OB}| = |\\vec{OC}|$，且 $\\vec{AO}\\cdot\\vec{AB} = \\frac{1}{2}|\\vec{AB}|^2$；\n' +
      '   - **垂心 $H$**：$\\vec{HA}\\cdot\\vec{HB} = \\vec{HB}\\cdot\\vec{HC} = \\vec{HC}\\cdot\\vec{HA}$；\n' +
      '   - **内心 $I$**：角平分线方向向量 $\\lambda(\\frac{\\vec{AB}}{|\\vec{AB}|} + \\frac{\\vec{AC}}{|\\vec{AC}|})$（两单位向量相加即菱形对角线，必平分角 $A$！）。',
    redLines: [
      '用等和线凑 $px + qy$ 时，系数乘 $p$，对应基底向量必须**除以 $p$**（缩成 $\\frac{1}{p}\\vec{OA}$），千万别乘反！',
      '看到 $\\vec{AP} = \\lambda(\\frac{\\vec{AB}}{|\\vec{AB}|} + \\frac{\\vec{AC}}{|\\vec{AC}|})$（$\\lambda > 0$）立刻识别出点 $P$ 在 $\\angle A$ 的内角平分线上（必过**内心**）！'
    ],
    questions: [
      {
        id: 'q-vec-10-1',
        source: '经典母题 · 等和线秒杀系数和范围',
        stem: '给定两个长度为 $1$ 的平面向量 $\\vec{OA}$ 和 $\\vec{OB}$，它们的夹角为 $120^\\circ$，点 $C$ 在以 $O$ 为圆心的圆弧 $\\widehat{AB}$ 上运动，若 $\\vec{OC} = x\\vec{OA} + y\\vec{OB}$（$x, y \\in \\mathbb{R}$），则 $x + y$ 的最大值是（ ）\nA. $1$    B. $\\sqrt{2}$    C. $2$    D. $\\sqrt{3}$',
        firstStepQuiz: {
          prompt: '用等和线求 $x + y$ 的最大值，只需算出哪两条平行线的距离之比？',
          options: [
            '基准线 $AB$ 到 $O$ 的距离为 $\\frac{1}{2}$，圆弧切线到 $O$ 的距离为半径 $1$，比值 $\\frac{1}{1/2} = 2$！',
            '直接令 $C$ 在 $A$ 点，得 $x + y = 1$'
          ],
          correctIndex: 0,
          explain: '120° 扇形中弦 $AB$ 的弦心距为 $1 \\cdot \\cos 60^\\circ = \\frac{1}{2}$，平行移动至圆弧中点处相切，距离为 $1$，故 $(x+y)_{\\max} = \\frac{1}{1/2} = 2$！'
        },
        steps: [
          '连接 $AB$ 作为等和线 $x + y = 1$ 的基准线。',
          '在等腰 $\\triangle OAB$ 中，$OA = OB = 1, \\angle AOB = 120^\\circ$，故 $O$ 到直线 $AB$ 的距离 $d_0 = \\cos 60^\\circ = \\frac{1}{2}$。',
          '将直线 $AB$ 向外平移至与圆弧 $\\widehat{AB}$ 相切（切点为圆弧中点），此时 $O$ 到该平行线的距离 $d_{\\max} = R = 1$。',
          '由等和线定理：$(x + y)_{\\max} = \\frac{d_{\\max}}{d_0} = \\frac{1}{1/2} = 2$，选 C。'
        ],
        trap: '若夹角改成 $90^\\circ$，弦心距为 $\\frac{\\sqrt{2}}{2}$，则 $(x+y)_{\\max} = \\sqrt{2}$；等和线 5 秒通杀所有圆弧/多边形系数和！',
        answer: 'C（$2$）'
      },
      {
        id: 'q-vec-10-2',
        source: '经典母题 · 四心与单位向量角平分线',
        stem: '已知 $O$ 是平面上一定点，$A, B, C$ 是平面上不共线的三个点，动点 $P$ 满足 $\\vec{OP} = \\vec{OA} + \\lambda\\left(\\frac{\\vec{AB}}{|\\vec{AB}|} + \\frac{\\vec{AC}}{|\\vec{AC}|}\\right)$（$\\lambda \\in (0, +\\infty)$），则点 $P$ 的轨迹一定通过 $\\triangle ABC$ 的（ ）\nA. 外心    B. 内心    C. 重心    D. 垂心',
        firstStepQuiz: {
          prompt: '把 $\\vec{OA}$ 移到左边得 $\\vec{AP} = \\lambda(\\vec{e}_1 + \\vec{e}_2)$，其中 $\\vec{e}_1, \\vec{e}_2$ 是 $AB, AC$ 方向单位向量，它们的和指向哪？',
          options: [
            '两个单位向量构成菱形，其和沿 $\\angle BAC$ 的内角平分线，故必过内心！',
            '沿 $BC$ 边中线方向，故必过重心'
          ],
          correctIndex: 0,
          explain: '只有 $\\vec{AB} + \\vec{AC}$（没除模长）才沿中线过重心；除以各自模长变成单位向量之和后，沿角平分线必过内心！'
        },
        steps: [
          '移项得 $\\vec{AP} = \\vec{OP} - \\vec{OA} = \\lambda\\left(\\frac{\\vec{AB}}{|\\vec{AB}|} + \\frac{\\vec{AC}}{|\\vec{AC}|}\\right)$。',
          '因 $\\frac{\\vec{AB}}{|\\vec{AB}|}$ 与 $\\frac{\\vec{AC}}{|\\vec{AC}|}$ 是分别沿 $AB, AC$ 方向的单位向量，二者相加沿 $\\angle BAC$ 的内角平分线。',
          '又 $\\lambda > 0$，故点 $P$ 在 $\\angle BAC$ 的内角平分线射线上，必过 $\\triangle ABC$ 的内心，选 B。'
        ],
        trap: '对比记忆：$\\frac{\\vec{AB}}{|\\vec{AB}|\\cos B} + \\frac{\\vec{AC}}{|\\vec{AC}|\\cos C}$ 或 $\\vec{AP}\\cdot\\vec{BC} = 0$ 过垂心；$\\vec{AB} + \\vec{AC}$ 过重心！',
        answer: 'B（内心）'
      }
    ]
  }
]

export const VECTOR_FLASHCARDS = [
  {
    id: 'fc-vec-1',
    topicId: 'vector',
    categoryId: 'vec-1',
    front: '在 $\\triangle ABC$ 中，$D$ 在 $BC$ 上且 $\\vec{BD} = 2\\vec{DC}$，如何 2 秒写出 $\\vec{AD}$？若已知 $\\vec{CA}=\\vec{m}, \\vec{CD}=\\vec{n}$ 求 $\\vec{CB}$ 怎么防错？',
    action: '交叉权重法：$\\vec{AD} = \\frac{1}{3}\\vec{AB} + \\frac{2}{3}\\vec{AC}$（**离谁近谁系数大**）；起点统一用减法 $\\vec{CD}-\\vec{CB} = 2(\\vec{CA}-\\vec{CD})$ 移项！',
    trap: '三点共线 $\\lambda + \\mu = 1$ 必须**起点统一**；写 $\\vec{BD} = 2\\vec{DA}$ 时注意字母方向同向！'
  },
  {
    id: 'fc-vec-2',
    topicId: 'vector',
    categoryId: 'vec-1',
    front: '$AD$ 是 $\\triangle ABC$ 的 $BC$ 边中线，不给角度只给 $AB, AC$，怎么 3 秒算出 $\\vec{AD}\\cdot\\vec{BC}$？',
    action: '直接套中线基底平方差公式：$\\vec{AD}\\cdot\\vec{BC} = \\frac{1}{2}(\\vec{AC}+\\vec{AB})\\cdot(\\vec{AC}-\\vec{AB}) = \\frac{1}{2}(|\\vec{AC}|^2 - |\\vec{AB}|^2)$！',
    trap: '记住 $\\vec{BC} = \\vec{AC} - \\vec{AB}$（终点减起点），千万别写成 $AB^2 - AC^2$ 丢负号！'
  },
  {
    id: 'fc-vec-3',
    topicId: 'vector',
    categoryId: 'vec-2',
    front: '坐标下两向量夹角为**锐角**或**钝角**求参数范围，最容易丢分的隐藏步骤是什么？',
    action: '锐角：$\\vec{a}\\cdot\\vec{b} > 0$ **且排除同向共线**；钝角：$\\vec{a}\\cdot\\vec{b} < 0$ **且排除反向共线**！',
    trap: '解完点乘不等式后必须解一次 $x_1 y_2 - x_2 y_1 = 0$，挖掉夹角为 $0$ 或 $\\pi$ 的共线点！'
  },
  {
    id: 'fc-vec-4',
    topicId: 'vector',
    categoryId: 'vec-2',
    front: '看到 $\\vec{c} = \\vec{a} + t\\vec{b}$ 满足 $\\langle\\vec{a}, \\vec{c}\\rangle = \\langle\\vec{b}, \\vec{c}\\rangle$（2022新高考2卷），如何免根号秒解 $t$？',
    action: '直接约掉公共分母 $|\\vec{c}|$，列一元一次方程 $\\frac{\\vec{a}\\cdot\\vec{c}}{|\\vec{a}|} = \\frac{\\vec{b}\\cdot\\vec{c}}{|\\vec{b}|}$！（或菱形直觉：$|t\\vec{b}| = |\\vec{a}|$ 且 $t > 0$）',
    trap: '千万别把 $|\\vec{c}| = \\sqrt{(3+t)^2 + 16}$ 代进去硬算平方！'
  },
  {
    id: 'fc-vec-5',
    topicId: 'vector',
    categoryId: 'vec-3',
    front: '看到 $|\\vec{a}+\\vec{b}| = |\\vec{a}-\\vec{b}|$ 或 $(\\vec{a}+\\vec{b})\\perp(\\vec{a}-\\vec{b})$，一秒分别翻译成什么？',
    action: '$|\\vec{a}+\\vec{b}| = |\\vec{a}-\\vec{b}| \\iff \\vec{a} \\perp \\vec{b}$（矩形）；$(\\vec{a}+\\vec{b})\\perp(\\vec{a}-\\vec{b}) \\iff |\\vec{a}| = |\\vec{b}|$（菱形）！',
    trap: '遇到双模长等式（如 $|\\vec{a}+\\vec{b}| = |2\\vec{a}-\\vec{b}|$），果断两边平方消去交叉项 $2\\vec{a}\\cdot\\vec{b}$！'
  },
  {
    id: 'fc-vec-6',
    topicId: 'vector',
    categoryId: 'vec-3',
    front: '看到单位向量 $\\vec{e}$ 满足 $\\vec{a}\\cdot\\vec{e} = 2$ 且 $|\\vec{a} - \\lambda\\vec{e}| = 1$，怎么求 $|\\vec{a}|$ 的最大值？',
    action: '直接把 $|\\vec{a} - \\lambda\\vec{e}| = 1$ 两边平方，把 $|\\vec{a}|^2$ 整理成关于 $\\lambda$ 的开口向下二次函数配方求最值！',
    trap: '别忘最后对 $|\\vec{a}|^2_{\\max}$ 开根号！'
  },
  {
    id: 'fc-vec-7',
    topicId: 'vector',
    categoryId: 'vec-4',
    front: '看到 $M$ 是 $\\triangle ABC$ 的**外接圆圆心**，求 $\\vec{AM}\\cdot\\vec{AB}$ 或 $\\vec{AN}\\cdot\\vec{AM}$（$N$ 为 $BC$ 中点），5 秒公式是什么？',
    action: '外心在弦上的投影即弦中点，直接秒出 **$\\vec{AM}\\cdot\\vec{AB} = \\frac{1}{2}|\\vec{AB}|^2$**，$\\vec{AM}\\cdot\\vec{AC} = \\frac{1}{2}|\\vec{AC}|^2$！',
    trap: '注意必须共起点 $A$！如果题干是 $\\vec{MA}\\cdot\\vec{AB}$，加负号变 $-\\frac{1}{2}|\\vec{AB}|^2$！'
  },
  {
    id: 'fc-vec-8',
    topicId: 'vector',
    categoryId: 'vec-4',
    front: '$\\vec{a}$ 在 $\\vec{b}$ 方向上的**投影**和**投影向量**分别怎么写？',
    action: '投影（实数）$= \\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{b}|}$；**投影向量** $= \\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{b}|^2}\\vec{b}$！',
    trap: '投影向量的分母是 $|\\vec{b}|^2$（带平方！），且方向一定是沿着“在谁上”的那个向量 $\\vec{b}$！'
  },
  {
    id: 'fc-vec-9',
    topicId: 'vector',
    categoryId: 'vec-5',
    front: '没有给坐标，但给了 $|\\vec{a}|=|\\vec{b}|=2$ 夹角 $60^\\circ$ 且 $|\\vec{c}-\\vec{a}| \\le 1$，求 $\\vec{b}\\cdot\\vec{c}$ 范围怎么最快？',
    action: '① 换元秒杀：令 $\\vec{u}=\\vec{c}-\\vec{a}$（$|\\vec{u}|\\le 1$），$\\vec{b}\\cdot\\vec{c} = \\vec{b}\\cdot\\vec{a} + \\vec{b}\\cdot\\vec{u}$；② 或直接建系设 $\\vec{b}=(2,0), \\vec{a}=(1,\\sqrt{3})$！',
    trap: '见到 $|\\vec{c}-\\vec{a}| \\le r$，条件反射就是“以 $A$ 为圆心、半径 $r$ 的圆域”！'
  },
  {
    id: 'fc-vec-10',
    topicId: 'vector',
    categoryId: 'vec-6',
    front: '见到动点 $P$ 与两定点 $A, B$ 的共起点数量积 $\\vec{PA}\\cdot\\vec{PB}$，第一反应是什么？',
    action: '取 $AB$ 中点 $M$，秒用**极化恒等式**：$\\vec{PA}\\cdot\\vec{PB} = |\\vec{PM}|^2 - |\\vec{MA}|^2$！',
    trap: '若 $P$ 在**半圆弧/线段**上（非整圆），求 $|PM|_{\\max}$ 必须检查弧/线段的端点，别盲用圆心距 $+ r$！'
  },
  {
    id: 'fc-vec-11',
    topicId: 'vector',
    categoryId: 'vec-6',
    front: '只给一个模长 $|\\vec{a} - \\vec{b}| = k$，怎么一步写出 $\\vec{a}\\cdot\\vec{b}$ 的最小值？',
    action: '代数极化恒等式：$\\vec{a}\\cdot\\vec{b} = \\frac{1}{4}(|\\vec{a}+\\vec{b}|^2 - |\\vec{a}-\\vec{b}|^2) \\ge -\\frac{k^2}{4}$（$\\vec{a}+\\vec{b}=\\vec{0}$ 时取等）！',
    trap: '别漏掉系数 $\\frac{1}{4}$ 与负号！'
  },
  {
    id: 'fc-vec-12',
    topicId: 'vector',
    categoryId: 'vec-7',
    front: '对比：$|\\vec{a}|=|\\vec{b}|=|\\vec{a}+\\vec{b}|$ 与 $|\\vec{a}|=|\\vec{b}|=|\\vec{a}-\\vec{b}|$，两者的 $\\langle\\vec{a}, \\vec{b}\\rangle$ 分别是多少？',
    action: '和等于边长 $\\Rightarrow \\langle\\vec{a}, \\vec{b}\\rangle = 120^\\circ$；差等于边长 $\\Rightarrow \\langle\\vec{a}, \\vec{b}\\rangle = 60^\\circ$！',
    trap: '画菱形一眼看清：短对角线 $=$ 边长时，邻边夹角是 $120^\\circ$！'
  },
  {
    id: 'fc-vec-13',
    topicId: 'vector',
    categoryId: 'vec-7',
    front: '已知 $|\\vec{b}| = 2$，且 $\\vec{a}$ 与 $\\vec{b} - \\vec{a}$ 的夹角为 $150^\\circ$，怎么 5 秒求 $|\\vec{a}|$ 最大值？',
    action: '画向量三角形，定边 $\\vec{b}$ 对定内角 $180^\\circ - 150^\\circ = 30^\\circ$，由正弦定理 $|\\vec{a}|_{\\max} = 2R = \\frac{2}{\\sin 30^\\circ} = 4$！',
    trap: '$\\vec{a}$ 与 $\\vec{b}-\\vec{a}$ 首尾相接，向量夹角是三角形**外角**，千万记得取补角！'
  },
  {
    id: 'fc-vec-14',
    topicId: 'vector',
    categoryId: 'vec-8',
    front: '已知 $p\\vec{a} + q\\vec{b} + r\\vec{c} = \\vec{0}$ 及三者模长，求单个点乘 $\\vec{a}\\cdot\\vec{b}$ 和求轮换和 $\\vec{a}\\cdot\\vec{b}+\\vec{b}\\cdot\\vec{c}+\\vec{c}\\cdot\\vec{a}$ 分别怎么起手？',
    action: '求单个 $\\vec{a}\\cdot\\vec{b}$：**把 $\\vec{c}$ 移到另一边再平方**；若系数全为 $1$ 求轮换和：直接 $(\\vec{a}+\\vec{b}+\\vec{c})^2 = 0$ 展开！',
    trap: '同时盯紧系数乘模长是否凑成 $3\\text{-}4\\text{-}5$ 等勾股数，若凑成直接秒出垂直！'
  },
  {
    id: 'fc-vec-15',
    topicId: 'vector',
    categoryId: 'vec-9',
    front: '$AM, AN$ 分别是 $\\triangle ABC$ 的 $BC$ 边上的高和中线，怎么 5 秒算 $\\vec{MN}\\cdot\\vec{BC}$？',
    action: '拆成 $\\vec{MN} = \\vec{AN} - \\vec{AM}$，高线 $\\vec{AM}\\cdot\\vec{BC} = 0$ 自动消失，直接化为 $\\vec{AN}\\cdot\\vec{BC} = \\frac{1}{2}(AC^2 - AB^2)$！',
    trap: '凡是遇到高线、外作正方形、三棱锥直角棱，第一反应都是“拆成垂直项 + 好算项”！'
  },
  {
    id: 'fc-vec-16',
    topicId: 'vector',
    categoryId: 'vec-10',
    front: '看到 $\\vec{OP} = x\\vec{OA} + y\\vec{OB}$ 求 $x + y$ 最值，或 $\\vec{AP} = \\lambda(\\frac{\\vec{AB}}{|\\vec{AB}|} + \\frac{\\vec{AC}}{|\\vec{AC}|})$，分别秒出什么？',
    action: '前者用**等和线**：$x + y = \\frac{d_P}{d_{AB}}$（平行线距离比）；后者两单位向量相加沿角平分线，轨迹必过**内心**！',
    trap: '若求 $2x + y$，把基底改成 $\\frac{1}{2}\\vec{OA}$ 再连新基准线，别把倍数乘反！'
  }
]

export const VECTOR_CHECKLIST = [
  {
    id: 'chk-vec-1',
    topicId: 'vector',
    name: '1. 线性运算、交叉权重分点与三点共线',
    defaultStatus: 'todo',
    note: '离谁近谁系数大；三点共线 $\\lambda+\\mu=1$ 必须统一起点；中线点乘秒杀 $\\vec{AD}\\cdot\\vec{BC} = \\frac{1}{2}(AC^2 - AB^2)$。'
  },
  {
    id: 'chk-vec-2',
    topicId: 'vector',
    name: '2. 坐标平行垂直、等夹角约分与锐钝角排共线',
    defaultStatus: 'todo',
    note: '锐角/钝角必排同向/反向共线！等夹角 $\\langle\\vec{a},\\vec{c}\\rangle=\\langle\\vec{b},\\vec{c}\\rangle$ 直接约掉 $|\\vec{c}|$ 免根号。'
  },
  {
    id: 'chk-vec-3',
    topicId: 'vector',
    name: '3. 平方处理线性组合模长与四大隐含垂直',
    defaultStatus: 'todo',
    note: '双模长等式果断双平方消交叉项；熟记 $|\\vec{a}+\\vec{b}|=|\\vec{a}-\\vec{b}| \\iff \\vec{a}\\perp\\vec{b}$ 与二次函数求 $|\\vec{a}|$ 最值。'
  },
  {
    id: 'chk-vec-4',
    topicId: 'vector',
    name: '4. 点乘几何投影、外心半弦方与投影向量公式',
    defaultStatus: 'todo',
    note: '外心 $\\vec{AM}\\cdot\\vec{AB} = \\frac{1}{2}AB^2$；投影向量 $= \\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{b}|^2}\\vec{b}$（分母带平方！）。'
  },
  {
    id: 'chk-vec-5',
    topicId: 'vector',
    name: '5. 建系大法（矩形/定角定长/圆域最值）',
    defaultStatus: 'todo',
    note: '直角图形直接建系；无图定长定角也可设坐标，见到 $|\\vec{c}-\\vec{a}|\\le r$ 立刻联想圆域或换元 $\\vec{u}=\\vec{c}-\\vec{a}$。'
  },
  {
    id: 'chk-vec-6',
    topicId: 'vector',
    name: '6. 极化恒等式（几何中点版 + 代数最值版）',
    defaultStatus: 'blindspot',
    note: '$\\vec{PA}\\cdot\\vec{PB} = |PM|^2 - |MA|^2$；注意动点在半圆弧/线段上时必须核对端点！'
  },
  {
    id: 'chk-vec-7',
    topicId: 'vector',
    name: '7. 向量几何意义（菱形 $120^\\circ/60^\\circ$ 与定边定角正弦定理）',
    defaultStatus: 'blindspot',
    note: '和等边长夹角 $120^\\circ$、差等边长 $60^\\circ$；首尾相接夹角是三角形外角，正弦定理 $2R$ 秒杀模最值。'
  },
  {
    id: 'chk-vec-8',
    topicId: 'vector',
    name: '8. 三向量和为零（移项孤立平方 & 勾股数识别）',
    defaultStatus: 'todo',
    note: '求单点乘移第三项平方；求轮换和整体平方；看到 $3\\text{-}4\\text{-}5$ 模长秒判垂直。'
  },
  {
    id: 'chk-vec-9',
    topicId: 'vector',
    name: '9. 数量积拆分大法（拆成垂直项消元）',
    defaultStatus: 'todo',
    note: '外作正方形、高与中线、三棱锥直角棱，统一起点拆出垂直项直接清零。'
  },
  {
    id: 'chk-vec-10',
    topicId: 'vector',
    name: '10. 等和线与三角形“四心”向量翻译',
    defaultStatus: 'blindspot',
    note: '等和线看平行线距离比；单位向量和 $\\frac{\\vec{AB}}{|\\vec{AB}|}+\\frac{\\vec{AC}}{|\\vec{AC}|}$ 必过内心，普通向量和过重心。'
  }
]
