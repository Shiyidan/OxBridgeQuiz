// TMUA 逻辑与证明 论证逻辑讲义，按考纲节点组织方法与推理。
import type { KnowledgeLesson, KnowledgeSection } from './types'
import { tmuaLogicFocus } from './tmuaLogicFocus'

const sections: Array<
  Pick<KnowledgeSection, 'code' | 'title' | 'summary' | 'pitfalls'> & {
    memory: string[]
    conceptFlow: NonNullable<KnowledgeSection['conceptFlow']>
  }
> = [
  {
    code: '231001',
    title: '数学逻辑基础',
    summary: '先找出题目给了什么、要求推出什么。读懂 if 和 only if，才能判断推理方向。',
    conceptFlow: {
      eyebrow: '数学逻辑基础',
      title: '“P if Q” 和 “P only if Q” 差在哪里？',
      lead: '设 $n$ 是整数。P 表示“$n$ 是 6 的倍数”，Q 表示“$n$ 是 3 的倍数”。两句英文只差一个词，给定的条件却不同。',
      visualPrompt: '先选出每句话的前提，再用 9 检验自己的判断。',
      observations: [
        {
          title: 'P if Q',
          text: '读作“如果 Q 成立，P 就成立”。从 if 后面的条件出发。',
        },
        {
          title: 'P only if Q',
          text: '读作“只有 Q 成立，P 才可能成立”。Q 是 P 成立所必需的条件。',
        },
      ],
      steps: [
        {
          label: '判断 01',
          title: '什么情况能推翻一句话？',
          paragraphs: [
            '“如果 P，那么 Q”只排除一种情况，即 P 成立而 Q 不成立。若 $n=6k$，则 $n=3(2k)$，所以从 P 一定能推出 Q。',
            '反过来取 $n=9$，Q 成立但 P 不成立。它能推翻“P if Q”，却不能推翻“P only if Q”。',
          ],
          takeaway: '==要检验一个方向，先确认例子满足这个方向的前提。==',
        },
        {
          label: '改写 02',
          title: '逆命题与逆否命题',
          paragraphs: [
            '原命题“若 P 则 Q”的逆命题（converse）是“若 Q 则 P”。逆否命题（contrapositive）是“若 Q 不成立，则 P 不成立”。',
            '原命题和逆否命题都恰好排除“P 真、Q 假”，所以二者等价。已知一个数不能被 3 整除，就可以断定它也不能被 6 整除。',
          ],
          takeaway: '==逆否要交换前后位置，并同时否定两边。==',
        },
        {
          label: '组合 03',
          title: 'and、or 和 not 的范围',
          paragraphs: [
            '“P and Q”要求两者都成立。“P or Q”允许两者同时成立。例如 6 同时满足 P 和 Q，因此也满足“P or Q”。',
            '“P if and only if Q”要求两个方向都成立。这里 9 已经推翻其中一个方向，所以不能写成等价关系。',
          ],
          takeaway: '==题目若要求恰好一个成立，还要排除两者同时成立。==',
        },
        {
          label: '前提 04',
          title: '没有一个数满足前提，命题会怎样？',
          paragraphs: [
            '先看“对所有实数 $x$，若 $x>2$，则 $x^2>4$”。代入 1 虽然得不到 $x^2>4$，但 1 并没有通过 $x>2$ 这道筛选。',
            '现在把前提换成 $x^2<0$，结论换成 $x=5$。实数里没有一个数能通过筛选，因此也没有反例。这条全称条件命题成立，却没有证明任何实数等于 5。',
          ],
          takeaway: '==先问有没有满足前提的对象，再问这些对象是否都满足结论。==',
        },
        {
          label: '推理链 05',
          title: '三条信息里，哪些方向可以连起来？',
          visual: 'tmua-logic-practice',
          paragraphs: [
            '设 $n$ 为整数。A 表示能被 12 整除，B 表示能被 6 整除，C 表示能被 3 整除。已知 $A\\Rightarrow B$ 和 $B\\Rightarrow C$，沿箭头可得 $A\\Rightarrow C$。',
            '若已知 C 不成立，假设 A 成立就会推出 C，产生矛盾。所以从“不能被 3 整除”可以倒推“不能被 12 整除”。',
            '换成“能被 3 整除”，能否倒推它能被 12 整除？试着先判断，再检查理由。',
          ],
          takeaway: '==顺着箭头传递肯定，逆着箭头传递否定。==',
        },
        {
          label: '审查 06',
          title: '结论正确，证明就可靠吗？',
          paragraphs: [
            '有人说“4 的倍数都是偶数。8 是偶数，所以 8 是 4 的倍数。”最后一句确实正确，问题出在从偶数倒推 4 的倍数。',
            '保留推理的形式，把 8 换成 6。两条前提仍然为真，结论却变成假。这说明原来的推理方式不能保证结论成立。',
          ],
          takeaway: '==检验论证时，允许换一个满足全部前提的对象。==',
        },
        {
          label: '迁移 07',
          title: '两个条件都能推出同一个结论',
          paragraphs: [
            '设 $x$ 为实数。条件 A 是 $x>2$，条件 B 是 $x<-2$。两者都能推出 $x^2>4$。现在只知道 $x^2>4$，能确定 A 吗？',
            '取 $x=-3$ 即可排除 A 必然成立。要进一步断言“A 或 B 必有一个成立”，还需要解不等式，得到 $|x|>2$，确认两个分支覆盖全部可能。',
          ],
          takeaway: '==两个条件分别足够，未必穷尽所有情况。==',
        },
      ],
    },
    memory: [
      'P if Q 表示 $Q\\Rightarrow P$，P only if Q 表示 $P\\Rightarrow Q$。',
      '原命题与逆否命题等价。',
      '要推翻论证，保留所有前提，找出结论失败的情形。',
    ],
    pitfalls: ['看到 P 写在句首就把它当成前提。', '把 or 一律理解为二选一。'],
  },
  {
    code: '231002',
    title: '必要条件与充分条件',
    summary: '把充分和必要拆成两个方向。一个方向用一般证明，另一个方向可以用反例排除。',
    conceptFlow: {
      eyebrow: '必要条件与充分条件',
      title: '“是 4 的倍数”对“是偶数”意味着什么？',
      lead: '在整数中，令 P 表示“是 4 的倍数”，Q 表示“是偶数”。想知道 P 对 Q 是什么条件，分别问两次。',
      visualPrompt: '选择一个数，尝试推翻其中一个方向。注意外圈里哪些数不在内圈。',
      observations: [
        {
          title: '充分吗？',
          text: 'P is sufficient for Q。只知道 P 就能保证 Q 吗？若 $n=4k$，则 $n=2(2k)$，所以可以。',
        },
        {
          title: '必要吗？',
          text: 'P is necessary for Q。要满足 Q，一定得满足 P 吗？找一个不属于 P 的偶数即可判断。',
        },
      ],
      steps: [
        {
          label: '读图 01',
          title: '包含关系如何对应两种说法？',
          paragraphs: [
            '满足 P 的所有整数都在 Q 内。这同一件事可以说成“P 对 Q 充分”，也可以说成“Q 对 P 必要”。',
            '6 在 Q 中却不在 P 中。它说明 Q 对 P 不充分，等价地说，P 对 Q 不必要。',
          ],
          takeaway: '==箭头从充分条件指向必要条件。==',
        },
        {
          label: '分类 02',
          title: '两个方向给出四种关系',
          paragraphs: [
            '若仅 $P\\Rightarrow Q$ 成立，P 充分不必要。若仅 $Q\\Rightarrow P$ 成立，P 必要不充分。两边都成立时，P 与 Q 互为充要条件。',
            '两边都不成立时要分别找反例。例如 P 表示能被 2 整除，Q 表示能被 3 整除。2 推翻正向，3 推翻逆向，而 6 同时满足两者。',
          ],
          takeaway: '==两个方向都不成立，也允许两个条件同时满足。==',
        },
        {
          label: '范围 03',
          title: '四个命题里，谁能推出其余三个？',
          paragraphs: [
            '设 $x$ 是实数，四个条件依次为 $x>3$、$x>1$、$x^2>1$、$|x|>1$。后两个描述同一范围，先把它们合在一起。',
            '第一个条件推出第二个，第二个又推出后两个。反过来，$x=2$ 同时满足后三个条件，却不满足第一个。因此只有第一个能推出其余三个。',
          ],
          takeaway: '==先合并等价条件，再沿包含关系寻找最强的条件。==',
        },
        {
          label: '构造 04',
          title: '反例从哪里找？把失败条件联立',
          paragraphs: [
            '要推翻“若 $x^2>1$ 则 $x>1$”，目标是同时满足 $x^2>1$ 和 $x\\le1$。第一条给出 $x<-1$ 或 $x>1$，第二条排除了整个右侧分支。',
            '因此任取 $x<-1$ 都行。若定义域改成 $x\\ge0$，剩余范围为空，原来的逆向推理便成立。',
          ],
          takeaway: '==找不到反例时，试着证明没有任何数能同时满足这两条限制。==',
        },
        {
          label: '参数 05',
          title: '要让 P 足以推出 Q，门槛应该设在哪里？',
          visual: 'tmua-logic-practice',
          paragraphs: [
            '对实数 $x$，令 P 为 $x>a$，Q 为 $x^2>4$。Q 的解集分成 $x<-2$ 和 $x>2$ 两段。要让整条射线 $x>a$ 都落在这两段内，先看 Q 不成立的区间 $[-2,2]$。',
            '**若 $a<2$**，不论门槛多低，都可以取同一个反例 $x=2$。它满足 $2>a$，但 $2^2=4$ 没有超过 4。',
            '**若 $a\\ge2$**，由 $x>a\\ge2$ 得 $x>2$，从而 $x^2>4$。两种情况覆盖全部参数，所以答案为 $a\\ge2$。',
          ],
          takeaway: '==若把 P 改成 $x\\ge a$，临界点 2 就会被纳入，答案变成 $a>2$。==',
        },
        {
          label: '逆向 06',
          title: '有没有一个门槛，让 P 成为必要条件？',
          paragraphs: [
            '这次要保证任何满足 Q 的数都大于 $a$。只看正半轴容易误以为 $a=2$ 可行，但负半轴上还有一整段解。',
            '不论给出什么实数 $a$，取 $x=-|a|-3$。它小于 $-2$，因此满足 Q，同时 $x<a$，所以 P 不成立。',
          ],
          takeaway: '==要排除所有参数，可以构造一个随参数一起变化的反例。==',
        },
        {
          label: '迁移 07',
          title: '比较平方时，哪一个条件藏了起来？',
          paragraphs: [
            '对实数 $u,v$，令 P 为 $u>v$，Q 为 $u^2>v^2$。写成 $u^2-v^2=(u-v)(u+v)$，要比较两个判断的真假，就看第二个因子的符号。',
            '若 $u+v>0$，两条件等价。若 $u+v<0$，Q 等价于 $u<v$。若和为零，两数的平方相等。',
            '不加限制时，$(-1,-2)$ 满足 P 却不满足 Q，$(-3,2)$ 满足 Q 却不满足 P。',
          ],
          takeaway: '==除以含变量的因子前，先查正、负和零。==',
        },
      ],
    },
    memory: [
      'P 对 Q 充分就检验 $P\\Rightarrow Q$，必要就检验 $Q\\Rightarrow P$。',
      '证明充要关系要覆盖两个方向。',
      '构造反例时，联立前提与结论的否定，并检查定义域。',
    ],
    pitfalls: ['用一个同时满足两条件的例子证明充要性。', '只验证一个方向就认定另一个方向不成立。'],
  },
  {
    code: '231003',
    title: '量词',
    summary: '读量词时，先标出变量的范围，再问后选的数能否随前一个数改变。',
    conceptFlow: {
      eyebrow: '量词',
      title: '能为每个 x 找到 y，能否共用同一个 y？',
      lead: '设 $x,y$ 都是实数，要求 $y>x$。两句话只交换了“每个”和“存在”的先后顺序，允许的选择却变了。',
      visualPrompt: '改变 x，比较两边的 y。再试着把固定值换大，看看能否一直满足要求。',
      observations: [
        {
          title: '先给 x',
          text: 'For every $x$, there exists a $y$ such that $y>x$. 每给一个 $x$，都可以重新选 $y$。取 $y=x+1$ 就一定成功。',
        },
        {
          title: '先定 y',
          text: 'There exists a $y$ such that $y>x$ for every $x$. 必须先固定一个 $y$，用它应对所有 $x$。取 $x=y$ 就能推翻这句话。',
        },
      ],
      steps: [
        {
          label: '范围 01',
          title: '先找能决定真假的边界',
          paragraphs: [
            '“对每个正整数 $n$，都有 $x<n$”只要检查 $n=1$。因为 1 是最小的正整数，这个条件恰好等价于 $x<1$。',
            '若把正整数改成所有整数，就没有最小值，也找不到比所有整数都小的实数。',
          ],
          takeaway: '==范围有没有最小值或最大值，会改变结论。==',
        },
        {
          label: '构造 02',
          title: '存在一个，不要求只有一个',
          paragraphs: [
            'For some 和 there exists 都表示至少有一个。证明存在，只需给出一个满足全部条件的对象。若题目说 exactly one，还要排除其他可能。',
            '例如 $y^2=4$ 有解，给出 $y=2$ 就够了。要反驳唯一性，再给出 $y=-2$。',
          ],
          takeaway: '==先看要求是找到一个、恰好一个，还是全部。==',
        },
        {
          label: '反驳 03',
          title: '怎样推翻“每个输入都有解”？',
          paragraphs: [
            '要推翻“对每个实数 $x$，存在实数 $y$ 使 $y^2=x$”，固定 $x=-1$，再说明所有实数的平方都非负。',
            '只指出 $x=4,y=1$ 不满足方程并不够，因为还可以改选 $y=2$。',
          ],
          takeaway: '==反例要排除这个输入下所有允许的选择。==',
        },
        {
          label: '范围 04',
          title: '能否选到统一的上界？',
          paragraphs: [
            '要求一个固定的实数 $y$ 大于所有允许的 $x$。若 $0\\le x\\le1$，取 $y=2$ 即可。若再要求 $0\\le y\\le1$，输入 $x=1$ 就使所有选择失败。',
            '只改一个端点，把输入改为 $0\\le x<1$，仍要求 $0\\le y\\le1$。现在 $y=1$ 恰好能应对每个输入。',
          ],
          takeaway: '==检查端点能不能取到，尤其留意严格不等号。==',
        },
        {
          label: '参数 05',
          title: '“存在”和“所有”怎样变成最值问题？',
          visual: 'tmua-logic-practice',
          paragraphs: [
            '令 $f_a(x)=x^2-2ax+1$，其中 $a,x$ 都是实数。配方得 $f_a(x)=(x-a)^2+1-a^2$。固定 $a$ 后，最低点在 $x=a$，最低值为 $1-a^2$。',
            '**存在 $x$ 使 $f_a(x)<0$**，只要最低点在横轴下方即可。由 $1-a^2<0$ 得 $|a|>1$，且 $x=a$ 就是一个具体的解。',
            '**所有 $x$ 都有 $f_a(x)>0$**，最低点也必须为正。由 $1-a^2>0$ 得 $|a|<1$。在图中检查 $a=\\pm1$，这两句话会同时失败。',
          ],
          takeaway: '==“存在负值”的否定是“处处非负”，包括零。==',
        },
        {
          label: '边界 06',
          title: '能取到零和能取到负值，有何区别？',
          paragraphs: [
            '令 $f_a(x)=0$，得到 $(x-a)^2=a^2-1$。右侧非负才有实数解，所以存在零点的条件为 $|a|\\ge1$。',
            '若 $|a|=1$，有且只有一个零点。若 $|a|>1$，有两个零点，而且两根之间的函数值为负。',
          ],
          takeaway: '==“有零点”允许相切，“有负值”要求曲线进入横轴下方。==',
        },
        {
          label: '构造 07',
          title: '不靠试数，怎样保证每个输入都有解？',
          paragraphs: [
            '对每个实数 $x$，能否找到实数 $y$，使 $xy> x^2$？若 $x>0$，可选 $y=x+1$。当 $x<0$ 时，同一个办法却会失败。',
            '把目标改写成 $x(y-x)>0$。希望两个因子同号，直接取 $y-x=x$，即 $y=2x$。此时乘积为 $x^2$，覆盖了所有非零输入。',
            '当 $x=0$ 时，无论怎样选都只能得到 $0>0$。所以原命题为假，排除 0 后才成立。',
          ],
          takeaway: '==先构造一般解，再单独检验构造失效的位置。==',
        },
      ],
    },
    memory: [
      '先出现的存在量词要求一个统一选择。',
      '反驳“每个都能找到”，要找出一个怎么选都不行的输入。',
      '若函数能取到最小值，处处为正等价于最小值大于零。',
    ],
    pitfalls: ['用几个成功的尝试证明全称命题。', '把 for some 理解为恰好一个。'],
  },
  {
    code: '231004',
    title: '命题否定',
    summary: '否定整个命题，就是准确描述它失败的情形。变量范围保留，边界也要算清。',
    conceptFlow: {
      eyebrow: '命题否定',
      title: '“没有全部通过”和“全部没通过”一样吗？',
      lead: 'All candidates passed. 要使这句话为假，找到一名未通过的考生就够了。其余人的结果可以是任意的。',
      visualPrompt: '试着否定一个带条件的全称命题。选择后检查是否保留了前提和等号。',
      observations: [
        {
          title: '并非所有',
          text: 'Not all 表示至少一个例外。例如“所有人都通过”的否定是“至少一人没通过”。',
        },
        {
          title: '一个也没有',
          text: 'None 表示每一个都不满足。它否定的是“至少有一人通过”。',
        },
      ],
      steps: [
        {
          label: '条件 01',
          title: '否定 if P then Q',
          paragraphs: [
            '要让“若 P 则 Q”失败，必须让 P 成立、Q 不成立。把结论改成否定再写一个“如果”，仍然保留了条件句，未必描述了实际发生的反例。',
            '例如“所有能被 6 整除的整数都是偶数”的否定是“存在一个能被 6 整除的奇数”。否定写得正确，即使它本身为假。',
          ],
          takeaway: '==先写反例要满足什么，再判断这样的对象是否存在。==',
        },
        {
          label: '连接 02',
          title: '否定 and 与 or',
          paragraphs: [
            '“两道题都答对”的否定是“至少一道答错”（每题只有对错两种结果）。而“至少一道答对”的否定要求两道都答错。',
            '同理，$0<x\\le3$ 表示两个条件同时成立，否定为 $x\\le0$ 或 $x>3$。',
          ],
          takeaway: '==否定时交换且与或，并逐项处理边界。==',
        },
        {
          label: '嵌套 03',
          title: '量词逐层取反，变量顺序不动',
          paragraphs: [
            '“对每个实数 $x$，存在实数 $y$ 使 $y>x$”的否定是“存在一个实数 $x$，使所有实数 $y$ 都满足 $y\\le x$”。',
            '原句允许针对每个输入找解。否定句需要找到一个输入，使所有选择都失败。',
          ],
          takeaway: '==每个变存在，存在变每个，最后否定内部判断。==',
        },
        {
          label: '数量 04',
          title: '“恰好一个”的否定有两种可能',
          paragraphs: [
            '设方程的不同实根个数为 $N$。at least one 表示 $N\\ge1$，否定后是 $N=0$。at most one 表示 $N\\le1$，否定后是 $N\\ge2$。',
            'exactly one 同时要求至少一个和至多一个。任一要求失败即可，所以它的否定是无解或至少有两个不同实根。',
          ],
          takeaway: '==no more than 3 包含 3，fewer than 3 不含 3。==',
        },
        {
          label: '逐层否定 05',
          title: '怎样让对方的每一种选择都失败？',
          visual: 'tmua-logic-practice',
          paragraphs: [
            '设 $x,y,z$ 都是实数。原句是“对每个 $x$，存在一个 $y$，使所有 $z$ 都满足 $x+y>z$”。先想象原句给出的承诺。',
            '给定 $x$ 后，对方可以挑一个 $y$，但此后必须用同一个 $y$ 应对所有 $z$。要推翻承诺，你要先选定一个 $x$，再对对方给出的每个 $y$ 找到一个使不等式失败的 $z$。',
            '按原来的先后顺序逐层改写。最后一步注意，等号已经足以推翻严格大于。',
          ],
          takeaway: '==变量的出场顺序保持不变，改变的是每一层要完成的任务。==',
        },
        {
          label: '验证 06',
          title: '写出否定之后，怎样证明它真的发生？',
          paragraphs: [
            '取 $x=0$。无论对方给出什么 $y$，只需取 $z=y$，就有 $x+y=z$。这组选择让原来的严格不等式失败。',
            '为什么不一开始就定好 $z$？若 $x,z$ 都固定，对方可取 $y=z-x+1$ 使原不等式成立。提前选 $z$ 会改变任务。',
          ],
          takeaway: '==改写命题只需准确表达失败条件，证明它成立还需要给出构造。==',
        },
        {
          label: '迁移 07',
          title: '如何反驳“所有实根都为正”？',
          paragraphs: [
            '对实参数 $a$，有人声称方程 $x^2=a$ 的所有实根都为正。反驳时只需存在一个实根 $x\\le0$。',
            '若 $a>0$，取负根 $-\\sqrt a$。若 $a=0$，唯一的根 0 也符合要求。若 $a<0$，方程没有实根，因此无法举出非正实根。',
            '若题目还要求“至少有一个实根”，则无解本身就能推翻这项额外要求。',
          ],
          takeaway: '==“所有解满足某条件”不自动保证有解。==',
        },
      ],
    },
    memory: ['否定条件句要保留前提并推翻结论。', '否定 $x>k$ 得 $x\\le k$。', '否定“恰好一个”时，零个和至少两个都要考虑。'],
    pitfalls: ['把“并非所有”写成“所有都不”。', '误把原命题的逆否命题当成它的否定。'],
  },
]
// 复用正式考纲和教学资料来源，逐节保留自己的速记与考法。
export const tmuaLogic: KnowledgeLesson = {
  code: '231000',
  partial: false,
  title: 'The Logic of Arguments · 论证逻辑',
  subtitle: '命题方向、条件关系、量词与否定',
  intro: '从英文条件句读出推理方向，通过一般证明与反例判断哪些结论必然成立。',
  memory: sections.flatMap((section) => section.memory),
  sections: sections.map((section) => ({
    ...section,
    visual: 'tmua-logic',
    sourceIds: ['tmua-spec', 'tmua-notes', 'tmua-logic', 'tmua-archive'],
    examFocus: tmuaLogicFocus[section.code],
    paragraphs: [section.conceptFlow.lead],
    rules: section.conceptFlow.steps.map(({ title, takeaway }) => ({ title, text: takeaway })),
  })),
  sources: [
    {
      id: 'tmua-spec',
      title: 'UAT-UK · TMUA 考纲',
      url: 'https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2024/05/03165619/TMUA_Content_Specification.pdf',
      note: '论证逻辑的考查范围。',
    },
    {
      id: 'tmua-notes',
      title: 'UAT-UK · Notes on Mathematics',
      url: 'https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2026/06/30103537/Notes_on_Mathematics_-for_TMUA_and_ESAT_M2.pdf',
      note: '论证逻辑与数学推理。',
    },
    {
      id: 'tmua-logic',
      title: 'UAT-UK · Notes on Logic and Proof',
      url: 'https://uat-wp.s3.eu-west-2.amazonaws.com/wp-content/uploads/2025/06/25160507/Notes_on_Logic_and_Proof_June2025.pdf',
      note: '推理方向、验证与反例。',
    },
    {
      id: 'tmua-archive',
      title: 'UAT-UK · TMUA 官方试题与练习材料',
      url: 'https://esat-tmua.ac.uk/tmua-preparation-materials/',
      note: '参考两卷的数学应用与推理。',
    },
  ],
}
