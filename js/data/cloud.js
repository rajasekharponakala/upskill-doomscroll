Core.T('DevOps & Cloud', `
@devops-beginner|DevOps Beginner
Why DevOps ~ compare ~ Silos,throw over wall,slow fixes;DevOps,shared ownership,fast feedback ~ Build and run become one team sport. ~ DevOps is mainly? ~ A way of working ~ A single tool
The infinity loop ~ cycle ~ Plan;Code;Build;Test;Release;Operate;Monitor ~ Feedback from production feeds the next plan. ~ What feeds planning? ~ Monitoring ~ Guessing
First skills ~ flow ~ Linux;Git;networking;containers;CI/CD ~ Fundamentals before orchestration. ~ Learn before Kubernetes? ~ Containers ~ Service mesh

@devops|DevOps
CI catches it early ~ flow ~ push;build;test;merge ~ Integrate small changes often. ~ CI runs on? ~ Every change ~ Release day only
Delivery vs deployment ~ compare ~ Delivery,always releasable,manual go;Deployment,auto to prod,no button ~ The difference is one human gate. ~ Which ships automatically? ~ Continuous deployment ~ Continuous delivery
Progressive rollout ~ bars ~ canary %:5;expand %:30;everyone %:100 ~ Expose a few users first and watch. ~ A bad canary should be? ~ Rolled back ~ Expanded
Four delivery metrics ~ grid ~ deploy frequency;lead time;change fail rate;time to recover ~ DORA metrics balance speed with stability. ~ Which measures stability? ~ Change fail rate ~ Lines of code
Three pillars ~ hub ~ Incident;metrics;logs;traces ~ Metrics say something broke, traces say where, logs say why. ~ Which follows one request across services? ~ Trace ~ Metric

@linux|Linux
Everything is a file ~ tree ~ /;etc: config;var: logs;home: users ~ Devices and processes show up in the filesystem too. ~ Where do logs usually live? ~ /var/log ~ /home
Permissions ~ grid ~ r = 4;w = 2;x = 1;owner group other ~ chmod 640 means read-write, read, nothing. ~ 7 means? ~ rwx ~ r only
Processes and signals ~ flow ~ fork;exec;running;SIGTERM;exit ~ Ask politely with TERM before KILL. ~ Which cannot be caught? ~ SIGKILL ~ SIGTERM
Find the hog ~ funnel ~ slow server;top;process;open files and ports ~ Narrow from system to process to resource. ~ Lists listening ports? ~ ss -lntp ~ pwd

@git-github-beginner|Git and GitHub Beginner
Three areas ~ flow ~ working files;staging;commit history ~ add stages, commit records. ~ What does commit save? ~ Staged changes ~ Every file on disk
Local and remote ~ compare ~ Local,commit,branch;Remote,push,pull ~ Git works offline; GitHub hosts the shared copy. ~ Is Git the same as GitHub? ~ No ~ Yes
Your first PR ~ flow ~ branch;commit;push;pull request;merge ~ A PR is a conversation about a change. ~ A PR is opened to? ~ Request review and merge ~ Delete a repo

@git-github|Git and GitHub
A branch is a pointer ~ timeline ~ commit A;commit B;feature points here;HEAD follows ~ Branching is cheap because it is just a movable name. ~ A branch stores? ~ A commit reference ~ A copy of all files
Merge vs rebase ~ compare ~ Merge,keeps history,merge commit;Rebase,replays commits,linear ~ Never rebase commits others already built on. ~ Which rewrites commits? ~ Rebase ~ Merge
Undo safely ~ gate ~ Shared branch;+git revert;-force push ~ Revert adds a new commit that cancels an old one. ~ Undo on a shared branch with? ~ revert ~ reset --hard
Actions workflow ~ flow ~ event;job;steps;artifact ~ Automate from repository events. Pin third-party actions. ~ What starts a workflow? ~ An event ~ A font

@docker|Docker
Images are layers ~ layers ~ your code;dependencies;runtime;base OS files ~ Unchanged layers are cached, so copy dependencies first. ~ What should be copied last? ~ Frequently changing code ~ Dependency list
Container vs VM ~ compare ~ Container,shares host kernel,starts in ms;VM,own kernel,stronger isolation ~ A container is an isolated process. ~ Containers share the? ~ Kernel ~ Database
Build and run ~ flow ~ Dockerfile;build image;push registry;run container ~ Ship the same artifact everywhere. ~ A running image is a? ~ Container ~ Registry
Harden it ~ gate ~ Policy;+non-root user;+pinned base;-secret in image ~ Anything in a layer stays in history. ~ Secrets belong in images? ~ No ~ Yes

@kubernetes|Kubernetes
Desired state loop ~ cycle ~ Declare;Observe;Diff;Act ~ Controllers keep nudging reality toward your YAML. ~ You delete a Deployment's pod. Then? ~ A new one is created ~ Nothing
Control plane ~ hub ~ API server;etcd;scheduler;controllers;kubelet ~ Everything talks through the API server. ~ Where is cluster state stored? ~ etcd ~ kubelet
Object ladder ~ tree ~ Deployment;ReplicaSet;Pod;Pod ~ Deployments manage rollouts through ReplicaSets. ~ Smallest deployable unit? ~ Pod ~ Container image
!Gateway API replaces ingress-nginx ~ flow ~ GatewayClass;Gateway;HTTPRoute;Service ~ The community ingress-nginx controller was retired in March 2026. The Ingress API itself remains. ~ What was retired? ~ The ingress-nginx controller ~ The Ingress API
!Gang scheduling for AI ~ compare ~ Pod by pod,partial job,GPUs idle;PodGroup,all or nothing,no deadlock ~ Kubernetes 1.37 moved workload-aware scheduling APIs to beta. ~ Gang scheduling places pods? ~ Together or not at all ~ One per day
!Scale to zero ~ bars ~ peak replicas:8;quiet replicas:1;idle replicas:0 ~ HPA scale-to-zero is beta in 1.37. ~ HPA changes what? ~ Replica count ~ Node CPU model

@cloud-computing|Cloud Computing
Who manages what ~ layers ~ SaaS: just use;PaaS: bring code;IaaS: bring OS;On-prem: all yours ~ Higher layers trade control for speed. ~ Least to manage? ~ SaaS ~ IaaS
Regions and zones ~ tree ~ Region;Zone A;Zone B;Zone C ~ Spread across zones to survive a data centre failure. ~ A zone is? ~ Isolated failure domain ~ A pricing tier
Shared responsibility ~ compare ~ Provider,hardware,facilities;You,data,access ~ A public bucket is your mistake, not theirs. ~ Who configures access? ~ You ~ The provider
Elasticity ~ cycle ~ Load rises;Scale out;Load falls;Scale in ~ Pay for what you need when you need it. ~ Scaling out adds? ~ More instances ~ A bigger chassis

@aws|AWS
Core building blocks ~ grid ~ EC2: compute;S3: objects;RDS: databases;IAM: identity ~ Most architectures start from these four. ~ Store files in? ~ S3 ~ IAM
VPC layout ~ layers ~ internet gateway;public subnet: load balancer;private subnet: apps;private subnet: data ~ Keep databases away from the internet. ~ A database belongs in a? ~ Private subnet ~ Public subnet
Serverless event ~ flow ~ upload to S3;event;Lambda;DynamoDB ~ Code runs only when something happens. ~ Lambda bills mostly for? ~ Requests and duration ~ Idle servers
Least privilege ~ gate ~ IAM;+role for app;-root key in code;+read one bucket ~ Explicit deny always wins; nothing is allowed by default. ~ Apps should use? ~ Roles ~ Root keys

@aws-best-practices|AWS Best Practices
Six pillars ~ grid ~ operations and security;reliability and performance;cost;sustainability ~ The Well-Architected lens for trade-offs. ~ Which is a pillar? ~ Reliability ~ Popularity
Design for failure ~ tree ~ Load balancer;app zone A;app zone B ~ Assume any single part can die. ~ Single AZ is? ~ A single point of failure ~ Highly available
Guard the bill ~ flow ~ tag resources;set budget alert;review;delete idle ~ Cost is a design property. ~ First cost control? ~ Budget alerts ~ Bigger instances

@terraform|Terraform
Plan then apply ~ flow ~ write HCL;plan;review;apply ~ Read the diff before infrastructure changes. ~ Which previews changes? ~ plan ~ apply
State is the map ~ hub ~ State;code;real cloud;locking ~ Keep state remote, locked and private: it can hold secrets. ~ Commit state to Git? ~ No ~ Yes
Modules ~ tree ~ network module;dev;staging;prod ~ Write once, parameterize per environment. ~ Modules give? ~ Reuse ~ Faster internet
Drift ~ compare ~ Code,3 servers,port 443;Reality,4 servers,port 22 open ~ Manual console edits make code and cloud disagree. ~ Detect drift with? ~ plan ~ fmt

@cloudflare|Cloudflare
Edge in front ~ flow ~ user;nearest edge;cache or WAF;origin ~ Answer close to the user and filter attacks early. ~ CDN caches where? ~ Near users ~ Only at origin
Workers ~ compare ~ Server,one region,always on;Worker,many locations,per request ~ Lightweight isolates run code at the edge. ~ Workers run? ~ At the edge ~ On the user's phone
Storage choices ~ grid ~ KV: fast reads;D1: SQL;R2: objects;Durable Objects: coordination ~ Pick by access pattern. ~ For strongly coordinated state? ~ Durable Objects ~ KV

@devsecops|DevSecOps
Shift left ~ flow ~ code scan;dependency scan;image scan;runtime watch ~ Find flaws where they are cheapest to fix. ~ Cheapest time to fix? ~ Early ~ After breach
!Supply chain risk ~ gate ~ Pipeline;+signed artifact;+pinned version;-unknown package ~ Software supply chain failures are a new category in OWASP Top 10:2025. ~ An SBOM lists? ~ Components in your software ~ Salaries
Secrets out of code ~ flow ~ vault;short-lived token;app;rotate ~ A leaked long-lived key is a standing invitation. ~ Leaked key: first step? ~ Revoke it ~ Delete the commit only
!EU Cyber Resilience Act ~ timeline ~ 2024: in force;Sep 2026: reporting duties;Dec 2027: main obligations ~ Products with digital elements sold in the EU must meet security duties. ~ Main obligations apply from? ~ December 2027 ~ 2035

@mlops|MLOps
Model lifecycle ~ cycle ~ Data;Train;Evaluate;Deploy;Monitor ~ A model is never finished, only current. ~ What triggers retraining? ~ Drift ~ Weekends
Version three things ~ hub ~ Run;code;data;model ~ Reproducing a result needs all of them. ~ Code versioning alone is? ~ Not enough ~ Enough
Drift ~ compare ~ Training,last year's users,old patterns;Live,new users,new patterns ~ Accuracy decays quietly. ~ Data drift means? ~ Inputs changed ~ Disk moved
`);
