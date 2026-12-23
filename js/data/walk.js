// Deep-dive system design walkthroughs on an animated architecture map.
// W(track, card index, nodes, steps)
//   node:  id,icon,label,column(0-2),row(0-3)
//   step:  phase ~ caption ~ nodes that appear ~ packet routes (a>b>c, ...) ~ broken nodes ~ tags (node=text, ...) ~ board chips (a|b)
// Scale figures are assumptions picked for practice, not any company's real numbers.

// 0: chat app
Core.W('design-walkthroughs', 0, 'a,📱,Ana,0,0; gw,🔌,Gateway,1,0; b,📱,Ben,2,0; chat,⚙️,Chat service,1,1; db,🗄️,Messages,0,2; reg,🧭,Who is online,2,1; q,📬,Offline queue,2,2; push,🔔,Push,2,3', `
Requirements ~ First agree the job: one to one chat, delivery receipts, and history. ~ ~ ~ ~ ~ send messages|delivery ticks|chat history
Numbers ~ Assume ten million daily users sending forty messages each. ~ ~ ~ ~ ~ 10M daily users|40 messages each|400M a day
Numbers ~ That is about four and a half thousand messages a second, more at peak. ~ ~ ~ ~ ~ ≈4.6k per second|peak ≈3× that
Connect ~ Each phone keeps one open WebSocket to a gateway. ~ a,gw,b ~ a>gw,b>gw ~ ~ gw=WebSockets ~
Connect ~ A registry remembers which gateway holds which user. ~ reg,chat ~ gw>chat>reg ~ ~ reg=Ben → gw 7 ~
Send ~ Ana sends a message and the chat service picks it up. ~ chat ~ a>gw>chat ~ ~ ~
Persist ~ Save it first. Only then does Ana get one tick. ~ db ~ chat>db,chat>gw>a ~ ~ a=✓ sent ~
Deliver ~ Ben is online, so look up the gateway and push it straight down. ~ ~ chat>reg,chat>gw>b ~ ~ b=✓✓ got it ~
Failure ~ Ben goes into a tunnel and the socket drops. ~ ~ a>gw>chat>db ~ b ~ b=offline ~
Recover ~ The message waits in a queue and a push notification nudges Ben. ~ q,push ~ chat>q>push ~ b ~ q=1 waiting ~
Recover ~ When Ben reconnects, the queued messages are delivered in order. ~ ~ q>chat>gw>b ~ ~ b=caught up ~
Trade-off ~ A retry can deliver twice, so every message carries an id the phone can ignore. ~ ~ chat>gw>b,chat>gw>b ~ ~ b=id 42 seen ~ at least once|dedupe by id
`);

// 1: news feed
Core.W('design-walkthroughs', 1, 'u,📱,Author,0,0; api,🚪,API,1,0; r,👀,Reader,2,0; post,🗄️,Posts,0,1; q,📬,Fanout queue,1,1; fan,⚙️,Fanout workers,1,2; feed,⚡,Feed cache,2,2; star,🌟,Celebrity posts,2,1', `
Requirements ~ Users post, follow people, and open a feed that loads fast. ~ ~ ~ ~ ~ post|follow|fast feed
Numbers ~ Assume one hundred million feed loads a day against one million posts. ~ ~ ~ ~ ~ 100M reads a day|1M posts a day
Numbers ~ Reads beat writes a hundred to one, so make reading cheap. ~ ~ ~ ~ ~ ≈1.2k reads/s|≈12 posts/s
Write ~ A new post goes through the API into the post store. ~ u,api,post ~ u>api>post ~ ~ ~
Fan out ~ The API drops a job on a queue and answers the author right away. ~ q ~ u>api>q ~ ~ u=posted ✓ ~
Fan out ~ Workers copy the post id into every follower's cached feed. ~ fan,feed ~ q>fan>feed,q>fan>feed,q>fan>feed ~ ~ fan=200 followers ~
Read ~ Opening the app just reads a ready made list from the cache. ~ r ~ r>api>feed ~ ~ feed=ready ~
Problem ~ Now someone with fifty million followers posts. ~ ~ u>api>q>fan ~ fan ~ fan=50M writes 🥵 ~ fanout explodes
Hybrid ~ So skip fanout for huge accounts and keep their posts separately. ~ star ~ u>api>star ~ ~ star=stored once ~
Hybrid ~ At read time, merge the cached feed with those celebrity posts. ~ ~ r>api>feed,r>api>star ~ ~ api=merge + rank ~
Failure ~ If the feed cache is lost, it can be rebuilt from the post store. ~ ~ post>q>fan>feed ~ ~ feed=rebuilding ~
Trade-off ~ Followers may see a post a few seconds late, and that is usually fine. ~ ~ q>fan>feed ~ ~ ~ eventual consistency|fast reads
`);

// 2: video streaming
Core.W('design-walkthroughs', 2, 'c,🎥,Creator,0,0; up,🚪,Upload,1,0; v,📺,Viewer,2,0; raw,🗄️,Raw files,0,1; q,📬,Jobs,1,1; enc,⚙️,Encoders,1,2; seg,🗃️,Segments,1,3; meta,📇,Metadata,0,3; cdn,🌍,CDN edge,2,2', `
Requirements ~ Creators upload, viewers press play and it starts quickly on any network. ~ ~ ~ ~ ~ upload|instant play|any network
Numbers ~ Assume ten thousand uploads a day at one gigabyte each. ~ ~ ~ ~ ~ 10k uploads a day|≈10 TB new a day
Numbers ~ Watching is far heavier than uploading, so the CDN does the serving. ~ ~ ~ ~ ~ reads ≫ writes
Upload ~ The file goes up in chunks, so a dropped connection can resume. ~ c,up,raw ~ c>up>raw,c>up>raw ~ ~ up=chunk 7/250 ~
Process ~ A job goes on the queue, so the creator does not wait. ~ q ~ up>q ~ ~ c=processing… ~
Process ~ Encoders make several qualities in parallel. ~ enc ~ raw>q>enc ~ ~ enc=1080p 720p 360p ~
Store ~ Each quality is cut into segments a few seconds long. ~ seg,meta ~ enc>seg,enc>seg,seg>meta ~ ~ seg=4s pieces ~
Play ~ Press play and the player asks the nearest CDN edge. ~ v,cdn ~ v>cdn ~ ~ cdn=close by ~
Play ~ On a miss, the edge fetches the segment once and keeps a copy. ~ ~ cdn>seg,seg>cdn>v ~ ~ cdn=miss → cached ~
Adapt ~ Bandwidth drops, so the player switches to smaller segments. ~ ~ seg>cdn>v ~ ~ v=360p smooth ~ adaptive bitrate
Failure ~ An encoder crashes. The job returns to the queue for another worker. ~ ~ q>enc ~ enc ~ q=retry job ~
Trade-off ~ More qualities mean smoother playback but more storage and compute. ~ ~ enc>seg ~ ~ ~ smoothness|storage cost
`);

// 3: ride app
Core.W('design-walkthroughs', 3, 'r,🙋,Rider,0,0; gw,🚪,Gateway,1,0; d,🚗,Drivers,2,0; loc,📍,Location service,2,1; geo,🗺️,Geo index,2,2; m,🤝,Matching,1,1; price,💸,Pricing,0,1; trip,🗄️,Trips,1,2; pay,💳,Payment,0,2', `
Requirements ~ Riders request a car, get a nearby driver, and watch it approach. ~ ~ ~ ~ ~ request|match nearby|live tracking
Numbers ~ Assume one hundred thousand drivers reporting position every four seconds. ~ ~ ~ ~ ~ 100k drivers|every 4 s
Numbers ~ That is twenty five thousand location writes a second. ~ ~ ~ ~ ~ 25k writes/s|≈12 ride requests/s
Track ~ Drivers stream positions into the location service. ~ d,gw,loc ~ d>gw>loc,d>gw>loc ~ ~ d=📡 every 4 s ~
Index ~ Positions live in memory, grouped by map cell. ~ geo ~ loc>geo,loc>geo ~ ~ geo=cell → drivers ~
Request ~ A rider asks for a ride and pricing quotes it. ~ r,price ~ r>gw>price,price>gw>r ~ ~ price=demand high ~
Match ~ Matching searches the rider's cell and its neighbours, not the whole city. ~ m ~ gw>m>geo ~ ~ geo=9 cells ~
Match ~ It offers the trip to the best driver by arrival time. ~ ~ m>gw>d ~ ~ d=15 s to accept ~
Lock ~ The driver is locked so two riders can never get the same car. ~ trip ~ d>gw>m>trip ~ ~ trip=driver locked 🔒 ~
Failure ~ The driver ignores the offer. Release the lock and ask the next one. ~ ~ m>gw>d ~ d ~ m=next driver ~ timeout
Finish ~ The trip ends, is saved, and payment runs separately. ~ pay ~ m>trip>pay ~ ~ pay=async ~
Trade-off ~ Old positions can be dropped. Trip records never can. ~ ~ loc>geo,m>trip ~ ~ geo=ok to lose,trip=must keep ~
`);

// 4: payments
Core.W('design-walkthroughs', 4, 'c,📱,Customer,0,0; api,🚪,Payment API,1,0; idem,🔑,Idempotency,2,0; svc,⚙️,Payment service,1,1; led,📒,Ledger,0,2; bank,🏦,Provider,2,1; q,📬,Events,1,2; rec,🔍,Reconcile,2,2', `
Requirements ~ Charge exactly once, never lose a record, and be able to prove it. ~ ~ ~ ~ ~ no double charge|no lost data|audit trail
Numbers ~ Assume one million payments a day, about twelve a second. ~ ~ ~ ~ ~ 1M a day|≈12/s|peak 120/s
Numbers ~ The volume is small. Correctness is the hard part. ~ ~ ~ ~ ~ correctness > speed
Request ~ Every payment request carries a unique idempotency key. ~ c,api ~ c>api ~ ~ api=key abc123 ~
Guard ~ The API records the key before doing anything else. ~ idem ~ api>idem ~ ~ idem=new ✓ ~
Charge ~ The service writes a pending entry, then calls the provider. ~ svc,led,bank ~ api>svc>led,svc>bank ~ ~ led=pending ~
Failure ~ The provider times out. Did the charge happen? Nobody knows yet. ~ ~ svc>bank ~ bank ~ led=unknown ❓ ~
Retry ~ Retry with the same key, so the provider cannot charge twice. ~ ~ svc>bank,bank>svc ~ ~ bank=same key ~ safe retry
Record ~ Success is written as balanced debit and credit entries. ~ ~ svc>led ~ ~ led=debit = credit ~ append only
Double tap ~ The customer taps pay again. The key is known, so return the first result. ~ ~ c>api>idem,idem>api>c ~ ~ idem=seen ✋ ~
Publish ~ An event tells receipts and shipping, after the ledger is safe. ~ q ~ svc>q ~ ~ q=paid ✓ ~
Verify ~ A nightly job compares our ledger with the provider's report. ~ rec ~ bank>rec,led>q>rec ~ ~ rec=match? ~ reconciliation
`);

// 5: notifications
Core.W('design-walkthroughs', 5, 'src,🛒,Services,0,0; api,🚪,Notify API,1,0; pref,⚙️,Preferences,2,0; r,🔀,Router,1,1; qp,📬,Push queue,0,2; qe,📬,Email queue,1,2; qs,📬,SMS queue,2,2; wp,📲,Push sender,0,3; we,✉️,Email sender,1,3; ws,💬,SMS sender,2,3; dlq,🪦,Dead letters,2,1', `
Requirements ~ Send push, email and text messages, and respect what users turned off. ~ ~ ~ ~ ~ push|email|SMS|opt outs
Numbers ~ Assume one hundred million notifications a day. ~ ~ ~ ~ ~ 100M a day|≈1.2k/s
Numbers ~ A flash sale can spike that many times over in a minute. ~ ~ ~ ~ ~ expect spikes
Accept ~ Services call one API and get an answer immediately. ~ src,api ~ src>api ~ ~ api=202 accepted ~
Filter ~ Preferences are checked, so muted users stay muted. ~ pref,r ~ api>r>pref ~ ~ pref=no SMS at night ~
Split ~ The router puts one copy on each channel's own queue. ~ qp,qe,qs ~ r>qp,r>qe,r>qs ~ ~ ~
Send ~ Each sender pulls at the rate its provider allows. ~ wp,we,ws ~ qp>wp,qe>we,qs>ws ~ ~ ~
Failure ~ The email provider goes down. Only the email queue grows. ~ ~ qp>wp,r>qe,qs>ws ~ we ~ qe=backlog 📈 ~ isolated
Retry ~ Retry with growing delays until the provider recovers. ~ ~ qe>we ~ ~ we=wait 1s 2s 4s ~
Give up ~ Messages that keep failing move to a dead letter queue for a human. ~ dlq ~ r>dlq ~ ~ dlq=inspect me ~
Dedupe ~ An event id stops the same alert being sent twice. ~ ~ src>api>r ~ ~ r=id seen ~
Trade-off ~ One time codes need a priority lane, ahead of marketing blasts. ~ ~ r>qs>ws ~ ~ qs=OTP first ~ priority queues
`);

// 6: autocomplete
Core.W('design-walkthroughs', 6, 'u,⌨️,You type,0,0; api,🚪,Suggest API,1,0; c,⚡,Edge cache,2,0; t,🌳,Prefix index,1,1; logs,📜,Search logs,0,2; agg,🧮,Aggregator,1,2; b,🏗️,Index builder,2,2; f,🧹,Safety filter,2,1', `
Requirements ~ Suggest the top five completions while the user is still typing. ~ ~ ~ ~ ~ top 5|per keystroke|feels instant
Numbers ~ Assume five hundred million suggestion requests a day. ~ ~ ~ ~ ~ 500M a day|≈5.8k/s
Numbers ~ The budget is about one hundred milliseconds, network included. ~ ~ ~ ~ ~ target ≈100 ms
Type ~ Each pause in typing sends the prefix to the API. ~ u,api ~ u>api ~ ~ u="doc" ~
Lookup ~ A prefix index stores the top results at every node, ready to read. ~ t ~ api>t,t>api>u ~ ~ t=doc → docker ~
Cache ~ Popular prefixes are answered from a cache near the user. ~ c ~ u>api>c,c>api>u ~ ~ c=hit ⚡ ~
Learn ~ Searches are logged, without slowing the request down. ~ logs ~ u>api>logs ~ ~ ~
Learn ~ A job counts popular queries, giving fresh ones more weight. ~ agg ~ logs>agg,logs>agg ~ ~ agg=trending ↑ ~
Build ~ A new index is built offline, then swapped in all at once. ~ b ~ agg>b>t ~ ~ t=new version ~
Safety ~ A filter removes harmful or private suggestions. ~ f ~ b>f>t ~ ~ f=blocked 🚫 ~
Scale ~ Split the index by first letters, with replicas of each part. ~ ~ api>t,api>t ~ ~ t=a-f · g-p · q-z ~ sharding
Trade-off ~ Suggestions can be hours old, which buys very fast reads. ~ ~ u>api>c ~ ~ ~ freshness|speed
`);

// 7: file storage
Core.W('design-walkthroughs', 7, 'a,💻,Laptop,0,0; api,🚪,Sync API,1,0; b,📱,Phone,2,0; meta,📇,Metadata,1,1; obj,🗄️,Chunk store,0,2; n,🔔,Notifier,2,1; ver,🕰️,Versions,2,2', `
Requirements ~ Upload files, sync every device, and keep old versions. ~ ~ ~ ~ ~ upload|sync|history
Numbers ~ A one gigabyte file in four megabyte chunks is about two hundred fifty pieces. ~ ~ ~ ~ ~ 1 GB file|4 MB chunks|≈250 pieces
Numbers ~ Small pieces mean a failed upload only repeats one piece. ~ ~ ~ ~ ~ resume, not restart
Chunk ~ The laptop splits the file and fingerprints every chunk. ~ a ~ ~ ~ a=#a1 #b2 #c3 ~
Compare ~ It asks the server which fingerprints are missing. ~ api,meta ~ a>api>meta,meta>api>a ~ ~ meta=have #a1 #b2 ~
Upload ~ Only the missing chunks are sent to storage. ~ obj ~ a>obj ~ ~ obj=+1 chunk ~ deduplication
Commit ~ The new file version is recorded as a list of chunks. ~ ~ a>api>meta ~ ~ meta=v2 = #a1 #b2 #c3 ~
Notify ~ Other devices get told that something changed. ~ b,n ~ meta>n>b ~ ~ n=ping ~
Sync ~ The phone downloads just the chunks it lacks. ~ ~ b>api>meta,obj>b ~ ~ b=1 chunk ✓ ~
Conflict ~ Two devices edit offline. Keep both copies and let a person choose. ~ ~ a>api>meta,b>api>meta ~ meta ~ meta=conflict ⚠️ ~
History ~ Old versions are just older chunk lists, so restoring is easy. ~ ver ~ meta>ver ~ ~ ver=v1 v2 v3 ~
Trade-off ~ Smaller chunks save bandwidth but create much more metadata. ~ ~ a>obj,a>api>meta ~ ~ ~ bandwidth|metadata size
`);
