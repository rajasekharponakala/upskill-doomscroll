Core.T('AI & Machine Learning', `
@ai-engineer|AI Engineer
Tokens in, tokens out ~ flow ~ text;tokens;model;next-token probabilities ~ Models predict one token at a time. Cost and limits count tokens. ~ Models are billed mostly by? ~ Tokens ~ Sentences
RAG ~ flow ~ question;retrieve documents;add to prompt;grounded answer ~ Give the model facts at question time. ~ RAG mainly adds? ~ Relevant context ~ New weights
Evals before vibes ~ cycle ~ Test set;Run;Score;Improve ~ Without evals you cannot tell better from different. ~ Judge a prompt change with? ~ An eval set ~ One lucky try
Embeddings ~ bars ~ cat vs kitten:92;cat vs car:18 ~ Meaning becomes vectors; similar things sit close. Scores are illustrative. ~ Embeddings capture? ~ Semantic similarity ~ Spelling only

@ai-agents|AI Agents
The agent loop ~ cycle ~ Goal;Think;Call tool;Observe ~ An agent is a model using tools in a loop until done. ~ What makes it an agent? ~ Acting with tools in a loop ~ A longer prompt
!MCP goes stateless ~ compare ~ Earlier,handshake,session id;2026-07-28,no handshake,any server replica ~ The July 2026 Model Context Protocol revision scales like ordinary HTTP services. ~ MCP connects agents to? ~ Tools and data ~ Monitors
Context is a budget ~ funnel ~ everything available;relevant;fits the window ~ Curate, summarize and fetch on demand. ~ Stuffing all context tends to? ~ Hurt focus and cost ~ Help always
Human checkpoints ~ gate ~ Approval;+read a file;-delete database;-send money ~ Gate irreversible actions. ~ What needs approval? ~ Irreversible actions ~ Reading docs

@prompt-engineering|Prompt & Context Engineering
Anatomy of a good prompt ~ layers ~ goal and why;context;constraints;output format ~ Brief it like a capable new colleague. ~ Most helpful addition? ~ Why the task matters ~ ALL CAPS
Show examples ~ flow ~ instruction;2 or 3 examples;new input;matching style ~ Examples pin down format better than adjectives. ~ Varied examples prevent? ~ Over-copying one pattern ~ Token use
Chain the work ~ flow ~ outline;draft;critique;revise ~ Split hard jobs into checkable steps. ~ Chaining helps because? ~ Each step is focused ~ It is free

@claude-code|Claude Code
Agent in your terminal ~ cycle ~ Ask;Explore code;Edit;Run tests ~ It reads and changes real files, so review the diff. ~ Best way to let it check itself? ~ Give it tests ~ Give it silence
CLAUDE.md ~ hub ~ CLAUDE.md;build commands;conventions;warnings ~ Project notes loaded at the start of sessions. ~ Put what in CLAUDE.md? ~ Durable project rules ~ Secrets
Plan first ~ flow ~ explore;plan;approve;implement ~ Agree on the approach before big edits. ~ Plan mode is for? ~ Reviewing before changes ~ Deploying
Extend it ~ grid ~ skills;hooks;MCP servers;subagents ~ Package routines, enforce rules, connect tools, delegate. ~ What runs automatically on events? ~ Hooks ~ Skills only

@codex|Codex
Delegate a task ~ flow ~ describe;agent works in sandbox;runs checks;you review ~ OpenAI's coding agent works best with a clear definition of done. ~ Who owns the merge decision? ~ You ~ The agent
AGENTS.md ~ hub ~ AGENTS.md;setup;tests;style ~ A plain file that tells agents how your repo works. ~ AGENTS.md holds? ~ Instructions for agents ~ Binaries
Sandboxing ~ gate ~ Sandbox;+edit workspace;-open network;-touch home ~ Limit what an agent can reach. ~ Sandboxes reduce? ~ Blast radius ~ Code quality

@grok-build|Grok Build
Terminal coding agent ~ cycle ~ Prompt;Plan;Edit;Verify ~ xAI's agent follows the same loop as other coding agents. ~ Always review? ~ The diff ~ Nothing
Parallel attempts ~ tree ~ task;attempt A;attempt B;pick best ~ Running variants helps when the answer is easy to judge. ~ Parallelism needs? ~ A way to compare ~ No checks
Portable habits ~ grid ~ small tasks;clear goal;tests;review ~ These transfer across every agent tool. ~ Which transfers? ~ Verification habits ~ Button positions

@vibe-coding|Vibe Coding
Idea to prototype ~ flow ~ describe;generate;try it;refine ~ Great for throwaway exploration. ~ Best fit? ~ Prototypes ~ Payment systems unreviewed
Keep a safety net ~ cycle ~ Commit;Prompt;Test;Keep or revert ~ Small commits make bad turns cheap. ~ When output breaks things? ~ Revert to a commit ~ Keep piling prompts
Before real users ~ gate ~ Launch;+auth reviewed;-key in frontend;-no backups ~ A demo that works is not a product that is safe. ~ API keys in browser code are? ~ Public ~ Hidden

@ai-red-teaming|AI Red Teaming
Attack your own system ~ cycle ~ Threat model;Probe;Record;Mitigate ~ Authorized testing finds failures before others do. ~ Red teaming requires? ~ Permission and scope ~ Secrecy from owners
Prompt injection ~ flow ~ web page hides text;agent reads it;treats as order;data at risk ~ Untrusted content must be treated as data. ~ Indirect injection arrives via? ~ Content the model reads ~ The power cable
Layer defences ~ layers ~ input filtering;least privilege tools;output checks;human approval ~ No single filter is enough. ~ Strongest containment? ~ Limited permissions ~ A polite system prompt

@ai-product-builder|AI Product Builders
Problem before model ~ funnel ~ user pain;simplest fix;AI needed?;build ~ Sometimes a form beats a chatbot. ~ Start from? ~ A user problem ~ A model name
Design for wrong answers ~ flow ~ answer;show source;easy edit;feedback ~ Make errors cheap to notice and fix. ~ Trust grows with? ~ Verifiable output ~ Confident tone
Unit economics ~ bars ~ price per task:10;model cost:3;other cost:2 ~ Know cost per successful task. Figures are illustrative. ~ Track cost per? ~ Successful task ~ Logo

@openclaw|OpenClaw
Self-hosted assistant ~ hub ~ Gateway;chat apps;model;skills ~ An open-source agent you run yourself and reach through messaging. ~ Who hosts it? ~ You ~ Only a vendor
Skills add abilities ~ flow ~ install skill;agent reads instructions;runs tools ~ Third-party skills are code and instructions you are trusting. ~ Before installing a skill? ~ Read what it does ~ Nothing
Lock it down ~ gate ~ Gateway;+allow-listed sender;-stranger DM;-open port ~ An assistant with your access is a high-value target. ~ Expose it publicly without auth? ~ Never ~ Sure

@forward-deployed-engineer|Forward Deployed Engineer
Engineer next to the customer ~ cycle ~ Observe;Build;Ship;Learn ~ Solve the real workflow on site, then generalize. ~ An FDE mainly? ~ Builds with the customer ~ Only sells
Discovery ~ funnel ~ stated request;actual workflow;root problem ~ What people ask for is a clue, not the spec. ~ Best discovery? ~ Watch the work ~ Guess
Feed the product ~ flow ~ custom fix;pattern spotted;product feature ~ Repeated one-offs belong in the platform. ~ Three customers need it. Then? ~ Productize ~ Copy code thrice

@inference-engineering|Inference Engineering
Two phases ~ compare ~ Prefill,reads prompt,compute-bound;Decode,one token at a time,memory-bound ~ Each phase has a different bottleneck. ~ Decode is limited mostly by? ~ Memory bandwidth ~ Screen size
Continuous batching ~ queue ~ Requests;running batch;Tokens ~ New requests join as others finish, keeping the GPU busy. ~ Batching improves? ~ Throughput ~ Font rendering
Shrink and speed ~ grid ~ quantization;KV cache reuse;speculative decoding;distillation ~ Trade a little precision or work for much speed. ~ Quantization uses? ~ Fewer bits per weight ~ More layers

@machine-learning|Machine Learning
Learn from examples ~ flow ~ data;model guesses;measure loss;adjust weights ~ Training repeats this until error stops falling. ~ Loss measures? ~ How wrong the model is ~ Data size
Overfitting ~ compare ~ Overfit,memorizes,fails on new;Good fit,generalizes,holds up ~ Test on data the model never saw. ~ Great train, poor test means? ~ Overfitting ~ Perfection
Three styles ~ tree ~ Learning;supervised;unsupervised;reinforcement ~ Labels, structure, or rewards. ~ Clustering is? ~ Unsupervised ~ Supervised
Precision and recall ~ compare ~ Precision,flagged ones,how many right;Recall,real ones,how many found ~ Pick by which mistake costs more. ~ Missing disease is costly. Favour? ~ Recall ~ Precision

@ai-data-scientist|AI and Data Scientist
Question to decision ~ flow ~ question;data;analysis;decision ~ A model nobody acts on has no value. ~ Start with? ~ The question ~ The algorithm
Correlation is not cause ~ hub ~ Summer heat;ice cream sales;sunburn ~ A hidden factor can link two things. ~ To show cause, best? ~ Randomized experiment ~ A bigger chart
A/B test ~ tree ~ Users;A: control;B: change ~ Fix the metric and sample size before looking. ~ Peeking and stopping early causes? ~ False positives ~ More certainty

@data-engineer|Data Engineer
Pipeline ~ flow ~ sources;ingest;transform;warehouse;dashboards ~ Reliable data is a product. ~ ELT transforms? ~ After loading ~ Never
Batch vs stream ~ compare ~ Batch,scheduled,cheaper;Stream,continuous,low latency ~ Choose by how fresh the answer must be. ~ Fraud alerts need? ~ Streaming ~ Monthly batch
Idempotent jobs ~ cycle ~ Run;Fail;Rerun;Same result ~ Reruns must not duplicate rows. ~ A safe rerun? ~ Upserts by key ~ Blind appends
Medallion layers ~ layers ~ gold: business-ready;silver: cleaned;bronze: raw ~ Keep raw data so you can rebuild. ~ Raw data sits in? ~ Bronze ~ Gold
`);

Core.T('Data & Databases', `
@data-analyst|Data Analyst
Analysis steps ~ flow ~ ask;collect;clean;explore;tell the story ~ Cleaning usually takes the longest. ~ Before charting? ~ Clean the data ~ Pick colours
Mean vs median ~ bars ~ median salary:50;mean with one tycoon:400 ~ Outliers drag the mean. ~ With outliers, report? ~ Median ~ Mean only
Pick the chart ~ grid ~ line: trend;bar: compare;scatter: relationship;histogram: spread ~ The question picks the chart. ~ Change over time? ~ Line ~ Pie

@python-data-analysis|Python for Data Analysis
The stack ~ layers ~ plots: matplotlib;tables: pandas;arrays: NumPy;language: Python ~ Each builds on the one below. ~ pandas builds on? ~ NumPy ~ Django
Split, apply, combine ~ flow ~ table;groupby;aggregate;result ~ The pattern behind most summaries. ~ Which groups rows? ~ groupby ~ head
Vectorize ~ bars ~ Python loop seconds:50;vector operation seconds:1 ~ Whole-column operations run in compiled code. Timings are illustrative. ~ Faster? ~ Vectorized ops ~ for loops

@bi-analyst|BI Analyst
Star schema ~ hub ~ Sales facts;date;product;store;customer ~ Facts in the middle, descriptions around. ~ Amounts live in the? ~ Fact table ~ Dimension table
One definition ~ gate ~ Metric layer;+one revenue formula;-each team's own ~ Agreement matters more than dashboards. ~ Conflicting numbers usually mean? ~ Different definitions ~ Broken monitors
Dashboard with purpose ~ funnel ~ all data;key metrics;decision ~ Every tile should answer a question someone acts on. ~ Good dashboard has? ~ Few meaningful metrics ~ Every column

@power-bi|Power BI
Model first ~ flow ~ Power Query;data model;DAX measures;report ~ Clean, relate, calculate, then draw. ~ DAX is for? ~ Calculations ~ Networking
Measure vs column ~ compare ~ Measure,computed at query,follows filters;Column,computed at refresh,stored ~ Prefer measures for aggregates. ~ Which reacts to slicers? ~ Measure ~ Stored column
Filter flow ~ flow ~ Date table;relationship;Sales;visual ~ Filters travel from dimensions to facts. ~ Time intelligence needs? ~ A date table ~ A pie chart

@sql|SQL
Logical query order ~ flow ~ FROM;WHERE;GROUP BY;HAVING;SELECT;ORDER BY ~ SELECT is written first but evaluated late. ~ Filter groups with? ~ HAVING ~ WHERE
Joins ~ compare ~ INNER,matches only,drops the rest;LEFT,all left rows,NULL if unmatched ~ Choose what happens to rows without partners. ~ Keeps unmatched left rows? ~ LEFT JOIN ~ INNER JOIN
Indexes ~ tree ~ B-tree root;A to H;I to P;Q to Z ~ Jump to rows instead of scanning all. Writes pay a little. ~ Index cost? ~ Slower writes and space ~ Slower reads always
Transactions ~ gate ~ COMMIT;+debit and credit;-debit only ~ All or nothing. ~ The A in ACID? ~ Atomicity ~ Availability

@postgresql-dba|PostgreSQL
MVCC ~ timeline ~ row version 1;update writes version 2;old readers see v1;vacuum cleans ~ Readers do not block writers. ~ Vacuum removes? ~ Dead row versions ~ Live tables
Read the plan ~ flow ~ EXPLAIN ANALYZE;seq scan?;add index;compare ~ Measure the real plan, not your guess. ~ Which runs the query? ~ EXPLAIN ANALYZE ~ EXPLAIN
WAL ~ flow ~ change;write-ahead log;data files;replica replays ~ Log first gives crash recovery and replication. ~ What is written first? ~ WAL ~ Data page
!PostgreSQL 19 ~ grid ~ pg_plan_advice;WAIT FOR LSN;server-side SNI;read your writes ~ Released in 2026 with tools for plan stability and replica consistency. ~ WAIT FOR LSN helps with? ~ Reading your writes on standbys ~ CSS layout

@mongodb|MongoDB
Documents ~ tree ~ order;customer;items array;total ~ Related data can live together in one document. ~ Data read together should? ~ Be stored together ~ Be split always
Embed or reference ~ compare ~ Embed,one read,bounded lists;Reference,extra lookup,large or shared ~ Unbounded arrays are a trap. ~ Millions of comments? ~ Reference ~ Embed
Replica set ~ tree ~ Primary;secondary;secondary ~ A secondary takes over if the primary fails. ~ Writes go to? ~ Primary ~ Any node

@redis|Redis
Data in memory ~ grid ~ strings;hashes;lists;sorted sets ~ Rich structures, very low latency. ~ A leaderboard fits? ~ Sorted set ~ String
Expiry ~ timeline ~ SET with TTL;served from cache;TTL ends;refetch ~ Let stale entries remove themselves. ~ TTL means? ~ Time to live ~ Total table load
Stampede ~ gate ~ Lock;+one rebuilds;-thousand rebuild ~ Protect the database when a hot key expires. ~ Add what to TTLs? ~ Jitter ~ Zeroes

@elasticsearch|Elasticsearch
Inverted index ~ hub ~ "scroll";doc 1;doc 7;doc 9 ~ Map each term to the documents containing it. ~ Search is fast because terms? ~ Point to documents ~ Are scanned live
Analyzers ~ flow ~ "Running Shoes";lowercase;stem;run, shoe ~ Text is normalized at index and query time. ~ keyword fields are? ~ Matched exactly ~ Stemmed
Shards ~ tree ~ Index;shard 0;shard 1;replicas ~ Split for scale, copy for safety. ~ Replicas give? ~ Redundancy ~ Smaller docs
`);
