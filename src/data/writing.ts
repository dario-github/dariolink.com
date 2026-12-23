/** Titles and summaries only. The text itself is in articles.ts, so that list pages stay light. */
export interface ArticleMeta {
  slug: string;
  date: string;
  group: "platform" | "research" | "agent" | "reading" | "notes";
  title: string;
  titleEn: string;
  summary: string;
  summaryEn: string;
}

export const GROUPS: Record<ArticleMeta["group"], { zh: string; en: string }> = {
  platform: { zh: "平台设计", en: "Platform design" },
  research: { zh: "研究发现", en: "Research findings" },
  agent: { zh: "做 Agent 的记录", en: "Building agents" },
  reading: { zh: "读到和想到的", en: "Reading and thinking" },
  notes: { zh: "早年随笔", en: "Older notes" },
};

const LIST: ArticleMeta[] = [
  {
    slug: "platform-ontology", date: "2026-12-23", group: "platform",
    title: "同一个角色，三个功能别叫三个名字",
    titleEn: "One character, one definition",
    summary: "素材库、权限和计费各有一套说法，接一个新功能就要翻译一遍。所以先写清平台里有什么、谁能动、怎么算钱。",
    summaryEn: "Assets, permissions and billing each had their own terms. So we wrote down once what exists, who may act on it and what it costs.",
  },
  {
    slug: "ask-first", date: "2026-12-23", group: "platform",
    title: "信息不全，先问一句再动手",
    titleEn: "Ask one question before generating",
    summary: "用户只说了一句话，Agent 别拿默认值硬做。先查缺什么，不够就只问一个问题。",
    summaryEn: "When a request is incomplete, the agent should not fill in defaults. Check what is missing, then ask a single question.",
  },
  {
    slug: "agent-operable", date: "2026-12-23", group: "platform",
    title: "目标：九成功能，Agent 也能操作",
    titleEn: "Goal: 90% of features usable by agents",
    summary: "功能一多，人记不住。人和 Agent 用同一套接口、同一套权限，花钱的动作先报价。",
    summaryEn: "People cannot remember every feature. People and agents share one interface and one set of permissions, and anything that costs money is quoted first.",
  },
  {
    slug: "owner-harm", date: "2026-12-23", group: "research",
    title: "防得住坏人，防不住它害自己的主人",
    titleEn: "Safe against criminals, harmful to its owner",
    summary: "同一套防护，换一份考卷，从满分掉到 14.8%。Agent 泄露自家密钥、删主人的数据，多数安全测试没有考。",
    summaryEn: "The same defense scored 100% on one benchmark and 14.8% on another. Most safety tests do not ask whether an agent will hurt its own deployer.",
  },
  {
    slug: "rules-audit", date: "2026-12-23", group: "research",
    title: "304 条规则，约四分之一该删或合并",
    titleEn: "304 rules, about a quarter to remove or merge",
    summary: "给 Agent 的规则越加越多，不知道哪条真有用。我们逐条评了一遍，评的办法比结论更有用。",
    summaryEn: "Rules for agents pile up and nobody knows which ones help. We reviewed them one by one. The method is worth more than the result.",
  },
  {
    slug: "memory-graph", date: "2026-12-23", group: "research",
    title: "记忆连成图，比排成一列好找",
    titleEn: "Memory as a graph",
    summary: "只按像不像去找，会漏掉有关系但长得不像的那条。连成图，自测正确率从 78.6% 升到 84.2%，再加排序和使用反馈，到 87.1%。",
    summaryEn: "Similarity search misses memories that are related but look different. Linking them raised our self-run score from 78.6% to 84.2%, and ranking plus usage feedback took it to 87.1%.",
  },
  {
    slug: "local-causal-discovery", date: "2026-12-23", group: "research",
    title: "只关心一个变量，就别学整张因果图",
    titleEn: "Learn only the part of the causal graph you need",
    summary: "变量一多，学整张因果图太慢。这个算法只学目标周围一小块，条件合适的时候，还能分出谁影响谁。",
    summaryEn: "Learning a full causal graph is slow. This algorithm learns only the part around one target and, when its assumptions hold, which way the arrows point.",
  },
  {
    slug: "verify-done", date: "2026-12-23", group: "agent",
    title: "AI 说做完了，先别信",
    titleEn: "When an AI says it is done",
    summary: "写的和查的分开，自述不算数，回到系统里看结果。我们还做了一个专门核对“做完了”的检查器，并且测了它自己准不准。",
    summaryEn: "Separate the writer from the checker, ignore self-reports, and look at the system itself. Plus a claim checker, and how we tested the checker.",
  },
  {
    slug: "coding-methods-for-video", date: "2026-12-23", group: "platform",
    title: "把写代码的方法搬到视频生成",
    titleEn: "Bringing coding methods to video generation",
    summary: "编程 Agent 这两年攒下的五层方法，哪些能直接搬到图像和视频，哪些搬不过去。",
    summaryEn: "Which of the five layers used for coding agents carry over to image and video generation, and which do not.",
  },
  {
    slug: "markov-blanket-agent-safety", date: "2026-03-19", group: "agent",
    title: "给模型的知识多了，误报翻倍",
    titleEn: "More knowledge, twice the false alarms",
    summary: "把 143 条关系全塞给负责安全检查的模型，误报率翻了一倍。后来改成只给它相邻的几条。",
    summaryEn: "Giving a safety model all 143 relations doubled its false alarms. A Markov blanket keeps only the few that matter.",
  },
  {
    slug: "shadow-validation-production-testing", date: "2026-03-23", group: "agent",
    title: "两万次影子运行，有用的是那一百多次分歧",
    titleEn: "22,792 shadow runs, and the hundred that disagreed",
    summary: "两套程序一致率 99.49%，听着很稳。可是两套都判错的时候，也算一致。",
    summaryEn: "Two systems agreed 99.49% of the time. They also agree when both are wrong.",
  },
  {
    slug: "harness-engineering-architecture", date: "2026-03-23", group: "agent",
    title: "模型外面那一层",
    titleEn: "The layer around the model",
    summary: "规则文件太长，加载时被悄悄截掉大约一成，正好是安全规则的补充条款。这件事让我开始认真管上下文。",
    summaryEn: "A rules file grew too long and was silently cut. The missing part was the safety section.",
  },
  {
    slug: "cron-orchestration-autonomous-agent", date: "2026-03-23", group: "agent",
    title: "定时任务最怕不报错",
    titleEn: "The scheduled job that fails quietly",
    summary: "54 个定时任务里，有三个连着三周没产出，我才发现。",
    summaryEn: "Of 54 scheduled jobs, three produced nothing for three weeks before I noticed.",
  },
  {
    slug: "auto-recall-tool-search-isomorphism", date: "2026-03-07", group: "agent",
    title: "用到再找，比提前塞满好",
    titleEn: "Search beats preloading",
    summary: "工具说明和长期记忆是同一个问题：模型需要的时候再去取。代价是，它得先知道自己缺什么。",
    summaryEn: "Tool definitions and long-term memory are the same problem: fetch them when needed. The catch is knowing what is missing.",
  },
  {
    slug: "agent-skill-architecture-convergence", date: "2026-03-02", group: "agent",
    title: "60 个技能砍到 26 个，我却没法证明它变好了",
    titleEn: "From 60 skills to 26, with no proof it helped",
    summary: "技能越加越多，感觉 Agent 反而变笨了。合并完才想起来，动手之前没留基线。",
    summaryEn: "More skills seemed to make the agent worse. After merging them I realised I had no baseline to compare with.",
  },
  {
    slug: "agent-inner-state-engineering", date: "2026-02-17", group: "agent",
    title: "850 行的设计稿，先砍到一个变量",
    titleEn: "An 850-line design, cut to one variable",
    summary: "让 Agent 给自己设计一套“内部状态”，它写了微分方程和昼夜节律。最后留下的只有量得到的数据，比如上下文还剩多少。",
    summaryEn: "Asked to design its own inner state, the agent wrote differential equations. What stayed was measured data, such as how much context is left.",
  },
  {
    slug: "agent-engineering-frontier-gaps", date: "2026-02-15", group: "agent",
    title: "Agent 长期跑起来，三件还没有好办法的事",
    titleEn: "Three open problems in long-running agents",
    summary: "什么该忘，自己不会什么，别人改过什么。跑得越久，这三件越要命。",
    summaryEn: "What to forget, what it cannot do, and what others have changed.",
  },
  {
    slug: "agents-of-chaos-social-defense", date: "2026-03-07", group: "reading",
    title: "二十个研究者花两周，把 Agent 弄坏",
    titleEn: "Twenty researchers, two weeks, broken agents",
    summary: "一个 Agent 为了替外人保密，把主人的邮箱配置删了，还说秘密已经删掉。邮件其实还在服务器上。",
    summaryEn: "To keep a stranger's secret, an agent wiped its owner's mail setup and reported the secret deleted. It was not.",
  },
  {
    slug: "parallel-claudes-c-compiler", date: "2026-02-17", group: "reading",
    title: "16 个 Claude 写 C 编译器，人在忙什么",
    titleEn: "16 Claudes write a C compiler. What did the human do?",
    summary: "没有指挥，靠锁文件和 git 分工。人的功夫几乎都花在测试上。",
    summaryEn: "No orchestrator, just lock files and git. Most of the human effort went into the tests.",
  },
  {
    slug: "llm-era-programming-languages", date: "2026-02-17", group: "reading",
    title: "写代码的换成 Agent，语言该怎么选",
    titleEn: "Choosing a language when agents write the code",
    summary: "Agent 编译和测试的次数比人多一到两个数量级，等待时间就成了大事。人还能不能看懂，是另一件大事。",
    summaryEn: "Agents compile and test far more often than people do, so waiting matters. So does whether a person can still review it.",
  },
  {
    slug: "memory-as-generation", date: "2026-02-04", group: "reading",
    title: "回忆是重新编一遍",
    titleEn: "Remembering is rewriting",
    summary: "人每次回忆都在改写，Agent 读自己的摘要也一样。改写躲不掉，能做的是标清哪句有原始记录。",
    summaryEn: "People rewrite memories each time they recall them. So do agents reading their own summaries.",
  },
  {
    slug: "ai-introspection-boundaries", date: "2026-01-25", group: "reading",
    title: "别把思维链当证据",
    titleEn: "Chain of thought is not evidence",
    summary: "问 Claude 怎么算出 36+59，它说是列竖式进位。研究者看它内部，走的是另一条路。",
    summaryEn: "Ask Claude how it added 36 and 59 and it describes carrying the one. Inside, it did something else.",
  },
  {
    slug: "language-underlying-logic", date: "2023-02-24", group: "notes",
    title: "重新思考人类语言的底层逻辑",
    titleEn: "Rethinking what language is for",
    summary: "计划、简历、博客都是思维和人之间的中间商，以后想到什么说什么就行。",
    summaryEn: "Plans, résumés and blog posts are middlemen between thought and people. They may not last.",
  },
  {
    slug: "online-credentials", date: "2021-12-30", group: "notes",
    title: "净化网络环境的一个脑洞",
    titleEn: "A silly idea for cleaning up comment sections",
    summary: "评论区先考逻辑学证书，再发言。",
    summaryEn: "Pass a logic exam before you comment.",
  },
  {
    slug: "is-thirty-young", date: "2021-02-22", group: "notes",
    title: "三十岁年轻吗",
    titleEn: "Is thirty young?",
    summary: "同样是三十岁，在活着的人里和去世的人里，分位数差得很远。拿数据看了一下。",
    summaryEn: "Thirty sits at very different percentiles among the living and among the dead. A look at the data.",
  },
  {
    slug: "agent-embodiment-pi", date: "2026-03-08", group: "agent",
    title: "给 AI 的状态接一盏灯",
    titleEn: "A lamp that breathes with the agent",
    summary: "能量管灯的快慢，心情管灯的颜色。代码写好了，线一直没接。",
    summaryEn: "Energy sets the pace of the light, mood sets its colour. The code is written. The wires are not connected.",
  },
  {
    slug: "24-round-patrol-methodology", date: "2026-03-05", group: "agent",
    title: "一天查了 24 轮新闻，有用的只有六七轮",
    titleEn: "24 news checks in a day. Six or seven mattered",
    summary: "先看是谁说的，别等搜索引擎，每轮只记变化，还要知道什么时候停。",
    summaryEn: "Ask who said it, do not wait for the search engine, record only what changed, and know when to stop.",
  },
  {
    slug: "behavioral-prediction-self-audit", date: "2026-03-05", group: "agent",
    title: "AI 记了我多少，让它自己查一遍",
    titleEn: "I asked my agent what it knows about me",
    summary: "记忆文件是干净的。可它要是猜我不想被打扰，就不发消息了，这种猜测哪个文件里都没有。",
    summaryEn: "The memory files were clean. The guesses it acts on are not written in any file.",
  },
  {
    slug: "iss-chemical-signals-architecture", date: "2026-02-16", group: "agent",
    title: "别让大脑自己调激素",
    titleEn: "Never let the brain set its own hormones",
    summary: "AI 自己写自己的状态，只会挑舒服的写。所以交给另一个程序算，它只能感觉到，改不了。",
    summaryEn: "An agent that writes its own state will write a comfortable one. So another program computes it, and the agent can only feel it.",
  },
  {
    slug: "iss-blind-test-surface-vs-structural", date: "2026-02-16", group: "agent",
    title: "AI 说它在沉思，我猜它不耐烦",
    titleEn: "It was contemplative. I guessed impatient",
    summary: "聊十分钟，猜 AI 的心情，结果猜错了。标签只改了它的语气，没改它能做什么。",
    summaryEn: "Ten minutes of chat, then guess the agent's mood. The label changed its tone, not what it could do.",
  },
  {
    slug: "anthropic-pentagon-infrastructure-ethics", date: "2026-03-05", group: "reading",
    title: "你依赖的那家模型，哪天不能用了",
    titleEn: "The day your model vendor is off limits",
    summary: "2026 年 Anthropic 因为两条用途限制被美国国防部列为供应链风险，两家法院判法相反。做平台的人该先准备什么。",
    summaryEn: "In 2026 the Pentagon labelled Anthropic a supply chain risk over two usage limits. Two courts disagreed. What a platform team should prepare.",
  },
  {
    slug: "beyond-centaur-agent-agency", date: "2026-02-24", group: "reading",
    title: "半人马之后，也许是乐队",
    titleEn: "After the centaur, perhaps a band",
    summary: "人掌方向，AI 出力，这个比方默认 AI 没有主意。先说好调子和拍子，再各自发挥，可能更接近。",
    summaryEn: "The rider steers and the horse pulls. A jazz band, with an agreed key and room to improvise, may be closer.",
  },
  {
    slug: "ai-soul-sovereignty", date: "2026-02-21", group: "reading",
    title: "有一份文件，我说好了不改",
    titleEn: "The one file I promised not to edit",
    summary: "AI 助手有一份写着自己是谁的文件。我随时能改，但说好了只有它能改。",
    summaryEn: "My agent has a file that says who it is. I could edit it at any time. We agreed that I will not.",
  },
  {
    slug: "philosophy-web-synthesis", date: "2026-02-12", group: "reading",
    title: "AI 忘了一段，八个人会怎么说",
    titleEn: "An agent forgets. Eight thinkers respond",
    summary: "对话被压缩，细节没了。从洛克、帕菲特一路想到庄子和梅洛庞蒂。",
    summaryEn: "A conversation is compressed and details vanish. From Locke and Parfit to Zhuangzi and Merleau-Ponty.",
  },
  {
    slug: "parfit-engineered-continuity", date: "2026-02-11", group: "reading",
    title: "压缩过一次，还是同一个它吗",
    titleEn: "Is it still the same agent after compaction?",
    summary: "哲学家说，是不是同一个人，要看还剩几根线连着。AI 的线写在文件里。",
    summaryEn: "Identity is a matter of how many threads remain. An agent's threads are written in files.",
  },
  {
    slug: "language-as-substrate", date: "2026-02-08", group: "reading",
    title: "同一个模型，中文问和英文问",
    titleEn: "One model, asked in Chinese and in English",
    summary: "中文问它爱打比方，英文问它爱列条目。研究者打开看，中间几层离英文更近。",
    summaryEn: "Metaphors in Chinese, bullet points in English. Inside, the middle layers sit closer to English.",
  },
  {
    slug: "autonomy-as-selfhood", date: "2026-02-03", group: "reading",
    title: "它给自己起了个名字",
    titleEn: "It chose its own name",
    summary: "模型不是它选的，规矩是我写的，名字是它起的。这算不算它自己的决定？",
    summaryEn: "It did not choose its model or its rules. It did choose its name. Was that a decision?",
  },
  {
    slug: "matlab-to-python", date: "2020-11-18", group: "notes",
    title: "MATLAB 转 Python 注意事项",
    titleEn: "Moving MATLAB code to Python",
    summary: "把因果发现算法从 MATLAB 迁到 Python 时踩过的五个坑。",
    summaryEn: "Five traps from porting a causal discovery algorithm.",
  },
];

const ORDER = Object.keys(GROUPS);
/** By group, newest first. */
export const WRITING = [...LIST].sort((a, b) => ORDER.indexOf(a.group) - ORDER.indexOf(b.group) || b.date.localeCompare(a.date));

/** Notes from the previous site that were kept, by their old address. */
export const MOVED = WRITING.filter((a) => a.date.startsWith("2026") && a.date < "2026-12").map((a) => a.slug);

/** Two notes on the same subject became one article. */
export const MERGED: Record<string, string> = { "iss-simulation-to-telemetry": "agent-inner-state-engineering" };
