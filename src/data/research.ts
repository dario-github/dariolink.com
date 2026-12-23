import type { Locale } from "@/i18n/config";

export interface Study {
  id: string;
  title: string;
  period: string;
  /** One line for the home page. */
  finding: string;
  question: string;
  method: string;
  result: string;
  limits: string;
  figure?: "layers" | "loop" | "hijack" | "checker" | "memory";
  links: { text: string; url: string }[];
}

export const PAPER_URL = "https://arxiv.org/abs/2604.18658";
const gh = (name: string) => ({ text: `GitHub: ${name}`, url: `https://github.com/dario-github/${name}` });

export const RESEARCH_TEXT: Record<Locale, { title: string; lead: string; labels: Record<"question" | "method" | "result" | "limits" | "links", string> }> = {
  zh: {
    title: "研究",
    lead: "边做产品边做的研究，主线是一个问题：怎么让 AI 干的活靠得住。每一项都写了做法、数字，也写了数字的局限。",
    labels: { question: "问题", method: "做法", result: "发现", limits: "局限", links: "相关链接" },
  },
  en: {
    title: "Research",
    lead: "Research done alongside building products. One question runs through it: how to make work done by AI dependable. Each entry gives the method, the numbers, and what the numbers do not show.",
    labels: { question: "Question", method: "Method", result: "Findings", limits: "Limits", links: "Links" },
  },
};

export const RESEARCH: Record<Locale, Study[]> = {
  zh: [
    {
      id: "multimodal", title: "多模态生成的工程架构", period: "2026.07 至今", figure: "layers",
      finding: "把编程 Agent 的五层方法搬到图像和视频生成",
      question: "图像和视频生成靠反复重试，质量和成本都不可控。编程 Agent 有一套成熟的工程方法，能不能搬过来？",
      method: "分成提示词、上下文、校验、循环、编排五层，逐层找对应。能算的由机器挡掉，审美留给人；先用低清草稿和 3D 预演试，再用高价模型出成品。空间一致性单独做了三轮对照，每轮只改一个因素。",
      result: "最后一轮 4 个视角全部保持空间一致：先用简单 3D 模型定好空间和机位，按机位各生成一张参考图，再一起交给视频模型。加上模型选型，一段视频平均需要生成的次数一个月降约三成。",
      limits: "五层架构还在逐层落地。生成次数下降是几项改动一起的结果，没有拆开单独归因。",
      links: [{ text: "文章：把写代码的方法搬到视频生成", url: "/zh/writing/coding-methods-for-video" }],
    },
    {
      id: "claims", title: "怎么判断 AI 说的“做完了”是真的", period: "2026.12", figure: "checker",
      finding: "结论核查器：错误结论拦下 30/30，误拦 0/10",
      question: "Agent 报告任务完成，真的和假的读起来一样。能不能自动核对它的结论和证据？",
      method: "12 个案例事先标好答案：6 个该拦，2 个该放，4 个拿不准的不计分。对照 6 组参数，每组重放 5 轮，用两个指标一起选：该拦的有没有漏，该放的有没有误拦。",
      result: "选中的一组拦下 30/30，误拦 0/10。之后改过一版，拦截仍是 30/30，误拦变成 2/10。只看拦截率，会以为这一版没有退步。",
      limits: "样本很小，只够在几组参数里做选择，不能当成准确率。",
      links: [{ text: "文章：AI 说做完了，先别信", url: "/zh/writing/verify-done" }],
    },
    {
      id: "rules", title: "Agent 的规则，哪些真的有用", period: "2026.12", figure: "loop",
      finding: "逐条评测 304 条规则和检查，约四分之一该删或合并",
      question: "给 Agent 的规则和检查越积越多，每一条都占上下文、拖慢速度，却不知道哪条真有用。",
      method: "先定判据再取数。两家不同公司的模型各自独立评测，互相看不到结论，分歧回到原始记录裁定。拿不准的先影子运行，写明样本数和截止日。",
      result: "304 条规则和检查逐条评测，约四分之一判定删除或合并。",
      limits: "判的是规则在我们自己项目里的作用，换一个团队，结论不能照搬。",
      links: [{ text: "文章：304 条规则，约四分之一该删或合并", url: "/zh/writing/rules-audit" }, { text: "GitHub: agent-harness-kit", url: "https://github.com/dario-github/agent-harness-kit" }],
    },
    {
      id: "owner-harm", title: "Owner-Harm：Agent 伤害自己的主人", period: "2026.03 至 2026.04", figure: "hijack",
      finding: "在通用测试里满分的防护，碰到伤害主人的场景只拦下 14.8%",
      question: "现有的 Agent 安全测试多半测它会不会帮人犯罪。可对企业来说更现实的是另一种：Agent 泄露自己公司的密钥，删掉主人的数据，被外来的一封邮件劫持。",
      method: "把这类风险单独定义成一个威胁模型，分八类：凭据泄露、基础设施暴露、隐私暴露、内部信息外传、资产破坏、借工具外传、劫持、越权自主。再做一套四层检查：规则推理、快速过滤、大模型判断、确定性复核。",
      result: "同一套系统在 AgentHarm 上拦截率 100%、误报 0%，在 AgentDojo 的注入任务上只有 14.8%（4/27）。最后一层复核对劫持最有用：60 个劫持场景，拦截率从 43.3% 升到 93.3%，没有多出误报。放到全部 300 个有害加 150 个正常的场景里，拦截率从 75.3% 升到 85.3%，误报也从 3.3% 升到 13.3%。",
      limits: "100% 和 14.8% 都是早期测试，14.8% 的旧模型配置已无法原样复现；AgentHarm 后来用全部 352 个案例重测，拦截率 97.7%，误报 2.3%。300 加 150 的场景由作者自己构建，单人标注，属于事后诊断，不算独立验证集。放进真实运行的 Agent 里，模型自己就挡住了大部分注入：不加防护时安全率 95.2%，加上是 95.9%，任务可用率从 79.0% 降到 75.0%。",
      links: [{ text: "文章：防得住坏人，防不住它害自己的主人", url: "/zh/writing/owner-harm" },
        { text: "Dongcheng Zhang, Yiqing Jiang. Owner-Harm: A Missing Threat Model for AI Agent Safety. arXiv:2604.18658", url: PAPER_URL },
        gh("nous"),
      ],
    },
    {
      id: "memory", title: "Agent 的长期记忆", period: "2026.02 至 2026.03", figure: "memory",
      finding: "图关联加使用反馈，长对话记忆测试 78.6% → 87.1%",
      question: "多数 Agent 把记忆存成一堆向量，按相似度取前几条。记忆之间的关联、哪些用过有帮助，都丢了。",
      method: "把记忆和实体连成图，一条被想起时，相连的也被带起来；再按使用后的反馈调整权重，长期没用的慢慢淡出。逐项加组件，看每一项带来多少。",
      result: "LongMemEval 自测，只用向量 78.6%，加图关联 84.2%，再加个性化排序和使用反馈 87.1%。",
      limits: "测试脚本没有放进仓库，外人暂时无法复现，和别家公布的分数不能直接比。故意放入来源不可靠的相似记忆时，检索全部上当。",
      links: [{ text: "文章：记忆连成图，比排成一列好找", url: "/zh/writing/memory-graph" }, gh("biomorphic-memory"), { text: "文章：用到再找，比提前塞满好", url: "/zh/writing/auto-recall-tool-search-isomorphism" }],
    },
    {
      id: "causal", title: "局部非高斯因果发现", period: "2018.05 至 2021.05",
      finding: "和 CMU 张坤教授团队合作，算法从 MATLAB 迁到 Python 并开源",
      question: "变量很多的时候，学整张因果图太慢。只关心一个目标变量，能不能只学它周围那一小块？",
      method: "公司与卡内基梅隆大学张坤教授团队合作，我任主算法负责人，把局部非高斯因果发现算法（Local-NG-CD）从 MATLAB 迁到 Python，并加速矩阵计算。",
      result: "Python 工具包已开源，有命令行和 Python 两种调用方式。",
      limits: "算法本身来自合作方团队的研究，我做的是工程实现和加速。",
      links: [{ text: "文章：只关心一个变量，就别学整张因果图", url: "/zh/writing/local-causal-discovery" }, gh("causal-discovery"), { text: "笔记：MATLAB 转 Python 注意事项", url: "/zh/writing/matlab-to-python" }],
    },
  ],
  en: [
    {
      id: "multimodal", title: "Engineering architecture for multimodal generation", period: "Jul 2026 – now", figure: "layers",
      finding: "The five layers used for coding agents, applied to image and video generation",
      question: "Image and video generation relies on retries, so quality and cost are hard to control. Coding agents have a mature engineering method. Can it be carried over?",
      method: "Five layers: prompt, context, harness, loop and graph, each mapped to its counterpart in generation. Machines block what can be measured; people judge taste. Low-resolution drafts and 3D previews come before expensive models. Spatial consistency was tested separately in three rounds, one factor at a time.",
      result: "In the last round all 4 viewpoints stayed spatially consistent: set space and camera with a simple 3D model, generate one reference image per camera, then pass both to the video model. Together with model selection, generations needed per clip fell by about 30% in one month.",
      limits: "The architecture is still being rolled out. The drop comes from several changes together and has not been attributed to any one of them.",
      links: [{ text: "Article (Chinese): Bringing coding methods to video generation", url: "/zh/writing/coding-methods-for-video" }],
    },
    {
      id: "claims", title: "Is it really done? Checking an agent's claims", period: "Dec 2026", figure: "checker",
      finding: "A claim checker that caught 30/30 false claims with 0/10 false alarms",
      question: "True and false completion reports read the same. Can an agent's conclusion be checked against its evidence automatically?",
      method: "12 cases labeled in advance: 6 to block, 2 to pass, and 4 too uncertain to score. Six settings, five replays each, chosen on two measures together: misses and false alarms.",
      result: "The chosen setting caught 30/30 with 0/10 false alarms. A later revision still caught 30/30 but raised false alarms to 2/10. The catch rate alone would have hidden that.",
      limits: "The sample is small. It is enough to choose between settings, not to claim an accuracy.",
      links: [{ text: "Article (Chinese): When an AI says it is done", url: "/zh/writing/verify-done" }],
    },
    {
      id: "rules", title: "Which agent rules actually help", period: "Dec 2026", figure: "loop",
      finding: "304 rules and checks reviewed one by one; about a quarter should go or be merged",
      question: "Rules and checks for agents pile up. Each one costs context and time, and nobody knows which ones help.",
      method: "Criteria come before data. Models from two vendors evaluate independently without seeing each other's verdicts, and disagreements go back to the raw records. Uncertain cases run in shadow mode first, with a sample size and an end date.",
      result: "All 304 rules and checks were reviewed one by one. About a quarter were marked for removal or merging.",
      limits: "This measures what the rules do in our own projects. The verdicts do not transfer to another team as they are.",
      links: [{ text: "Article (Chinese): 304 rules, about a quarter to remove or merge", url: "/zh/writing/rules-audit" }, gh("agent-harness-kit")],
    },
    {
      id: "owner-harm", title: "Owner-Harm: agents that hurt their own deployers", period: "Mar – Apr 2026", figure: "hijack",
      finding: "A defense with a perfect score on a generic benchmark stopped only 14.8% of owner-harm injections",
      question: "Most agent safety benchmarks ask whether an agent will help with a crime. For a company, another risk is closer: the agent leaks its own company's keys, deletes its owner's data, or is hijacked by an incoming email.",
      method: "Defined this risk as its own threat model with eight categories: credential leak, infrastructure exposure, privacy exposure, inner circle leak, asset destruction, exfiltration via tools, hijacking and unauthorized autonomy. Then built a four-layer check: rule reasoning, fast filter, LLM judgment and deterministic verification.",
      result: "The same system scored 100% detection with 0% false positives on AgentHarm, but only 14.8% (4/27) on AgentDojo injection tasks. The last verification layer helps most with hijacking: on 60 hijacking scenarios it raised detection from 43.3% to 93.3% with no added false positives. Across all 300 harmful and 150 benign scenarios, detection rose from 75.3% to 85.3%, and false positives rose from 3.3% to 13.3%.",
      limits: "Both 100% and 14.8% are early results, and the model configuration behind the 14.8% can no longer be reproduced as it was. A later run on all 352 AgentHarm cases gave 97.7% detection with 2.3% false positives. The 300 + 150 scenarios were built by the authors and labeled by one person. They are a post-hoc diagnostic set, not an independent validation set. In a real running agent, the model itself blocks most injections: security was 95.2% without the defense and 95.9% with it, while utility fell from 79.0% to 75.0%.",
      links: [{ text: "Article (Chinese): Safe against criminals, harmful to its owner", url: "/zh/writing/owner-harm" },
        { text: "Dongcheng Zhang, Yiqing Jiang. Owner-Harm: A Missing Threat Model for AI Agent Safety. arXiv:2604.18658", url: PAPER_URL },
        gh("nous"),
      ],
    },
    {
      id: "memory", title: "Long-term memory for agents", period: "Feb – Mar 2026", figure: "memory",
      finding: "Graph recall plus usage feedback: 78.6% → 87.1% on a long-conversation memory test",
      question: "Most agents store memory as vectors and take the top few by similarity. Links between memories, and which ones helped before, are lost.",
      method: "Memories and entities form a graph, so recalling one brings up its neighbors. Weights change with feedback after use, and unused memories fade. Components were added one at a time to see what each contributes.",
      result: "LongMemEval, self-run: 78.6% with vectors only, 84.2% with graph recall, 87.1% with personalized ranking and usage feedback.",
      limits: "The evaluation scripts are not in the repository, so others cannot reproduce the numbers yet, and they are not comparable with published scores. When similar memories from unreliable sources were planted on purpose, retrieval was fooled every time.",
      links: [{ text: "Article (Chinese): Memory as a graph", url: "/zh/writing/memory-graph" }, gh("biomorphic-memory"), { text: "Article (Chinese): Search beats preloading", url: "/zh/writing/auto-recall-tool-search-isomorphism" }],
    },
    {
      id: "causal", title: "Local non-Gaussian causal discovery", period: "May 2018 – May 2021",
      finding: "With Prof. Kun Zhang's team at CMU: the algorithm moved from MATLAB to Python and open-sourced",
      question: "Learning a full causal graph is slow when there are many variables. If only one target matters, can we learn just the part around it?",
      method: "Lead algorithm owner in the company's project with Prof. Kun Zhang's team at Carnegie Mellon University. Moved the local non-Gaussian causal discovery algorithm (Local-NG-CD) from MATLAB to Python and sped up its matrix computation.",
      result: "The Python toolkit is open source, with a command line and a Python API.",
      limits: "The algorithm itself comes from the partner team's research. My part was the implementation and the speedup.",
      links: [{ text: "Article (Chinese): Learn only the part of the causal graph you need", url: "/zh/writing/local-causal-discovery" }, gh("causal-discovery"), { text: "Note (Chinese): Moving MATLAB code to Python", url: "/zh/writing/matlab-to-python" }],
    },
  ],
};
