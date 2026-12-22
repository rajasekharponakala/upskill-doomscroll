// One line per card, in card order; captions are separated by "|" and match the diagram's steps.
(function (S) {
S('frontend-beginner', `
JavaScript sits on top: it reacts to clicks and changes the page.|CSS decides colour, spacing and layout of what HTML describes.|HTML is the base: headings, buttons and text with meaning.
The browser asks DNS: which IP address belongs to this name?|It sends an HTTP request to that address.|The server answers with HTML, which names more files to fetch.|The browser builds the page and paints pixels.
Change one small thing in your editor.|Save the file so the change exists on disk.|Reload, or let hot reload swap it in for you.|Inspect the result in DevTools, then go round again.
`);
S('frontend', `
State is the data the screen depends on, like a cart count.|Render turns that state into what you see.|The user taps a button and fires an event.|The handler updates state, and the loop renders again.
HTML becomes the DOM tree and CSS becomes the CSSOM tree.|Layout computes the size and position of every box.|Paint fills in pixels: text, colours, shadows.|Composite stacks the painted layers into the final frame.
LCP: how long until the biggest content element is visible.|INP: how quickly the page responds after you interact.|CLS: how much things jump around while loading.
On the server, HTML arrives ready to read and less JavaScript is shipped.|On the client, JavaScript draws the page and handles rich interaction.
`);
S('full-stack', `
The browser sends a request when you click Save.|The API checks who you are and what you sent.|Service logic applies the business rules.|The database stores the row, and the answer travels back.
The server is the gate that every request must pass.|A valid form passes through and is saved.|A forged request skips your UI, but the server still rejects it.|A missing field is refused with a clear error.
Build a small slice of the feature.|Test it automatically before anyone else sees it.|Deploy it to real users.|Observe logs and metrics, which decide the next change.
`);
S('html', `
The html element is the root of the tree.|head holds metadata: title, styles, viewport.|body holds everything the user sees.
header introduces the page or section.|nav holds the main links, so assistive tech can jump to it.|main is the unique content, used once per page.|footer closes with credits and secondary links.
A label names the field and widens the tap target.|The input collects the value with the right keyboard type.|Validation explains what is wrong before sending.|Submit sends the data, which the server checks again.
`);
S('css', `
Margin is the space outside, separating neighbours.|Border draws the edge of the box.|Padding is breathing room inside the edge.|Content is the text or image at the centre.
An element selector like p scores lowest.|A class selector beats any number of element selectors.|An id selector beats classes, which is why ids get hard to override.
Flexbox lines items up along one axis and lets content set sizes.|Grid places items in rows and columns that you define first.
Container queries let a card adapt to the space it sits in.|:has() styles a parent based on what it contains.|Nesting keeps related rules together without a preprocessor.|Cascade layers make override order explicit.
`);
S('javascript', `
The call stack runs your synchronous code to completion.|Then every queued microtask, such as promise callbacks, runs.|The browser gets a chance to paint.|Only then does one timer or event task start.
An inner function is created inside another function.|It keeps a link to the scope where it was born.|So outer variables stay alive after the outer function returns.
Calling fetch starts the request and returns a promise.|await pauses this function only.|The thread is free to handle taps meanwhile.|When data arrives, the function resumes on the next line.
Numbers and strings are copied, so changing a copy is safe.|Objects are shared by reference, so both names see the change.
`);
S('typescript', `
You write .ts files with type annotations.|The compiler checks that values are used consistently.|Types are removed entirely from the output.|Plain JavaScript runs, with no type checks left.
The value might be a string, a number or null.|After a null check, only string or number remain.|typeof narrows it to string, so string methods are allowed.
Box of T is a template with a type to be filled in.|Box of string holds only strings.|Box of User gives autocomplete on user fields.
TypeScript 6 type checks with a compiler written in TypeScript.|TypeScript 7 does the same job natively in Go, far faster.
`);
S('nodejs', `
Many requests arrive at once.|One event loop takes them in turn and starts their I/O.|Callbacks run as each wait finishes.
Read one chunk of a large file.|Transform it, for example by compressing it.|Write it out, then fetch the next chunk.
Logging records every request.|Authentication rejects unknown callers early.|The handler does the real work.|The error handler catches anything thrown along the way.
Node 26 moved to long-term support in October 2026.|Node 22 stops receiving fixes in April 2027.|Node 27 starts the one-major-per-year model.|Node 27 becomes LTS in October 2027.
`);
S('react', `
You update state with its setter.|React calls the component again with the new value.|It compares the new output with the previous one.|Only the changed DOM nodes are touched.
The parent owns the shared state.|Child A receives it as a read-only prop.|Child B gets a callback to ask the parent for a change.
Render describes the UI, with no side effects.|The effect then connects to something outside, such as a socket.|When its dependencies change, React notices.|The old connection is cleaned up before the next one.
Before, you wrapped values and callbacks by hand to skip work.|The compiler adds that memoization for you at build time.
`);
S('vue', `
You assign a new value to a ref.|Vue knows which computations and templates read it.|Only those parts of the view update.
The template describes the markup.|script setup holds the state and functions.|Scoped style applies only to this component.
Inputs such as price and quantity are reactive.|The computed result is calculated once and stored.|It is reused until an input changes.
`);
S('angular', `
The injector is the factory that knows how to build things.|A component asks for what it needs in its constructor or inject().|A service holds shared logic and data.|The router is provided the same way.
Calling set() gives the signal a new value.|Computed signals that depend on it recalculate.|Only the views that read them refresh.
The guard runs before the route opens.|A signed-in user is allowed through.|An anonymous visitor is redirected.|An admin passes, though the API must still check again.
`);
S('nextjs', `
The app folder is the root of your routes.|page.tsx is what the URL shows.|layout.tsx wraps pages and persists between them.|A bracket folder captures a changing part of the URL.
Server components can query data and send only HTML.|use client opts a component into state and event handlers.
A request comes in.|A cached page is returned at once if it is fresh.|Otherwise cached data may still save a round trip.|Only then is the origin asked.
`);
S('react-native', `
You write components in React as usual.|A JavaScript engine runs your logic on the device.|The result is real platform views, not HTML.
The JS thread runs your logic and updates state.|The UI thread draws frames, so blocking either causes stutter.
The data holds ten thousand items.|The list renders a window around the current position.|Only what you can see costs drawing time.
`);
S('wordpress', `
A visitor requests a URL.|WordPress core works out what was asked for.|It queries posts from the database.|The theme template turns them into HTML.
WordPress core fires named hooks as it runs.|An action hook lets you do something extra at that moment.|A filter hook lets you change a value and return it.|A plugin attaches to both without editing core.
Updates close known holes.|An updated plugin is safe to keep.|An abandoned plugin never gets fixed, so remove it.|A weak password is guessed by bots, so block it.
`);
S('design-system', `
A primitive token names a raw colour.|A semantic token says what that colour is for.|Components use only the semantic name, so themes can swap it.
Pages combine patterns into real screens.|Patterns solve recurring tasks, like a sign-in form.|Components are the reusable controls.|Tokens at the bottom hold colour, spacing and type.
A team hits a need the system does not cover.|They propose a component with its use cases.|Others review design, code and accessibility.|It ships with a version number and docs.|Adoption shows whether it helped.
`);
S('backend-beginner', `
The server listens on a port and waits.|A request arrives with a method, path and data.|Code does the work, often reading a database.|A response goes back with a status and a body.
2xx means it worked.|3xx means look somewhere else.|4xx means the request was wrong, so fix the caller.|5xx means the server failed, so check its logs.
Memory is fast but emptied on restart.|A database writes to disk and can be queried later.
`);
S('backend', `
A request asks for some data.|First look in the cache.|On a miss, read the database.|Store the answer so the next request is fast.
The API accepts the request and replies at once.|The job waits safely in a queue.|A worker picks it up and does the slow part.
The payment API records each idempotency key.|A new key charges the card once.|The same key again returns the earlier result, with no second charge.|A different key is a new payment.
The load balancer receives all traffic.|App 1 handles one request.|App 2 handles the next one.|App 3 can be added when load grows.
`);
S('spring-boot', `
The container creates and owns the objects.|A controller receives web requests.|A service holds the business rules.|A repository talks to the database.
A starter dependency puts libraries on the classpath.|Spring Boot checks what is there and what you configured.|It creates default beans, which yours can replace.
The controller maps the HTTP request.|The service applies the rules.|The repository builds the query.|The database returns the data.
`);
S('aspnet-core', `
Redirect to HTTPS first so nothing travels in clear text.|Authentication works out who is calling.|Authorization decides whether they may.|The endpoint runs your code.
Transient: a new instance every time it is asked for.|Scoped: one instance shared within a request.|Singleton: one instance for the whole application.
Build the application from its builder.|Map a GET route to a small function.|Run the server and start listening.
`);
S('django', `
The URL pattern picks which view runs.|The view is your request logic.|The model reads and writes database rows.|The template renders the data as HTML.
Edit the model class to add a field.|makemigrations writes that change into a file.|Review the file before trusting it.|migrate applies it to the database.
One query gets the list, then each row fires another.|Eager loading fetches the related rows in one or two queries.
`);
S('laravel', `
A route matches the URL.|Middleware checks session, auth and limits.|The controller coordinates the work.|Eloquent turns objects into queries.|The view renders the response.
The controller dispatches a job and returns.|The job waits in the queue.|A worker process runs it in the background.
The model lists which fields may be bulk filled.|name is on the list and is saved.|email is on the list and is saved.|is_admin is not listed, so a forged field is ignored.
`);
S('ruby', `
Object is near the top of the family tree.|Integers are objects with methods, like 3.times.|Strings are objects too.|Even nil is an object of NilClass.
The method reaches yield.|Your block runs with the value passed in.|The block's result goes back to the method.
The code only cares that the object responds to each.|An Array has each, so it works.|A Hash has each, so it works.|An Integer lacks each, so it fails.
`);
S('ruby-on-rails', `
You define a User model.|Rails looks for a users table.|UsersController handles its requests.|Views live in views/users, with no wiring needed.
index lists all records.|show displays one.|create saves a new one.|destroy removes one.
Validations check the data first.|before_save can adjust values.|The row is written.|after_commit runs once it is safely stored.
`);
S('graphql', `
REST returns fixed shapes, often needing several calls.|GraphQL takes one query naming exactly the fields wanted.
The query starts at the user resolver.|The name field is resolved from the user.|The posts field runs its own resolver.|Each post's title is filled last.
The server estimates the cost of each query.|A shallow query runs normally.|A query nested forty deep is rejected.|A paged list stays bounded and is allowed.
`);
S('api-design', `
GET reads without changing anything.|POST creates a new resource.|PUT replaces one at a known URL.|DELETE removes it.
Ask for the first twenty items.|The response includes a cursor marking the last one.|Send that cursor back.|You get the next twenty, with no duplicates or gaps.
Adding fields or endpoints leaves old clients working.|Renaming or retyping a field breaks them.
Many calls arrive in a burst.|Each call spends a token from the bucket.|Calls pass at the refill rate, and extras get 429.
`);
S('frontend-performance-best-practices', `
One giant bundle makes everyone download everything.|Splitting by route sends only the current screen.|Deferring extras leaves a tiny first load.
Serve images no larger than they are shown.|Use a compact format such as AVIF or WebP.|Lazy load those below the fold, never the hero.
A long task blocks input until it finishes.|Small chunks leave gaps where taps are handled.
`);
S('backend-performance-best-practices', `
Measure to see where time actually goes.|Find the single slowest part.|Change one thing.|Measure again to confirm it helped.
Half of requests are faster than the median.|95 in 100 are faster than p95.|The slowest one percent wait far longer.
The pool keeps connections already open.|Request A borrows one and returns it.|Request B reuses it without a new handshake.|The database sees a steady, limited number.
`);
S('code-review', `
The author opens a pull request with a clear description.|Linters and tests run automatically.|A person reviews design and correctness.|The author fixes what was raised.|The change is merged.
A short diff gets close attention, so more issues surface.|A huge diff gets skimmed, so problems slip through.
Vague criticism gives the author nothing to act on.|Name the risk and suggest a change.
`);
S('code-review-best-practices', `
Does it do what it claims, including edge cases?|Can it be abused or leak data?|Will the next person understand it?|Style comes last, ideally automated.
Review generated code like any other.|A change you tested and understand can merge.|Output nobody read is held back.|A package that may not exist is checked before install.
The pull request is opened.|A first reply within a day keeps momentum.|Small merges avoid conflicts.
`);
S('python', `
A list object lives in memory.|The name a points to it.|b = a points a second name at the same list.
Calling a generator returns it without running the body.|next() runs until yield hands back one value.|It freezes there, keeping local variables.|The following next() continues from the same line.
The wrapper starts a timer.|Your original function runs unchanged inside.|The wrapper stops the timer and returns the result.
lazy import only records the name.|Startup continues without loading the module.|The first real use loads it.
Before 3.15, the default encoding depended on the machine.|Now it is UTF-8 unless you ask for something else.
`);
S('java', `
You write source in a .java file.|javac compiles it to bytecode.|Bytecode is the portable format.|The JVM runs it and compiles hot paths to machine code.
New objects are allocated on the heap.|The collector marks everything still reachable.|Unmarked memory is reclaimed.|Survivors are packed together to leave free space.
Platform threads map to OS threads, so thousands is the limit.|Virtual threads park while waiting, so millions are possible.
JDK 25 is the current long-term support release.|JDK 27 adds post-quantum key exchange to TLS.|JDK 29 is planned as the next LTS.
`);
S('golang', `
A producer goroutine creates work.|The channel passes values safely between them.|A consumer goroutine receives and processes them.
Open returns a file and an error.|Check the error immediately.|Return it to the caller.|The closing brace ends the happy-path guard.
io.Writer asks for one method: Write.|File has Write, so it satisfies the interface.|Buffer has Write too.|int has no Write, so the compiler refuses it.
Methods can now take their own type parameters.|The new JSON package is available without flags.|A uuid package joins the standard library.|ML-DSA adds post-quantum signatures.
`);
S('rust', `
a owns the value.|Assigning to b moves ownership.|Using a afterwards is a compile error.|When b goes out of scope, the value is freed.
Any number of shared borrows may read at once.|A mutable borrow must be the only one.
The ? operator inspects a Result.|Ok unwraps and the code carries on.|Err returns from the function right away.
`);
S('cpp', `
The constructor takes the resource, such as a lock.|The code uses it.|The scope ends, even through an exception.|The destructor releases it automatically.
unique_ptr has one owner and can only be moved.|shared_ptr counts owners and frees at zero.
A vector owns a large buffer.|Moving hands over the pointer, not the elements.|The source is left empty but valid.
`);
S('c', `
The stack holds each call's local variables.|Free space sits between the two growing areas.|The heap holds what you malloc until you free it.|Globals exist for the whole run.|Code holds the machine instructions.
x is an int holding 5.|p stores the address of x.|Writing through p changes what is there.|So x now reads 9.
Only your code checks the bounds.|8 bytes fit an 8-byte buffer.|64 bytes would overwrite neighbouring memory, so check first.
`);
S('kotlin', `
The compiler tracks which values may be null.|A nullable String? is used safely with ?.|Assigning null to a plain String will not compile.
launch starts a coroutine.|It reaches a suspension point.|The thread is released to do other work.|It resumes when the result is ready.
A data class declares its fields once.|copy makes a new object with one change.|== compares contents, so these differ.
`);
S('php', `
A request reaches the server.|The script runs from the top.|The output is sent back.|All its memory is discarded.
The query and the values travel separately.|A bound parameter is always treated as data.|Glued strings can rewrite the query, so never do it.
composer.json lists what you need.|The autoloader loads classes on demand.|Packages are installed into vendor.|The lock file records exact versions.
`);
S('scala', `
Classes and traits give object-oriented structure.|Immutable values and higher-order functions give functional style.
match inspects the shape.|The Circle case extracts its radius.|The Square case extracts its side.|A sealed type lets the compiler spot a missing case.
An Option holds a value or nothing.|map changes the value if present.|flatMap chains steps that may also return nothing.
`);
S('shell-bash', `
cat prints the log file.|grep keeps only lines containing ERROR.|sort groups identical lines together.|uniq -c counts each group.
The first line picks bash as the interpreter.|These options stop on errors and unset variables.|Quoting keeps a path with spaces as one argument.
&& runs the next command only after success.|Exit code 0 means success, so the chain continues.|Any other code stops the chain.
`);
S('r-programming', `
Start with a vector of three numbers.|Multiply the whole vector at once.|Every element is doubled, with no loop.
Each column is a variable.|Each row is one observation.|A column holds a single type.|Factors store categories with fixed levels.
filter keeps the rows you care about.|group_by splits them into groups.|summarise reduces each group to one row.|ggplot draws the result.
`);
S('swift-ui', `
The compiler makes you handle absence.|if let runs with the unwrapped value.|nil skips the block instead of crashing.
@State holds the view's own data.|body describes the screen for that data.|The user taps.|The state changes, so body runs again.
Assigning a struct copies it, so edits stay local.|Assigning a class shares one instance.
Start with the language basics.|Build screens declaratively.|iOS 27 arrived in September 2026.|Test against the current SDK before release.
`);
S('devops-beginner', `
In silos, developers hand code over and operations absorb the pain.|With DevOps one team builds, runs and learns from it.
Plan the next small change.|Code it.|Build it into an artifact.|Test it automatically.|Release it.|Operate it in production.|Monitor it, and feed that into the next plan.
Linux is where servers live.|Git records every change.|Networking explains how services reach each other.|Containers package the app with its dependencies.|CI/CD automates the path to production.
`);
S('devops', `
A developer pushes a small change.|The pipeline builds it from scratch.|Tests run automatically.|Green changes merge into the main branch.
Delivery keeps every build ready, with a person pressing release.|Deployment ships each passing change with no button.
A canary sends five percent of users to the new version.|If errors stay flat, widen to thirty percent.|Finally everyone gets it.
Deployment frequency: how often you ship.|Lead time: commit to production.|Change failure rate: how often a release breaks.|Time to recover: how fast you fix it.
An incident starts and you need answers.|Metrics show that error rate jumped.|Logs show the exact error message.|A trace shows which service in the chain caused it.
`);
S('linux', `
Everything hangs from the root directory.|/etc holds configuration files.|/var/log is where logs usually go.|/home holds each user's files.
r is worth 4 and allows reading.|w is worth 2 and allows writing.|x is worth 1 and allows executing.|Three digits set owner, group and others.
A process forks a copy of itself.|exec replaces the copy with a new program.|It runs.|SIGTERM asks it to shut down cleanly.|It exits and returns a status.
The complaint is only that the server is slow.|top shows which resource is busy.|Identify the process using it.|Inspect its open files and ports.
`);
S('git-github-beginner', `
You edit files in the working directory.|git add copies chosen changes to staging.|git commit saves the staged snapshot to history.
Locally you commit and branch, even offline.|push and pull sync with the shared repository.
Create a branch for one change.|Commit your work on it.|Push the branch to GitHub.|Open a pull request to ask for review.|Merge once approved.
`);
S('git-github', `
Commit A is a snapshot with an id.|Commit B records A as its parent.|A branch is just a name pointing at a commit.|HEAD says which branch you are on.
Merge joins two histories and keeps both.|Rebase rewrites your commits on a new base.
On a shared branch other people have your commits.|revert adds an opposite commit, which is safe.|Force pushing erases others' work, so avoid it.
A push or pull request triggers the workflow.|A job starts on a fresh runner.|Steps run one after another.|Build outputs are saved as artifacts.
`);
S('docker', `
Your code is the top, smallest and most often changed layer.|Dependencies change less, so they sit below.|The runtime changes rarely.|The base OS files are reused by many images.
A container is a process sharing the host kernel, so it starts fast.|A VM boots its own kernel, which isolates more and costs more.
A Dockerfile lists the steps.|docker build turns them into an image.|Push the image to a registry.|Any host pulls it and runs a container.
The policy checks every image before it runs.|A non-root user limits what an attacker gets.|A pinned base means no surprise changes.|A secret baked into a layer is blocked.
`);
S('kubernetes', `
You declare the state you want: three replicas.|A controller observes what is actually running.|It finds the difference.|It acts to close the gap, then watches again.
The API server is the front door for every change.|etcd stores the cluster state.|The scheduler picks a node for new pods.|Controllers drive actual state toward desired.|The kubelet on each node starts the containers.
A Deployment manages updates.|It creates a ReplicaSet for each version.|The ReplicaSet keeps a pod running.|And another, until the count matches.
GatewayClass says which implementation is used.|A Gateway opens a listener for traffic.|An HTTPRoute matches paths and hosts.|The Service spreads requests across pods.
Placed one by one, part of a job may wait while GPUs sit idle.|A PodGroup is scheduled only when all members fit.
At peak, eight replicas share the load.|When quiet, one is enough.|With scale to zero, idle work costs no pods.
`);
S('cloud-computing', `
SaaS: you only use the application.|PaaS: you bring code and the platform runs it.|IaaS: you manage the operating system upward.|On premises: hardware and everything above is yours.
A region is a geographic area.|Zone A is one isolated set of data centres.|Zone B survives if A fails.|Zone C adds more headroom.
The provider secures buildings and hardware.|You secure your data and who can reach it.
Traffic rises.|More instances are added.|Traffic drops.|Instances are removed and the bill falls.
`);
S('aws', `
EC2 runs virtual machines.|S3 stores files as objects.|RDS runs managed relational databases.|IAM controls who may do what.
The internet gateway is the way in and out.|A public subnet holds the load balancer.|App servers stay private.|Data sits in the most isolated subnet.
A file is uploaded to S3.|S3 emits an event.|Lambda runs your function for it.|The result is written to DynamoDB.
IAM evaluates every request.|An app assumes a role with temporary credentials.|A root key in code is the worst case, so remove it.|Grant read on just the one bucket needed.
`);
S('aws-best-practices', `
Operate well and keep things secure.|Stay reliable and perform efficiently.|Spend only what delivers value.|Reduce environmental impact.
The load balancer checks the health of each copy.|Zone A serves requests.|If it fails, zone B carries on.
Tag everything so costs have an owner.|An alert warns before the month ends.|Review the biggest lines regularly.|Delete what nobody uses.
`);
S('terraform', `
Describe the infrastructure in HCL files.|plan shows what would change.|A person reads that diff.|apply makes the changes.
State records what Terraform believes exists.|Your code says what should exist.|The real cloud is what does exist.|Locking stops two runs from colliding.
One module defines the network.|dev uses it with small values.|staging reuses it.|prod reuses it with larger values.
The code asks for three servers and one open port.|Someone added a server and opened SSH by hand.
`);
S('cloudflare', `
A user sends a request.|It reaches a nearby edge location.|Cached answers return at once and attacks are filtered.|Only the rest travels to your origin.
A server runs in one region and stays on.|A Worker runs per request in many locations.
KV is for data read often and written rarely.|D1 is a SQL database.|R2 stores files.|Durable Objects give one place to coordinate.
`);
S('devsecops', `
Scan your own code on every commit.|Check dependencies for known flaws.|Scan the built image.|Watch behaviour once it runs.
The pipeline admits only what it can trust.|A signed artifact proves who built it.|A pinned version cannot change underneath you.|An unknown package is stopped.
The secret lives in a vault.|The app gets a short-lived token.|It uses the token.|Secrets are rotated regularly.
The act entered into force in 2024.|Reporting duties began in September 2026.|The main obligations apply from December 2027.
`);
S('mlops', `
Collect and check the data.|Train a candidate model.|Evaluate it against the current one.|Deploy if it is better.|Monitor it, which leads back to data.
A run must be reproducible.|Record the code version.|Record the exact data.|Record the model produced.
The model learned from last year's users.|Live users behave differently, so accuracy falls.
`);
S('ai-engineer', `
Your text is sent to the model.|A tokenizer splits it into pieces.|The model processes those tokens.|It outputs probabilities for the next token, again and again.
The user asks a question.|Search finds the most relevant documents.|They are placed in the prompt.|The model answers from them.
Collect examples with known good outcomes.|Run your system on all of them.|Score the outputs.|Change one thing and compare.
Cat and kitten point in nearly the same direction.|Cat and car are far apart.
`);
S('ai-agents', `
The agent is given a goal.|The model decides what to do next.|It calls a tool, such as search or a shell.|It reads the result and thinks again.
Earlier, a session had to stick to one server.|Now any replica can answer any request.
There is far more material than fits.|Keep what matters for this step.|What remains goes into the context window.
The approval step sits before actions.|Reading a file is safe to allow.|Deleting a database waits for a person.|Sending money waits for a person.
`);
S('prompt-engineering', `
Say what you want and what it is for.|Give the background the model cannot know.|State the limits that matter.|Describe the shape of the answer.
Write the instruction.|Add a few varied examples.|Give the new input.|The output follows the pattern.
Ask for an outline first.|Draft from the outline.|Critique the draft against the goal.|Revise using the critique.
`);
S('claude-code', `
You describe the task.|It reads the relevant files.|It edits them.|It runs tests and fixes what fails.
CLAUDE.md is read when a session starts.|List the build and test commands.|Note the conventions to follow.|Warn about the traps.
It explores the code without changing it.|It proposes a plan.|You approve or adjust it.|Then it implements.
Skills package routines you repeat.|Hooks run commands on events.|MCP servers connect external tools.|Subagents handle side tasks separately.
`);
S('codex', `
Describe the task and how to know it is done.|The agent works in an isolated environment.|It runs your checks.|You review the diff and decide.
AGENTS.md sits in the repository.|It explains how to set up.|It says how to run tests.|It records the style to follow.
The sandbox limits what commands can do.|Editing the workspace is allowed.|Open network access is blocked by default.|Your home folder stays out of reach.
`);
S('grok-build', `
You give a prompt.|The agent plans the steps.|It edits files.|It verifies by running them.
One task is defined.|Attempt A tries one approach.|Attempt B tries another.|You keep the one that passes your checks.
Keep tasks small.|State the goal clearly.|Let tests judge success.|Read the diff before merging.
`);
S('vibe-coding', `
Describe the app in plain words.|The assistant generates code.|Run it and see what happens.|Ask for the next improvement.
Commit a working state.|Prompt for a change.|Test it.|Keep it, or revert to the commit.
The launch gate comes before real users.|Authentication has been reviewed.|A secret key in the frontend is blocked.|Missing backups stop the launch.
`);
S('ai-red-teaming', `
List what could go wrong and who might try it.|Probe the system within the agreed scope.|Write down what succeeded.|Fix it and test again.
A web page contains hidden instructions.|Your agent reads the page.|It mistakes the text for a command.|Private data could be sent out.
Filter obviously bad input.|Give tools only the access they need.|Check outputs before they act.|Ask a person for risky steps.
`);
S('ai-product-builder', `
Start from something that hurts users.|Try the simplest fix first.|Use AI only if it truly helps.|Build the smallest version.
Show the answer.|Show where it came from.|Let the user correct it easily.|Capture that feedback.
The customer pays this much per task.|The model call takes part of it.|Other costs take more, leaving the margin.
`);
S('openclaw', `
The gateway runs on your machine.|Chat apps deliver your messages to it.|A model decides how to respond.|Skills let it act.
Install a skill.|The agent reads its instructions.|It runs the tools the skill describes.
The gateway decides who may talk to the agent.|Allow-listed senders get through.|A stranger's message is ignored.|An exposed port is closed.
`);
S('forward-deployed-engineer', `
Sit with users and watch the real work.|Build a fix quickly.|Ship it into their environment.|Learn what still hurts.
The customer asks for a report button.|Watching shows how the report is used.|The real problem is something earlier.
You build a fix for one customer.|You see the same need elsewhere.|It becomes a product feature.
`);
S('inference-engineering', `
Prefill processes the whole prompt in parallel, limited by compute.|Decode adds one token at a time, limited by reading memory.
Requests arrive at different times.|The batch admits new ones as others finish.|Tokens stream out to every request.
Quantization stores weights in fewer bits.|The KV cache avoids recomputing earlier tokens.|A small draft model guesses, the large one verifies.|Distillation trains a smaller model from a larger one.
`);
S('machine-learning', `
Feed the model examples with answers.|It makes a guess.|The loss measures how wrong it was.|Weights shift to make it less wrong next time.
An overfit model memorized the training set.|A good fit learned the pattern and handles new data.
Learning comes in three broad styles.|Supervised: learn from labelled answers.|Unsupervised: find structure without labels.|Reinforcement: learn from rewards.
Precision: of the items you flagged, how many were right.|Recall: of the real cases, how many you caught.
`);
S('ai-data-scientist', `
Start with a question someone cares about.|Gather data that can answer it.|Analyse with the simplest method that works.|Turn the result into a decision.
Summer heat is the hidden cause.|It raises ice cream sales.|It also raises sunburn, so the two move together.
Split users at random.|The control group sees the old version.|The other group sees the change.
`);
S('data-engineer', `
Data begins in apps, logs and databases.|Ingest copies it in.|Transform cleans and joins it.|The warehouse stores it for querying.|Dashboards show it to people.
Batch runs on a schedule and is cheaper.|Stream handles events within seconds.
A job runs.|It fails halfway.|You run it again.|The result is the same, with no duplicates.
Gold tables are ready for the business.|Silver is cleaned and joined.|Bronze keeps the raw data untouched.
`);
S('data-analyst', `
Ask a precise question.|Collect the data.|Clean errors, gaps and duplicates.|Explore for patterns.|Explain what to do about it.
The median is the middle salary.|One enormous salary drags the mean far upward.
A line shows change over time.|Bars compare categories.|A scatter shows relationships.|A histogram shows spread.
`);
S('python-data-analysis', `
matplotlib draws the charts.|pandas gives labelled tables.|NumPy provides fast arrays.|Python ties it together.
Start with one table.|groupby splits it by key.|Aggregate each group.|Combine into a result table.
A Python loop handles one value per step.|A vector operation runs the whole column in compiled code.
`);
S('bi-analyst', `
The fact table records each sale.|Date describes when.|Product describes what.|Store describes where.|Customer describes who.
A metric layer defines each number once.|Every team reads the same revenue formula.|Private variants are rejected.
There is a lot of raw data.|Pick the few metrics that matter.|Each should lead to a decision.
`);
S('power-bi', `
Power Query shapes the data.|The model relates the tables.|DAX measures calculate results.|The report visualizes them.
A measure is calculated when viewed and obeys filters.|A column is calculated at refresh and stored.
Pick a period in the date table.|The filter follows the relationship.|Only matching sales remain.|The visual updates.
`);
S('sql', `
FROM picks the tables.|WHERE drops rows.|GROUP BY forms groups.|HAVING drops groups.|SELECT computes the output columns.|ORDER BY sorts them.
INNER JOIN keeps only rows with a match.|LEFT JOIN keeps every left row and fills gaps with NULL.
The search starts at the root.|A to H lives in this branch.|I to P in this one.|Q to Z here, so most rows are never read.
COMMIT makes all changes permanent together.|Debit and credit succeed as one.|A lone debit is rolled back.
`);
S('postgresql-dba', `
A row starts as version one.|An update writes a new version beside it.|Older transactions still read version one.|Vacuum later removes the dead version.
EXPLAIN ANALYZE runs the query and reports the plan.|A sequential scan reads every row.|Add an index on the filtered column.|Compare the new timing.
A change is made.|It is written to the log first.|Data files are updated later.|A replica replays the same log.
pg_plan_advice helps keep query plans stable.|WAIT FOR LSN makes a standby catch up first.|SNI lets one server present several certificates.|Together, a replica can show your own write.
`);
S('mongodb', `
An order is one document.|The customer details sit inside it.|The items are an array within.|The total is stored alongside.
Embedding reads everything at once, for small bounded lists.|Referencing suits large or shared data.
The primary takes all writes.|One secondary copies it.|Another secondary can be elected if needed.
`);
S('redis', `
Strings hold simple values and counters.|Hashes hold fields of an object.|Lists work as queues.|Sorted sets rank by score.
SET stores a value with a time to live.|Reads are served from memory.|The timer expires and the key disappears.|The next read refetches it.
A hot key expires while traffic is high.|One request takes a lock and rebuilds it.|Without a lock, a thousand would hit the database.
`);
S('elasticsearch', `
The index is keyed by the word scroll.|Document 1 contains it.|So does document 7.|And document 9, found with no scanning.
The text arrives as written.|It is lowercased.|Words are reduced to their stems.|These terms are what gets indexed and searched.
An index is split for scale.|Shard 0 holds some documents.|Shard 1 holds others.|Replicas copy them for safety.
`);
S('computer-science', `
Registers are inside the CPU and fastest.|Cache keeps recent data close.|RAM is large but slower.|SSD keeps data without power, slowest of these.
A process has its own memory, so a crash stays inside.|Threads share memory, so they must coordinate.
The client sends SYN to open.|The server replies SYN-ACK.|The client confirms with ACK.|Now data flows, in order.
`);
S('datastructures-and-algorithms', `
Logarithmic barely grows as input grows.|Linear grows in step with it.|n log n is what good sorts cost.|Quadratic explodes.
main is called first and sits at the bottom.|main calls parse, pushed on top.|parse calls readToken, which finishes first.
Items join at the back.|They wait in arrival order.|The oldest leaves first.
Start with 1024 sorted items.|Compare the middle and keep 512.|Halve again to 256.|Ten halvings reach one item.
Take the key.|A hash function turns it into a number.|The number picks a bucket.|The value is found there.
`);
S('leetcode', `
Two pointers walk a sorted array from both ends.|A sliding window tracks a moving range.|BFS and DFS explore graphs.|Dynamic programming reuses smaller answers.
Extend the window to the right.|A repeated letter breaks the rule.|Move the left edge until it is valid.|Keep the longest length seen.
Restate the problem in your words.|Work examples by hand.|Write the obvious solution.|Improve the slow part.|Test the edge cases.
`);
S('system-design', `
Estimate how many users there are.|Turn that into requests per second.|Work out the storage needed per year.|Then the network bandwidth.
A CDN serves static files close to users.|The load balancer spreads requests.|App servers run the logic.|The cache takes repeated reads.|The database keeps the truth.
Choosing consistency means refusing requests rather than lying.|Choosing availability means answering, possibly with old data.
A router reads the key.|Users A to H go to the first shard.|I to P go to the second.|Q to Z go to the third.
`);
S('software-design-architecture', `
Give each class one reason to change.|Add behaviour by extending, not editing.|Subtypes must work wherever the base does.|Depend on interfaces, not concrete details.
UI and database are outer details.|Adapters translate between them and the core.|Use cases orchestrate the actions.|Domain rules sit at the centre and import nothing outward.
Cohesion: things that change together live together.|Coupling: modules should know little about each other.
`);
S('software-architect', `
A monolith deploys as one unit and is simple to run.|Microservices deploy separately and add network failures.
Describe the situation.|List the options considered.|State the choice.|Record what follows from it.
Every design balances three pressures.|Cheaper often means slower or less reliable.|Faster often costs more.|More reliable costs money and time.
`);
S('blockchain', `
Block 1 has a fingerprint of its contents.|Block 2 stores that fingerprint.|Block 3 stores Block 2's, so editing Block 1 breaks the chain.
Proof of work spends electricity to earn the right to add a block.|Proof of stake locks up money that is lost for cheating.
The contract runs its own rules.|If conditions are met it executes.|If not, the transaction reverts.
`);
S('cyber-security', `
Security protects three properties.|Confidentiality: only the right people can read.|Integrity: data is not secretly altered.|Availability: it works when needed.
Policy and training come first.|The network limits who can connect.|Hosts are patched and hardened.|Applications validate input.|Data is encrypted at the core.
Broken access control ranks first.|Security misconfiguration is second.|Supply chain failures enter at third.
List where you use public-key cryptography.|Adopt ML-KEM for key exchange.|Federal targets aim for 2030.|Old algorithms are due to be disallowed after 2035.
Prepare plans and contacts.|Detect the incident.|Contain it so it cannot spread.|Recover clean systems.|Learn and update the plan.
`);
S('api-security-best-practices', `
Authentication asks who you are.|Authorization asks whether you may do this.|Check that this particular object is yours.|Only then allow it.
Issue a token after login.|Keep its lifetime short.|Refresh it when needed.|Revoke it if anything looks wrong.
The gateway filters before your code runs.|A request matching the schema passes.|An oversized payload is rejected.|A flood of calls is throttled.
`);
S('network-engineer', `
Applications speak HTTP.|Transport gets data between programs.|The network layer routes packets between networks.|The link layer moves frames on one segment.
Your resolver is asked for a name.|The root points to the right top-level domain.|The TLD points to the domain's servers.|The authoritative server gives the address.
A /24 block has 256 addresses.|A /25 splits it into 128.|A /26 halves it again to 64.
The router reads each packet's destination.|Local addresses stay on the LAN.|Others go to the provider.|Unmatched ones follow the default route.
`);
S('android', `
onCreate builds the screen.|onResume makes it interactive.|onPause means something covers it.|onStop means it is no longer visible.
State changes.|The composable that reads it runs again.|Recomposition updates only what differs.|The screen shows the new value.
The main thread draws and handles touches.|Network and disk work go to background threads.
Android 17 was finalised in June 2026.|Canary builds replace developer previews.|Update your target SDK.|Check layouts on tablets and foldables.
`);
S('ios', `
The app launches.|It becomes active and receives input.|A call or switcher makes it inactive.|In the background it may soon be suspended.
The model holds the truth.|The view draws it.|The user does something.|The model updates and the view follows.
The system guards sensitive features.|The camera works after the user agrees.|A missing purpose string gets the request refused.
`);
S('flutter', `
MaterialApp is the root widget.|Scaffold lays out a screen.|Column stacks its children.|Text shows the words.
You declare widgets in Dart.|Flutter tracks them in an element tree.|Render objects do layout and painting.|The GPU draws the pixels.
The widget holds some state.|setState records the change.|build runs again.|A new frame appears.
`);
S('game-developer', `
Read the player's input.|Update positions and rules.|Draw the scene.|Show the finished frame, then repeat.
Vertices describe the shapes.|The vertex shader positions them on screen.|Rasterizing turns triangles into pixels.|The pixel shader colours each one.
An entity is just an identity.|A physics component lets it move.|A sprite component lets it be seen.|An AI component lets it decide.
`);
S('server-side-game-developer', `
The server checks every action.|A one-step move is legal and applied.|A teleport is impossible, so it is refused.|Infinite ammo contradicts server state.
The client moves you immediately.|The server confirms what really happened.|Differences are corrected smoothly.|Other players are interpolated between updates.
Start with everyone waiting.|Filter by region for low latency.|Then by skill.|Form the match.
`);
S('ux-design', `
Watch and interview users.|Define the problem to solve.|Sketch a prototype.|Test it with people and learn.
A small distant target takes longer to hit.|A large near one is quick.
An endless feed gives no natural moment to stop.|A visible end lets you decide.
Text needs enough contrast to read.|Everything must work by keyboard.|Controls need names for screen readers.|Offer less motion to those who ask.
`);
S('product-design', `
Gather many insights.|Narrow to one problem.|Generate many ideas.|Narrow to one solution.
One headline says what this is.|One action stands out.|Supporting text explains.|Fine print stays quiet.
A situation arises.|The person wants something from it.|The product delivers that outcome.
`);
S('product-manager', `
Discover what users struggle with.|Choose what matters most.|Ship it.|Measure whether behaviour changed.
High reach and impact with little effort scores high.|A huge effort pulls the score down.
The north star is weekly active learners.|Activation: do newcomers reach value?|Retention: do they return?|Recall: did they actually learn?
`);
S('engineering-manager', `
A manager's work multiplies others'.|Grow and support people.|Keep the process light and clear.|Make sure delivery happens.
Listen first.|Remove what blocks them.|Talk about growth.|Follow through on promises.
Describe the situation.|Name the behaviour you saw.|Explain its impact.|Agree the next step.
`);
S('devrel', `
Developers hit problems and ask questions.|DevRel listens and teaches.|The findings reach the product team.|Improvements flow back to developers.
A developer hears about the tool.|They try it.|They build something real.|They tell others.
Write a working sample.|Document it.|Present it.|The questions show what to fix next.
`);
S('technical-writer', `
A tutorial teaches a beginner by doing.|A how-to gets a specific task done.|A reference is looked up.|An explanation gives understanding.
Know who is reading.|Work out what they need to do.|Remove everything else.
Write the doc in plain text files.|Review it in a pull request.|Build it automatically.|Publish alongside the release.
`);
S('qa', `
Few end-to-end tests cover whole journeys.|Some integration tests check the joins.|Many fast unit tests form the base.
The rule accepts ages 18 to 65.|18 is the lowest valid value.|65 is the highest valid value.|17 is just below and must fail.|66 is just above and must fail.
The test passes.|Then fails with no code change.|Someone reruns it.|People stop believing the suite.
`);
S('seo', `
Crawlers follow links and fetch pages.|Indexing stores and understands them.|Ranking orders them for a query.|Results are shown to the searcher.
Some searchers want to learn.|Some are comparing options.|Some are ready to buy.|Some want a specific site.
Classic results list links to click.|AI answers summarize and cite their sources.
`);
})(window.Core.S);
