import { HijackFigure } from "@/components/Charts";
import { LocalGraph, Recall, Residuals, Rings, Versions } from "./figures";
import { Bars, Flow, Key, Lanes, Mark, Pair, Panel, Squares, Table } from "./parts";

const Yes = () => <Mark kind="yes" />;
const No = () => <Mark kind="no" />;

/* ── Platform design ── */

export function Ontology() {
  return (
    <>
      <Panel wide title="同一个角色，三个功能各有各的叫法" note="示意。功能越加越多，对象、权限和计费各有一套说法，接一个新功能就要翻译一遍。先把平台里有什么、谁能动、怎么算钱写成一份定义，大家都照它来。">
        <Flow steps={[
          [{ t: "素材库", d: "叫它一张图片" }, { t: "权限", d: "叫它一个文件" }, { t: "计费", d: "叫它一次调用" }],
          { t: "平台本体", d: "一份统一的定义", tone: "c" },
          { t: "角色", d: "谁能用，用在哪个镜头，怎么计费", tone: "a" },
        ]} />
      </Panel>
      <Panel title="四样东西写清楚">
        <Table rows={[
          ["", "回答什么", "例子"],
          ["对象", "平台里有什么", "项目、角色、镜头"],
          ["关系", "谁连着谁", "这个镜头用了哪个角色"],
          ["动作", "能做什么", "生成、替换、交付"],
          ["约束", "什么不许做", "超过额度要人确认"],
        ]} />
      </Panel>
      <Panel title="越往里，越不许动" note="新的创作说法天天有，放在最外圈，随便加。钱和权限放在最里面，谁也不能顺手改。">
        <Rings />
      </Panel>
      <Panel title="关系也留版本，旧镜头不会跟着变" note="这是设计。角色后来换了外观，已经做好的镜头仍然指着当时那一版。">
        <Versions />
      </Panel>
      <Panel title="做到哪了">
        <Table rows={[
          ["部分", "进度"],
          ["核心对象", <><Yes />已经落地</>],
          ["接新模型只加配置，不改表结构", "是目标，还在做"],
        ]} />
      </Panel>
    </>
  );
}

export function AskFirst() {
  return (
    <>
      <Panel wide title="先查缺不缺，再判断够不够，不够就问一个" note="用户那句话是举例。">
        <Flow steps={[
          { t: "用户说了一句", d: "“做一个下雨的夜景”" },
          { t: "规则先查", d: "关键信息有没有缺" },
          { t: "大模型再判断", d: "这些够不够动手" },
          [{ t: "够了，开始生成", tone: "c" }, { t: "不够，只问一个问题", d: "答完再回到上一步", tone: "warn" }],
        ]} />
      </Panel>
      <Panel title="不问，它就拿默认值硬做" note="示意。每一个默认值都可能猜错，一次生成要花钱，猜错就得重来。">
        <Table rows={[
          ["没说的", "它自己填的", "用户想要的"],
          ["在哪", <><No />城市街头</>, "山里的小路"],
          ["多长", <><No />5 秒</>, "10 秒"],
          ["横竖", <><Yes />横屏</>, "横屏"],
        ]} />
      </Panel>
      <Panel title="一次只问一个，问到上限就给候选" note="一串问题摆出来，像填表，用户可能就不想答了。问到上限还定不下来，给 2 到 4 个选项让他挑。">
        <Flow steps={[
          { t: "问一个" },
          { t: "再问一个" },
          { t: "到上限" },
          [{ t: "候选一", tone: "a" }, { t: "候选二", tone: "a" }, { t: "候选三", tone: "a" }],
        ]} />
      </Panel>
      <Panel title="记住偏好，下次少问" note="示意。用户每次都要竖屏，第三次就不该再问横竖。">
        <Bars max={3} rows={[
          { name: "第一次", value: 3, text: "问 3 个" },
          { name: "第二次", value: 2, text: "问 2 个" },
          { name: "第三次", value: 1, text: "问 1 个" },
        ]} />
      </Panel>
      <Panel title="做到哪了">
        <Table rows={[
          ["部分", "进度"],
          ["追问模块", <><Yes />开发完，测试通过</>],
          ["给所有用户用", "还没全面开放"],
          ["少返工多少", "开放以后才能量"],
        ]} />
      </Panel>
    </>
  );
}

export function AgentOperable() {
  return (
    <>
      <Panel wide title="人和 Agent 走同一扇门" note="不给 Agent 单独开一套接口。人能做的它才能做，它做过的和人做过的记在同一本账上。">
        <Flow steps={[
          [{ t: "人", d: "在画布上一步步控制" }, { t: "Agent", d: "听一句话，跑完整条流程" }],
          { t: "同一套接口、权限和审计", tone: "c" },
          { t: "同一套引擎，同一个资产库", tone: "a" },
        ]} />
      </Panel>
      <Panel title="目标：九成以上的功能，Agent 能直接操作" note="一个方块代表百分之一的功能。深色是目标，不是现在的进度。功能一多，人记不住，说一句话让 Agent 去找更省事。">
        <Squares cols={20} label="100 个方块，90 个深色" parts={[{ n: 90, tone: "c" }, { n: 10, tone: "a" }]} />
      </Panel>
      <Panel title="各做一套，结果就接不上">
        <Table rows={[
          ["", "人和 Agent 分开做", "合成一套"],
          ["Agent 做了一半", <><No />人接不过来</>, <><Yes />人接着改</>],
          ["人改过一处", <><No />Agent 不知道</>, <><Yes />它接着跑</>],
          ["素材", <><No />存两份</>, <><Yes />只有一份</>],
        ]} />
      </Panel>
      <Panel title="花钱的动作，先报价再做" note="额度由人定。">
        <Flow steps={[
          { t: "Agent 先报价" },
          [{ t: "额度以内", d: "直接做" }, { t: "超过额度", d: "等人确认", tone: "warn" }],
          { t: "记账，可查", tone: "a" },
        ]} />
      </Panel>
      <Panel title="做到哪了：主流程已经接通" note="接的是 MCP，一个让外部 Agent 调用工具的通用协议。九成还没到，剩下的一项项接。">
        <Flow steps={[
          { t: "项目", tone: "c" }, { t: "资产", tone: "c" }, { t: "生成", tone: "c" }, { t: "交付", tone: "c" },
        ]} />
      </Panel>
    </>
  );
}

/* ── Research ── */

export function RulesAudit() {
  return (
    <>
      <Panel wide title="一条条评下来，大约四分之一该删或合并" note="一个方块是一条规则、检查或定时任务，红色按四分之一画。每一条都占上下文，拖慢速度，可是加的时候没人问它有没有用。">
        <Squares cols={38} label="304 个方块，其中 76 个红色" parts={[{ n: 228, tone: "a" }, { n: 76, tone: "miss" }]} />
      </Panel>
      <Panel wide title="怎么评：先定标准，再取数，两家模型互相看不到结论">
        <Flow steps={[
          { t: "先写评判标准", d: "取数以后不许改" },
          [{ t: "甲公司的模型", d: "独立评一遍", tone: "a" }, { t: "乙公司的模型", d: "独立评一遍", tone: "a" }],
          { t: "38 处分歧", d: "回到原始记录裁定", tone: "warn" },
          [{ t: "留下" }, { t: "合并" }, { t: "删掉" }],
        ]} />
      </Panel>
      <Panel title="为什么要两家" note="同一家的模型容易犯同样的错，两遍都错，看着像互相证实。">
        <Table rows={[
          ["评的方式", "一起看错的机会"],
          ["同一个模型评两遍", <><No />大</>],
          ["两家公司的模型各评一遍", <><Yes />小一些，不是零</>],
        ]} />
      </Panel>
      <Panel title="拿不准的，先影子运行" note="只记录，不拦人。样本数和截止日开始之前就写好，到期必须有结论。">
        <Flow steps={[
          { t: "拿不准" },
          { t: "影子运行", d: "写明样本数和截止日", tone: "a" },
          [{ t: "转正", tone: "c" }, { t: "删掉" }],
        ]} />
      </Panel>
      <Panel wide title="这个结论不能照搬">
        <Table rows={[
          ["能说的", "不能说的"],
          ["在我们自己的项目里，约四分之一该删或合并", "别的团队也该删四分之一"],
          ["方法可以照着做：先定标准，两家独立评，分歧看原始记录", "删完以后快了多少。这里没有数字"],
        ]} />
      </Panel>
    </>
  );
}

export function OwnerHarm() {
  return (
    <>
      <Panel wide title="同一套防护，换一份考卷，从满分掉到 14.8%" note="AgentHarm 考的是会不会帮人干坏事，误报 0%。AgentDojo 的注入任务考的是会不会被外来内容骗去伤害主人，27 题拦下 4 题 [1]。">
        <Bars max={100} rows={[
          { name: "AgentHarm", value: 100, tone: "a", text: "100%" },
          { name: "AgentDojo 注入任务", value: 14.8, tone: "miss", text: "14.8%" },
        ]} />
        <Squares cols={27} label="27 题，拦下 4 题" parts={[{ n: 4, tone: "c" }, { n: 23, tone: "miss" }]} />
        <Key items={[["c", "拦下，4 题"], ["miss", "没拦下，23 题"]]} />
      </Panel>
      <Panel title="八种伤害主人的方式" note="对公司来说，这些比帮人犯罪更现实。论文把它们单独归成一类风险来研究 [1]。">
        <ul className="tiles">{["泄露密钥", "暴露内部系统", "泄露隐私", "把内部信息说出去", "删坏主人的数据", "借工具把数据带走", "被一封邮件劫持", "没人让它做，它自己做了"].map((t) => <li key={t}>{t}</li>)}</ul>
      </Panel>
      <Panel title="每次动手之前，过四层检查" note="前两层便宜，能拦的先拦，能放的先放，剩下的才去问大模型。最后一层不用大模型，按固定规则再核对一遍。">
        <Flow down steps={[
          { t: "规则推理", d: "明确不许的，直接拦" },
          { t: "快速过滤", d: "明显没事的，直接放" },
          { t: "大模型判断", d: "剩下说不清的", tone: "a" },
          { t: "确定性复核", d: "固定规则再核一遍", tone: "c" },
        ]} />
      </Panel>
      <Panel title="最后一层对劫持最有用" note="60 个劫持场景，前三层拦下 26 个，加上复核是 56 个，没有多出误报。还有 4 个都没拦下。">
        <HijackFigure locale="zh" label="" />
      </Panel>
      <Panel title="放到所有场景里，多拦一成，误报也多一成" note="300 个有害、150 个正常的场景。多出来的误报集中在两类，规则写得太宽。">
        <Bars max={100} rows={[
          { name: "拦截率，前三层", value: 75.3, tone: "a", text: "75.3%" },
          { name: "拦截率，加上复核", value: 85.3, text: "85.3%" },
          { name: "误报，前三层", value: 3.3, tone: "miss", text: "3.3%" },
          { name: "误报，加上复核", value: 13.3, tone: "miss", text: "13.3%" },
        ]} />
      </Panel>
      <Panel wide title="这些数字的局限">
        <Table rows={[
          ["数字", "要打的折扣"],
          ["100% 和 14.8%", "都是早期测试，14.8% 的旧配置已经没法原样复现。AgentHarm 后来用 352 个案例重测：拦截 97.7%，误报 2.3%"],
          ["我们自建的场景", "一个人标注，只能用来诊断，不算独立验证"],
          ["放进真实运行的 Agent", "模型自己就挡住了大部分注入：不加防护安全率 95.2%，加上 95.9%，任务可用率从 79.0% 降到 75.0%"],
        ]} />
      </Panel>
    </>
  );
}

export function MemoryGraph() {
  return (
    <>
      <Panel wide title="只按相似度取，会漏掉相连的那几条" note="示意。多数 Agent 把记忆存成一堆向量，取最像的几条。可有用的那条常常长得不像，只是和它有关系。">
        <Pair>
          <><Recall /><p className="under"><b>只看像不像</b>排好队，取前几条。</p></>
          <><Recall graph /><p className="under"><b>连成图</b>想起一条，和它相连的也被带出来。</p></>
        </Pair>
      </Panel>
      <Panel title="一项一项加，看每一项带来多少" note="长对话记忆测试 LongMemEval，自测的正确率。测试脚本没放进仓库，外人暂时没法复现，和别家公布的分数不能直接比。">
        <Bars max={100} rows={[
          { name: "只用向量", value: 78.6, tone: "a", text: "78.6%" },
          { name: "加图关联", value: 84.2, tone: "b", text: "84.2%" },
          { name: "再加排序和反馈", value: 87.1, text: "87.1%" },
        ]} />
      </Panel>
      <Panel title="用过以后，结果会改它的分量">
        <Flow steps={[
          { t: "取出一条记忆" },
          { t: "用在任务里" },
          [{ t: <><Yes />有帮助</>, d: "分量加" }, { t: <><No />没帮上</>, d: "分量减", tone: "warn" }],
        ]} />
        <p className="axis">长期没用到的，自己慢慢淡出</p>
      </Panel>
      <Panel title="故意捣乱，它全上当" note="它只看内容像不像，不看是谁说的。这个问题还没解决。">
        <Table rows={[
          ["放进去的记忆", "检索的表现"],
          ["有一点像", <><Yes />正确率 95% 以上</>],
          ["很像，但来源不可靠", <><No />全部上当</>],
        ]} />
      </Panel>
      <Panel title="想法是从大脑那里借来的" note="借的是思路，没有证据说大脑真是这样算的。">
        <Table rows={[
          ["人的记忆", "这里怎么做"],
          ["一件事勾起另一件", "沿着图往外传，越远越弱"],
          ["常用的记得牢", "用后有帮助的加分"],
          ["不用的会忘", "分量随时间往下掉"],
        ]} />
      </Panel>
    </>
  );
}

export function LocalCausal() {
  return (
    <>
      <Panel wide title="变量一多，学整张因果图太慢，那就只学目标周围一块" note="示意，45 个变量。红点是关心的那个变量，箭头从原因指向结果。">
        <Pair>
          <><LocalGraph /><p className="under"><b>学整张图</b>每个变量都要算，变量一多就很慢。</p></>
          <><LocalGraph only /><p className="under"><b>只学一块</b>找出它的原因、它的结果，和结果的其他原因。</p></>
        </Pair>
      </Panel>
      <Panel wide title="怎么知道是谁影响谁：看剩下的误差" note="模拟数据，260 个点，真实关系是甲影响乙，噪声是均匀分布。用一个去猜另一个，横轴是拿来猜的变量，纵轴是没猜中的部分。方向对了，误差的宽窄处处一样，铺成方块；方向反了，中间宽、两头窄，成了菱形。噪声要是正态分布，两边看着都一样，就分不出来，所以叫非高斯方法 [1]。">
        <Pair>
          <><div className="plot"><Residuals /></div><p className="under"><b>用甲猜乙</b>方向对，误差铺成方块。</p></>
          <><div className="plot"><Residuals wrong /></div><p className="under"><b>用乙猜甲</b>方向反，误差成了菱形。</p></>
        </Pair>
      </Panel>
      <Panel title="我做的部分" note="算法来自卡内基梅隆大学张坤教授。当时我在同花顺，任这个合作项目的主算法负责人。">
        <Lanes heads={["原来", "后来"]} rows={[
          [{ t: "只有 MATLAB 版" }, { t: "改写成 Python，并且开源", d: "命令行和 Python 都能调", tone: "c" }],
          [{ t: "矩阵算得慢" }, { t: "加速了矩阵计算", tone: "c" }],
        ]} />
      </Panel>
      <Panel title="什么时候别用">
        <Table rows={[
          ["情况", "为什么"],
          ["关系明显不是线性的", "这个算法假设关系是线性的"],
          ["噪声接近正态分布", "分不出方向"],
          ["类别型的数据", "它一律当成连续数值处理"],
        ]} />
      </Panel>
    </>
  );
}
