import { AgreementFigure, BlanketFigure } from "@/components/Charts";
import { DecayChart, FloorPlan, KnowledgeGraph, Stage, StaleSequence } from "./figures";
import { Bars, Flow, Key, Lanes, Lines, Mark, Numbers, Pair, Panel, Squares, Strip, Table } from "./parts";

const Yes = () => <Mark kind="yes" />;
const No = () => <Mark kind="no" />;
const Ask = () => <Mark kind="ask" />;

export function VerifyDone() {
  return (
    <>
      <Panel wide title="它说做完了，就去系统里读一遍">
        <Lanes heads={["它说", "去读什么", "读出来，可能是"]} rows={[
          [{ t: "“已经发布了”" }, { t: "线上的版本号", tone: "c" }, { t: "线上还在跑旧版本", tone: "warn" }],
          [{ t: "“已经写进去了”" }, { t: "把那条记录读回来", tone: "c" }, { t: "记录根本不在", tone: "warn" }],
          [{ t: "“测试全过了”" }, { t: "测试的原始输出", tone: "c" }, { t: "只跑了它认为相关的那几条", tone: "warn" }],
        ]} />
      </Panel>
      <Panel title="写的和查的，分成两个 Agent" note="查的那个上下文是干净的，没看过写的过程，只看结果。">
        <Flow steps={[
          { t: "写代码的", d: "不能给自己验收" },
          { t: "另开一个，专门查", tone: "c" },
          [{ t: "通过" }, { t: "打回去", tone: "warn" }],
        ]} />
      </Panel>
      <Panel title="测试也要被测：故意改错，看它红不红" note="改错了还是绿的，这条测试等于没写。">
        <Flow steps={[
          { t: "故意把代码改错" },
          [{ t: <><Yes />测试变红</>, d: "有用" }, { t: <><No />还是绿的</>, d: "没用，重写", tone: "warn" }],
        ]} />
      </Panel>
      <Panel title="核对结论的程序，自己也要考试" note="Agent 说做完了，这个程序就拿证据来对，证据不够就打回去。6 道该拦的题、2 道该放的题，每道重放 5 轮，就是 30 次和 10 次。红色是判错。只看拦截率，会以为新一版没问题。">
        <div className="exam">
          <span /><span>该拦的，拦下</span><span>该放的，误拦</span>
          <b>选中的<br />一版</b><span><Squares cols={10} size={13} label="30 次全部拦下" parts={[{ n: 30, tone: "c" }]} />30/30</span><span><Squares cols={5} size={13} label="10 次，没有误拦" parts={[{ n: 10, tone: "a" }]} />0/10</span>
          <b>后来又改<br />的一版</b><span><Squares cols={10} size={13} label="30 次全部拦下" parts={[{ n: 30, tone: "c" }]} />30/30</span><span><Squares cols={5} size={13} label="10 次里误拦 2 次" parts={[{ n: 2, tone: "miss" }, { n: 8, tone: "a" }]} />2/10</span>
        </div>
      </Panel>
      <Panel title="12 道考题太少，只够用来挑参数" note="题目是我们自己标的，换个团队要重来。还有一种错它管不了：结论是对的，问题问错了。这个目前只能靠人。">
        <Squares cols={12} label="12 个案例：6 个该拦，2 个该放，4 个连人也拿不准" parts={[{ n: 6, tone: "c" }, { n: 2, tone: "a" }, { n: 4, tone: "plain" }]} />
        <Key items={[["c", "该拦，6 个"], ["a", "该放，2 个"], ["plain", "人也拿不准，4 个，不计分"]]} />
      </Panel>
    </>
  );
}

export function CodingForVideo() {
  return (
    <>
      <Panel wide title="写代码的五层方法，在画面里各有对应" note="红框两层不能照搬，下面分开说。这几个词都是编程圈现成的说法，我做的是一层一层找到对应的东西。">
        <Lanes cols="8.5em minmax(0, 1fr) minmax(0, 1.5fr)" heads={["", "写代码", "生成图像和视频"]} rows={[
          [{ t: "提示词", tone: "a" }, { t: "把需求写清楚" }, { t: "创作意图存成数据，再编译成提示词", d: "每一句都查得到来源" }],
          [{ t: "上下文", tone: "a" }, { t: "给它看哪些文件" }, { t: "给它哪几张参考图", d: "每张只管一件事：主体、场景、光影或视角" }],
          [{ t: "校验", tone: "a" }, { t: "测试、类型检查" }, { t: "能算的让机器挡掉", d: "好不好看留给人", tone: "warn" }],
          [{ t: "循环", tone: "a" }, { t: "跑一遍，改，再跑" }, { t: "先用低清和 3D 预演试", d: "定了再出高清", tone: "warn" }],
          [{ t: "编排", tone: "a" }, { t: "多个 Agent 分工合并" }, { t: "多个步骤、多段画面串起来", d: "前后保持一致" }],
        ]} />
      </Panel>
      <Panel title="画面没有编译器，校验要分成两半" note="机器打的审美分，我不敢拿来做决定。">
        <Table rows={[
          ["画面里的错", "机器", "人"],
          ["多了一根手指", <><Yes />能检测</>, "交给机器"],
          ["情绪不对", <><No />说不出来</>, <><Yes />看得出来</>],
        ]} />
      </Panel>
      <Panel title="试一次要花钱，先用便宜的替身" note="前两样都便宜，用它们定下空间、视角和节奏。代码跑一遍几乎免费，视频出一条是真金白银，循环转不转得起来，要看有没有替身。">
        <div className="stages">
          <figure><Stage kind="block" /><b>3D 白模</b>先试</figure>
          <figure><Stage kind="draft" /><b>低清草稿</b>再试</figure>
          <figure><Stage kind="final" /><b>高清</b>最后才出</figure>
        </div>
      </Panel>
      <Panel title="最后一轮 4 个视角，空间都对上了" note="图是示意。先用 3D 摆好空间和机位，每个机位出一张参考图，再把图和 3D 画面一起交给视频模型。一共试了三轮，每轮只改一个因素。">
        <FloorPlan />
      </Panel>
      <Panel title="做到哪了" note="次数降了大约三成，是模型选型和流程一起作用的结果，没法单独算到五层架构头上。">
        <Table rows={[
          ["部分", "进度"],
          ["五层架构", "定为平台标准，正在一层层落地"],
          ["提示词编译器", <><Yes />已经实现</>],
          ["参考图", <><Yes />平台上在用</>],
          ["3D 预演", <><Yes />模块做好了</>],
        ]} />
        <Bars max={100} rows={[
          { name: "开始时", value: 100, tone: "a", text: "100" },
          { name: "一个月后", value: 70, text: "约 70" },
        ]} />
        <p className="axis">一段视频平均要生成几次，开始时记作 100</p>
      </Panel>
    </>
  );
}

export function MarkovBlanket() {
  return (
    <>
      <Panel wide title="同一张知识图谱，两种给法" note="125 个实体，143 条关系，点和线的数量是照实画的，位置是示意。红点是从这次操作里找出来的一样东西，比如它要用的工具。">
        <Pair>
          <><KnowledgeGraph /><p className="under"><b>全部给它</b>143 条关系整个放进提示词，误报率翻了一倍。换一个模型再试，还是翻倍。</p></>
          <><KnowledgeGraph only /><p className="under"><b>只给相邻的一圈</b>一次判断通常只用三到八条，最多 15 个实体。什么都没取到，就什么都不给。</p></>
        </Pair>
      </Panel>
      <Panel title="给哪一圈：借用因果图里的马尔可夫毯" note="一个节点的父、子，加上子节点的其他父节点 [1][2]。灰色的在图里，但不给。">
        <BlanketFigure />
      </Panel>
      <Panel title="每次动手之前，现取一圈">
        <Flow down steps={[
          { t: "从这次操作里找出线索", d: "工具、网址、文件、收件人" },
          { t: "沿着图取它们周围一圈", tone: "c" },
          { t: "放进提示词，再判断" },
        ]} />
      </Panel>
      <Panel title="关系一多，它会硬找联系">
        <Flow down steps={[
          [{ t: "一个普通操作" }, { t: "一条听着相近的攻击手法", d: "正好在提示词里" }],
          { t: "两边被扯到一起" },
          { t: "误报", tone: "warn" },
        ]} />
      </Panel>
      <Panel title="有两点要说清楚" note="往提示词里加知识之前，先问它会不会改变这次判断。不会，就别放。">
        <Table rows={[
          ["", "实际情况"],
          ["数学保证", <><No />没有。手工整理的图谱不是概率图，这里只借思路</>],
          ["误报降回多少", <><Ask />不报数。没有留下能公开复现的对照数据</>],
        ]} />
      </Panel>
    </>
  );
}

export function Shadow() {
  return (
    <>
      <Panel wide title="每个真实请求做两遍安全检查，只有正式的一套说了算">
        <Flow steps={[
          { t: "真实请求", d: "用户原话，没有固定格式" },
          [{ t: "正式的一套", d: "结果立即生效", tone: "c" }, { t: "影子的一套", d: "只记录，不生效", tone: "a" }],
          { t: "对比两份结果" },
          [{ t: "一样，99.49%", d: "略过" }, { t: "不一样，约 0.5%", d: "挑出来，看原因", tone: "warn" }],
        ]} />
      </Panel>
      <Panel title="大约每 200 次，有一次判得不一样" note="一个方块是一次调用，红色是两套判得不一样的那次。真正有用的就是这一百多次。">
        <Squares label="200 个方块，其中 1 个红色" parts={[{ n: 137, tone: "a" }, { n: 1, tone: "miss" }, { n: 62, tone: "a" }]} />
        <Numbers items={[["22,792", "两个多月的调用"], ["99.49%", "两套一致"], ["约 116", "次不一致"]]} />
      </Panel>
      <Panel title="有一个错，961 个单元测试都没测到" note="单元测试是我写的，只测得到我想得到的说法。">
        <Flow down steps={[
          { t: "一段正常的学术讨论", d: "碰巧用了某一种句式" },
          { t: "规则：识别宣传鼓动", d: "被这种句式误触发" },
          { t: "标成虚假信息", d: "影子运行把它挑了出来", tone: "warn" },
        ]} />
      </Panel>
      <Panel title="两套一起判错，也算一致" note="所以 99.49% 是一致率，不能当成准确率。右下这一格，要靠另一套带标准答案的测试集去补。">
        <AgreementFigure />
      </Panel>
      <Panel title="开始之前写好三样，到期就定" note="影子运行开起来容易，没人收尾，就成了一份没人看的日志。">
        <Flow steps={[
          [{ t: "跑多少样本" }, { t: "哪天结束" }, { t: "到时候谁来定" }],
          { t: "到期" },
          [{ t: "转正", tone: "c" }, { t: "删掉", tone: "a" }],
        ]} />
      </Panel>
    </>
  );
}

export function Harness() {
  return (
    <>
      <Panel wide title="规则文件写到 16,000 个字符，加载时被悄悄截掉大约一成" note="被截掉的那一段，正好是安全规则的补充条款。">
        <Strip parts={[{ n: 90, tone: "a", t: "读进去的部分" }, { n: 10, tone: "miss", t: "丢了", cut: true }]} />
        <Flow steps={[
          { t: "加载程序", d: "超出上限，直接截断" },
          { t: "没有报错" },
          { t: "Agent 照常干活", d: "不知道自己少看了一段" },
          { t: "安全规则的补充条款没读到", tone: "warn" },
        ]} />
      </Panel>
      <Panel title="上下文是五层塞进去的，各塞各的" note="谁也不知道别人占了多少地方，超出来的部分由加载程序说了算。">
        <ol className="stackup">
          <li><b>固定的底座</b>它是谁，有哪些规矩，会用哪些工具</li>
          <li><b>长期记忆</b>按当前问题去查，查到几条给几条</li>
          <li><b>眼下的事</b>今天的待办，正在进行的任务</li>
          <li><b>动手前的检查</b>有风险，就把理由塞回来</li>
          <li><b>自身状态</b>上下文还剩多少，最近失败几次</li>
        </ol>
      </Panel>
      <Panel title="该做的：每层定预算，超了就报错" note="示意。最要紧的放最前面。">
        <Strip name="现在：没有预算，规则文件的末尾被截掉" parts={[{ n: 28, tone: "a", t: "底座", cut: true }, { n: 11, tone: "miss", t: "丢了" }, { n: 24, tone: "b", t: "记忆" }, { n: 14, tone: "a", t: "眼下" }, { n: 13, tone: "b", t: "检查" }, { n: 10, tone: "a", t: "状态" }]} />
        <Strip name="应该：每层有上限，留出余量" total={100} parts={[{ n: 28, tone: "a", t: "底座" }, { n: 20, tone: "b", t: "记忆" }, { n: 14, tone: "a", t: "眼下" }, { n: 12, tone: "b", t: "检查" }, { n: 9, tone: "a", t: "状态" }, { n: 17, tone: "plain", t: "余量" }]} />
      </Panel>
      <Panel wide title="“请不要删文件”写在提示词里，它多数时候会听，这不够" note="这个程序自己出错的时候，默认不放行。Ben Thompson 说，Claude Code 突然好用，真正的差别出在模型和外面这层软件结合的地方 [1]。我的体会差不多。">
        <Flow steps={[
          { t: "Agent 要删除、要外发" },
          { t: "规则程序，执行前拦一道", tone: "c" },
          [{ t: "放行" }, { t: "要人确认", tone: "a" }, { t: "拦下", tone: "warn" }],
        ]} />
      </Panel>
    </>
  );
}

const HOURS = Array.from({ length: 24 }, (_, i) => i);
export function Cron() {
  return (
    <>
      <Panel wide title="一个方块是一个任务，红色的三个悄悄死了三周" note="它们每次都超时被杀，没有产出，也没有报错。">
        <Squares cols={27} label="54 个方块，其中 3 个红色" parts={[{ n: 16, tone: "a" }, { n: 1, tone: "miss" }, { n: 18, tone: "a" }, { n: 1, tone: "miss" }, { n: 13, tone: "a" }, { n: 1, tone: "miss" }, { n: 4, tone: "a" }]} />
      </Panel>
      <Panel title="打架：一个任务把 6G 内存吃满" note="示意，按每小时都跑满五个画，横着是一天 24 小时。它用最贵的模型，每小时一次，又允许同时跑五个，其他任务全部超时。">
        <div className="hours">
          <p>原来：每小时一次，最多同时五个</p>
          <div role="img" aria-label="一天 24 个小时，每小时最多五个同时在跑">{HOURS.map((h) => <span key={h}>{[0, 1, 2, 3, 4].map((k) => <i key={k} data-tone="miss" />)}</span>)}</div>
          <p>改成：每四小时一次，只许跑一个，模型降一档</p>
          <div role="img" aria-label="一天跑 6 次，每次一个">{HOURS.map((h) => <span key={h}><i data-tone={h % 4 ? "plain" : "c"} /></span>)}</div>
        </div>
      </Panel>
      <Panel title="悄悄死掉：正事还没开始，60 秒到了" note="示意。写周报的任务，模型动手之前总要多做几步没用的事，每次都撞上上限。">
        <Strip name="0 秒到 60 秒" parts={[{ n: 88, tone: "b", t: "和任务无关的准备" }, { n: 12, tone: "miss", t: "被杀" }]} />
        <Strip name="之后" parts={[{ n: 100, tone: "plain", t: "写周报，没轮到" }]} />
      </Panel>
      <Panel wide title="后来的三条规矩" note="54 个差不多到了人工维护的上限。再往上加，得先有一个能自动查冲突的面板，最好还能提醒我哪个任务该来没来。">
        <Table rows={[
          ["什么时候", "做什么", "防的是"],
          ["每次跑完", "必须留下看得见的产出：发一条消息，或者写一个文件", "悄悄死掉"],
          ["定超时上限", "按实际用时留足余量，提示词里和任务无关的话全部删掉", "正事没轮到"],
          ["加新任务之前", "先查时间冲突、内存占用和依赖关系", "打架"],
        ]} />
      </Panel>
    </>
  );
}

export function AutoRecall() {
  const lit = [4, 11, 17];
  return (
    <>
      <Panel wide title="有用的只有几行，别让无关的把它们淹没" note="示意。工具说明和长期记忆，对模型来说是同一个问题：一大堆东西可能用得上，这一次只用得上几样。无关的每多一段，都在分它的注意力。">
        <Pair>
          <><div className="cols"><Lines widths={12} lit={lit} label="上下文塞满，只有三行有用" /><Lines widths={12} lit={lit.map((n) => n - 12)} label="同一份上下文的后半" /></div><p className="under"><b>开场全塞进去</b>蓝色是这次用得上的，灰色是无关的。</p></>
          <><div className="cols"><Lines widths={3} lit={[0, 1, 2]} label="上下文里只有用得上的三行" /></div><p className="under"><b>用到再找</b>聊到什么，再去取什么。</p></>
        </Pair>
      </Panel>
      <Panel title="工具说明改成现搜，少用 47% 的 token" note="OpenAI 自己公布的数字：250 道题，36 个工具服务器，正确率没变 [1]。">
        <Bars max={100} rows={[
          { name: "全部塞进去", value: 100, tone: "a", text: "100" },
          { name: "用到再搜", value: 53, text: "53" },
        ]} />
        <p className="axis">token 用量，全部塞进去记作 100</p>
      </Panel>
      <Panel title="找回来的记忆，按三样相加排序" note="另外给一小类长期有效的记忆开特例，不随时间降权。">
        <Strip parts={[{ n: 50, tone: "c", t: "和问题的相关程度 50%" }, { n: 25, tone: "b", t: "新旧 25%" }, { n: 25, tone: "a", t: "活跃 25%" }]} />
      </Panel>
      <Panel title="一篇论文说，最要紧的是先分清内容类型" note="A-MAC 用五个因素决定什么该写进长期记忆，逐个去掉做对照，去掉内容类型影响最大 [2]。我那个特例歪打正着。">
        <Flow steps={[
          { t: "一段内容" },
          { t: "先看类型", tone: "c" },
          [{ t: "长期规则" }, { t: "一次性的闲聊", tone: "a" }],
        ]} />
      </Panel>
      <Panel title="两个代价，一个还没解决" note="第二个是我自己测的：放进去一批内容很像、来源不可靠的记忆，全部中招。记在仓库的说明里 [3]。">
        <Table rows={[
          ["代价", "现在怎么办"],
          ["得先知道自己缺什么", "只管住了安全规则：固定放最前，不参与检索"],
          ["分不出谁更可信", <><No />还没解决</>],
        ]} />
      </Panel>
    </>
  );
}

const block = (n: number, label: string, tone: "a" | "b" | "c" = "a") => <Squares cols={10} size={13} label={label} parts={[{ n, tone }]} />;
export function Skills() {
  return (
    <>
      <Panel wide title="10 个加到 60 个，再砍到 26 个" note="技能是一份份说明书，告诉 Agent 某类事情该怎么做。一个方块是一个技能。">
        <div className="blocks">
          <div>{block(10, "10 个技能")}<p><b>10 个</b>刚开始</p></div>
          <div>{block(60, "60 个技能", "b")}<p><b>60 个</b>每次缺一样就加一个。光索引就有 8,000 多个 token，感觉它反而变笨了</p></div>
          <div>{block(26, "26 个技能", "c")}<p><b>26 个</b>合并以后</p></div>
        </div>
      </Panel>
      <Panel title="能合的合，真正独立的才留" note="比如查同一类数据的有 3 个，调同一家模型的有 5 个，深度思考、调研和总结互相重叠。">
        <Lanes heads={["原来", "后来"]} rows={[
          [{ t: "用同一个数据源或接口" }, { t: "合成一个", tone: "c" }],
          [{ t: "功能互补" }, { t: "收成一套", tone: "c" }],
          [{ t: "真正独立" }, { t: "留着", tone: "a" }],
        ]} />
      </Panel>
      <Panel title="然后发现，没法证明它变好了" note="所以这次重构可能是对的，也可能只是我看着舒服。">
        <Table fit rows={[
          ["", "动手前", "动手后"],
          ["技能数量", "60", "26"],
          ["任务完成率", <><Ask />没测</>, <><Ask />没得比</>],
          ["选对技能的比例", <><Ask />没测</>, <><Ask />没得比</>],
        ]} />
      </Panel>
      <Panel wide title="现在改规则、换模型，都按这个顺序" note="为了不再长回去，技能要先登记，没登记的不加载，每周自动检查一次。">
        <Flow steps={[
          { t: "先写好怎么算变好", tone: "c" },
          { t: "动手改" },
          { t: "回来对账" },
        ]} />
      </Panel>
    </>
  );
}

export function InnerState() {
  return (
    <>
      <Panel wide title="让 Agent 给自己设计内部状态，从设计稿到实测数据，改了两次" note="起因是一个好玩的念头：人累了会少说话，紧张了会更谨慎，Agent 能不能也这样？">
        <Flow steps={[
          { t: "它写的设计稿，850 行", d: "四个维度、微分方程、昼夜节律", tone: "warn" },
          { t: "第一版，一个变量", d: "精力值，分五档" },
          { t: "后来，实测数据", d: "上下文还剩多少，跑了多久，失败了几次", tone: "c" },
        ]} />
      </Panel>
      <Panel title="隔天它自己重读，挑出三个毛病">
        <Table rows={[
          ["写了什么", "毛病"],
          ["微分方程", "占了大半篇幅，对行为几乎没影响"],
          ["四个维度", "一组合，没有人写得完对应的规则"],
          ["精力低于 0.3 时少输出", "读过这条规则，和照着做是两回事"],
        ]} />
      </Panel>
      <Panel title="要紧的做成硬限制，它没机会不遵守" note="示意。精力分五档，到了低的时候，程序直接调低单次输出的上限。">
        <div className="steps5" role="img" aria-label="五根柱子，前三根一样高，精力低的两根变矮">
          {[92, 92, 92, 52, 26].map((h, i) => <span key={i}><i style={{ height: `${h}%` }} data-tone={i < 3 ? "c" : i === 3 ? "b" : "a"} />{["很足", "足", "一般", "低", "很低"][i]}</span>)}
        </div>
        <p className="axis">横着是精力，竖着是单次输出上限</p>
      </Panel>
      <Panel wide title="精力值从哪来：编的数，换成量出来的数" note="这么一改，它其实已经不是“情绪”了，更像汽车的仪表盘。">
        <Pair>
          <><Flow down steps={[{ t: "“深度对话一次，精力减 0.08”" }, { t: "这个数是编的", tone: "warn" }]} /></>
          <><Flow down steps={[
            [{ t: "上下文用掉多少", tone: "a" }, { t: "连续跑了多久", tone: "a" }, { t: "最近失败几次", tone: "a" }],
            { t: "算出精力和紧张程度，翻成一句话放进提示词", tone: "c" },
          ]} /></>
        </Pair>
      </Panel>
    </>
  );
}

export function FrontierGaps() {
  return (
    <>
      <Panel wide title="什么该忘：用过而且有帮助的往上走，没人碰的慢慢沉下去" note="左图是示意。让模型自己决定留什么，是 MemGPT 的思路 [2]。人脑会自己淘汰没用的，Agent 的记忆只增不减，越往后越难找到要紧的那条。">
        <Pair>
          <DecayChart />
          <Table rows={[
            ["谁来决定忘什么", "我试下来"],
            ["模型自己判断", <><No />没有它推理的能力可靠</>],
            ["时间衰减加使用反馈", <><Yes />现在用这个</>],
          ]} />
        </Pair>
      </Panel>
      <Panel title="自己不会什么：同一个办法，连着失败三次" note="它不缺工具，缺的是对自己工具的了解。我的土办法是把能做什么、不能做什么写成清单，动手前先查。算不上解决。">
        <Flow down steps={[
          [{ t: <><No />传文件</>, tone: "warn" }, { t: <><No />再传</>, tone: "warn" }, { t: <><No />还传</>, tone: "warn" }],
          { t: "这才去翻经验记录" },
          { t: "里面早就写着：换另一个工具", tone: "c" },
        ]} />
      </Panel>
      <Panel title="别人改过什么：它记得的还是旧版" note="写分布式系统的人很熟：缓存过期了，没有人通知。眼下能做的，是动手前重新读一遍现状。">
        <StaleSequence />
      </Panel>
    </>
  );
}
