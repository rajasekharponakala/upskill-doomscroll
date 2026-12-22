Core.T('Languages', `
@python|Python
Names point to objects ~ hub ~ [1, 2];a;b ~ b = a makes a second name, not a second list. ~ After b = a, appending to b changes a? ~ Yes ~ No
Generators ~ flow ~ call;yield one;pause;resume ~ Produce values on demand instead of building a list. ~ Generators save? ~ Memory ~ Disk
Decorators ~ layers ~ timing wrapper;your function;timing wrapper ends ~ Wrap behaviour around a function without editing it. ~ A decorator takes what? ~ A function ~ A thread
!Lazy imports in 3.15 ~ code ~ lazy import json;# module not loaded yet;json.dumps(data)  # loads now ~ Python 3.15, released October 2026, can defer a module until first use for faster startup. ~ When does a lazy module load? ~ On first use ~ At interpreter install
!UTF-8 by default ~ compare ~ Before 3.15,locale decides,surprises on Windows;3.15,UTF-8,same everywhere ~ Text files now default to UTF-8 unless you say otherwise. ~ Default encoding in 3.15? ~ UTF-8 ~ Latin-1

@java|Java
Write once, run on a JVM ~ flow ~ .java;javac;bytecode;JVM with JIT ~ Bytecode runs anywhere there is a JVM. ~ What does javac produce? ~ Bytecode ~ Machine code only
Garbage collection ~ cycle ~ Allocate;Mark reachable;Reclaim;Compact ~ Unreachable objects are freed for you. ~ When is an object collectable? ~ When unreachable ~ When old
Virtual threads ~ compare ~ Platform,one OS thread each,thousands;Virtual,multiplexed,millions ~ Simple blocking code that scales for I/O. ~ Virtual threads help most with? ~ I/O waiting ~ Heavy math
!Java 25 LTS, then 27 ~ timeline ~ Sep 2025: JDK 25 LTS;Sep 2026: JDK 27;Sep 2027: JDK 29 LTS planned ~ JDK 27 adds post-quantum key exchange in TLS 1.3. Teams on LTS plan for 29. ~ Which is an LTS release? ~ 25 ~ 27

@golang|Go
Goroutines and channels ~ queue ~ Producer;channel;Consumer ~ Share memory by communicating. ~ What passes values between goroutines? ~ A channel ~ A cookie
Errors are values ~ code ~ f, err := os.Open(p);if err != nil {;    return err;} ~ Handle failure where it happens. ~ How does Go usually report failure? ~ A returned error ~ Exceptions
Interfaces by shape ~ gate ~ io.Writer;+File;+Buffer;-int ~ Types satisfy an interface just by having its methods. ~ Need an implements keyword? ~ No ~ Yes
!Go 1.27 ~ grid ~ Generic methods;encoding/json/v2;uuid package;ML-DSA signatures ~ Released August 2026 with generic methods and post-quantum signatures. ~ What can methods declare since 1.27? ~ Type parameters ~ Base classes

@rust|Rust
Ownership ~ flow ~ a owns value;move to b;a unusable;b drops it ~ One owner at a time means no garbage collector. ~ After a move, can the old name be used? ~ No ~ Yes
Borrowing rules ~ compare ~ Shared,many readers,no writers;Mutable,one writer,no readers ~ The compiler rules out data races. ~ How many mutable borrows at once? ~ One ~ Unlimited
Result and ? ~ gate ~ ?;+Ok continues;-Err returns early ~ Errors are explicit and cheap to forward. ~ What does ? do on Err? ~ Returns it ~ Panics

@cpp|C++
RAII ~ flow ~ constructor acquires;use;scope ends;destructor releases ~ Tie resources to object lifetime and leaks vanish. ~ When is a destructor run? ~ At end of lifetime ~ At random
Smart pointers ~ compare ~ unique_ptr,one owner,move only;shared_ptr,counted owners,freed at zero ~ Prefer them over raw new and delete. ~ Default choice? ~ unique_ptr ~ shared_ptr
Move semantics ~ flow ~ big buffer;hand over pointer;source emptied ~ Transfer ownership instead of copying data. ~ Moving a vector copies elements? ~ No ~ Yes

@c|C Programming
Memory layout ~ layers ~ stack;free space;heap;globals;code ~ Stack for calls, heap for what you request. ~ malloc memory lives on the? ~ Heap ~ Stack
Pointers ~ flow ~ int x = 5;p = &x;*p = 9;x is 9 ~ A pointer stores an address. ~ What does &x give? ~ Address of x ~ Value of x
Buffer overflow ~ gate ~ Bounds check;+8 bytes into 8;-64 bytes into 8 ~ C will not stop you writing past the end. ~ Who checks array bounds in C? ~ The programmer ~ The language

@kotlin|Kotlin
Null safety ~ gate ~ Compiler;+String?  with ?.;-String = null ~ Nullability is part of the type. ~ Which type may hold null? ~ String? ~ String
Coroutines ~ flow ~ launch;suspend;thread freed;resume ~ Suspension is cheap concurrency. ~ suspend blocks the thread? ~ No ~ Yes
Data classes ~ code ~ data class User(val id: Int);val b = a.copy(id = 2);a == b  // false ~ Equality, copy and toString for free. ~ == on data classes compares? ~ Contents ~ Addresses

@php|PHP
Request lifecycle ~ flow ~ request;script runs;output;memory cleared ~ Each request starts fresh, which keeps failures contained. ~ Do variables persist between requests? ~ No ~ Yes
Prepared statements ~ gate ~ Database;+bound parameter;-string concatenation ~ Bind input so it can never become SQL. ~ Prevents injection? ~ Prepared statements ~ Longer queries
Composer ~ hub ~ composer.json;autoload;packages;lock file ~ Declare dependencies; lock exact versions. ~ Which pins versions? ~ composer.lock ~ index.php

@scala|Scala
Objects meet functions ~ compare ~ OOP,classes,traits;FP,immutability,higher-order functions ~ Scala blends both on the JVM. ~ val is? ~ Immutable binding ~ Mutable variable
Pattern matching ~ tree ~ match shape;Circle;Square;exhaustive check ~ Destructure and branch in one step. ~ Sealed traits let the compiler? ~ Warn on missing cases ~ Run faster disks
map and flatMap ~ flow ~ Option;map transforms;flatMap chains ~ Compose values that might be absent. ~ Mapping None gives? ~ None ~ An exception

@shell-bash|Shell / Bash
Pipes ~ flow ~ cat log;grep ERROR;sort;uniq -c ~ Small tools, joined by streams. ~ What does | connect? ~ stdout to stdin ~ two disks
Fail loudly ~ code ~ #!/usr/bin/env bash;set -euo pipefail;rm -rf -- "$dir" ~ Stop on errors and unset variables, and quote expansions. ~ Why quote "$dir"? ~ Spaces stay one argument ~ It runs faster
Exit codes ~ gate ~ &&;+exit 0 continues;-exit 1 stops ~ Zero means success. ~ Success code? ~ 0 ~ 1

@r-programming|R Programming
Vectorized thinking ~ flow ~ c(1,2,3);times 2;c(2,4,6) ~ Operate on whole vectors, not one item at a time. ~ R indexing starts at? ~ 1 ~ 0
Data frames ~ grid ~ columns: variables;rows: observations;each column one type;factors: categories ~ The core table structure of R. ~ A column holds? ~ One type ~ Any mix
Tidy pipeline ~ flow ~ filter;group_by;summarise;ggplot ~ Read analysis as a sentence. ~ Which aggregates groups? ~ summarise ~ filter

@swift-ui|Swift & Swift UI
Optionals ~ gate ~ if let;+value present;-nil skipped ~ Absence is explicit and checked. ~ Force unwrapping nil? ~ Crashes ~ Returns zero
Declarative views ~ cycle ~ State;body;User tap;Mutation ~ Change state and SwiftUI recomputes the view. ~ Local view state uses? ~ @State ~ @Global
Value types ~ compare ~ struct,copied,safe to share;class,referenced,identity ~ Prefer structs by default. ~ Assigning a struct makes? ~ A copy ~ An alias
!iOS 27 era ~ timeline ~ learn Swift;build with SwiftUI;iOS 27 shipped Sep 2026;test on current SDK ~ Target the current SDK and set a sensible minimum version. ~ iOS 27 shipped in? ~ 2026 ~ 2023
`);
