Core.T('Computer Science', `
@computer-science|Computer Science
Memory hierarchy ~ layers ~ registers;cache;RAM;SSD ~ Faster is smaller and pricier. ~ Fastest? ~ Registers ~ SSD
Process vs thread ~ compare ~ Process,own memory,isolated;Thread,shared memory,lightweight ~ Sharing is fast and risky. ~ Threads share? ~ Address space ~ Nothing
TCP handshake ~ flow ~ SYN;SYN-ACK;ACK;data ~ Agree to talk before talking. ~ TCP guarantees? ~ Ordered delivery ~ Zero latency

@datastructures-and-algorithms|Data Structures & Algorithms
Big-O growth ~ bars ~ O(log n):10;O(n):100;O(n log n):660;O(n squared):10000 ~ Steps for n = 100 or so, with constants ignored. Shape matters. ~ Best for large n? ~ O(log n) ~ O(n squared)
Stack ~ stack ~ main();parse();readToken() ~ Last in, first out, like your call stack. ~ A stack is? ~ LIFO ~ FIFO
Queue ~ queue ~ Enqueue;FIFO;Dequeue ~ First in, first out. ~ BFS uses a? ~ Queue ~ Stack
Binary search ~ funnel ~ 1024 items;512;256;128 ~ Halve a sorted range each step. ~ Requires? ~ Sorted data ~ Unique colours
Hash map ~ flow ~ key;hash function;bucket;value ~ Near-constant lookup on average. ~ Collisions are? ~ Expected and handled ~ Impossible

@leetcode|LeetCode
Pattern, not memorizing ~ grid ~ two pointers;sliding window;BFS and DFS;dynamic programming ~ Most problems are a known shape in costume. ~ Longest substring problem? ~ Sliding window ~ Heap sort
Sliding window ~ flow ~ grow right edge;rule broken;shrink left;record best ~ Each element enters and leaves once. ~ Time cost? ~ O(n) ~ O(n cubed)
Solve loop ~ cycle ~ Restate;Examples;Brute force;Optimize;Test ~ Talk through trade-offs as you go. ~ Start with? ~ Understanding and examples ~ Code immediately

@system-design|System Design
Start with numbers ~ flow ~ users;requests per second;storage;bandwidth ~ Estimates rule designs in or out. ~ First ask about? ~ Requirements ~ Database brand
Classic web scale ~ flow ~ CDN;load balancer;app servers;cache;database ~ Add each part only for a reason. ~ CDN serves? ~ Static content nearby ~ Transactions
CAP in a partition ~ compare ~ Consistency,reject some requests,no stale data;Availability,always answer,maybe stale ~ When the network splits, choose. ~ CAP trade-off applies during? ~ A partition ~ Lunch
Sharding ~ tree ~ Router;users A to H;users I to P;users Q to Z ~ Split data by key; watch for hot spots. ~ Bad shard key causes? ~ Hot shards ~ Faster joins

@software-design-architecture|Design Architecture
SOLID in one line each ~ grid ~ single reason to change;open to extension;substitutable;depend on abstractions ~ Guides, not laws. ~ A class doing five jobs breaks? ~ Single responsibility ~ Substitution
Dependencies point inward ~ layers ~ UI and database;adapters;use cases;domain rules ~ Business rules should not know your framework. ~ The core depends on? ~ Nothing outer ~ The UI
Coupling and cohesion ~ compare ~ Aim high,cohesion,clear boundaries;Aim low,coupling,shared internals ~ Change should stay local. ~ Good design has? ~ Low coupling ~ High coupling

@software-architect|Software Architect
Monolith or services ~ compare ~ Monolith,one deploy,simple;Microservices,independent,operational cost ~ Start modular; split when teams need it. ~ Microservices add? ~ Network failure modes ~ Free simplicity
Record decisions ~ flow ~ context;options;decision;consequences ~ A short ADR saves future arguments. ~ An ADR captures? ~ Why ~ Only code
Trade-off triangle ~ hub ~ Design;cost;speed;reliability ~ Every architecture choice spends something. ~ Best architecture is? ~ Fit for constraints ~ The newest

@blockchain|Blockchain
Chained blocks ~ flow ~ block 1 hash;block 2 holds it;block 3 holds that ~ Editing history breaks every later link. ~ Changing an old block? ~ Changes its hash ~ Goes unnoticed
Consensus ~ compare ~ Proof of work,compute,energy heavy;Proof of stake,collateral,slashing ~ Agreement without a central referee. ~ PoS validators risk? ~ Their stake ~ Their keyboard
Smart contracts ~ gate ~ Contract;+rules met;-rules unmet ~ Code on chain is hard to change, so bugs are costly. ~ Deployed contracts are? ~ Hard to patch ~ Easily edited

@cyber-security|Cyber Security
CIA triad ~ hub ~ Security;confidentiality;integrity;availability ~ Every control protects at least one. ~ Ransomware mostly hits? ~ Availability ~ Fonts
Defence in depth ~ layers ~ policy;network;host;application;data ~ Assume any one layer fails. ~ One firewall is? ~ Not enough ~ Complete
!OWASP Top 10:2025 ~ bars ~ 1 Broken access control:10;2 Security misconfiguration:9;3 Supply chain failures:8 ~ The current web risk list; SSRF now sits under access control. Bar length shows rank only. ~ Ranked first? ~ Broken access control ~ Injection
!Post-quantum migration ~ timeline ~ inventory crypto;adopt ML-KEM;2030: NIST-guided federal targets;2035: old algorithms out ~ Data harvested today could be decrypted later, so migrate early. ~ ML-KEM is for? ~ Key establishment ~ Image compression
Incident response ~ cycle ~ Prepare;Detect;Contain;Recover;Learn ~ Practise before you need it. ~ After detecting? ~ Contain ~ Ignore

@api-security-best-practices|API Security
Authn then authz ~ flow ~ who are you;may you do this;on this object;allow ~ Check ownership on every object. ~ Changing an id shows others' data. Flaw? ~ Broken object authorization ~ Slow DNS
Token hygiene ~ timeline ~ issue;short lifetime;refresh;revoke ~ Small windows limit damage. ~ Tokens in URLs are? ~ Leaky ~ Safest
Validate and limit ~ gate ~ Gateway;+valid schema;-huge payload;-10000 per second ~ Reject early and throttle. ~ Trust client input? ~ No ~ Yes

@network-engineer|Network Engineer
OSI in practice ~ layers ~ application: HTTP;transport: TCP, UDP;network: IP;link: Ethernet ~ Troubleshoot one layer at a time. ~ Routers work mainly at? ~ Network layer ~ Application layer
DNS resolution ~ flow ~ resolver;root;top-level domain;authoritative ~ Names become addresses, then get cached. ~ TTL controls? ~ Cache duration ~ Cable length
Subnetting ~ bars ~ /24 addresses:256;/25 addresses:128;/26 addresses:64 ~ Each extra prefix bit halves the block. ~ /26 has how many addresses? ~ 64 ~ 512
Routing ~ hub ~ Router;LAN;ISP;default route ~ The most specific matching prefix wins. ~ No match goes to? ~ Default route ~ Nowhere always
`);

Core.T('Mobile, Games & Design', `
@android|Android
Activity lifecycle ~ cycle ~ Create;Resume;Pause;Stop ~ The system can reclaim your screen, so save state. ~ Rotation may? ~ Recreate the activity ~ Uninstall the app
Compose ~ flow ~ state;composable;recomposition;screen ~ Declarative UI in Kotlin. ~ State survives recomposition with? ~ remember ~ println
Keep main thread free ~ compare ~ Main,draws UI,handles taps;Background,network,disk ~ Blocking the main thread freezes the app. ~ Network calls belong? ~ Off the main thread ~ On it
!Android 17 ~ timeline ~ June 2026: Android 17 final;Canary replaces previews;retarget;test on large screens ~ Developer previews gave way to a continuous Canary channel. ~ Early builds now come via? ~ Canary ~ Floppy disks

@ios|iOS
App lifecycle ~ cycle ~ Launch;Active;Inactive;Background ~ Save work before you are suspended. ~ In the background an app may be? ~ Suspended ~ Given unlimited CPU
Unidirectional data ~ flow ~ model;view;user action;model update ~ One source of truth avoids mismatched screens. ~ Keep sources of truth? ~ One per fact ~ Many copies
Permissions ~ gate ~ System;+user allows camera;-no purpose string ~ Ask in context and explain why. ~ Ask for permissions? ~ When needed ~ All at launch

@flutter|Flutter
Everything is a widget ~ tree ~ MaterialApp;Scaffold;Column;Text ~ Compose small widgets into screens. ~ UI is built from? ~ Widgets ~ XML only
Own renderer ~ flow ~ Dart widgets;element tree;render objects;GPU ~ Flutter draws its own pixels for consistency. ~ Flutter language? ~ Dart ~ Swift
setState ~ cycle ~ State;setState;build;Frame ~ Tell Flutter what changed and it rebuilds. ~ Changing a field without setState? ~ No rebuild ~ Instant rebuild

@game-developer|Game Developer
The game loop ~ cycle ~ Input;Update;Render;Present ~ About 16 ms per frame at 60 fps. ~ Use delta time to? ~ Stay frame-rate independent ~ Save disk
Render pipeline ~ flow ~ vertices;vertex shader;rasterize;pixel shader ~ Geometry becomes pixels. ~ Pixel colour comes from? ~ Fragment shader ~ Audio engine
Components ~ hub ~ Entity;physics;sprite;AI ~ Compose behaviour instead of deep inheritance. ~ ECS favours? ~ Composition ~ Deep class trees

@server-side-game-developer|Server Side Game Developer
Authoritative server ~ gate ~ Server;+move 1 step;-teleport;-infinite ammo ~ Clients send intent; the server decides. ~ Trust client position? ~ No ~ Yes
Hide the lag ~ flow ~ predict locally;server confirms;reconcile;interpolate others ~ Players feel instant control despite latency. ~ Client prediction hides? ~ Latency ~ Bugs
Matchmaking ~ funnel ~ all players;region;skill;match ~ Balance fairness against waiting time. ~ Widening criteria reduces? ~ Wait time ~ Server count

@ux-design|UX Design
Design process ~ cycle ~ Research;Define;Prototype;Test ~ Test cheap sketches before expensive builds. ~ Usability test early to? ~ Catch problems cheaply ~ Delay launch
Fitts's law ~ bars ~ tiny far target:100;big near target:30 ~ Bigger, closer targets are faster to hit. Times are illustrative. ~ Primary mobile actions go? ~ Within thumb reach ~ Top corner
Stopping cues ~ compare ~ Endless,no edge,time slips;Finite,clear end,you choose ~ Ethical design gives people a place to stop. This app uses one. ~ A stopping cue helps users? ~ Decide to continue or not ~ Scroll forever
Accessibility ~ grid ~ contrast;keyboard;labels;reduced motion ~ Design for the range of real people. ~ Colour alone to show errors? ~ Avoid it ~ Ideal

@product-design|Product Design
Problem to solution ~ funnel ~ many insights;one problem;many ideas;one solution ~ Diverge, then converge. ~ Before ideas, define? ~ The problem ~ The palette
Visual hierarchy ~ layers ~ one headline;key action;supporting text;fine print ~ Size and contrast say what matters first. ~ Screens should have? ~ One primary action ~ Ten equal buttons
Jobs to be done ~ flow ~ situation;motivation;outcome ~ People hire products to make progress. ~ Focus on? ~ The user's goal ~ Feature count
`);

Core.T('Roles & Management', `
@product-manager|Product Manager
Build the right thing ~ cycle ~ Discover;Prioritize;Deliver;Measure ~ Outcomes beat output. ~ Success is? ~ A changed user outcome ~ Features shipped
Prioritize with RICE ~ bars ~ reach x impact x confidence high:80;big effort idea:25 ~ Divide value by effort. Scores are illustrative. ~ More effort makes the score? ~ Lower ~ Higher
North star ~ tree ~ Weekly learners;activation;retention;recall ~ One value metric with input metrics under it. ~ A vanity metric? ~ Raw page views ~ Retention

@engineering-manager|Engineering Manager
Multiplier ~ hub ~ Manager;people;process;delivery ~ Your output is your team's output. ~ Success measured by? ~ Team outcomes ~ Own commits
One-on-ones ~ cycle ~ Listen;Unblock;Grow;Follow up ~ Their meeting, not a status report. ~ Who sets the agenda? ~ Mostly the report ~ Finance
Feedback ~ flow ~ situation;behaviour;impact;next step ~ Timely and specific beats annual and vague. ~ Good feedback targets? ~ Behaviour ~ Personality

@devrel|Developer Relations
Two-way bridge ~ flow ~ developers;DevRel;product team;improvements ~ Advocacy carries feedback back, not just news out. ~ DevRel also? ~ Brings feedback in ~ Only posts ads
Developer journey ~ funnel ~ discover;try;build;recommend ~ Shorten time to first success. ~ Key early metric? ~ Time to first working call ~ Swag given
Teach by building ~ cycle ~ Sample;Docs;Talk;Questions ~ Real questions show what to write next. ~ Broken samples cause? ~ Lost trust ~ More adoption

@technical-writer|Technical Writer
Four doc types ~ grid ~ tutorial: learn;how-to: do;reference: look up;explanation: understand ~ Do not mix them on one page. ~ Step-by-step for a goal? ~ How-to ~ Reference
Reader first ~ funnel ~ who reads;what they need;cut the rest ~ Lead with the answer. ~ First sentence should? ~ Give the key point ~ Give history
Docs as code ~ flow ~ write;review PR;build;publish ~ Version docs beside the product. ~ Docs stay fresh when? ~ Changed with the code ~ Never touched

@qa|QA
Test pyramid ~ layers ~ few end-to-end;some integration;many unit ~ Fast tests at the base, slow ones on top. ~ Most tests should be? ~ Unit ~ End-to-end
Test the edges ~ gate ~ Age 18 to 65;+18;+65;-17;-66 ~ Bugs cluster at boundaries. ~ Boundary testing checks? ~ Values at limits ~ Only the middle
Flaky tests ~ cycle ~ Pass;Fail;Rerun;Doubt ~ Flakiness destroys trust; fix the cause. ~ A flaky test should be? ~ Fixed ~ Retried forever

@seo|SEO
How search works ~ flow ~ crawl;index;rank;show ~ A page must be found before it can rank. ~ noindex stops? ~ Indexing ~ Hosting
Intent first ~ grid ~ learn;compare;buy;navigate ~ Match what the searcher is trying to do. ~ Keyword stuffing? ~ Hurts ~ Helps
!Answer engines ~ compare ~ Classic,ten links,click through;AI answers,summary,cite sources ~ Clear, original, citable content matters as search summarizes more. ~ To be cited, publish? ~ Clear original facts ~ Copied text
`);
