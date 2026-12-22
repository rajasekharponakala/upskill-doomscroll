Core.T('Web development', `
@frontend-beginner|Frontend Beginner
Three layers of a page ~ layers ~ JavaScript: behaviour;CSS: look;HTML: structure ~ HTML says what things are, CSS how they look, JavaScript what they do. ~ Which layer gives a page its structure? ~ HTML ~ CSS
From URL to pixels ~ flow ~ DNS lookup;HTTP request;HTML arrives;Browser renders ~ Every page load is a round trip followed by drawing. ~ What happens first? ~ DNS lookup ~ Rendering
Edit, save, see ~ cycle ~ Edit;Save;Reload;Inspect ~ A tight feedback loop teaches faster than reading. ~ Where do you inspect a live page? ~ Browser DevTools ~ The DNS server

@frontend|Frontend
State drives the UI ~ cycle ~ State;Render;User event;Update ~ Change the data and let the framework redraw. Do not hand-patch the screen. ~ In declarative UI, what do you change? ~ State ~ Pixels
Critical rendering path ~ flow ~ DOM + CSSOM;Layout;Paint;Composite ~ Blocking CSS and scripts delay the first paint. ~ What comes after layout? ~ Paint ~ DNS
Core Web Vitals ~ grid ~ LCP: loading;INP: responsiveness;CLS: visual stability ~ Three user-felt numbers matter more than one synthetic score. ~ Which vital measures layout shifting? ~ CLS ~ LCP
Where rendering happens ~ compare ~ Server,fast first paint,less JS;Client,rich interaction,more JS ~ Modern apps mix both, component by component. ~ What usually ships less JavaScript? ~ Server rendering ~ Client rendering

@full-stack|Full Stack
One request, all tiers ~ flow ~ Browser;API;Service logic;Database ~ A full-stack developer can trace a click to a row and back. ~ Which tier should hold secrets? ~ The server ~ The browser
Validate twice ~ gate ~ Server;+valid form;-forged request;-missing field ~ Client checks help users. Server checks protect data. ~ Which validation is required for security? ~ Server-side ~ Client-side
Ship loop ~ cycle ~ Build;Test;Deploy;Observe ~ Owning a feature includes watching it in production. ~ What follows deploy? ~ Observe ~ Forget

@html|HTML
The document tree ~ tree ~ html;head;body ~ The browser parses markup into a tree called the DOM. ~ What is the DOM? ~ A tree of page objects ~ A database
Semantic elements ~ layers ~ header;nav;main;footer ~ Meaningful tags give screen readers and search engines a map. ~ Best element for primary navigation? ~ nav ~ div
Forms that work ~ flow ~ label;input;validation;submit ~ A connected label enlarges the tap target and names the field. ~ What names an input for assistive tech? ~ label ~ span

@css|CSS
The box model ~ layers ~ margin;border;padding;content ~ Every element is a box of four nested areas. ~ What sits between content and border? ~ Padding ~ Margin
Cascade and specificity ~ bars ~ element:1;class:10;id:100 ~ When rules clash, the more specific selector wins. ~ Which beats a class selector? ~ An id selector ~ An element selector
Flex vs Grid ~ compare ~ Flexbox,one axis,content sizing;Grid,two axes,layout sizing ~ Use flex for rows of things, grid for page regions. ~ Which is two-dimensional? ~ Grid ~ Flexbox
!Modern CSS does more ~ grid ~ Container queries;:has() selector;Nesting;Cascade layers ~ Much of what needed a preprocessor or script is now native. ~ Which styles by parent size? ~ Container queries ~ Media queries

@javascript|JavaScript
The event loop ~ cycle ~ Call stack;Microtasks;Render;Task queue ~ One thread; promises run before the next timer task. ~ Which runs first? ~ A resolved promise callback ~ A setTimeout of 0
Closures ~ layers ~ inner function;keeps access to;outer variables ~ A function remembers the scope where it was created. ~ What does a closure retain? ~ Outer variables ~ The whole DOM
Async and await ~ flow ~ call fetch;await pauses function;thread stays free;resume with result ~ await reads like sync code without blocking. ~ Does await block the thread? ~ No ~ Yes
References vs values ~ compare ~ Primitives,copied by value,immutable;Objects,shared by reference,mutable ~ Two variables can point at the same object. ~ Copying an object variable copies what? ~ The reference ~ Every property

@typescript|TypeScript
Types vanish at runtime ~ flow ~ .ts source;type check;erase types;.js runs ~ Types catch mistakes before running, not while running. ~ Do types validate API data at runtime? ~ No ~ Yes
Narrowing ~ funnel ~ string or number or null;not null;typeof string ~ Each check shrinks the possible types in that branch. ~ What does a typeof check do? ~ Narrows the type ~ Converts the value
Generics ~ tree ~ Box<T>;Box<string>;Box<User> ~ Write once, keep the exact type for every caller. ~ What is T in Box<T>? ~ A type parameter ~ A runtime variable
!TypeScript 7 is native ~ bars ~ TS 6 build time:10;TS 7 build time:1 ~ The compiler was ported to Go and released in July 2026, with full builds reported about 10x faster. ~ TypeScript 7's compiler is written in? ~ Go ~ TypeScript

@nodejs|Node.js
Non-blocking I/O ~ queue ~ Requests;event loop;Callbacks ~ One thread juggles thousands of waits by not waiting. ~ What hurts Node most? ~ CPU-heavy work on the main thread ~ Many idle sockets
Streams ~ flow ~ read chunk;transform;write chunk ~ Process data piece by piece so memory stays flat. ~ Why stream a large file? ~ Constant memory use ~ Better colours
Middleware chain ~ flow ~ log;authenticate;handler;error handler ~ Each step handles the request or passes it on. ~ What must a passing middleware call? ~ next() ~ exit()
!Node 26 and yearly releases ~ timeline ~ Oct 2026: 26 becomes LTS;Apr 2027: Node 22 ends;Apr 2027: Node 27 ships;Oct 2027: 27 LTS ~ From Node 27 there is one major a year and every one becomes LTS. ~ After Node 26, majors arrive how often? ~ Yearly ~ Every month

@react|React
UI is a function of state ~ flow ~ state changes;component re-runs;diff;DOM patch ~ Describe what should show; React applies the difference. ~ What triggers a re-render? ~ A state update ~ Editing a local variable
Data down, events up ~ tree ~ Parent state;Child A: props;Child B: onChange ~ Lift shared state to the closest common parent. ~ How does a child change parent state? ~ Calls a callback prop ~ Mutates props
Effects sync outward ~ cycle ~ Render;Run effect;Deps change;Clean up ~ Effects connect to things outside React, and must clean up. ~ Computing a value from props needs an effect? ~ No ~ Yes
!Compiler memoizes for you ~ compare ~ Before,useMemo by hand,useCallback by hand;React Compiler,automatic,less boilerplate ~ The React Compiler inserts memoization at build time. ~ What does the React Compiler reduce? ~ Manual memoization ~ Need for state

@vue|Vue
Reactivity ~ flow ~ ref changes;dependencies notified;view updates ~ Vue tracks what each render reads, so it updates only what depends on it. ~ In script, a ref's value is read via? ~ .value ~ .get()
Single file component ~ layers ~ template;script setup;scoped style ~ Markup, logic and style live together. ~ What does scoped style do? ~ Limits CSS to the component ~ Makes CSS global
Computed values ~ flow ~ inputs;computed cache;reused until inputs change ~ Derived data is cached, unlike a method call. ~ When does computed recalculate? ~ When dependencies change ~ Every render

@angular|Angular
Components and DI ~ hub ~ Injector;Component;Service;Router ~ Ask for a dependency; the injector builds and shares it. ~ Who creates injected services? ~ The injector ~ Each template
Signals ~ flow ~ signal set;computed updates;only affected views refresh ~ Signals give fine-grained change tracking. ~ How do you read a signal? ~ Call it like a function ~ Await it
Route guards ~ gate ~ Guard;+signed in;-anonymous;+admin ~ Guards decide navigation, but the API must still enforce access. ~ Are guards enough for security? ~ No ~ Yes

@nextjs|Next.js
Folders become routes ~ tree ~ app/;page.tsx;layout.tsx;blog/[slug] ~ The file system defines URLs and shared layouts. ~ What wraps pages with shared UI? ~ layout ~ slug
Server components ~ compare ~ Server,reads database,ships no JS;Client,use client,handles clicks ~ Components run on the server unless you opt into the client. ~ Which can use useState? ~ Client component ~ Server component
Caching layers ~ funnel ~ request;cached page;cached data;origin ~ Know what is cached, or you will debug stale screens. ~ Stale data usually points to? ~ Caching ~ CSS

@react-native|React Native
JavaScript, native widgets ~ flow ~ React components;JS engine;native views ~ You render real platform controls, not a web page. ~ What does View become? ~ A native view ~ A div
Two threads ~ compare ~ JS thread,logic,state;UI thread,drawing,gestures ~ Keep heavy work off the path that must hit 60 fps. ~ Jank often comes from? ~ A busy thread ~ Too few files
Long lists ~ funnel ~ 10000 items;rendered window;visible rows ~ Virtualized lists only mount what is near the screen. ~ Best for long lists? ~ FlatList ~ ScrollView with map

@wordpress|WordPress
Request to page ~ flow ~ request;WordPress core;query database;theme template ~ Core finds content, the theme decides its look. ~ What controls appearance? ~ The theme ~ The database
Hooks ~ hub ~ WordPress;action;filter;plugin ~ Extend without editing core: actions do, filters change. ~ Which hook modifies a value? ~ Filter ~ Action
Stay patched ~ gate ~ Updates;+updated plugin;-abandoned plugin;-weak password ~ Most compromises come through plugins and credentials. ~ Should you edit core files? ~ No ~ Yes

@design-system|Design System
Tokens first ~ flow ~ color.blue.500;color.action;button background ~ Name raw values, then give them meaning, then use them. ~ What should components reference? ~ Semantic tokens ~ Hex codes
Atomic build-up ~ layers ~ pages;patterns;components;tokens ~ Big screens are composed from small tested parts. ~ What is the foundation? ~ Tokens ~ Pages
Contribution loop ~ cycle ~ Need;Propose;Review;Release;Adopt ~ A system is a product with users and versions. ~ A system without adoption is? ~ Just a library on a shelf ~ Complete

@backend-beginner|Backend Beginner
What a server does ~ flow ~ listen;receive request;do work;send response ~ A server is a program that waits and answers. ~ What identifies a service on a machine? ~ Port ~ Font
Status codes ~ grid ~ 2xx success;3xx redirect;4xx your mistake;5xx server mistake ~ The first digit tells you who should act. ~ A 404 is which family? ~ Client error ~ Server error
Persist it ~ compare ~ Memory,fast,lost on restart;Database,durable,queryable ~ Anything that must survive a restart goes to storage. ~ Variables survive a restart? ~ No ~ Yes

@backend|Backend
Caching cuts load ~ flow ~ request;cache hit?;database;fill cache ~ Serve repeats from memory, and decide how entries expire. ~ Hardest part of caching? ~ Invalidation ~ Naming files
Queues decouple ~ queue ~ API;job queue;Worker ~ Answer fast now, finish slow work later. ~ What suits a queue? ~ Sending emails ~ Reading the request body
Idempotency ~ gate ~ Payment API;+new key;-repeated key;+another new key ~ A key makes retries safe: the same request acts once. ~ Why idempotency keys? ~ Safe retries ~ Faster CSS
Scale out ~ tree ~ Load balancer;App 1;App 2;App 3 ~ Stateless servers can be added and removed freely. ~ Where should sessions live to scale? ~ A shared store ~ One server's memory

@spring-boot|Spring Boot
Inversion of control ~ hub ~ Container;Controller;Service;Repository ~ Spring creates beans and wires them together. ~ What is a bean? ~ A container-managed object ~ A database row
Auto-configuration ~ flow ~ starter on classpath;conditions checked;sensible beans created ~ Add a starter and defaults appear; override when needed. ~ What adds web support? ~ A starter dependency ~ A bigger disk
Layered request ~ flow ~ Controller;Service;Repository;Database ~ Each layer has one job, which makes testing easy. ~ Where does business logic go? ~ Service ~ Controller

@aspnet-core|ASP.NET Core
Middleware pipeline ~ flow ~ HTTPS;authentication;authorization;endpoint ~ Order matters: identify the caller before judging access. ~ Which runs first? ~ Authentication ~ Authorization
Service lifetimes ~ bars ~ transient:1;scoped:3;singleton:9 ~ Per use, per request, or once for the app. ~ A DbContext is usually? ~ Scoped ~ Singleton
Minimal APIs ~ code ~ var app = builder.Build();app.MapGet("/hi", () => "hello");app.Run() ~ Small endpoints need very little ceremony. ~ MapGet handles which method? ~ GET ~ POST

@django|Django
Model, view, template ~ flow ~ URL;view;model;template ~ URLs pick a view, which reads models and renders. ~ What defines database tables? ~ Models ~ Templates
Migrations ~ timeline ~ edit model;makemigrations;review;migrate ~ Schema changes are versioned files you can review. ~ Which applies changes? ~ migrate ~ makemigrations
The N+1 trap ~ compare ~ N+1,one list query,plus one per row;Eager,select_related,prefetch_related ~ Loop over relations and queries multiply. ~ Fix for N+1? ~ Eager loading ~ More loops

@laravel|Laravel
Route to response ~ flow ~ route;middleware;controller;Eloquent;view ~ A predictable pipeline handles each request. ~ What is Eloquent? ~ The ORM ~ The template engine
Queues and jobs ~ queue ~ Controller;queue;Worker ~ Push slow tasks to workers. ~ What processes jobs? ~ A queue worker ~ The browser
Mass assignment ~ gate ~ Model;+name;+email;-is_admin ~ Allow-list fillable fields so requests cannot set privileges. ~ What protects is_admin? ~ fillable rules ~ A longer route

@ruby|Ruby
Everything is an object ~ tree ~ Object;Integer;String;NilClass ~ Even numbers and nil answer to methods. ~ Is nil an object? ~ Yes ~ No
Blocks ~ flow ~ method yields;block runs;value returns ~ Pass a chunk of code into a method. ~ What calls a block? ~ yield ~ goto
Duck typing ~ gate ~ each;+Array;+Hash;-Integer ~ What an object can do matters more than its class. ~ Duck typing checks? ~ Behaviour ~ Ancestry

@ruby-on-rails|Ruby on Rails
Convention over configuration ~ flow ~ User model;users table;UsersController;views/users ~ Follow naming rules and the wiring is free. ~ A Post model maps to? ~ posts table ~ post_data table
REST resources ~ grid ~ index;show;create;destroy ~ One line of routes yields the standard actions. ~ Which lists records? ~ index ~ destroy
Callbacks with care ~ flow ~ validate;before_save;save;after_commit ~ Hidden side effects surprise; keep callbacks small. ~ Send email in which hook? ~ after_commit ~ before_save

@graphql|GraphQL
Ask for exactly this ~ compare ~ REST,fixed shapes,several endpoints;GraphQL,client picks fields,one endpoint ~ The query shape matches the response shape. ~ Who chooses fields? ~ The client ~ The server only
Resolvers ~ tree ~ query user;name;posts;posts.title ~ Each field is filled by a function. ~ Batching resolvers solves? ~ N+1 queries ~ CORS
Limit the cost ~ gate ~ Server;+shallow query;-depth 40 query;+paged list ~ Flexible queries need depth and complexity limits. ~ Why limit depth? ~ Prevent expensive abuse ~ Prettier output

@api-design|API Design
Resources and verbs ~ grid ~ GET read;POST create;PUT replace;DELETE remove ~ Nouns in URLs, actions in methods. ~ Best URL for one order? ~ /orders/42 ~ /getOrder?id=42
Cursor pagination ~ flow ~ request limit 20;return cursor;send cursor;next 20 ~ Cursors stay stable while data changes; offsets drift. ~ Better for a live feed? ~ Cursor ~ Offset
Version without breaking ~ compare ~ Safe,add fields,add endpoints;Breaking,rename fields,change types ~ Additive change keeps old clients alive. ~ Which is breaking? ~ Renaming a field ~ Adding a field
Rate limits ~ funnel ~ burst of calls;token bucket;allowed rate ~ Protect the service and say when to retry with 429. ~ Status for too many requests? ~ 429 ~ 201

@frontend-performance-best-practices|Frontend Performance
Ship less ~ bars ~ all in one bundle:90;route split:35;deferred extras:20 ~ The fastest code is code never downloaded. ~ Split bundles by? ~ Route ~ Alphabet
Images dominate ~ flow ~ right size;modern format;lazy below fold ~ Set dimensions to avoid layout shift. ~ Lazy-load the hero image? ~ No ~ Yes
Yield to the user ~ compare ~ Long task,input waits,INP worsens;Chunked,input handled,feels instant ~ Break work over 50 ms into pieces. ~ Long tasks hurt? ~ Responsiveness ~ SEO text

@backend-performance-best-practices|Backend Performance
Measure first ~ cycle ~ Measure;Find bottleneck;Fix;Verify ~ Profile before optimizing. ~ First step? ~ Measure ~ Rewrite
Tail latency ~ bars ~ p50 ms:40;p95 ms:180;p99 ms:900 ~ Averages hide the users who wait longest. ~ What does p99 describe? ~ The slowest 1% boundary ~ The average
Pool connections ~ hub ~ Pool;request A;request B;database ~ Reusing connections avoids repeated setup cost. ~ Why pool? ~ Setup is expensive ~ To encrypt data

@code-review|Code Review
Review loop ~ cycle ~ Open PR;Automated checks;Human review;Fix;Merge ~ Let machines handle style so people judge design. ~ What should a linter own? ~ Formatting ~ Architecture
Small wins ~ bars ~ defects found in 100 lines:9;defects found in 1000 lines:3 ~ Illustration: attention thins out as a diff grows. ~ Easier to review well? ~ A small PR ~ A huge PR
Kind and specific ~ compare ~ Weak,this is bad,fix it;Strong,state the risk,suggest a change ~ Review the code, not the author. ~ Good comment includes? ~ Why it matters ~ Who is to blame

@code-review-best-practices|Code Review Best Practices
What to look for ~ funnel ~ correct?;secure?;readable?;style ~ Spend attention in order of risk. ~ Check first? ~ Correctness ~ Spacing
Review AI code too ~ gate ~ Review;+tested change;-unread output;-invented package ~ Generated code needs the same scrutiny, including its dependencies. ~ Merge code nobody understands? ~ No ~ Yes
Fast turnaround ~ timeline ~ PR opened;first reply within a day;merge small ~ Waiting reviews cost more than reviewing. ~ Stale PRs cause? ~ Merge conflicts ~ Faster delivery
`);
