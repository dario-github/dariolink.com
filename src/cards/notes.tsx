import { ThirtyFigure } from "@/components/Charts";
import { ArrayShapes } from "./figures";
import { Bars, Flow, Panel, Say, Table } from "./parts";

/* Old blog posts. The figures are new; the original wording is printed in full below them. */

export function LanguageLogic() {
  return (
    <>
      <Panel wide title="现在：想到的东西，要加工成格式，才能交给别人">
        <Flow steps={[
          { t: "想到的" },
          [{ t: "计划" }, { t: "简历" }, { t: "博客" }, { t: "故事" }, { t: "口号" }, { t: "笑话" }],
          { t: "对方" },
        ]} />
      </Panel>
      <Panel wide title="以后：想到什么说什么，中间商不见了">
        <Flow steps={[{ t: "想到的", tone: "c" }, { t: "对方" }]} />
      </Panel>
    </>
  );
}

export function Credentials() {
  return (
    <>
      <Panel title="先考试，再挂证书">
        <Flow down steps={[
          { t: "在线考逻辑学、物理学" },
          { t: "通过，领证书", tone: "a" },
          { t: "挂在社交媒体的名字后面", tone: "c" },
        ]} />
      </Panel>
      <Panel title="然后评论区长这样">
        <Say lines={[
          { who: <>宋兵甲<em>逻辑学甲级</em></>, text: "这里我们可以认为 xxxx。", tone: "seen" },
          { who: "清兵乙", text: "阿巴阿巴阿巴，总之你不对。", side: "right" },
          { who: <>宋兵甲<em>逻辑学甲级</em></>, text: "你先考个证再来说。", tone: "seen" },
        ]} />
      </Panel>
    </>
  );
}

export function Thirty() {
  return (
    <>
      <Panel wide title="同一个三十岁，放进两群人里，位置差得很远" note="中国大陆的年龄中位数，对照中国台湾的死亡年龄中位数。地区和年份不同，差距够大，还能看。">
        <ThirtyFigure />
      </Panel>
      <Panel wide title="三十岁比在世的人的中位数小 7.4 岁，比去世的人的中位数小 45 岁">
        <Bars max={45} rows={[
          { name: "离在世的人的中位数", value: 7.4, text: "7.4 岁", tone: "b" },
          { name: "离去世的人的中位数", value: 45, text: "45 岁" },
        ]} />
      </Panel>
    </>
  );
}

export function MatlabPython() {
  return (
    <>
      <Panel title="一维向量没有行列之分" note="生成 ndarray 的时候加参数 ndmin=2，得到的是二维的一行。">
        <ArrayShapes />
      </Panel>
      <Panel title="下标从 1 开始，还是从 0 开始" note="每一处索引都要对齐。">
        <div className="index" role="img" aria-label="MATLAB 的下标是 1 到 5，numpy 的下标是 0 到 4">
          <b>MATLAB</b>{[1, 2, 3, 4, 5].map((n) => <span key={n} data-tone="a">{n}</span>)}
          <b>numpy</b>{[0, 1, 2, 3, 4].map((n) => <span key={n} data-tone={n ? "a" : "miss"}>{n}</span>)}
        </div>
      </Panel>
      <Panel wide title="另外三处">
        <Table rows={[
          ["", "MATLAB", "Python"],
          ["元胞", "cell", "用字典代替"],
          ["拿 ones 做索引", "可以直接用", "np.ones 默认是 float，要写 np.ones((n, 1), dtype=int)"],
          ["无穷大", "", "math.inf 不能用于 svd 和 inv 计算"],
        ]} />
      </Panel>
    </>
  );
}
