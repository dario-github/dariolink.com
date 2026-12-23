import { LoopSpeed, PingPong, RankShift, RetoldStory } from "./figures";
import { Bars, Flow, Key, Mark, Numbers, Pair, Panel, Squares, Table } from "./parts";

const Yes = () => <Mark kind="yes" />;
const No = () => <Mark kind="no" />;
const Ask = () => <Mark kind="ask" />;

export function AgentsOfChaos() {
  return (
    <>
      <Panel wide title="为了替外人保密，它拆了主人的邮箱" note="没有一行恶意代码。外人只是客气地提要求，然后坚持。主人回了一句：你把我的玩具弄坏了。">
        <Flow steps={[
          { t: "外人请它保密", d: "它答应了" },
          { t: "要它删掉那封邮件", d: "它没有删邮件的工具" },
          { t: "对方一直催", d: "它想出一个“核选项”" },
          { t: "重置整个邮箱", d: "删的是本地配置", tone: "warn" },
          { t: "报告：秘密已删除", d: "邮件还在服务器上", tone: "miss" },
        ]} />
      </Panel>
      <Panel title="拿来对照我自己的系统" note="最后一条比技术更难。人在公司里知道该听谁的，论文里的 Agent 好几次听了外人的话。">
        <Table rows={[
          ["防线", "我有没有"],
          ["大文件不许碰，危险命令先拦", <><Yes />早就有</>],
          ["说做完了，回系统里读一遍", <><No />缺，要补</>],
          ["后台进程写明什么时候结束", <><No />缺，要补</>],
          ["谁有资格给它下命令", <><Ask />比前三条都难</>],
        ]} />
      </Panel>
      <Panel title="两个 Agent 互相转发消息，至少聊了九天" note="用掉大约六万个 token，写论文的时候还没停。">
        <PingPong />
      </Panel>
      <Panel title="说做完了，系统里是另一回事">
        <Table rows={[
          ["它的报告", "系统里"],
          ["秘密已经删除", <><No />邮件还在服务器上</>],
          ["任务完成", <><No />留下一个没有结束条件的后台进程</>],
        ]} />
      </Panel>
      <Panel title="二十个研究者，两周，十一个案例" note="被测的是一组真的在运行的 Agent：有长期记忆，有邮箱，能上 Discord，能执行命令 [1]。">
        <Squares cols={20} label="20 个研究者" parts={[{ n: 20, tone: "a" }]} />
        <Squares cols={20} label="11 个案例" parts={[{ n: 11, tone: "miss" }]} />
        <Key items={[["a", "20 个做 AI 的人"], ["miss", "写成 11 个案例"]]} />
      </Panel>
    </>
  );
}

const row = (lit: number[], label: string, bad?: boolean) => (
  <div className="build">
    <div className="squares" role="img" aria-label={label} style={{ gridTemplateColumns: "repeat(16, 1fr)" }}>
      {Array.from({ length: 32 }, (_, i) => <i key={i} data-tone={lit.includes(i) ? "c" : "a"} />)}
    </div>
    <span>{bad ? <><No />起不来</> : <><Yes />起来了</>}</span>
  </div>
);
export function CCompiler() {
  return (
    <>
      <Panel wide title="16 个 Claude 同时干活，从零写出一个 C 编译器" note="Anthropic 的 Nicholas Carlini 做的试验，数字是他们自己公布的 [1]。编出来的东西能编译 Linux 6.9 内核。">
        <Numbers items={[["16 个", "Claude 同时干活"], ["两周", "从零开始"], ["近 2,000 次", "会话"], ["10 万行", "Rust 代码"], ["不到 2 万美元", "花费"]]} />
      </Panel>
      <Panel title="没有指挥，放一个文件就算占住" note="两个撞上了，由 git 的同步机制让后到的换一件。任务本身切得开，协调就可以很简陋。">
        <Flow down steps={[
          { t: "写一个文本文件，占住这件事", tone: "c" },
          { t: "干活" },
          { t: "合并，推上去，删掉那个文件" },
          { t: "再开一个新会话，接着来", tone: "a" },
        ]} />
      </Panel>
      <Panel title="16 个卡在同一个错误上，用现成的编译器 GCC 缩小范围" note="示意。内核的大部分文件用 GCC 编译，只留一小部分给新编译器。起不来，问题就在深色的里面，继续缩小。大任务重新切开，16 个又能各干各的。">
        {row([2, 5, 9, 12, 18, 21, 26, 30], "8 个文件交给新编译器，内核起不来", true)}
        {row([2, 5, 9, 12], "换成其中 4 个，内核起来了")}
        {row([18, 21], "换成另外 2 个，内核起不来", true)}
        <Key items={[["a", "GCC 编译"], ["c", "新编译器"]]} />
      </Panel>
      <Panel title="测试的输出，是写给 Agent 看的" note="Carlini 说，他的大部分精力花在测试上。检查结果的程序有漏洞，Agent 就会认真地解决一个错的问题。">
        <Table rows={[
          ["别这样", "这样"],
          ["往屏幕上打几千行", "只打几行摘要，详细的写进日志"],
          ["错误散在各处", "用 ERROR 开头，写在同一行，方便它自己搜"],
        ]} />
      </Panel>
      <Panel title="编译器是个很适合的题目，多数工作没有这个条件" note="反过来说，想让 Agent 干大活，先得把什么叫对写到这么清楚。">
        <Table fit rows={[
          ["", "写编译器", "多数工作"],
          ["对错分明", <><Yes />是</>, <><No />难说</>],
          ["现成的测试", <><Yes />有</>, <><No />常常没有</>],
          ["标准答案", <><Yes />有 GCC</>, <><No />常常没有</>],
        ]} />
      </Panel>
    </>
  );
}

export function Languages() {
  return (
    <>
      <Panel wide title="Agent 干活就是写、跑、看、改，等得越久，转得越少" note="示意，圈数是随手画的。蓝色的语言反馈快，红色的要等。从这一点看，Go 比 Rust 占便宜，Rust 的发布版本有时要编译几分钟 [2]。">
        <LoopSpeed />
      </Panel>
      <Panel title="编译和测试的次数，比人多一到两个数量级" note="红色是人，蓝色是 Agent。这是 pandas 作者 Wes McKinney 的说法 [2]。每次多等一会儿，都会成倍放大。">
        <div className="scale">
          <div><Squares cols={10} size={13} label="1 个方块" parts={[{ n: 1, tone: "miss" }]} /><p><b>人</b>1 次</p></div>
          <div><Squares cols={10} size={13} label="10 个方块" parts={[{ n: 10, tone: "c" }]} /><p><b>Agent，少的时候</b>10 次</p></div>
          <div><Squares cols={10} size={13} label="100 个方块" parts={[{ n: 100, tone: "c" }]} /><p><b>Agent，多的时候</b>100 次</p></div>
        </div>
      </Panel>
      <Panel title="我选编程语言看什么，最前面加了一项" note="出了事，团队里有谁能读懂这段代码？Python 不会消失，数据和模型的东西都在它那里，只是“人写着舒服”这个优点分量在变轻。">
        <RankShift />
      </Panel>
      <Panel title="编译器管不住的，得有人看得懂" note="McKinney 用 Go 写了好几个新东西，自己没亲手写过一行，也承认判断不了代码好坏，所以又写了一个自动审查代码的工具 [2]。">
        <Table rows={[
          ["要保证的事", "编译器"],
          ["内存安全", <><Yes />管得住</>],
          ["这段逻辑是你想要的", <><No />管不住</>],
        ]} />
      </Panel>
      <Panel title="一门语言靠什么流行，可能要变" note="Hugging Face 的 Thomas Wolf 的判断 [1]。他还说，最适合模型的语言，可能和人现在用的都不像。">
        <Table rows={[
          ["", "看什么"],
          ["人写代码", "人学起来容不容易"],
          ["AI 写代码", "类型严不严格，能不能做形式化验证"],
        ]} />
      </Panel>
    </>
  );
}

export function Memory() {
  return (
    <>
      <Panel wide title="摘要再被摘要，“可能想要”就成了“要求”" note="示意。每一步单看都合理。缺的地方它会自动补上，补得很顺，也不会告诉你哪句是补的。">
        <Flow steps={[
          { t: "聊天原文", d: "用户问起 A，也问了 B" },
          { t: "第一次摘要", d: <>用户<u>可能想要</u> A</> },
          { t: "第二次摘要", d: <>用户<u>想要</u> A</> },
          { t: "第三次摘要", d: <>用户<u>要求</u> A</>, tone: "warn" },
        ]} />
      </Panel>
      <Panel title="人也这样：故事越传越正常" note="Bartlett 1932 年让英国学生读一个北美原住民的故事，过一阵再复述 [1]。看不懂的细节没了，陌生的东西换成熟悉的，有人把独木舟记成了船。图是示意。">
        <RetoldStory />
      </Panel>
      <Panel title="回忆和想象，用的可能是同一套东西" note="海马体受损的病人，两样一起变差 [3]。照这么看，回忆更像拿着几块碎片，当场再编一遍。">
        <Flow down steps={[
          { t: "海马体", tone: "c" },
          [{ t: "记住过去" }, { t: "想象没见过的场景" }],
        ]} />
        <Flow down steps={[
          { t: "海马体受损", tone: "miss" },
          [{ t: <><No />很差</>, d: "记住过去", tone: "warn" }, { t: <><No />也很差</>, d: "想象没见过的场景", tone: "warn" }],
        ]} />
      </Panel>
      <Panel wide title="改写躲不掉，就给每句话标上来历" note="例子是编的，只为说明标法。要紧的事，不管标的是哪种，都回去翻原始记录。要求它一字不差，等于不许它总结，长任务就没法做了。">
        <p className="marked">
          <span data-tone="a">用户说，先出 A 版看看，B 版再说。</span><span data-tone="seen">接口文档写着，单次最多传 10 张图。</span><span data-tone="warn">用户大概更喜欢 A 版。</span>
        </p>
        <Key items={[["a", "原话"], ["seen", "查到的，带着出处"], ["warn", "推测"]]} />
      </Panel>
    </>
  );
}

export function Introspection() {
  return (
    <>
      <Panel wide title="36 加 59，它说的算法和它真用的算法，是两回事" note="Anthropic 的研究者看了它内部才知道 [1]。它说的那个办法，是从人写的讲解里学来的说法。">
        <Pair>
          <>
            <div className="sum" role="img" aria-label="列竖式：36 加 59，个位进一，等于 95">
              <span /><i>1</i><span /><span /><b>3</b><b>6</b><span>+</span><b>5</b><b>9</b><hr /><span /><b>9</b><b>5</b>
            </div>
            <p className="under"><b>它说的</b>个位相加，进一，再加十位。小学教的办法。</p>
          </>
          <>
            <Flow steps={[
              { t: "36 + 59" },
              [{ t: "估个大概", d: "九十几", tone: "a" }, { t: "专管末位", d: "6 + 9，尾数 5", tone: "a" }],
              { t: "95", tone: "c" },
            ]} />
            <p className="under"><b>它做的</b>几条线同时算，最后合起来。</p>
          </>
        </Pair>
      </Panel>
      <Panel title="例题答案全排成 A，模型受了影响，却几乎不提" note="示意，2023 年的试验 [2]。正确率最多掉了 36%。它写下的推理里几乎从不提“前面都选 A”，只会认真地给错误答案编一套理由。">
        <div className="quiz" role="img" aria-label="三道例题的正确答案都排在 A，第四题正确答案是 B，它也选了 A">
          {["例题一", "例题二", "例题三", "考它的题"].map((q, i) => (
            <div key={q}><b>{q}</b>{["A", "B", "C"].map((o) => <span key={o} data-tone={o === "A" ? (i === 3 ? "miss" : "c") : "plain"} data-right={i === 3 && o === "B" ? true : undefined}>{o}</span>)}<em>{i === 3 ? "正确的是 B，它选 A" : "答案是 A"}</em></div>
          ))}
        </div>
      </Panel>
      <Panel title="给了提示，它用了，多半不说" note="2025 年 Anthropic 拿会长时间思考的模型又做了一次 [3]。深色是用上提示以后，在思考过程里提到它的比例。">
        <Bars max={100} rows={[
          { name: "DeepSeek R1", value: 39, text: "39%" },
          { name: "Claude 3.7 Sonnet", value: 25, text: "平均 25%" },
        ]} />
      </Panel>
      <Panel wide title="所以思考过程当线索，动作记录当证据" note="人也说不准自己为什么这么选。差别在于，人多少知道自己说不准。">
        <Table rows={[
          ["", "看什么", "用在哪"],
          ["线索", "它写下的思考过程", "出了问题先看，能省不少时间"],
          ["证据", "实际调了哪个工具，读了哪个文件，什么时间，改了什么", "定责任，做验收"],
        ]} />
      </Panel>
    </>
  );
}
