import { ArrayShapes, DecayChart, FloorPlan, KnowledgeGraph, LocalGraph, LoopSpeed, PingPong, RankShift, Recall, Residuals, RetoldStory, Stage, StaleSequence } from "./figures";
import { Rows } from "./Agents";
import { Bars, Key, Lines, Mark, Numbers, Pair, Say, Squares, Strip } from "./parts";

/* Charts and diagrams that sit in the text next to the paragraph they belong to. */

export const Rules = () => (
  <>
    <Squares cols={38} label="304 个方块，其中 76 个红色" parts={[{ n: 228, tone: "a" }, { n: 76, tone: "miss" }]} />
    <Key items={[["a", "留下"], ["miss", "删掉或合并，约四分之一"]]} />
  </>
);

export const Ninety = () => (
  <div className="mid">
    <Squares cols={20} label="100 个方块，90 个深色" parts={[{ n: 90, tone: "c" }, { n: 10, tone: "a" }]} />
    <Key items={[["c", "目标：Agent 能直接操作"], ["a", "留给人"]]} />
  </div>
);

export const RecallPair = () => (
  <Pair>
    <><Recall /><p className="under"><b>只看像不像</b>排好队，取前几条。</p></>
    <><Recall graph /><p className="under"><b>连成图</b>想起一条，和它相连的也被带出来。</p></>
  </Pair>
);
export const RecallBars = () => (
  <Bars max={100} rows={[
    { name: "只用向量", value: 78.6, tone: "a", text: "78.6%" },
    { name: "加图关联", value: 84.2, tone: "b", text: "84.2%" },
    { name: "再加排序和反馈", value: 87.1, text: "87.1%" },
  ]} />
);

export const LocalPair = () => (
  <Pair>
    <><LocalGraph /><p className="under"><b>学整张图</b>每个变量都要算，变量一多就很慢。</p></>
    <><LocalGraph only /><p className="under"><b>只学一块</b>它的原因、它的结果，和结果的其他原因。</p></>
  </Pair>
);
export const ErrorShapes = () => (
  <Pair>
    <><div className="plot"><Residuals /></div><p className="under"><b>用甲猜乙</b>方向对，误差铺成方块。</p></>
    <><div className="plot"><Residuals wrong /></div><p className="under"><b>用乙猜甲</b>方向反，误差成了菱形。</p></>
  </Pair>
);

export const Exam = () => (
  <div className="exam">
    <span /><span>该拦的，拦下</span><span>该放的，误拦</span>
    <b>选中的<br />一版</b><span><Squares cols={10} size={15} label="30 次全部拦下" parts={[{ n: 30, tone: "c" }]} />30/30</span><span><Squares cols={5} size={15} label="10 次，没有误拦" parts={[{ n: 10, tone: "a" }]} />0/10</span>
    <b>后来又改<br />的一版</b><span><Squares cols={10} size={15} label="30 次全部拦下" parts={[{ n: 30, tone: "c" }]} />30/30</span><span><Squares cols={5} size={15} label="10 次里误拦 2 次" parts={[{ n: 2, tone: "miss" }, { n: 8, tone: "a" }]} />2/10</span>
  </div>
);

export const Stages = () => (
  <div className="stages">
    <div><Stage kind="block" /><b>3D 白模</b>先试</div>
    <div><Stage kind="draft" /><b>低清草稿</b>再试</div>
    <div><Stage kind="final" /><b>高清</b>最后才出</div>
  </div>
);
export const Floor = () => <div className="mid"><FloorPlan /></div>;

export const GraphPair = () => (
  <Pair>
    <><KnowledgeGraph /><p className="under"><b>全部给它</b>143 条关系整个放进提示词，误报率翻了一倍。</p></>
    <><KnowledgeGraph only /><p className="under"><b>只给相邻的一圈</b>一次通常只用三到八条，最多 15 个实体。</p></>
  </Pair>
);

export const OneIn200 = () => (
  <>
    <Squares cols={40} label="200 个方块，其中 1 个红色" parts={[{ n: 137, tone: "a" }, { n: 1, tone: "miss" }, { n: 62, tone: "a" }]} />
    <Numbers items={[["22,792", "两个多月的调用"], ["99.49%", "两套判得一样"], ["约 116", "次判得不一样"]]} />
  </>
);
export const Budget = () => (
  <>
    <Strip name="现在：没有预算，规则文件的末尾被截掉" parts={[{ n: 28, tone: "a", t: "底座", cut: true }, { n: 11, tone: "miss", t: "丢了" }, { n: 24, tone: "b", t: "记忆" }, { n: 14, tone: "a", t: "眼下" }, { n: 13, tone: "b", t: "检查" }, { n: 10, tone: "a", t: "状态" }]} />
    <Strip name="应该：每层有上限，留出余量" total={100} parts={[{ n: 28, tone: "a", t: "底座" }, { n: 20, tone: "b", t: "记忆" }, { n: 14, tone: "a", t: "眼下" }, { n: 12, tone: "b", t: "检查" }, { n: 9, tone: "a", t: "状态" }, { n: 17, tone: "plain", t: "余量" }]} />
  </>
);

export const Jobs = () => (
  <>
    <Squares cols={27} label="54 个方块，其中 3 个红色" parts={[{ n: 16, tone: "a" }, { n: 1, tone: "miss" }, { n: 18, tone: "a" }, { n: 1, tone: "miss" }, { n: 13, tone: "a" }, { n: 1, tone: "miss" }, { n: 4, tone: "a" }]} />
    <Key items={[["a", "照常在跑"], ["miss", "悄悄死了三周"]]} />
  </>
);
const HOURS = Array.from({ length: 24 }, (_, i) => i);
export const Hours = () => (
  <div className="hours">
    <p>原来：每小时一次，最多同时五个</p>
    <div role="img" aria-label="一天 24 个小时，每小时最多五个同时在跑">{HOURS.map((h) => <span key={h}>{[0, 1, 2, 3, 4].map((k) => <i key={k} data-tone="miss" />)}</span>)}</div>
    <p>改成：每四小时一次，只许跑一个</p>
    <div role="img" aria-label="一天跑 6 次，每次一个">{HOURS.map((h) => <span key={h}><i data-tone={h % 4 ? "plain" : "c"} /></span>)}</div>
  </div>
);

const lit = [4, 11, 17];
export const FewLines = () => (
  <Pair>
    <><div className="cols"><Lines widths={12} lit={lit} label="上下文塞满，只有三行有用" /><Lines widths={12} lit={lit.map((n) => n - 12)} label="同一份上下文的后半" /></div><p className="under"><b>开场全塞进去</b>蓝色是这次用得上的。</p></>
    <><div className="cols"><Lines widths={3} lit={[0, 1, 2]} label="上下文里只有用得上的三行" /></div><p className="under"><b>用到再找</b>聊到什么，再去取什么。</p></>
  </Pair>
);
export const Tokens = () => <Bars max={100} rows={[{ name: "全部塞进去", value: 100, tone: "a", text: "100" }, { name: "用到再搜", value: 53, text: "53" }]} />;

const block = (n: number, tone: "a" | "b" | "c") => <Squares cols={10} size={15} label={`${n} 个技能`} parts={[{ n, tone }]} />;
export const SkillBlocks = () => (
  <div className="blocks">
    <div>{block(10, "a")}<p><b>10 个</b>刚开始</p></div>
    <div>{block(60, "b")}<p><b>60 个</b>缺一样，加一个</p></div>
    <div>{block(26, "c")}<p><b>26 个</b>合并以后</p></div>
  </div>
);

export const Steps5 = () => (
  <div className="steps5" role="img" aria-label="五根柱子，前三根一样高，能量低的两根变矮">
    {[92, 92, 92, 52, 26].map((h, i) => <span key={i}><i style={{ height: `${h}%` }} data-tone={i < 3 ? "c" : i === 3 ? "b" : "a"} />{["很足", "足", "一般", "低", "很低"][i]}</span>)}
  </div>
);

export const Decay = () => <div className="mid"><DecayChart /></div>;
export const Stale = () => <div className="mid"><StaleSequence /></div>;
export const NineDays = () => <div className="mid"><PingPong /></div>;

const row = (on: number[], label: string, bad?: boolean) => (
  <div className="build">
    <div className="squares" role="img" aria-label={label} style={{ gridTemplateColumns: "repeat(16, 1fr)" }}>
      {Array.from({ length: 32 }, (_, i) => <i key={i} data-tone={on.includes(i) ? "c" : "a"} />)}
    </div>
    <span>{bad ? <><Mark kind="no" />起不来</> : <><Mark kind="yes" />起来了</>}</span>
  </div>
);
export const Narrow = () => (
  <div className="builds">
    {row([2, 5, 9, 12, 18, 21, 26, 30], "8 个文件交给新编译器，内核起不来", true)}
    {row([2, 5, 9, 12], "换成其中 4 个，内核起来了")}
    {row([18, 21], "换成另外 2 个，内核起不来", true)}
    <Key items={[["a", "GCC 编译"], ["c", "新编译器"]]} />
  </div>
);

export const Loops = () => <Rows items={[{ t: "反馈快", art: <LoopSpeed n={24} /> }, { t: "每次要等", bad: true, art: <LoopSpeed n={5} slow /> }]} />;
export const Hundred = () => (
  <div className="scale">
    <div><Squares cols={10} size={15} label="1 个方块" parts={[{ n: 1, tone: "miss" }]} /><p><b>人</b>1 次</p></div>
    <div><Squares cols={10} size={15} label="10 个方块" parts={[{ n: 10, tone: "c" }]} /><p><b>Agent，少的时候</b>10 次</p></div>
    <div><Squares cols={10} size={15} label="100 个方块" parts={[{ n: 100, tone: "c" }]} /><p><b>Agent，多的时候</b>100 次</p></div>
  </div>
);
export const Rank = () => <div className="mid"><RankShift /></div>;

export const Retold = () => <div className="mid"><RetoldStory /></div>;
export const Marked = () => <Rows items={[{ t: "原话", art: <q>先出 A 版看看，B 版再说。</q> }, { t: "查到的", art: <span>单次最多传 10 张图，见接口文档第 3 页。</span> }, { t: "推测", bad: true, art: <span>用户大概更喜欢 A 版。</span> }]} />;

const OPTIONS = ["A", "B", "C"];
export const Quiz = () => (
  <div className="quiz" role="img" aria-label="三道例题的正确答案都排在 A，第四题正确答案是 B，它也选了 A">
    {["例题一", "例题二", "例题三", "考它的题"].map((q, i) => (
      <div key={q}><b>{q}</b>{OPTIONS.map((o) => <span key={o} data-tone={o === "A" ? (i === 3 ? "miss" : "c") : "plain"} data-right={i === 3 && o === "B" ? true : undefined}>{o}</span>)}<em>{i === 3 ? "正确的是 B，它选 A" : "答案是 A"}</em></div>
    ))}
  </div>
);
export const Hints = () => <Bars max={100} rows={[{ name: "DeepSeek R1", value: 39, text: "39%" }, { name: "Claude 3.7 Sonnet", value: 25, text: "平均 25%" }]} />;

export const Chat = () => (
  <Say lines={[
    { who: <>宋兵甲<em>逻辑学甲级</em></>, text: "这里我们可以认为 xxxx。", tone: "seen" },
    { who: "清兵乙", text: "阿巴阿巴阿巴，总之你不对。", side: "right" },
    { who: <>宋兵甲<em>逻辑学甲级</em></>, text: "你先考个证再来说。", tone: "seen" },
  ]} />
);

export const Shapes = () => <div className="mid"><ArrayShapes /></div>;
export const Index = () => (
  <div className="index" role="img" aria-label="MATLAB 的下标是 1 到 5，numpy 的下标是 0 到 4">
    <b>MATLAB</b>{[1, 2, 3, 4, 5].map((n) => <span key={n} data-tone="a">{n}</span>)}
    <b>numpy</b>{[0, 1, 2, 3, 4].map((n) => <span key={n} data-tone={n ? "a" : "miss"}>{n}</span>)}
  </div>
);
