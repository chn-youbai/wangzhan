// 解三角形选填模块完整数据集
// 融合《2027高考数学高分必刷千题册·经典重点册（上）》解三角形选填全15大题型（81道母题精华）
// 覆盖：正弦边角互化与sin一角=sin另两角和、余弦面积与整体代换、aA模型最值与锐角限制、
//       两角和差弦与判形状、角平分线与中线定理、两角函数相等与A=2B翻译、两边比值范围与阿氏圆、
//       射影定理与几何作高秒杀、正切恒等式、图形组合与三角形解的个数判定

export const TRIANGLE_CATEGORIES = [
  {
    id: 'tri-1',
    topicId: 'triangle',
    title: '1. 正弦定理边角互化与“$\\sin$ 一角 $= \\sin$ 另两角和”',
    triggerRule: '等式中出现边与 $\\sin$ 的齐次组合（如 $b\\sin A + a\\cos B = 0$），或出现两个角的正余弦混合方程需要消角。',
    coreMethod:
      '① **边角互化齐次原则**：只要等式左右关于边 $a, b, c$（或 $\\sin A, \\sin B, \\sin C$）次数一致，立刻用正弦定理 $a = 2R\\sin A$ 互化；化完后能约去公共正弦因子（因 $\\sin A > 0$，**放心约分**！）。\n' +
      '② **$\\sin$ 一角 $= \\sin$ 另两角和**：遇到三个角混在一起（如 $\\sin B + \\sin A(\\sin C - \\cos C) = 0$），立刻把**孤立的那个角**替换为 $\\sin B = \\sin(A + C)$ 并展开，必有两项自动抵消！\n' +
      '③ **大边对大角防漏/排增**：用正弦定理算出 $\\sin B = \\frac{\\sqrt{2}}{2}$ 后，**必须对比已知边长大小**（大边对大角）决定取锐角还是两解！',
    redLines: [
      '边角互化必须是**齐次式**！遇到 $a\\sin B = b\\cos A$ 可以直接互化，但遇到 $a + b = \\sin C$ 绝对不能把边换成 $\\sin$！',
      '在 $\\triangle ABC$ 中，$\\sin A > 0$ 恒成立可放心约掉，但 **$\\cos A$ 可能为 $0$**（$A = 90^\\circ$），约 $\\cos A$ 前必须单独验证 $\\cos A = 0$ 是否成立！',
      '算出 $\\sin B = k$ 后千万别直接只写锐角，务必用“大边对大角”或“内角和 $< 180^\\circ$”检验是否有钝角解！'
    ],
    questions: [
      {
        id: 'q-tri-1-1',
        source: '2017新课标3卷 · 正弦定理大边对大角',
        stem: '$\\triangle ABC$ 的内角 $A, B, C$ 的对边分别为 $a, b, c$，已知 $C = 60^\\circ$，$b = \\sqrt{6}$，$c = 3$，则 $A = $ ______。',
        firstStepQuiz: {
          prompt: '由正弦定理算出 $\\sin B = \\frac{\\sqrt{2}}{2}$ 后，$B$ 能取 $135^\\circ$ 吗？',
          options: [
            '不能！因为 $b = \\sqrt{6} < c = 3$，大边对大角知 $B < C = 60^\\circ$，故 $B = 45^\\circ$',
            '可以，$B = 45^\\circ$ 或 $135^\\circ$，所以 $A$ 有两解'
          ],
          correctIndex: 0,
          explain: '$b < c \\Rightarrow B < C = 60^\\circ$（况且 $135^\\circ + 60^\\circ > 180^\\circ$），故 $B = 45^\\circ$ 唯一，$A = 75^\\circ$！'
        },
        steps: [
          '由正弦定理：$\\frac{b}{\\sin B} = \\frac{c}{\\sin C} \\Rightarrow \\sin B = \\frac{\\sqrt{6} \\cdot \\frac{\\sqrt{3}}{2}}{3} = \\frac{\\sqrt{2}}{2}$。',
          '因为 $b = \\sqrt{6} < c = 3$，所以 $B < C = 60^\\circ$，故 $B = 45^\\circ$。',
          '由三角形内角和得 $A = 180^\\circ - 60^\\circ - 45^\\circ = 75^\\circ$。'
        ],
        trap: '算出 $\\sin B$ 后顺手比较一下 $b$ 和 $c$ 的大小，1 秒排掉增根！',
        answer: '$75^\\circ$（或 $\\frac{5\\pi}{12}$）'
      },
      {
        id: 'q-tri-1-2',
        source: '2019新课标2文 · 边角互化约 $\\sin$',
        stem: '$\\triangle ABC$ 的内角 $A, B, C$ 的对边分别为 $a, b, c$，已知 $b\\sin A + a\\cos B = 0$，则 $B = $ ______。',
        firstStepQuiz: {
          prompt: '看到 $b\\sin A + a\\cos B = 0$，第一步动作是？',
          options: [
            '边化角得 $\\sin B\\sin A + \\sin A\\cos B = 0$，因 $\\sin A > 0$ 直接约掉，得 $\\tan B = -1$',
            '把 $\\cos B$ 用余弦定理全部展开成边'
          ],
          correctIndex: 0,
          explain: '左右关于边是一次齐次式，边化角后直接约掉 $\\sin A > 0$，3 秒出 $\\tan B = -1 \\Rightarrow B = \\frac{3\\pi}{4}$！'
        },
        steps: [
          '由正弦定理边化角：$\\sin B\\sin A + \\sin A\\cos B = 0$。',
          '因 $A \\in (0, \\pi)$，故 $\\sin A > 0$，两边同除以 $\\sin A$ 得 $\\sin B + \\cos B = 0$。',
          '得 $\\tan B = -1$，又 $B \\in (0, \\pi)$，故 $B = \\frac{3\\pi}{4}$（$135^\\circ$）。'
        ],
        trap: '注意 $B \\in (0, \\pi)$ 中 $\\tan B = -1$ 对应 $135^\\circ$（别写成 $-45^\\circ$）。',
        answer: '$\\frac{3\\pi}{4}$（或 $135^\\circ$）'
      },
      {
        id: 'q-tri-1-3',
        source: '千题册上册 题009 · $\\sin$ 一角 $= \\sin$ 另两角和',
        stem: '$\\triangle ABC$ 的内角 $A, B, C$ 的对边分别为 $a, b, c$，已知 $\\sin B + \\sin A(\\sin C - \\cos C) = 0$，$a = 2$，$c = \\sqrt{2}$，则 $C = $（ ）\nA. $\\frac{\\pi}{12}$    B. $\\frac{\\pi}{6}$    C. $\\frac{\\pi}{4}$    D. $\\frac{\\pi}{3}$',
        firstStepQuiz: {
          prompt: '式子里出现孤立的 $\\sin B$ 以及 $A, C$ 的乘积项，破题第一步是？',
          options: [
            '把 $\\sin B$ 换成 $\\sin(A + C) = \\sin A\\cos C + \\cos A\\sin C$，正好消掉 $-\\sin A\\cos C$',
            '把 $\\sin C - \\cos C$ 用辅助角公式合起来'
          ],
          correctIndex: 0,
          explain: '替换 $\\sin B = \\sin(A+C)$ 展开后，$-\\sin A\\cos C$ 与 $+\\sin A\\cos C$ 瞬间抵消，留下 $\\sin C(\\cos A + \\sin A) = 0$！'
        },
        steps: [
          '将 $\\sin B = \\sin(A + C) = \\sin A\\cos C + \\cos A\\sin C$ 代入原式。',
          '化简得 $\\cos A\\sin C + \\sin A\\sin C = 0 \\Rightarrow \\sin C(\\sin A + \\cos A) = 0$。',
          '因 $\\sin C > 0$，得 $\\tan A = -1 \\Rightarrow A = \\frac{3\\pi}{4}$。',
          '由正弦定理：$\\frac{2}{\\sin\\frac{3\\pi}{4}} = \\frac{\\sqrt{2}}{\\sin C} \\Rightarrow \\sin C = \\frac{1}{2}$，又 $A$ 为钝角故 $C$ 为锐角，$C = \\frac{\\pi}{6}$，选 B。'
        ],
        trap: '记住“两角成对、一角孤立”必换孤立角 $\\sin B = \\sin(A+C)$！',
        answer: 'B（$\\frac{\\pi}{6}$）'
      }
    ]
  },
  {
    id: 'tri-2',
    topicId: 'triangle',
    title: '2. 余弦定理、面积公式与整体配凑结构',
    triggerRule: '出现 $a^2 + b^2 - c^2$、$(a+b)^2 - c^2$、周长 $+$ 面积 $+$ 一角求对边，或已知三边比例求角。',
    coreMethod:
      '① **余弦面积联动金组合**：看到 $(a^2 + c^2 - b^2)$ 立刻替换成 **$2ac\\cos B$**；看到 $S = \\frac{\\sqrt{3}}{4}(a^2 + b^2 - c^2)$ 立刻化成 $\\frac{1}{2}ab\\sin C = \\frac{\\sqrt{3}}{4}\\cdot 2ab\\cos C \\Rightarrow \\tan C = \\sqrt{3}$！\n' +
      '② **周长+面积+一角求对边**：已知 $a + b + c = L$、面积 $S$ 与角 $A$，先用面积秒出 **$bc$**，再用 $b + c = L - a$ 代入余弦定理 **$a^2 = (b+c)^2 - 2bc(1 + \\cos A)$**，展开后 $a^2$ 自动抵消，直接变一元一次方程求 $a$！\n' +
      '③ **角边平方齐次转化**：遇到 $a\\sin A - b\\sin B = 4c\\sin C$ 立刻边化边成 **$a^2 - b^2 = 4c^2$**，再代入余弦定理秒求比例！',
    redLines: [
      '用 $(a^2 + c^2 - b^2)\\tan B = \\sqrt{3}ac$ 化简出 $\\sin B = \\frac{\\sqrt{3}}{2}$ 时，**别忘了检验 $\\tan B$ 有意义（$B \\ne \\frac{\\pi}{2}$）**，且 $B = \\frac{\\pi}{3}$ 和 $\\frac{2\\pi}{3}$ **两解均合法**！',
      '已知 $\\sin A : \\sin B : \\sin C = 6 : 5 : 4$ 直接设 $a = 6, b = 5, c = 4$ 算余弦，别带多余的比例系数 $k$！'
    ],
    questions: [
      {
        id: 'q-tri-2-1',
        source: '千题册上册 题018 · 余弦整体结构与双解',
        stem: '在 $\\triangle ABC$ 中，角 $A, B, C$ 的对边分别为 $a, b, c$，若 $(a^2 + c^2 - b^2)\\tan B = \\sqrt{3}ac$，则角 $B$ 的值为（ ）\nA. $\\frac{\\pi}{6}$    B. $\\frac{\\pi}{3}$ 或 $\\frac{2\\pi}{3}$    C. $\\frac{\\pi}{3}$    D. $\\frac{\\pi}{6}$ 或 $\\frac{5\\pi}{6}$',
        firstStepQuiz: {
          prompt: '看到 $(a^2 + c^2 - b^2)\\tan B = \\sqrt{3}ac$，第一步把 $a^2 + c^2 - b^2$ 换成什么？',
          options: [
            '换成 $2ac\\cos B$，与 $\\tan B = \\frac{\\sin B}{\\cos B}$ 相乘正好约掉 $\\cos B$ 得 $\\sin B = \\frac{\\sqrt{3}}{2}$',
            '把 $\\tan B$ 留着，用正弦定理化边'
          ],
          correctIndex: 0,
          explain: '$2ac\\cos B \\cdot \\frac{\\sin B}{\\cos B} = \\sqrt{3}ac \\Rightarrow \\sin B = \\frac{\\sqrt{3}}{2}$，且 $B = \\frac{\\pi}{3}$ 或 $\\frac{2\\pi}{3}$ 均满足 $\\cos B \\ne 0$！'
        },
        steps: [
          '由余弦定理得 $a^2 + c^2 - b^2 = 2ac\\cos B$。',
          '代入原式：$2ac\\cos B \\cdot \\frac{\\sin B}{\\cos B} = \\sqrt{3}ac \\Rightarrow \\sin B = \\frac{\\sqrt{3}}{2}$。',
          '因 $B \\in (0, \\pi)$ 且 $B \\ne \\frac{\\pi}{2}$，故 $B = \\frac{\\pi}{3}$ 或 $\\frac{2\\pi}{3}$，选 B。'
        ],
        trap: 'C 选项只写了 $\\frac{\\pi}{3}$ 是典型漏钝角解！$\\sin B = \\frac{\\sqrt{3}}{2}$ 无其他限制时必有两解！',
        answer: 'B（$\\frac{\\pi}{3}$ 或 $\\frac{2\\pi}{3}$）'
      },
      {
        id: 'q-tri-2-2',
        source: '千题册上册 题024 · 周长+面积+一角求对边',
        stem: '若 $\\triangle ABC$ 的周长为 $20$，面积为 $10\\sqrt{3}$，$A = 60^\\circ$，则 $a$ 的值为（ ）\nA. $5$    B. $6$    C. $7$    D. $8$',
        firstStepQuiz: {
          prompt: '已知周长 $a+b+c=20$、面积 $10\\sqrt{3}$ 和 $A=60^\\circ$，怎么不求 $b, c$ 直接秒出 $a$？',
          options: [
            '先由面积求 $bc = 40$，再把 $b+c = 20 - a$ 代入 $a^2 = (b+c)^2 - 3bc$，$a^2$ 自动消掉！',
            '把 $b, c$ 联立解方程组分别求出来'
          ],
          correctIndex: 0,
          explain: '$a^2 = (20-a)^2 - 120 = 400 - 40a + a^2 - 120 \\Rightarrow 40a = 280 \\Rightarrow a = 7$，10 秒搞定！'
        },
        steps: [
          '由面积公式：$S = \\frac{1}{2}bc\\sin 60^\\circ = \\frac{\\sqrt{3}}{4}bc = 10\\sqrt{3} \\Rightarrow bc = 40$。',
          '由周长得 $b + c = 20 - a$。',
          '代入余弦定理：$a^2 = b^2 + c^2 - bc = (b+c)^2 - 3bc = (20-a)^2 - 120$。',
          '化简得 $40a = 280 \\Rightarrow a = 7$，选 C。'
        ],
        trap: '记住变形：$b^2 + c^2 - 2bc\\cos A = (b+c)^2 - 2bc(1 + \\cos A)$，把 $A = 60^\\circ$ 记死就是 $(b+c)^2 - 3bc$！',
        answer: 'C（$7$）'
      },
      {
        id: 'q-tri-2-3',
        source: '2019新课标1文 · 正余弦综合求边比',
        stem: '$\\triangle ABC$ 的内角 $A, B, C$ 的对边分别为 $a, b, c$，已知 $a\\sin A - b\\sin B = 4c\\sin C$，$\\cos A = -\\frac{1}{4}$，则 $\\frac{b}{c} = $（ ）\nA. $6$    B. $5$    C. $4$    D. $3$',
        firstStepQuiz: {
          prompt: '看到 $a\\sin A - b\\sin B = 4c\\sin C$，第一步怎么处理？',
          options: [
            '由正弦定理把 $\\sin A, \\sin B, \\sin C$ 换成 $a, b, c$，得 $a^2 - b^2 = 4c^2$，再代入 $\\cos A$ 公式',
            '把 $a, b, c$ 全部换成 $\\sin A, \\sin B, \\sin C$'
          ],
          correctIndex: 0,
          explain: '条件给了 $\\cos A$（边的二次式），所以果断角化边得 $a^2 - b^2 = 4c^2$，代入 $\\cos A = \\frac{b^2+c^2-a^2}{2bc}$ 瞬间消掉 $a^2$ 和 $b^2$！'
        },
        steps: [
          '由正弦定理角化边得 $a^2 - b^2 = 4c^2$，即 $b^2 - a^2 = -4c^2$。',
          '代入余弦定理：$\\cos A = \\frac{b^2 + c^2 - a^2}{2bc} = \\frac{-4c^2 + c^2}{2bc} = -\\frac{3c}{2b}$。',
          '由 $-\\frac{3c}{2b} = -\\frac{1}{4}$ 得 $\\frac{b}{c} = 6$，选 A。'
        ],
        trap: '负号别算错！$b^2 - a^2 = -4c^2$，加上 $c^2$ 得 $-3c^2$，正好与 $\\cos A = -\\frac{1}{4}$ 同负消号。',
        answer: 'A（$6$）'
      },
      {
        id: 'q-tri-2-4',
        source: '2021全国乙卷文 · 面积+余弦整体代换',
        stem: '记 $\\triangle ABC$ 的内角 $A, B, C$ 的对边分别为 $a, b, c$，面积为 $\\sqrt{3}$，$B = 60^\\circ$，$a^2 + c^2 = 3ac$，则 $b = $ ______。',
        firstStepQuiz: {
          prompt: '已知 $a^2 + c^2 = 3ac$ 和 $B = 60^\\circ$，怎么直接用 $ac$ 表示 $b^2$？',
          options: [
            '$b^2 = a^2 + c^2 - ac = 3ac - ac = 2ac$，再用面积算出 $ac = 4$ 即可',
            '先联立解出 $a$ 和 $c$ 的具体值'
          ],
          correctIndex: 0,
          explain: '整体代换：$S = \\frac{\\sqrt{3}}{4}ac = \\sqrt{3} \\Rightarrow ac = 4$，$b^2 = 2ac = 8 \\Rightarrow b = 2\\sqrt{2}$！'
        },
        steps: [
          '由面积 $S = \\frac{1}{2}ac\\sin 60^\\circ = \\frac{\\sqrt{3}}{4}ac = \\sqrt{3}$，得 $ac = 4$。',
          '由余弦定理：$b^2 = a^2 + c^2 - 2ac\\cos 60^\\circ = 3ac - ac = 2ac = 8$。',
          '故 $b = 2\\sqrt{2}$。'
        ],
        trap: '不要试图去解 $a$ 和 $c$ 各自是多少（是无理数），全部保留整体 $ac$ 即可！',
        answer: '$2\\sqrt{2}$'
      }
    ]
  },
  {
    id: 'tri-3',
    topicId: 'triangle',
    title: '3. $aA$ 模型（知一边及对角求面积/周长/线性组合最值）',
    triggerRule: '已知一边及其对角（如 $a = 3, A = 60^\\circ$），求面积、周长、$b + \\lambda c$ 的最大值或**锐角三角形**下的取值范围。',
    coreMethod:
      '① **普通三角形求最大值（基本不等式秒杀）**：\n' +
      '   - 求面积 $S$ 最大值：余弦定理 $a^2 = b^2 + c^2 - 2bc\\cos A \\ge 2bc(1 - \\cos A)$ 直接卡出 $bc$ 上界（$b = c$ 时取等）；\n' +
      '   - 求周长 $a + b + c$ 最大值：改写 $a^2 = (b+c)^2 - 2bc(1 + \\cos A) \\ge (b+c)^2 - \\frac{1 + \\cos A}{2}(b+c)^2$（即 $bc \\le (\\frac{b+c}{2})^2$），同样在 $b = c$ 取等！\n' +
      '② **带系数线性组合（如 $b + \\sqrt{3}c$）或锐角三角形范围（必用正弦定理化角！）**：\n' +
      '   - 用 $b = 2R\\sin B, c = 2R\\sin(\\pi - A - B)$ 全部化成关于单角 $B$ 的三角函数，辅助角合二为一！\n' +
      '   - **锐角三角形红线**：必须同时满足 $0 < B < \\frac{\\pi}{2}$ **且** $0 < \\pi - A - B < \\frac{\\pi}{2}$，卡出 $B \\in (\\frac{\\pi}{2} - A, \\frac{\\pi}{2})$！',
    redLines: [
      '只要题干出现“**锐角 $\\triangle ABC$**”，绝对不能用基本不等式求范围（基本不等式只能求上界，求不出下界）！必须用正弦定理化单角 + 双重锐角约束！',
      '求 $b + \\sqrt{3}c$（系数不同！）的最大值时，取等点不再是 $b = c$，必须用正弦定理边化角 + 辅助角公式 $\\sqrt{M^2 + N^2}$！'
    ],
    questions: [
      {
        id: 'q-tri-3-1',
        source: '千题册上册 题038 · 锐角三角形 $aA$ 模型面积范围',
        stem: '在锐角 $\\triangle ABC$ 中，$2\\sqrt{3}\\cos^2\\frac{A}{2} = 3\\sin A$，$BC = 3$，则 $\\triangle ABC$ 面积的取值范围为（ ）\nA. $(\\frac{3\\sqrt{3}}{2}, 2\\sqrt{3}]$    B. $(2\\sqrt{3}, 3\\sqrt{3}]$    C. $(\\frac{3\\sqrt{3}}{2}, \\frac{9\\sqrt{3}}{4}]$    D. $(2\\sqrt{3}, \\frac{9\\sqrt{3}}{4}]$',
        firstStepQuiz: {
          prompt: '算出 $A = 60^\\circ, a = 3$ 后，由“锐角 $\\triangle ABC$”卡出角 $B$ 的范围是？',
          options: [
            '$B \\in (30^\\circ, 90^\\circ)$（由 $0 < B < 90^\\circ$ 且 $0 < 120^\\circ - B < 90^\\circ$ 联立）',
            '$B \\in (0^\\circ, 90^\\circ)$'
          ],
          correctIndex: 0,
          explain: '漏掉 $C = 120^\\circ - B < 90^\\circ \\Rightarrow B > 30^\\circ$ 就会把下界算成 $0$！双重锐角约束是锐角题命门！'
        },
        steps: [
          '由 $2\\sqrt{3}\\cos^2\\frac{A}{2} = 6\\sin\\frac{A}{2}\\cos\\frac{A}{2}$ 且 $\\cos\\frac{A}{2} > 0$，得 $\\tan\\frac{A}{2} = \\frac{\\sqrt{3}}{3} \\Rightarrow A = 60^\\circ$。',
          '由正弦定理：$2R = \\frac{3}{\\sin 60^\\circ} = 2\\sqrt{3}$，故 $S = \\frac{1}{2}bc\\sin 60^\\circ = 3\\sqrt{3}\\sin B\\sin(120^\\circ - B)$。',
          '积化和差/展开：$\\sin B\\sin(120^\\circ - B) = \\frac{1}{2}\\cos(2B - 120^\\circ) + \\frac{1}{4}$。',
          '由锐角条件 $\\begin{cases} 0 < B < 90^\\circ \\\\ 0 < 120^\\circ - B < 90^\\circ \\end{cases} \\Rightarrow B \\in (30^\\circ, 90^\\circ) \\Rightarrow 2B - 120^\\circ \\in (-60^\\circ, 60^\\circ)$。',
          '得 $\\cos(2B - 120^\\circ) \\in (\\frac{1}{2}, 1]$，故 $S \\in (\\frac{3\\sqrt{3}}{2}, \\frac{9\\sqrt{3}}{4}]$，选 C。'
        ],
        trap: '最大值 $B = 60^\\circ$（等边三角形）可取闭区间，端点 $B = 30^\\circ / 90^\\circ$ 为直角三角形不可取（开区间）！',
        answer: 'C（$(\\frac{3\\sqrt{3}}{2}, \\frac{9\\sqrt{3}}{4}]$）'
      },
      {
        id: 'q-tri-3-2',
        source: '千题册上册 题040 · 非对称线性组合最值',
        stem: '在 $\\triangle ABC$ 中，$AB = 2$，$C = \\frac{\\pi}{6}$，则 $AC + \\sqrt{3}BC$ 的最大值为（ ）\nA. $\\sqrt{7}$    B. $2\\sqrt{7}$    C. $3\\sqrt{7}$    D. $4\\sqrt{7}$',
        firstStepQuiz: {
          prompt: '求 $b + \\sqrt{3}a$ 的最大值，能直接设 $a = b$ 用基本不等式吗？',
          options: [
            '不能！两项系数不同，必须用正弦定理边化角：$b + \\sqrt{3}a = 4[\\sin(\\frac{5\\pi}{6} - A) + \\sqrt{3}\\sin A]$，再用辅助角秒杀',
            '直接令 $a = b$ 代入余弦定理'
          ],
          correctIndex: 0,
          explain: '正弦定理 $2R = \\frac{2}{\\sin 30^\\circ} = 4$，化角后合并成 $2(\\cos A + 3\\sqrt{3}\\sin A)$，最大值直接 $\\sqrt{1+27} \\times 2 = 4\\sqrt{7}$！'
        },
        steps: [
          '由正弦定理：$2R = \\frac{AB}{\\sin C} = \\frac{2}{1/2} = 4$，故 $AC = 4\\sin B, BC = 4\\sin A$。',
          '将 $B = \\frac{5\\pi}{6} - A$ 代入：$AC + \\sqrt{3}BC = 4[\\sin(\\frac{5\\pi}{6} - A) + \\sqrt{3}\\sin A]$。',
          '展开合并：$4(\\frac{1}{2}\\cos A + \\frac{\\sqrt{3}}{2}\\sin A + \\sqrt{3}\\sin A) = 2(\\cos A + 3\\sqrt{3}\\sin A)$。',
          '由辅助角公式：最大值为 $2\\sqrt{1^2 + (3\\sqrt{3})^2} = 2\\sqrt{28} = 4\\sqrt{7}$，选 D。'
        ],
        trap: '注意校验取等时 $A \\in (0, \\frac{5\\pi}{6})$：$\\tan A = 3\\sqrt{3} > 0$，对应锐角 $A$ 合法可取到！',
        answer: 'D（$4\\sqrt{7}$）'
      },
      {
        id: 'q-tri-3-3',
        source: '2020新课标2理 · $aA$ 模型周长最大值',
        stem: '在 $\\triangle ABC$ 中，$\\sin^2 A - \\sin^2 B - \\sin^2 C = \\sin B\\sin C$，若 $BC = 3$，则 $\\triangle ABC$ 周长的最大值为 ______。',
        firstStepQuiz: {
          prompt: '由 $\\sin^2 A - \\sin^2 B - \\sin^2 C = \\sin B\\sin C$ 立刻角化边得出角 $A$ 是多少？',
          options: [
            '$a^2 - b^2 - c^2 = bc \\Rightarrow \\cos A = -\\frac{1}{2} \\Rightarrow A = 120^\\circ$',
            '$A = 60^\\circ$'
          ],
          correctIndex: 0,
          explain: '注意符号：$b^2 + c^2 - a^2 = -bc \\Rightarrow \\cos A = -\\frac{1}{2} \\Rightarrow A = 120^\\circ$！然后用 $9 = (b+c)^2 - bc \\ge \\frac{3}{4}(b+c)^2$ 秒出 $b+c \\le 2\\sqrt{3}$！'
        },
        steps: [
          '角化边：$a^2 - b^2 - c^2 = bc \\Rightarrow \\cos A = \\frac{b^2+c^2-a^2}{2bc} = -\\frac{1}{2} \\Rightarrow A = 120^\\circ$。',
          '由余弦定理：$9 = b^2 + c^2 + bc = (b+c)^2 - bc$。',
          '由基本不等式 $bc \\le (\\frac{b+c}{2})^2$ 得 $9 \\ge (b+c)^2 - \\frac{1}{4}(b+c)^2 = \\frac{3}{4}(b+c)^2$。',
          '解得 $b + c \\le 2\\sqrt{3}$（$b = c = \\sqrt{3}$ 时取等），故周长最大值为 $3 + 2\\sqrt{3}$。'
        ],
        trap: '千万别忘最后加上已知边 $a = 3$！题目问的是“周长”不是 $b + c$！',
        answer: '$3 + 2\\sqrt{3}$'
      }
    ]
  },
  {
    id: 'tri-4',
    topicId: 'triangle',
    title: '4. 两角和差弦与第三角（$\\cos A$ 与 $\\cos B\\cos C$ / 判形状）',
    triggerRule: '题干同时出现 $\\sin B\\sin C$、$\\cos B\\cos C$ 与角 $A$，或给出角边条件让判断 $\\triangle ABC$ 的形状（锐角/直角/钝角）。',
    coreMethod:
      '① **核心桥梁恒等式（考场必背）**：\n' +
      '$$-\\cos A = \\cos(B + C) = \\cos B\\cos C - \\sin B\\sin C$$\n' +
      '$$\\sin A = \\sin(B + C) = \\sin B\\cos C + \\cos B\\sin C$$\n' +
      '② **判三角形形状秒杀法**：已知一个锐角（如 $A = 60^\\circ$）和 $\\sin B\\sin C$ 的值，立刻代入 $\\cos B\\cos C = \\sin B\\sin C - \\cos A$ 看符号：\n' +
      '   - $\\cos B\\cos C > 0 \\implies$ 两角同锐（**锐角三角形**）；\n' +
      '   - $\\cos B\\cos C = 0 \\implies$ 必有一角 $90^\\circ$（**直角三角形**）；\n' +
      '   - $\\cos B\\cos C < 0 \\implies$ 必有一角钝角（**钝角三角形**）！',
    redLines: [
      '写 $\\cos(B + C) = -\\cos A$ 时**千万别丢负号**！（$\\sin(B+C) = +\\sin A$，但 $\\cos(B+C) = -\\cos A$！）',
      '判形状时，如果已知角 $A$ 本身是钝角或直角，不需要算 $\\cos B\\cos C$；只有已知角 $A$ 是锐角时，才用 $\\cos B\\cos C$ 的正负一锤定音！'
    ],
    questions: [
      {
        id: 'q-tri-4-1',
        source: '2025宁波二模 · $-\\cos A = \\cos B\\cos C - \\sin B\\sin C$ 秒杀',
        stem: '在 $\\triangle ABC$ 中，$\\sin A = 8\\sin B\\sin C$，$\\cos A = 8\\cos B\\cos C$，则 $\\tan A = $ ______。',
        firstStepQuiz: {
          prompt: '已知 $\\sin B\\sin C = \\frac{\\sin A}{8}$ 和 $\\cos B\\cos C = \\frac{\\cos A}{8}$，用哪条公式一秒消掉 $B, C$？',
          options: [
            '直接代入 $-\\cos A = \\cos(B+C) = \\cos B\\cos C - \\sin B\\sin C$',
            '两式相除得 $\\tan A = \\tan B\\tan C$ 再慢慢凑'
          ],
          correctIndex: 0,
          explain: '代入得 $-\\cos A = \\frac{\\cos A}{8} - \\frac{\\sin A}{8} \\Rightarrow \\sin A = 9\\cos A \\Rightarrow \\tan A = 9$，5 秒出答案！'
        },
        steps: [
          '由条件得 $\\sin B\\sin C = \\frac{\\sin A}{8}$，$\\cos B\\cos C = \\frac{\\cos A}{8}$。',
          '由诱导公式：$-\\cos A = \\cos(B + C) = \\cos B\\cos C - \\sin B\\sin C$。',
          '代入：$-\\cos A = \\frac{\\cos A - \\sin A}{8} \\Rightarrow -8\\cos A = \\cos A - \\sin A \\Rightarrow \\sin A = 9\\cos A$。',
          '故 $\\tan A = 9$。'
        ],
        trap: '如果忘了 $\\cos(B+C) = -\\cos A$ 里的负号，就会错算成 $\\tan A = -7$！',
        answer: '$9$'
      },
      {
        id: 'q-tri-4-2',
        source: '2026浙江精诚联盟5月模考 · $\\cos B\\cos C$ 符号判形状',
        stem: '记 $a, b, c$ 分别为 $\\triangle ABC$ 的内角 $A, B, C$ 的对边，且 $A = \\frac{\\pi}{3}$，$\\sqrt{3}a = 4b\\sin C$，则 $\\triangle ABC$ 的形状为（ ）\nA. 锐角三角形    B. 直角三角形    C. 钝角三角形    D. 锐角或直角三角形',
        firstStepQuiz: {
          prompt: '由 $\\sqrt{3}a = 4b\\sin C$ 边化角算出 $\\sin B\\sin C = \\frac{3}{8}$ 后，怎么一秒判断三角形形状？',
          options: [
            '算 $\\cos B\\cos C = \\sin B\\sin C - \\cos A = \\frac{3}{8} - \\frac{1}{2} = -\\frac{1}{8} < 0$，必有一钝角！',
            '因为 $A = 60^\\circ$ 且 $\\sin B\\sin C > 0$，所以是锐角三角形'
          ],
          correctIndex: 0,
          explain: '$\\cos B\\cos C = -\\frac{1}{8} < 0$ 说明 $B, C$ 必然一锐一钝，因此一定是钝角三角形！'
        },
        steps: [
          '由正弦定理边化角：$\\sqrt{3}\\sin A = 4\\sin B\\sin C$。',
          '代入 $A = \\frac{\\pi}{3}$：$\\sqrt{3} \\cdot \\frac{\\sqrt{3}}{2} = 4\\sin B\\sin C \\Rightarrow \\sin B\\sin C = \\frac{3}{8}$。',
          '由 $-\\cos A = \\cos B\\cos C - \\sin B\\sin C$ 得 $\\cos B\\cos C = \\frac{3}{8} - \\frac{1}{2} = -\\frac{1}{8} < 0$。',
          '故 $B, C$ 中必有一个为钝角，$\\triangle ABC$ 为钝角三角形，选 C。'
        ],
        trap: '千万别凭感觉猜！只要算出 $\\sin B\\sin C$ 和 $\\cos A$，相减看 $\\cos B\\cos C$ 正负 100% 稳拿！',
        answer: 'C（钝角三角形）'
      },
      {
        id: 'q-tri-4-3',
        source: '2009全国卷2 · $\\cos(A-C) + \\cos B$ 降角',
        stem: '设 $\\triangle ABC$ 的内角 $A, B, C$ 的对边长分别为 $a, b, c$，若 $\\cos(A - C) + \\cos B = \\frac{3}{2}$，$b^2 = ac$，则 $B = $ ______。',
        firstStepQuiz: {
          prompt: '看到 $\\cos(A - C) + \\cos B = \\frac{3}{2}$，第一步把 $\\cos B$ 换成什么？',
          options: [
            '换成 $-\\cos(A + C)$，展开抵消 $\\cos A\\cos C$ 后只剩 $2\\sin A\\sin C = \\frac{3}{2}$！',
            '用余弦定理把 $\\cos B$ 换成边'
          ],
          correctIndex: 0,
          explain: '$\\cos(A-C) - \\cos(A+C) = 2\\sin A\\sin C = \\frac{3}{2} \\Rightarrow \\sin A\\sin C = \\frac{3}{4}$，再结合 $b^2 = ac \\Rightarrow \\sin^2 B = \\sin A\\sin C = \\frac{3}{4}$！'
        },
        steps: [
          '将 $\\cos B = -\\cos(A + C)$ 代入：$\\cos(A - C) - \\cos(A + C) = 2\\sin A\\sin C = \\frac{3}{2}$，得 $\\sin A\\sin C = \\frac{3}{4}$。',
          '由 $b^2 = ac$ 及正弦定理得 $\\sin^2 B = \\sin A\\sin C = \\frac{3}{4} \\Rightarrow \\sin B = \\frac{\\sqrt{3}}{2}$。',
          '又 $b^2 = ac \\le (\\frac{a+c}{2})^2$ 知 $b$ 不是最大边，故 $B$ 为锐角，$B = \\frac{\\pi}{3}$（$60^\\circ$）。'
        ],
        trap: '千万别忘了排掉 $B = 120^\\circ$！$b^2 = ac$ 说明 $b$ 介于 $a, c$ 之间，**必为锐角**（若 $b$ 最大则 $b^2 > ac$ 矛盾）！',
        answer: '$\\frac{\\pi}{3}$（或 $60^\\circ$）'
      }
    ]
  },
  {
    id: 'tri-5',
    topicId: 'triangle',
    title: '5. 两大核心定理：角平分线定理（面积法）与中线定理',
    triggerRule: '题干出现“$\\angle A$ 的平分线 $AD$ 交 $BC$ 于 $D$”求角平分线长度或边比，或出现“$D$ 为 $BC$ 中点 / 中线 $AD$”。',
    coreMethod:
      '① **角平分线两大绝招**：\n' +
      '   - **分边比定理**：$\\frac{BD}{DC} = \\frac{AB}{AC} = \\frac{S_{\\triangle ABD}}{S_{\\triangle ACD}}$；\n' +
      '   - **等面积法求角平分线长**（考场必背）：由 $S_{\\triangle ABC} = S_{\\triangle ABD} + S_{\\triangle ACD}$ 秒得\n' +
      '$$AD = \\frac{2bc\\cos\\frac{A}{2}}{b + c}$$\n' +
      '② **中线两大绝招**：\n' +
      '   - **向量平方中线公式**：$\\vec{AD} = \\frac{1}{2}(\\vec{AB} + \\vec{AC}) \\implies 4AD^2 = b^2 + c^2 + 2bc\\cos A$（不用记死板公式，平方 2 秒推导！）；\n' +
      '   - **互补余弦中线定理**：$2(AD^2 + BD^2) = b^2 + c^2$（即 $AD^2 = \\frac{2b^2 + 2c^2 - a^2}{4}$）。',
    redLines: [
      '套用角平分线长度公式 $AD = \\frac{2bc\\cos\\frac{A}{2}}{b + c}$ 时，分子里是 **$\\cos\\frac{A}{2}$**（半角余弦！），不是 $\\sin\\frac{A}{2}$ 也不是 $\\cos A$！',
      '算中线向量平方 $4AD^2 = b^2 + c^2 + 2bc\\cos A$ 时，注意中间是 **加号 $+2bc\\cos A$**（余弦定理求对边 $a^2$ 才是减号）！'
    ],
    questions: [
      {
        id: 'q-tri-5-1',
        source: '2023全国甲卷 · 等面积法求角平分线长',
        stem: '在 $\\triangle ABC$ 中，$AB = 2$，$\\angle BAC = 60^\\circ$，$BC = \\sqrt{6}$，$D$ 为 $BC$ 上一点，$AD$ 为 $\\angle BAC$ 的平分线，则 $AD = $ ______。',
        firstStepQuiz: {
          prompt: '先由余弦定理算出 $AC = 1 + \\sqrt{3}$ 后，求角平分线 $AD$ 最快用什么？',
          options: [
            '直接套等面积法公式 $AD = \\frac{2bc\\cos\\frac{A}{2}}{b + c}$，分子分母正好约掉 $(1+\\sqrt{3})$！',
            '先求 $\\angle B$ 再在 $\\triangle ABD$ 中用正弦定理'
          ],
          correctIndex: 0,
          explain: '等面积法一步到位：$AD = \\frac{2(1+\\sqrt{3})\\cdot 2 \\cdot \\frac{\\sqrt{3}}{2}}{3 + \\sqrt{3}} = \\frac{2\\sqrt{3}(1+\\sqrt{3})}{\\sqrt{3}(\\sqrt{3}+1)} = 2$！'
        },
        steps: [
          '设 $AC = b$，在 $\\triangle ABC$ 中由余弦定理：$6 = b^2 + 4 - 2b \\Rightarrow b^2 - 2b - 2 = 0$，解得 $b = 1 + \\sqrt{3}$（舍负）。',
          '套用角平分线等面积法公式：$AD = \\frac{2bc\\cos 30^\\circ}{b + c} = \\frac{2(1+\\sqrt{3})\\cdot 2 \\cdot \\frac{\\sqrt{3}}{2}}{(1+\\sqrt{3}) + 2}$。',
          '提取公因式约分：$AD = \\frac{2\\sqrt{3}(1+\\sqrt{3})}{\\sqrt{3}(\\sqrt{3}+1)} = 2$。'
        ],
        trap: '注意分母 $3 + \\sqrt{3} = \\sqrt{3}(\\sqrt{3} + 1)$，提取 $\\sqrt{3}$ 后直接和分子约成干净的整数 $2$！',
        answer: '$2$'
      },
      {
        id: 'q-tri-5-2',
        source: '2025武汉四调 · 角平分线+整体配凑',
        stem: '在 $\\triangle ABC$ 中，内角 $A, B, C$ 的对边分别是 $a, b, c$，且 $C = \\frac{\\pi}{3}$，$c = 6$，$\\triangle ABC$ 面积为 $\\sqrt{3}$，$D$ 为边 $AB$ 上一点，$CD$ 是 $\\angle ACB$ 的角平分线，则 $|CD| = $（ ）\nA. $\\sqrt{3}$    B. $1$    C. $\\frac{\\sqrt{3}}{2}$    D. $\\frac{1}{2}$',
        firstStepQuiz: {
          prompt: '求角平分线 $CD = \\frac{2ab\\cos 30^\\circ}{a + b}$，需要分别算出 $a$ 和 $b$ 吗？',
          options: [
            '不需要！用面积直接得 $ab = 4$，再用余弦定理 $36 = (a+b)^2 - 3ab$ 直接得 $a + b = 4\\sqrt{3}$！',
            '必须联立解出 $a$ 和 $b$'
          ],
          correctIndex: 0,
          explain: '公式里只有整体 $ab$ 和 $a+b$！直接代入得 $CD = \\frac{2\\cdot 4 \\cdot \\frac{\\sqrt{3}}{2}}{4\\sqrt{3}} = 1$！'
        },
        steps: [
          '由面积：$S = \\frac{1}{2}ab\\sin 60^\\circ = \\frac{\\sqrt{3}}{4}ab = \\sqrt{3} \\Rightarrow ab = 4$。',
          '由余弦定理：$c^2 = (a+b)^2 - 3ab \\Rightarrow 36 = (a+b)^2 - 12 \\Rightarrow a + b = 4\\sqrt{3}$。',
          '代入角平分线公式：$|CD| = \\frac{2ab\\cos 30^\\circ}{a + b} = \\frac{4\\sqrt{3}}{4\\sqrt{3}} = 1$，选 B。'
        ],
        trap: '角平分线公式天然对称，遇到面积+余弦给 $ab$ 与 $a+b$ 时绝不要傻傻解单边！',
        answer: 'B（$1$）'
      },
      {
        id: 'q-tri-5-3',
        source: '2024太原三模 · 中线向量平方+基本不等式',
        stem: '已知 $\\triangle ABC$ 中，$A = 120^\\circ$，$D$ 是 $BC$ 的中点，且 $AD = 1$，则 $\\triangle ABC$ 面积的最大值为（ ）\nA. $\\sqrt{3}$    B. $2\\sqrt{3}$    C. $1$    D. $2$',
        firstStepQuiz: {
          prompt: '已知中线 $AD = 1$ 和夹角 $A = 120^\\circ$，怎么 3 秒把 $AD$ 和 $b, c$ 联系起来？',
          options: [
            '向量法 $\\vec{AD} = \\frac{1}{2}(\\vec{AB} + \\vec{AC})$ 两边平方得 $4 = b^2 + c^2 - bc \\ge bc$',
            '在两个小三角形 $\\triangle ABD$ 和 $\\triangle ACD$ 里列两次余弦定理'
          ],
          correctIndex: 0,
          explain: '向量中线平方 $4AD^2 = b^2 + c^2 + 2bc\\cos 120^\\circ = b^2 + c^2 - bc \\ge bc \\Rightarrow bc \\le 4$，面积最大值 $\\frac{\\sqrt{3}}{4} \\cdot 4 = \\sqrt{3}$！'
        },
        steps: [
          '由中线向量公式 $\\vec{AD} = \\frac{1}{2}(\\vec{AB} + \\vec{AC})$ 两边平方：$4AD^2 = b^2 + c^2 + 2bc\\cos 120^\\circ$。',
          '代入 $AD = 1$ 得 $b^2 + c^2 - bc = 4$。',
          '由基本不等式 $b^2 + c^2 \\ge 2bc$，得 $4 \\ge 2bc - bc = bc$（当 $b = c = 2$ 时取等）。',
          '故 $S = \\frac{1}{2}bc\\sin 120^\\circ = \\frac{\\sqrt{3}}{4}bc \\le \\sqrt{3}$，选 A。'
        ],
        trap: '记住“见中线求最值，首选向量平方 $4AD^2 = b^2 + c^2 + 2bc\\cos A$”，10 秒秒杀！',
        answer: 'A（$\\sqrt{3}$）'
      },
      {
        id: 'q-tri-5-4',
        source: '2023苏锡常镇一模 · 角平分线面积比定边比',
        stem: '在 $\\triangle ABC$ 中，$\\angle BAC = \\frac{2\\pi}{3}$，$\\angle BAC$ 的角平分线 $AD$ 交 $BC$ 于点 $D$，$\\triangle ABD$ 的面积是 $\\triangle ADC$ 面积的 $3$ 倍，则 $\\tan B = $（ ）\nA. $\\frac{\\sqrt{3}}{7}$    B. $\\frac{\\sqrt{3}}{5}$    C. $\\frac{3\\sqrt{3}}{5}$    D. $\\frac{6 - \\sqrt{3}}{33}$',
        firstStepQuiz: {
          prompt: '角平分线分出的两个三角形面积比为 $3 : 1$，直接翻译成哪两条边的比？',
          options: [
            '$\\frac{AB}{AC} = 3$，直接特值设 $AC = 1, AB = 3$ 算出 $BC = \\sqrt{13}$ 即可',
            '只能知道 $BD = 3DC$，不知道 $AB$ 与 $AC$ 的关系'
          ],
          correctIndex: 0,
          explain: '角平分线到两边距离相等，故面积比 $=$ 两夹边比 $\\frac{c}{b} = 3$！设 $b=1, c=3$ 直接解三角形！'
        },
        steps: [
          '由角平分线性质：$\\frac{c}{b} = \\frac{S_{\\triangle ABD}}{S_{\\triangle ADC}} = 3$，不妨设 $b = 1, c = 3$。',
          '由余弦定理：$a^2 = 1^2 + 3^2 - 2\\cdot 1\\cdot 3\\cos 120^\\circ = 13 \\Rightarrow a = \\sqrt{13}$。',
          '由正弦定理：$\\sin B = \\frac{b\\sin 120^\\circ}{a} = \\frac{\\sqrt{3}}{2\\sqrt{13}}$，因 $B$ 为锐角，$\\cos B = \\frac{7}{2\\sqrt{13}}$。',
          '故 $\\tan B = \\frac{\\sin B}{\\cos B} = \\frac{\\sqrt{3}}{7}$，选 A。'
        ],
        trap: '题目只给角度与比例、求 $\\tan B$（纯角值），大胆特值设 $b = 1, c = 3$ 极速出答案！',
        answer: 'A（$\\frac{\\sqrt{3}}{7}$）'
      }
    ]
  },
  {
    id: 'tri-6',
    topicId: 'triangle',
    title: '6. 两角函数相等解角关系 & $A = 2B$ 的黄金翻译',
    triggerRule: '出现 $\\sin A = \\cos B$、$\\sin 2A = \\sin 2B$ 等角关系判定，或题干出现二倍角条件 $A = 2B$（最大角是最小角的 $2$ 倍）。',
    coreMethod:
      '① **两角三角函数相等必防漏解**：\n' +
      '   - $\\sin\\alpha = \\sin\\beta \\implies \\alpha = \\beta$ **或** $\\alpha + \\beta = \\pi$；\n' +
      '   - $\\sin A = \\cos B = \\sin(\\frac{\\pi}{2} - B) \\implies A + B = \\frac{\\pi}{2}$（$C = 90^\\circ$）**或** $A - B = \\frac{\\pi}{2}$（$A$ 为钝角）！\n' +
      '② **$A = 2B$ 两大黄金秒杀公式（考场必背）**：\n' +
      '   - **求 $\\cos B$**：$\\frac{a}{\\sin 2B} = \\frac{b}{\\sin B} \\implies \\mathbf{\\cos B = \\frac{a}{2b}}$（且由此立刻卡出 $B \\in (0, \\frac{\\pi}{3}) \\Rightarrow \\frac{a}{b} = 2\\cos B \\in (1, 2)$！）；\n' +
      '   - **三边纯代数关系**：$\\mathbf{a^2 = b(b + c)}$（已知任意两边秒算第三边，免去所有三角运算！）。',
    redLines: [
      '看到 $\\sin A = \\cos B$ 千万别直接等价于 $C = 90^\\circ$！还有第二种情况 $A = B + 90^\\circ$（例如 $A = 120^\\circ, B = 30^\\circ$ 时 $\\sin 120^\\circ = \\cos 30^\\circ = \\frac{\\sqrt{3}}{2}$）！',
      '使用 $A = 2B \\implies a^2 = b(b + c)$ 时，一定要看清**谁是 $2$ 倍角对边（放等号左边平方）**、**谁是 $1$ 倍角对边（放右边括号外）**！'
    ],
    questions: [
      {
        id: 'q-tri-6-1',
        source: '2024娄底一模 · $\\sin A = \\cos B$ 双解辨析',
        stem: '在 $\\triangle ABC$ 中，“$\\sin A = \\cos B$”是“$C = 90^\\circ$”的（ ）\nA. 必要不充分条件    B. 充分不必要条件    C. 充要条件    D. 既不充分也不必要条件',
        firstStepQuiz: {
          prompt: '当 $\\sin A = \\cos B$ 时，除了 $A + B = 90^\\circ$（即 $C = 90^\\circ$），还有哪种可能？',
          options: [
            '$A - B = 90^\\circ$（如 $A = 120^\\circ, B = 30^\\circ, C = 30^\\circ$），故“$\\sin A = \\cos B$”推不出“$C = 90^\\circ$”',
            '没有其他可能，二者等价'
          ],
          correctIndex: 0,
          explain: '反例：$A = 120^\\circ, B = 30^\\circ$ 满足 $\\sin 120^\\circ = \\cos 30^\\circ = \\frac{\\sqrt{3}}{2}$，但 $C = 30^\\circ \\ne 90^\\circ$！故是必要不充分条件！'
        },
        steps: [
          '必要性：若 $C = 90^\\circ$，则 $A + B = 90^\\circ$，必有 $\\sin A = \\cos B$（成立）。',
          '充分性：$\\sin A = \\cos B = \\sin(90^\\circ - B)$，得 $A = 90^\\circ - B$（即 $C = 90^\\circ$）或 $A + (90^\\circ - B) = 180^\\circ$（即 $A - B = 90^\\circ$，此时 $C \\ne 90^\\circ$）。',
          '故为必要不充分条件，选 A。'
        ],
        trap: '同理：$\\sin 2A = \\sin 2B \\iff A = B$ 或 $A + B = 90^\\circ$（等腰或直角），也是充要条件高频陷阱！',
        answer: 'A（必要不充分条件）'
      },
      {
        id: 'q-tri-6-2',
        source: '千题册上册 题056 · $A = 2B$ 黄金公式 $a^2 = b(b+c)$',
        stem: '设 $\\triangle ABC$ 的内角 $A, B, C$ 的对边分别为 $a, b, c$，且 $b = 6$，$c = 4$，$A = 2B$，则 $a = $ ______。',
        firstStepQuiz: {
          prompt: '看到 $A = 2B$ 且已知 $b = 6, c = 4$ 求 $a$，背熟的 3 秒公式是？',
          options: [
            '$a^2 = b(b + c) = 6 \\times (6 + 4) = 60 \\Rightarrow a = 2\\sqrt{15}$',
            '$a^2 = c(b + c) = 4 \\times 10 = 40$'
          ],
          correctIndex: 0,
          explain: '$2$ 倍角对边 $a$ 平方放左边，$1$ 倍角对边 $b$ 放右边括号外：$a^2 = b(b+c) = 60$！'
        },
        steps: [
          '由 $A = 2B$ 及正弦定理：$\\frac{a}{2\\sin B\\cos B} = \\frac{b}{\\sin B} \\Rightarrow \\cos B = \\frac{a}{2b}$。',
          '结合余弦定理：$\\frac{a}{2b} = \\frac{a^2 + c^2 - b^2}{2ac} \\Rightarrow a^2(b - c) = b(b^2 - c^2) \\Rightarrow a^2 = b(b + c)$（$b \\ne c$）。',
          '代入 $b = 6, c = 4$：$a^2 = 6 \\times 10 = 60 \\Rightarrow a = 2\\sqrt{15}$。'
        ],
        trap: '注意也可以当场 10 秒现推 $\\frac{a}{2b} = \\frac{a^2+c^2-b^2}{2ac}$，交叉相乘直接出结果！',
        answer: '$2\\sqrt{15}$'
      },
      {
        id: 'q-tri-6-3',
        source: '2021江淮十校联考 · 等差三边+$C=2A$ 秒杀',
        stem: '已知 $\\triangle ABC$ 的三边 $a, b, c$ 构成等差数列，且最大内角是最小内角的 $2$ 倍，则最小内角的余弦值是（ ）\nA. $\\frac{2}{3}$    B. $\\frac{3}{4}$    C. $\\frac{5}{6}$    D. $\\frac{7}{10}$',
        firstStepQuiz: {
          prompt: '设三边为 $a = b - d, b, c = b + d$（$d > 0$），最大角 $C = 2A$，套用 $c^2 = a(a + b)$ 立刻得出什么？',
          options: [
            '$(b + d)^2 = (b - d)(2b - d) \\Rightarrow b = 5d$，三边之比为 $4 : 5 : 6$，再用 $\\cos A = \\frac{c}{2a} = \\frac{3}{4}$！',
            '需要用 $\\cos C = 2\\cos^2 A - 1$ 列高次方程'
          ],
          correctIndex: 0,
          explain: '两套 $A = 2B$ 黄金结论联手：$c^2 = a(a+b)$ 定三边 $4:5:6$，$\\cos A = \\frac{c}{2a} = \\frac{6}{8} = \\frac{3}{4}$，15 秒秒杀！'
        },
        steps: [
          '设三边为 $a = b - d, b, c = b + d$（$d > 0$），则最大角 $C = 2A$。',
          '套用二倍角边长公式 $c^2 = a(a + b)$：$(b + d)^2 = (b - d)(2b - d)$。',
          '展开：$b^2 + 2bd + d^2 = 2b^2 - 3bd + d^2 \\Rightarrow b = 5d$，故 $a : b : c = 4 : 5 : 6$。',
          '由 $\\cos A = \\frac{c}{2a} = \\frac{6}{8} = \\frac{3}{4}$，选 B。'
        ],
        trap: '记住这组经典三边比 $4 : 5 : 6$（最大角恰好是最小角的 $2$ 倍，且三边成等差）！',
        answer: 'B（$\\frac{3}{4}$）'
      }
    ]
  },
  {
    id: 'tri-7',
    topicId: 'triangle',
    title: '7. 两边比值求角范围 & 阿波罗尼斯圆秒杀面积最值',
    triggerRule: '仅给出两条边的长度或比值（如 $AB = 1, BC = 2$）求某角范围，或给出定底边 $BC$ 与另两边比值 $\\frac{AB}{AC} = k$（$k \\ne 1$）求面积最大值。',
    coreMethod:
      '① **知两边比求小边对角范围**：已知 $a > c$（例如 $a = 2, c = 1$），由正弦定理 $\\sin C = \\frac{c}{a}\\sin A \\le \\frac{c}{a}$；又因 $c < a$，角 $C$ **必为锐角**，故 $C \\in (0, \\arcsin\\frac{c}{a}]$！（几何理解：固定 $BC = 2$，以 $B$ 为圆心、$1$ 为半径画圆，切线时 $\\angle C$ 最大为 $30^\\circ$！）\n' +
      '② **阿波罗尼斯圆秒杀面积最大值**：在 $\\triangle ABC$ 中，定底边 $BC = a$，若 $\\frac{AB}{AC} = k$（$k > 0, k \\ne 1$），则顶点 $A$ 的轨迹是**阿波罗尼斯圆**，半径公式为：\n' +
      '$$r = \\frac{k}{|k^2 - 1|} \\cdot a$$\n' +
      '三角形高的最大值就是半径 $r$，故面积最大值 **秒出** $S_{\\max} = \\frac{1}{2} a \\cdot r = \\frac{k a^2}{2|k^2 - 1|}$！',
    redLines: [
      '只有**较短边对的角**才有上界（如 $a = 2, c = 1$ 时 $C \\le 30^\\circ$）；较长边对的角 $A$ 可以无限接近 $180^\\circ$（无上界）！',
      '题干有时不会直接给 $\\frac{AB}{AC} = k$，而是藏在**角平分线分对边 $\\frac{BD}{DC} = \\frac{1}{3}$** 或 $\\sin B = 2\\sin C$ 里，立刻翻译成阿波罗尼斯圆！'
    ],
    questions: [
      {
        id: 'q-tri-7-1',
        source: '千题册上册 题059 · 两边比值求角范围',
        stem: '在 $\\triangle ABC$ 中，$AB = 1$，$BC = 2$，则角 $C$ 的取值范围是（ ）\nA. $(0, \\frac{\\pi}{6}]$    B. $(\\frac{\\pi}{4}, \\frac{\\pi}{2})$    C. $[\\frac{\\pi}{6}, \\frac{\\pi}{2})$    D. $(\\frac{\\pi}{6}, \\frac{\\pi}{2})$',
        firstStepQuiz: {
          prompt: '已知 $c = 1, a = 2$，为什么由 $\\sin C = \\frac{1}{2}\\sin A \\le \\frac{1}{2}$ 可以直接断定 $C \\in (0, \\frac{\\pi}{6}]$ 而不用考虑钝角？',
          options: [
            '因为 $c = 1 < a = 2$，小边对小角，角 $C$ 绝对不可能是钝角或直角！',
            '因为所有三角形里 $\\sin C \\le \\frac{1}{2}$ 都只取锐角'
          ],
          correctIndex: 0,
          explain: '大边对大角决定了 $C < A$，所以 $C$ 必小于 $90^\\circ$！当 $A = 90^\\circ$ 时 $C$ 取到最大值 $\\frac{\\pi}{6}$！'
        },
        steps: [
          '由正弦定理：$\\frac{c}{\\sin C} = \\frac{a}{\\sin A} \\Rightarrow \\sin C = \\frac{1}{2}\\sin A \\le \\frac{1}{2}$。',
          '因为 $c = 1 < a = 2$，所以 $C < A$，故 $C$ 必为锐角。',
          '因此 $0 < C \\le \\frac{\\pi}{6}$（当 $A = \\frac{\\pi}{2}$ 时取等），选 A。'
        ],
        trap: '几何秒懂：固定 $BC = 2$，点 $A$ 在以 $B$ 为圆心半径 $1$ 的圆上转，直线 $CA$ 与圆相切时 $\\angle C$ 最大（$\\sin C = \\frac{1}{2} \\Rightarrow 30^\\circ$）！',
        answer: 'A（$(0, \\frac{\\pi}{6}]$）'
      },
      {
        id: 'q-tri-7-2',
        source: '2024江西重点中学联考 · 角平分线+阿氏圆面积最值',
        stem: '在 $\\triangle ABC$ 中，$BC = 4$，角 $A$ 的平分线 $AD$ 交 $BC$ 于点 $D$，若 $\\frac{BD}{DC} = \\frac{1}{3}$，则 $\\triangle ABC$ 面积的最大值为 ______。',
        firstStepQuiz: {
          prompt: '看到定底边 $BC = 4$ 和角平分线分边 $\\frac{BD}{DC} = \\frac{1}{3}$，立刻联想到什么模型？',
          options: [
            '由角平分线定理得 $\\frac{AB}{AC} = \\frac{1}{3}$，顶点 $A$ 的轨迹是阿波罗尼斯圆，半径 $r = \\frac{3}{3^2 - 1} \\times 4 = \\frac{3}{2}$！',
            '用余弦定理设 $AB = x, AC = 3x$ 再求导'
          ],
          correctIndex: 0,
          explain: '阿波罗尼斯圆半径公式 $r = \\frac{k}{|k^2-1|}a = \\frac{3}{8}\\times 4 = \\frac{3}{2}$，面积最大值 $= \\frac{1}{2}\\times 4 \\times \\frac{3}{2} = 3$，5 秒出答案！'
        },
        steps: [
          '由角平分线定理：$\\frac{AB}{AC} = \\frac{BD}{DC} = \\frac{1}{3}$（取 $k = 3$）。',
          '因底边 $BC = 4$ 为定长且 $\\frac{AC}{AB} = 3$，顶点 $A$ 的轨迹为阿波罗尼斯圆。',
          '套用半径公式：$r = \\frac{k}{k^2 - 1} \\cdot BC = \\frac{3}{9 - 1} \\times 4 = \\frac{3}{2}$。',
          '高的最大值为 $r = \\frac{3}{2}$，故 $S_{\\max} = \\frac{1}{2} \\times 4 \\times \\frac{3}{2} = 3$。'
        ],
        trap: '记忆验证法：阿氏圆直径两端点就是内分点 $D$（距 $B$ 为 $1$）和外分点 $E$（在 $CB$ 延长线上，满足 $\\frac{EB}{EC} = \\frac{1}{3} \\Rightarrow EB = 2$），直径 $DE = 1 + 2 = 3 \\Rightarrow r = \\frac{3}{2}$！不用死背公式也能 5 秒推出！',
        answer: '$3$'
      }
    ]
  },
  {
    id: 'tri-8',
    topicId: 'triangle',
    title: '8. 射影定理秒杀 & 几何作高法解三角形',
    triggerRule: '出现 $b = a\\cos C + \\lambda c\\sin A$ 这种“一边 $=$ 另两边乘余弦/正弦”结构，或给出“某边上的高为该边的倍数”及一个特殊角。',
    coreMethod:
      '① **射影定理（3 秒秒杀）**：\n' +
      '$$a = b\\cos C + c\\cos B, \\quad b = a\\cos C + c\\cos A, \\quad c = a\\cos B + b\\cos A$$\n' +
      '看到 $b = a\\cos C + \\sqrt{3}c\\sin A$，直接对照射影定理 $b = a\\cos C + c\\cos A$，一秒消掉 $a\\cos C$ 得 $c\\cos A = \\sqrt{3}c\\sin A \\Rightarrow \\tan A = \\frac{\\sqrt{3}}{3}$！\n' +
      '② **几何作高法（遇高必画直角三角形）**：题干说“$AB$ 边上的高为 $2c$，$A = 45^\\circ$”，直接设 $AB = 1$、作高 $CD = 2$，把原三角形拆成两个直角三角形 $\\triangle ACD$ 和 $\\triangle BCD$，直接读出所有边长和角的正余弦，比正余弦定理快一倍！',
    redLines: [
      '几何作高法时务必注意**垂足 $D$ 在边 $AB$ 上还是在 $AB$ 延长线上**（例如 $AD = 2c > AB = c$ 时，垂足在 $AB$ 延长线上，角 $B$ 是钝角，$\\angle C = \\angle ACD - \\angle BCD$）！'
    ],
    questions: [
      {
        id: 'q-tri-8-1',
        source: '2025许平洛济二检 · 射影定理 3 秒秒杀',
        stem: '$\\triangle ABC$ 的内角 $A, B, C$ 的对边分别为 $a, b, c$，若 $b = a\\cos C + \\sqrt{3}c\\sin A$，则 $A = $ ______。',
        firstStepQuiz: {
          prompt: '对比已知式 $b = a\\cos C + \\sqrt{3}c\\sin A$ 与射影定理 $b = a\\cos C + c\\cos A$，立得？',
          options: [
            '$c\\cos A = \\sqrt{3}c\\sin A \\Rightarrow \\tan A = \\frac{\\sqrt{3}}{3} \\Rightarrow A = \\frac{\\pi}{6}$',
            '需要先把 $b$ 换成 $\\sin(A+C)$ 展开'
          ],
          correctIndex: 0,
          explain: '射影定理就是 $\\sin B = \\sin(A+C)$ 的边角浓缩版！直接对比立得 $\\cos A = \\sqrt{3}\\sin A \\Rightarrow A = 30^\\circ$！'
        },
        steps: [
          '由射影定理：$b = a\\cos C + c\\cos A$。',
          '与已知 $b = a\\cos C + \\sqrt{3}c\\sin A$ 对比得 $c\\cos A = \\sqrt{3}c\\sin A$。',
          '约去 $c > 0$ 得 $\\tan A = \\frac{\\sqrt{3}}{3}$，又 $A \\in (0, \\pi)$，故 $A = \\frac{\\pi}{6}$（$30^\\circ$）。'
        ],
        trap: '把 $\\tan A = \\frac{\\sqrt{3}}{3}$ 看成 $\\sqrt{3}$ 写成 $60^\\circ$ 是唯一可能的低级失误！',
        answer: '$\\frac{\\pi}{6}$（或 $30^\\circ$）'
      },
      {
        id: 'q-tri-8-2',
        source: '2023济宁二模 · 几何作高法秒杀',
        stem: '$\\triangle ABC$ 的内角 $A, B, C$ 的对边分别为 $a, b, c$，若 $AB$ 边上的高为 $2c$，$A = \\frac{\\pi}{4}$，则 $\\cos C = $（ ）\nA. $\\frac{\\sqrt{10}}{10}$    B. $\\frac{3\\sqrt{10}}{10}$    C. $\\frac{3\\sqrt{5}}{10}$    D. $\\frac{\\sqrt{5}}{5}$',
        firstStepQuiz: {
          prompt: '设 $AB = c = 1$，过 $C$ 作 $CD \\perp AB$ 于 $D$，由 $CD = 2$ 和 $A = 45^\\circ$ 得 $AD = 2 > AB = 1$，说明 $\\angle C$ 等于？',
          options: [
            '$\\angle C = \\angle ACD - \\angle BCD = 45^\\circ - \\beta$（其中在 $\\text{Rt}\\triangle BCD$ 中 $\\tan\\beta = \\frac{BD}{CD} = \\frac{1}{2}$）',
            '$\\angle C = 45^\\circ + \\beta$'
          ],
          correctIndex: 0,
          explain: '因 $AD = 2 > AB = 1$，点 $B$ 在线段 $AD$ 之间，故 $\\angle ACB = \\angle ACD - \\angle BCD = 45^\\circ - \\beta$！'
        },
        steps: [
          '特值设 $AB = c = 1$，作 $CD \\perp AB$ 交 $AB$ 延长线于 $D$，则高 $CD = 2$。',
          '在 $\\text{Rt}\\triangle ACD$ 中，$A = 45^\\circ \\Rightarrow AD = CD = 2$，$AC = 2\\sqrt{2}$，且 $BD = AD - AB = 1$。',
          '在 $\\text{Rt}\\triangle BCD$ 中，$BC = \\sqrt{2^2 + 1^2} = \\sqrt{5}$。',
          '由余弦定理（或差角余弦）：$\\cos C = \\frac{AC^2 + BC^2 - AB^2}{2\\cdot AC\\cdot BC} = \\frac{8 + 5 - 1}{2\\cdot 2\\sqrt{2}\\cdot\\sqrt{5}} = \\frac{12}{4\\sqrt{10}} = \\frac{3\\sqrt{10}}{10}$，选 B。'
        ],
        trap: '几何作高 + 设 $c = 1$ 后，三条边 $1, 2\\sqrt{2}, \\sqrt{5}$ 全是整数/单根号，余弦定理 5 秒算完！',
        answer: 'B（$\\frac{3\\sqrt{10}}{10}$）'
      }
    ]
  },
  {
    id: 'tri-9',
    topicId: 'triangle',
    title: '9. 三角形中的正切恒等式与最值',
    triggerRule: '题干给出 $\\tan A + \\tan B$ 与 $\\tan A\\tan B$、$\\tan C$ 的关系式，或给出 $\\tan B = 2\\tan A$ 求面积/角。',
    coreMethod:
      '① **非直角三角形正切和积恒等式（必背！）**：\n' +
      '$$\\tan A + \\tan B + \\tan C = \\tan A\\tan B\\tan C$$\n' +
      '（推导：$\\tan C = -\\tan(A+B) = -\\frac{\\tan A + \\tan B}{1 - \\tan A\\tan B}$，交叉相乘即得！）\n' +
      '② **正切配基本不等式秒杀**：看到 $\\tan A + \\tan B = 3\\tan C$，立刻代入恒等式得 $4\\tan C = \\tan A\\tan B\\tan C \\Rightarrow \\tan A\\tan B = 4$，再用 $\\tan A + \\tan B \\ge 2\\sqrt{\\tan A\\tan B} = 4$ 秒出 $\\tan C \\ge \\frac{4}{3}$！',
    redLines: [
      '用 $\\tan A + \\tan B \\ge 2\\sqrt{\\tan A\\tan B}$ 前，必须确认 $\\tan A > 0$ 且 $\\tan B > 0$（由 $\\tan A\\tan B = 4 > 0$ 与 $\\tan A + \\tan B = 3\\tan C > 0$ 共同保证两角均为锐角！）。',
      '记住 $\\tan(A + B) = -\\tan C$ 的**负号**，千万别写漏！'
    ],
    questions: [
      {
        id: 'q-tri-9-1',
        source: '2022江苏基地联考 · 两角和正切逆用',
        stem: '在 $\\triangle ABC$ 中，若 $\\tan A + \\tan B + \\sqrt{2} = \\sqrt{2}\\tan A\\tan B$，则 $\\tan 2C = $（ ）\nA. $-2\\sqrt{2}$    B. $2\\sqrt{2}$    C. $-2\\sqrt{3}$    D. $2\\sqrt{3}$',
        firstStepQuiz: {
          prompt: '看到 $\\tan A + \\tan B + \\sqrt{2} = \\sqrt{2}\\tan A\\tan B$，第一步怎么凑出 $\\tan(A+B)$？',
          options: [
            '移项整理：$\\tan A + \\tan B = -\\sqrt{2}(1 - \\tan A\\tan B) \\Rightarrow \\tan(A+B) = -\\sqrt{2} \\Rightarrow \\tan C = \\sqrt{2}$',
            '把 $\\tan$ 全化成 $\\frac{\\sin}{\\cos}$ 通分'
          ],
          correctIndex: 0,
          explain: '凑出 $\\frac{\\tan A + \\tan B}{1 - \\tan A\\tan B} = -\\sqrt{2}$ 一秒得 $\\tan C = \\sqrt{2}$，再套二倍角公式 $\\tan 2C = \\frac{2\\sqrt{2}}{1 - 2} = -2\\sqrt{2}$！'
        },
        steps: [
          '移项提公因式：$\\tan A + \\tan B = \\sqrt{2}(\\tan A\\tan B - 1) = -\\sqrt{2}(1 - \\tan A\\tan B)$。',
          '得 $\\tan(A + B) = \\frac{\\tan A + \\tan B}{1 - \\tan A\\tan B} = -\\sqrt{2}$，故 $\\tan C = -\\tan(A + B) = \\sqrt{2}$。',
          '由二倍角正切：$\\tan 2C = \\frac{2\\tan C}{1 - \\tan^2 C} = \\frac{2\\sqrt{2}}{1 - 2} = -2\\sqrt{2}$，选 A。'
        ],
        trap: '注意 $1 - \\tan A\\tan B$ 与 $\\tan A\\tan B - 1$ 差一个负号，别把 $\\tan C$ 算成 $-\\sqrt{2}$！',
        answer: 'A（$-2\\sqrt{2}$）'
      },
      {
        id: 'q-tri-9-2',
        source: '千题册上册 题072 · 正切和积恒等式+基本不等式',
        stem: '在 $\\triangle ABC$ 中，$\\tan A + \\tan B = 3\\tan C$，则 $\\tan C$ 的最小值为（ ）\nA. $1$    B. $\\frac{4}{3}$    C. $\\sqrt{2}$    D. $2$',
        firstStepQuiz: {
          prompt: '把 $\\tan A + \\tan B = 3\\tan C$ 代入三角形正切恒等式 $\\tan A + \\tan B + \\tan C = \\tan A\\tan B\\tan C$，一秒得出什么？',
          options: [
            '$4\\tan C = \\tan A\\tan B\\tan C \\Rightarrow \\tan A\\tan B = 4$，再用均值不等式得 $3\\tan C \\ge 2\\sqrt{4} = 4$',
            '看不出和积关系，需要设 $\\tan A = x$ 讨论'
          ],
          correctIndex: 0,
          explain: '恒等式一秒锁死 $\\tan A\\tan B = 4$，进而 $3\\tan C = \\tan A + \\tan B \\ge 4 \\Rightarrow \\tan C \\ge \\frac{4}{3}$！'
        },
        steps: [
          '由三角形正切恒等式：$\\tan A + \\tan B + \\tan C = \\tan A\\tan B\\tan C$。',
          '代入 $\\tan A + \\tan B = 3\\tan C$ 得 $4\\tan C = \\tan A\\tan B\\tan C$。',
          '显然 $\\tan C \\ne 0$，故 $\\tan A\\tan B = 4 > 0$，说明 $A, B$ 同为锐角（$\\tan A > 0, \\tan B > 0$）。',
          '由基本不等式：$3\\tan C = \\tan A + \\tan B \\ge 2\\sqrt{\\tan A\\tan B} = 4 \\Rightarrow \\tan C \\ge \\frac{4}{3}$，选 B。'
        ],
        trap: '记住“$\\tan A + \\tan B = k\\tan C \\implies \\tan A\\tan B = k + 1$”，10 秒秒杀所有同类压轴！',
        answer: 'B（$\\frac{4}{3}$）'
      }
    ]
  },
  {
    id: 'tri-10',
    topicId: 'triangle',
    title: '10. 图形组合解三角形 & 三角形解的个数判定',
    triggerRule: '图形由两个及以上三角形拼成（共边、共角、四边形、内接三角形），或直接问“给定两边一角，三角形解的个数（无解/一解/两解）”。',
    coreMethod:
      '① **组合图形三大传桥策略**：\n' +
      '   - **找公共边 / 互补角 / 互余角**作为桥梁：在信息多的三角形先解出公共边或角，再传给目标三角形；\n' +
      '   - 遇到 $AD \\perp AC$ 时，立刻用诱导公式 $\\sin\\angle BAC = \\sin(90^\\circ + \\angle BAD) = \\cos\\angle BAD$ 一步切进 $\\triangle ABD$！\n' +
      '② **SSA 三角形解的个数判定（已知 $a, b, A$）**：\n' +
      '   - 若 $A \\ge 90^\\circ$：$a > b \\implies$ **一解**；$a \\le b \\implies$ **无解**。\n' +
      '   - 若 $A < 90^\\circ$：先算高 $h = b\\sin A$：\n' +
      '     - $a < b\\sin A \\implies$ **无解**；\n' +
      '     - $a = b\\sin A$ 或 **$a \\ge b$**（对边 $\\ge$ 邻边）$\\implies$ **一解**；\n' +
      '     - **$b\\sin A < a < b$**（夹在高与邻边之间）$\\implies$ **两解**！',
    redLines: [
      '判 SSA 解的个数时，先瞄一眼“**已知角的对边是否 $\\ge$ 邻边**”！只要对边 $\\ge$ 邻边（如 $b = 3, c = 2, B = 45^\\circ$），**闭眼选一解**，连 $c\\sin B$ 都不用算！',
      '只有当已知角是锐角且“对边 $<$ 邻边”时，才可能出现两解（需满足对边 $>$ 邻边 $\\times \\sin$ 已知角）！'
    ],
    questions: [
      {
        id: 'q-tri-10-1',
        source: '千题册上册 题073 · 垂直拆角双三角形',
        stem: '在 $\\triangle ABC$ 中，点 $D$ 在边 $BC$ 上，$AD \\perp AC$，$\\sin\\angle BAC = \\frac{2\\sqrt{2}}{3}$，$AB = 3\\sqrt{2}$，$AD = 3$，则 $BD$ 的长为 ______。',
        firstStepQuiz: {
          prompt: '由 $AD \\perp AC$，怎么把大角 $\\sin\\angle BAC$ 瞬间转化到 $\\triangle ABD$ 里？',
          options: [
            '$\\angle BAC = 90^\\circ + \\angle BAD \\implies \\sin\\angle BAC = \\cos\\angle BAD = \\frac{2\\sqrt{2}}{3}$，直接用余弦定理求 $BD$',
            '先在 $\\text{Rt}\\triangle ADC$ 中设 $AC = x$ 列方程'
          ],
          correctIndex: 0,
          explain: '诱导公式 $\\sin(90^\\circ + \\theta) = \\cos\\theta$ 一步把条件送进 $\\triangle ABD$，已知两边一夹角余弦，直接出 $BD$！'
        },
        steps: [
          '由 $AD \\perp AC$ 得 $\\angle BAC = 90^\\circ + \\angle BAD$。',
          '故 $\\cos\\angle BAD = \\sin(90^\\circ + \\angle BAD) = \\sin\\angle BAC = \\frac{2\\sqrt{2}}{3}$。',
          '在 $\\triangle ABD$ 中由余弦定理：$BD^2 = (3\\sqrt{2})^2 + 3^2 - 2\\cdot 3\\sqrt{2}\\cdot 3\\cdot\\frac{2\\sqrt{2}}{3} = 18 + 9 - 24 = 3$。',
          '故 $BD = \\sqrt{3}$。'
        ],
        trap: '见到 $AD \\perp AC$ 且给 $\\sin\\angle BAC$，条件反射就是 $\\sin(90^\\circ + \\alpha) = \\cos\\alpha$！',
        answer: '$\\sqrt{3}$'
      },
      {
        id: 'q-tri-10-2',
        source: '2021温州二模 · 三角形解的个数辨析',
        stem: '在 $\\triangle ABC$ 中，角 $A, B, C$ 所对的边分别为 $a, b, c$，下列条件使得 $\\triangle ABC$ 无法唯一确定的是（ ）\nA. $a = 3, B = 15^\\circ, C = 25^\\circ$    B. $a = 3, b = 4, C = 40^\\circ$    C. $a = 3, b = 4, A = 40^\\circ$    D. $a = 3, b = 4, B = 40^\\circ$',
        firstStepQuiz: {
          prompt: '对比 C（$a=3, b=4, A=40^\\circ$）和 D（$a=3, b=4, B=40^\\circ$），哪一个有两解（无法唯一确定）？',
          options: [
            '选 C！因为 $A = 40^\\circ$ 的对边 $a = 3 < b = 4$ 且 $3 > 4\\sin 40^\\circ$，满足 $b\\sin A < a < b$ 有两解',
            '选 D！因为 $b = 4 > a = 3$'
          ],
          correctIndex: 0,
          explain: 'D 中已知角 $B$ 的对边 $b = 4 > a = 3$（大边对已知角），必有唯一解；C 中对边 $a = 3$ 夹在 $4\\sin 40^\\circ$（$< 2\\sqrt{2} \\approx 2.83$）与 $4$ 之间，故有两解！'
        },
        steps: [
          'A：已知两角一边（AAS），三角形唯一确定。',
          'B：已知两边及其夹角（SAS），三角形唯一确定。',
          'C：已知 $a = 3, b = 4, A = 40^\\circ$，因 $4\\sin 40^\\circ < 4\\sin 45^\\circ = 2\\sqrt{2} < 3 < 4$，即 $b\\sin A < a < b$，有**两解**，无法唯一确定！',
          'D：已知 $B = 40^\\circ$ 且对边 $b = 4 > a = 3$，有**唯一解**，故选 C。'
        ],
        trap: '记住用特殊角放缩估算：$4\\sin 40^\\circ < 4\\sin 45^\\circ = 2\\sqrt{2} \\approx 2.83 < 3$，不需要查表！',
        answer: 'C'
      },
      {
        id: 'q-tri-10-3',
        source: '2022江西新八校联考 · 秒判 SSA 解的个数',
        stem: '在 $\\triangle ABC$ 中，若 $b = 3$，$c = 2$，$B = 45^\\circ$，则此三角形解的情况为（ ）\nA. 无解    B. 两解    C. 一解    D. 解的个数不能确定',
        firstStepQuiz: {
          prompt: '看到 $b = 3, c = 2, B = 45^\\circ$，怎么 1 秒看出解的个数？',
          options: [
            '已知角 $B$ 的对边 $b = 3 >$ 邻边 $c = 2$，对边大于邻边必为**一解**！',
            '因为 $b > c\\sin B$ 所以有两解'
          ],
          correctIndex: 0,
          explain: '只有 $c\\sin B < b < c$ 才是两解！当 $b \\ge c$ 时，大边对大角知 $C < B = 45^\\circ$ 必唯一，一秒选 C！'
        },
        steps: [
          '比较已知角 $B$ 的对边 $b$ 与邻边 $c$：$b = 3 > c = 2$。',
          '由大边对大角知 $C < B = 45^\\circ$，故角 $C$ 唯一确定，三角形有且仅有一解，选 C。'
        ],
        trap: '千万别只验 $b > c\\sin B$ 就误选两解，两解必须同时满足 $b < c$！',
        answer: 'C（一解）'
      }
    ]
  }
]

export const TRIANGLE_FLASHCARDS = [
  {
    id: 'fc-tri-1',
    topicId: 'triangle',
    categoryId: 'tri-1',
    front: '在 $\\triangle ABC$ 中，遇到 $\\sin B + \\sin A(\\sin C - \\cos C) = 0$（两角成对、一角孤立），第一步怎么破局？',
    action: '把孤立角替换为 **$\\sin B = \\sin(A + C) = \\sin A\\cos C + \\cos A\\sin C$**，展开后必有两项直接抵消！',
    trap: '约分时 $\\sin A > 0$ 可放心约掉，但约 $\\cos A$ 前必须单独验证 $A = 90^\\circ$ 是否成立！'
  },
  {
    id: 'fc-tri-2',
    topicId: 'triangle',
    categoryId: 'tri-1',
    front: '用正弦定理算出 $\\sin B = \\frac{\\sqrt{2}}{2}$ 后，如何 1 秒判断 $B$ 取 $45^\\circ$ 还是两解？',
    action: '立刻对比**边长大小（大边对大角）**！若 $b < c$ 且 $C = 60^\\circ$，必有 $B < 60^\\circ$，直接排除 $135^\\circ$！',
    trap: '绝对不要算完 $\\sin B$ 后顺手只写锐角，养成必看边长大小的肌肉记忆！'
  },
  {
    id: 'fc-tri-3',
    topicId: 'triangle',
    categoryId: 'tri-2',
    front: '已知 $\\triangle ABC$ 的周长 $L$、面积 $S$ 和一角 $A$，怎么不求 $b, c$ 直接 10 秒算出对边 $a$？',
    action: '先由面积秒出 **$bc$**，再把 $b + c = L - a$ 代入 **$a^2 = (b+c)^2 - 2bc(1 + \\cos A)$**，$a^2$ 自动抵消成一元一次方程！',
    trap: '当 $A = 60^\\circ$ 时记死 $a^2 = (b+c)^2 - 3bc$；当 $A = 120^\\circ$ 时为 $a^2 = (b+c)^2 - bc$！'
  },
  {
    id: 'fc-tri-4',
    topicId: 'triangle',
    categoryId: 'tri-2',
    front: '看到 $(a^2 + c^2 - b^2)\\tan B = \\sqrt{3}ac$，一步化简出什么？结果有几个解？',
    action: '替换 $a^2+c^2-b^2 = 2ac\\cos B$ 约去 $\\cos B$ 得 **$\\sin B = \\frac{\\sqrt{3}}{2}$**，有 **$B = \\frac{\\pi}{3}$ 或 $\\frac{2\\pi}{3}$ 两解**！',
    trap: '漏掉钝角解 $\\frac{2\\pi}{3}$ 是高频失分点！'
  },
  {
    id: 'fc-tri-5',
    topicId: 'triangle',
    categoryId: 'tri-3',
    front: '$aA$ 模型（知 $a, A$）：什么时候用基本不等式？什么时候必须用正弦定理边化角？',
    action: '普通三角形求面积或周长**最大值** $\\Rightarrow$ 基本不等式（$b=c$ 取等）；遇到**锐角三角形求范围**或**带系数线性组合（如 $b + \\sqrt{3}c$）** $\\Rightarrow$ 必用正弦定理边化角！',
    trap: '锐角三角形必须列**双重约束**：$0 < B < 90^\\circ$ **且** $0 < 180^\\circ - A - B < 90^\\circ$，漏掉后者必错下界！'
  },
  {
    id: 'fc-tri-6',
    topicId: 'triangle',
    categoryId: 'tri-4',
    front: '已知角 $A$ 为锐角，且算出了 $\\sin B\\sin C$ 的值，如何 3 秒判断 $\\triangle ABC$ 是锐角、直角还是钝角三角形？',
    action: '套用 **$-\\cos A = \\cos B\\cos C - \\sin B\\sin C$** 算出 $\\cos B\\cos C = \\sin B\\sin C - \\cos A$：$>0$ 锐角，$=0$ 直角，$<0$ 钝角！',
    trap: '千万别丢掉 $-\\cos A$ 前面的负号！'
  },
  {
    id: 'fc-tri-7',
    topicId: 'triangle',
    categoryId: 'tri-5',
    front: '背熟角平分线长度公式（等面积法）与中线长度公式（向量平方）！',
    action: '角平分线：**$AD = \\frac{2bc\\cos\\frac{A}{2}}{b + c}$**；中线：**$4AD^2 = b^2 + c^2 + 2bc\\cos A$**（以及 $2(AD^2 + BD^2) = b^2 + c^2$）！',
    trap: '角平分线分子是半角余弦 $\\cos\\frac{A}{2}$；中线向量平方中间是**加号** $+2bc\\cos A$！'
  },
  {
    id: 'fc-tri-8',
    topicId: 'triangle',
    categoryId: 'tri-5',
    front: '看到“$\\angle A$ 的平分线 $AD$ 交 $BC$ 于 $D$”，角平分线分边定理与面积比怎么写？',
    action: '**$\\frac{BD}{DC} = \\frac{AB}{AC} = \\frac{S_{\\triangle ABD}}{S_{\\triangle ADC}}$**！',
    trap: '当底边 $BC$ 定长且给了 $\\frac{BD}{DC} = k$（$k \\ne 1$）时，立刻联动**阿波罗尼斯圆**秒求面积最大值！'
  },
  {
    id: 'fc-tri-9',
    topicId: 'triangle',
    categoryId: 'tri-6',
    front: '在 $\\triangle ABC$ 中，“$\\sin A = \\cos B$”能推出“$C = 90^\\circ$”吗？为什么？',
    action: '不能！$\\sin A = \\cos B \\iff A + B = 90^\\circ$（$C = 90^\\circ$）**或 $A - B = 90^\\circ$**（如 $A = 120^\\circ, B = 30^\\circ$），所以只是**必要不充分条件**！',
    trap: '同理 $\\sin 2A = \\sin 2B \\iff A = B$ 或 $A + B = 90^\\circ$，永远别漏第二支！'
  },
  {
    id: 'fc-tri-10',
    topicId: 'triangle',
    categoryId: 'tri-6',
    front: '看到二倍角条件 $A = 2B$，立刻写出哪两条黄金秒杀公式？',
    action: '① **$\\cos B = \\frac{a}{2b}$**（隐含 $1 < \\frac{a}{b} < 2$）；② **$a^2 = b(b + c)$**（$2$ 倍角对边平方放左边，$1$ 倍角对边放括号外）！',
    trap: '三边成等差且最大角是最小角 $2$ 倍的经典三角形三边比是 **$4 : 5 : 6$**！'
  },
  {
    id: 'fc-tri-11',
    topicId: 'triangle',
    categoryId: 'tri-7',
    front: '在 $\\triangle ABC$ 中，定底边 $BC = a$，且 $\\frac{AB}{AC} = k$（$k > 1$），顶点 $A$ 的阿波罗尼斯圆半径与面积最大值怎么秒出？',
    action: '半径 **$r = \\frac{k}{k^2 - 1} \\cdot a$**，面积最大值 **$S_{\\max} = \\frac{1}{2} a r$**！（也可由内分点与外分点间距的一半现推）',
    trap: '记住 $k > 1$ 时分母是 $k^2 - 1$；若已知 $c < a$ 求小角 $C$ 范围，直接 $\\sin C = \\frac{c}{a}\\sin A \\le \\frac{c}{a}$ 且 $C$ 必为锐角！'
  },
  {
    id: 'fc-tri-12',
    topicId: 'triangle',
    categoryId: 'tri-8',
    front: '写出射影定理，遇到 $b = a\\cos C + \\sqrt{3}c\\sin A$ 怎么 3 秒秒杀？',
    action: '射影定理：**$b = a\\cos C + c\\cos A$**，对比直接得 $c\\cos A = \\sqrt{3}c\\sin A \\Rightarrow \\tan A = \\frac{\\sqrt{3}}{3} \\Rightarrow A = 30^\\circ$！',
    trap: '遇到“某边上的高为该边倍数”时，直接设该边为 $1$ 作高构两个直角三角形，注意垂足是否在延长线上！'
  },
  {
    id: 'fc-tri-13',
    topicId: 'triangle',
    categoryId: 'tri-9',
    front: '非直角 $\\triangle ABC$ 中的正切和积恒等式是什么？遇到 $\\tan A + \\tan B = 3\\tan C$ 怎么秒出 $\\tan C$ 最小值？',
    action: '**$\\tan A + \\tan B + \\tan C = \\tan A\\tan B\\tan C$**！代入得 $4\\tan C = \\tan A\\tan B\\tan C \\Rightarrow \\tan A\\tan B = 4$，再由均值不等式 $3\\tan C \\ge 2\\sqrt{4} = 4 \\Rightarrow \\tan C \\ge \\frac{4}{3}$！',
    trap: '使用均值不等式前要确认 $\\tan A, \\tan B > 0$（由积正和正保证）。'
  },
  {
    id: 'fc-tri-14',
    topicId: 'triangle',
    categoryId: 'tri-10',
    front: '已知 $a, b, A$（SSA）判三角形解的个数，最快口诀是什么？',
    action: '先看对边与邻边：只要**对边 $a \\ge$ 邻边 $b$**（且 $A < 180^\\circ$，若 $A \\ge 90^\\circ$ 需 $a > b$）必**一解**！只有 $A$ 锐角且 **$b\\sin A < a < b$** 才是**两解**！',
    trap: '切忌只验 $a > b\\sin A$ 就盲选两解！必须同时满足 $a < b$ 才有两解！'
  }
]

export const TRIANGLE_CHECKLIST = [
  {
    id: 'chk-tri-1',
    topicId: 'triangle',
    name: '1. 正弦边角互化、大边对大角排增与 $\\sin B = \\sin(A+C)$',
    defaultStatus: 'todo',
    note: '齐次式才可边角互化；两角成对一角孤立必换孤立角；算出 $\\sin$ 后必用大边对大角验锐钝。'
  },
  {
    id: 'chk-tri-2',
    topicId: 'triangle',
    name: '2. 余弦面积整体代换与周长+面积+一角求对边',
    defaultStatus: 'todo',
    note: '见 $a^2+c^2-b^2$ 换 $2ac\\cos B$；周长面积求对边用 $a^2 = (b+c)^2 - 2bc(1+\\cos A)$ 消 $a^2$。'
  },
  {
    id: 'chk-tri-3',
    topicId: 'triangle',
    name: '3. $aA$ 模型（基本不等式最值 vs 锐角双重约束边化角）',
    defaultStatus: 'blindspot',
    note: '锐角三角形必须同时卡 $0 < B < 90^\\circ$ 与 $0 < \\pi - A - B < 90^\\circ$；非对称线性组合必用边化角+辅助角。'
  },
  {
    id: 'chk-tri-4',
    topicId: 'triangle',
    name: '4. $-\\cos A = \\cos B\\cos C - \\sin B\\sin C$ 与判形状',
    defaultStatus: 'todo',
    note: '已知锐角 $A$ 时，算 $\\cos B\\cos C = \\sin B\\sin C - \\cos A$ 的符号一锤定音判锐/直/钝角三角形。'
  },
  {
    id: 'chk-tri-5',
    topicId: 'triangle',
    name: '5. 角平分线定理（等面积法长度）与中线向量平方',
    defaultStatus: 'blindspot',
    note: '背熟 $AD = \\frac{2bc\\cos\\frac{A}{2}}{b+c}$ 与 $4AD^2 = b^2+c^2+2bc\\cos A$。'
  },
  {
    id: 'chk-tri-6',
    topicId: 'triangle',
    name: '6. 两角三角函数相等双解与 $A = 2B$ 黄金公式',
    defaultStatus: 'blindspot',
    note: '$\\sin A = \\cos B$ 含 $A-B=90^\\circ$ 支；$A = 2B \\implies \\cos B = \\frac{a}{2b}$ 与 $a^2 = b(b+c)$。'
  },
  {
    id: 'chk-tri-7',
    topicId: 'triangle',
    name: '7. 两边比值求小角范围与阿波罗尼斯圆面积最值',
    defaultStatus: 'blindspot',
    note: '小边对角必为锐角 $\\sin C \\le \\frac{c}{a}$；阿氏圆半径 $r = \\frac{k}{|k^2-1|}a$ 秒杀定底边比值面积最值。'
  },
  {
    id: 'chk-tri-8',
    topicId: 'triangle',
    name: '8. 射影定理与几何作高构直角三角形',
    defaultStatus: 'todo',
    note: '射影定理 $b = a\\cos C + c\\cos A$；见边高倍数直接特值设边作高（注意垂足位置）。'
  },
  {
    id: 'chk-tri-9',
    topicId: 'triangle',
    name: '9. 三角形正切恒等式 $\\tan A+\\tan B+\\tan C = \\tan A\\tan B\\tan C$',
    defaultStatus: 'todo',
    note: '配均值不等式秒杀 $\\tan C$ 最小值，注意检验 $\\tan A, \\tan B > 0$。'
  },
  {
    id: 'chk-tri-10',
    topicId: 'triangle',
    name: '10. 组合图形传桥与 SSA 解的个数速判',
    defaultStatus: 'todo',
    note: '遇 $AD \\perp AC$ 用 $\\sin(90^\\circ+\\alpha) = \\cos\\alpha$；SSA 先看对边是否 $\\ge$ 邻边，只有 $b\\sin A < a < b$ 才是两解。'
  }
]
