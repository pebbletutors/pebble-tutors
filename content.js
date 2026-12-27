// Pebble Tutors curriculum content: KS3, OCR GCSE J277, OCR A Level H446.
window.PEBBLE_LEVELS=[
{id:'ks3',name:'KS3',code:'KS3 Computing',sub:'National Curriculum, built as the on-ramp to OCR J277',comps:[{id:'k-f',part:'KS3',name:'Foundations',topics:[
 ['k1','KS3.1','Computational thinking & algorithms',[['Which term means removing unnecessary detail so you can focus on what matters?',['Decomposition','Abstraction','Iteration','Selection'],1,'Abstraction hides detail that is not needed to solve the problem.'],['In a flowchart, a diamond shape shows…',['A process','An input or output','A decision','Start or end'],2,'Diamonds are decisions with a yes/no branch.']]],
 ['k2','KS3.2','Programming in Python',[['What does print(3 + 4 * 2) output?',['14','11','10','9'],1,'Multiplication happens first: 4 × 2 = 8, then 3 + 8 = 11.'],['Which Python loop is normally used to repeat a set number of times?',['while','for','if','def'],1,'A for loop (often with range) is count-controlled.']]],
 ['k3','KS3.3','Binary & data representation',[['What is binary 1011 in denary?',['9','11','13','10'],1,'8 + 0 + 2 + 1 = 11.'],['How many bits are in one byte?',['4','8','16','1024'],1,'A byte is 8 bits; 4 bits is a nibble.']]],
 ['k4','KS3.4','Hardware & networks',[['Which component carries out a program’s instructions?',['RAM','CPU','Hard drive','Monitor'],1,'The CPU fetches, decodes and executes instructions.'],['A LAN covers…',['A small area such as a school','The whole world','Only wireless devices','One computer'],0,'Local Area Network: one site or building.']]],
 ['k5','KS3.5','Online safety & ethics',[['Which is the strongest password?',['password123','Fluffy2010','Tr4in!Cloud#Lamp','qwerty'],2,'Long, mixed characters and not a dictionary pattern.'],['Phishing is…',['A fake message trying to trick you into giving information','A virus that deletes files','A way to speed up Wi‑Fi','A backup method'],0,'Phishing uses social engineering, not code.']]]]}]},
{id:'gcse',name:'GCSE',code:'OCR J277',sub:'GCSE (9–1) Computer Science J277',comps:[
 {id:'g-p1',part:'Paper 1 (J277/01)',name:'Computer systems',topics:[
 ['g11','1.1','Systems architecture',[['Which register holds the address of the next instruction to fetch?',['MAR','MDR','Program Counter','Accumulator'],2,'The PC holds the next address; it is copied to the MAR.'],['Which change would usually improve CPU performance?',['Lower clock speed','More cores','Smaller cache','Fewer registers'],1,'More cores can run more instructions at once (if the task can be split).']]],
 ['g12','1.2','Memory and storage',[['Why is virtual memory used?',['To make RAM faster','Part of secondary storage acts as extra RAM when RAM is full','To store the BIOS','To back up files'],1,'It lets more programs run, but it is slower than RAM.'],['How many bits are needed to give 300 different colours a unique code?',['8','9','10','300'],1,'2⁸ = 256 is too few; 2⁹ = 512 is enough.']]],
 ['g13','1.3','Networks, connections and protocols',[['Which protocol is used to send email?',['SMTP','FTP','HTTP','IMAP'],0,'SMTP sends; IMAP and POP retrieve.'],['In a star topology every device connects to…',['Each other in a ring','A central switch','One backbone cable','The internet directly'],1,'If one cable fails, only that device is affected.']]],
 ['g14','1.4','Network security',[['SQL injection works by…',['Flooding a server with requests','Typing code into an input box that the database then runs','Guessing passwords repeatedly','Intercepting Wi‑Fi signals'],1,'Input validation and parameterised queries prevent it.'],['Which measure best stops a brute-force attack?',['Locking an account after several failed logins','A faster CPU','Defragmentation','Compressing files'],0,'Limiting attempts makes guessing impractical.']]],
 ['g15','1.5','Systems software',[['Which is a job of the operating system?',['Memory management','Writing essays','Editing photos','Designing websites'],0,'Also: peripheral management, user management, file management.'],['Defragmentation software…',['Moves file parts on a hard disk so they are stored together','Removes viruses','Compresses images','Encrypts data'],0,'Fewer head movements make reading faster (not needed for SSDs).']]],
 ['g16','1.6','Ethical, legal, cultural & environmental impacts',[['Which law makes unauthorised access to computer material illegal?',['Data Protection Act 2018','Computer Misuse Act 1990','Copyright, Designs and Patents Act 1988','Freedom of Information Act'],1,'Hacking is the first offence under the CMA.'],['Which law gives people rights over how their personal data is used?',['Computer Misuse Act 1990','Data Protection Act 2018','Copyright Act 1988','Equality Act 2010'],1,'The DPA 2018 is the UK’s implementation of GDPR.']]]]},
 {id:'g-p2',part:'Paper 2 (J277/02)',name:'Computational thinking, algorithms & programming',topics:[
 ['g21','2.1','Algorithms',[['A binary search only works if the list is…',['Unsorted','Sorted','An even length','Numbers only'],1,'It repeatedly halves a sorted list.'],['After one full pass of bubble sort on [5, 2, 4, 1] the list is…',['[1, 2, 4, 5]','[2, 4, 1, 5]','[2, 5, 4, 1]','[2, 4, 5, 1]'],1,'The 5 bubbles to the end: 2,5 → 4,5 → 1,5.']]],
 ['g22','2.2','Programming fundamentals',[['What is 17 MOD 5?',['3','2','3.4','12'],1,'17 = 3 × 5 + 2, so the remainder is 2.'],['Best data type for a phone number such as 07700900123?',['Integer','Real','String','Boolean'],2,'An integer would lose the leading zero, and you never do maths on it.']]],
 ['g23','2.3','Producing robust programs',[['Checking an age is between 11 and 18 is a…',['Range check','Presence check','Format check','Authentication'],0,'Range checks test upper and lower limits.'],['Testing with values at the very edge of the allowed range is called…',['Normal','Boundary','Invalid','Erroneous'],1,'e.g. 11 and 18, plus just outside (10 and 19).']]],
 ['g24','2.4','Boolean logic',[['A AND NOT B is TRUE when…',['A = 1, B = 1','A = 1, B = 0','A = 0, B = 0','A = 0, B = 1'],1,'A must be 1 and B must be 0.'],['Which gate gives a 1 only when both inputs are 0?',['AND','OR','NOR','NOT'],2,'NOR is NOT(A OR B).']]],
 ['g25','2.5','Programming languages and IDEs',[['A compiler…',['Translates the whole program to machine code before it runs','Translates and runs one line at a time','Only checks spelling','Is a high-level language'],0,'An interpreter works line by line.'],['Which IDE feature helps find logic errors by pausing the program?',['Breakpoints','Syntax highlighting','Auto-indent','Colour themes'],0,'Breakpoints let you step through and inspect variables.']]]]}]},
{id:'alevel',name:'A Level',code:'OCR H446',sub:'A Level Computer Science H446',comps:[
{id:'s1',part:'Component 01',name:'Components of a computer',topics:[
['c01','1.1.1','Processor components',[
 ['During the fetch stage, which register’s contents are copied into the MAR?',['Program Counter','Memory Data Register','Current Instruction Register','Accumulator'],0,'The PC holds the address of the next instruction, so it is copied to the MAR before memory is read.'],
 ['Which bus carries signals in one direction only?',['Address bus','Data bus','Control bus','All three'],0,'The CPU places addresses on the address bus; memory never sends addresses back.']],
 ['The ALU carries out arithmetic and logical operations; the Control Unit decodes instructions and sends control signals.','Registers: PC (address of next instruction), MAR (address to read or write), MDR (data just fetched or about to be written), CIR (instruction being decoded), ACC (results of calculations).','Fetch: PC → MAR, memory contents → MDR, PC incremented, MDR → CIR. Then the CU decodes and the instruction is executed.','The address bus is one-way, the data bus two-way, and the control bus carries signals such as read, write and clock.'],
 [['What does the CIR hold?','The instruction currently being decoded and executed.'],['Control Unit','Decodes instructions and sends control signals that coordinate the CPU, memory and I/O.']]],
['c02','1.1.1','Processor performance',[
 ['A computer has a 32-bit address bus. How many memory locations can it address?',['2³²','32','32²','2¹⁶'],0,'Each extra address line doubles the locations: 2³² is about 4.3 billion.'],
 ['Why might doubling the number of cores not double performance?',['Some tasks cannot be split into parallel parts, and cores must coordinate','Cores share one clock, so each runs at half speed','Extra cores switch off the cache','The operating system can only use one core'],0,'Speed-up depends on how much of the work can run in parallel.']],
 ['Clock speed is the number of fetch-decode-execute cycles per second, measured in GHz.','More cores help only when software can split work into parallel tasks.','Cache is small, fast memory close to the CPU (L1, L2, L3) holding frequently used data and instructions.','Pipelining overlaps the fetch, decode and execute of different instructions; a branch can force the pipeline to be flushed.','A wider data bus moves more bits per transfer; the address bus width sets how many locations can be addressed (2ⁿ).'],
 [['Cache','Small, very fast memory close to the CPU that avoids slower trips to RAM.'],['What empties a pipeline?','A branch or jump: instructions already fetched may be the wrong ones and are flushed.']]],
['c03','1.1.2','Types of processor',[
 ['What is the main feature of Harvard architecture?',['Separate memories and buses for instructions and data','One shared memory for instructions and data','Instructions are stored on disk','It has only one register'],0,'Separate paths let an instruction and data be fetched at the same time.'],
 ['Why are GPUs well suited to training machine learning models?',['Thousands of cores apply the same operation to lots of data at once','They have a higher clock speed than CPUs','They have more cache per core','They run the operating system'],0,'GPUs are built for massively parallel, repetitive calculations.']],
 ['Von Neumann: one memory and bus shared by data and instructions, which creates a bottleneck.','Harvard: separate instruction and data memories, common in embedded systems and digital signal processors. Modern CPUs mix the two, e.g. separate L1 caches.','CISC: many complex instructions, shorter programs, several cycles each. RISC: small set of simple one-cycle instructions, more registers, easier pipelining, lower power.','GPUs have many simple cores for parallel work: graphics, machine learning, scientific modelling.'],
 [['Von Neumann bottleneck','Instructions and data share one bus, so they cannot be fetched at the same time.'],['RISC vs CISC','RISC: few simple one-cycle instructions. CISC: many complex instructions and shorter programs.']]],
['c04','1.1.3','Input devices',[
 ['A warehouse wants to track pallets without needing line of sight. Which input technology fits best?',['RFID tags and readers','Barcodes','Optical mark recognition','Keyboard entry'],0,'RFID uses radio waves, so tags can be read through packaging and at a distance.'],
 ['Optical mark recognition (OMR) is best suited to…',['Reading marks in set positions, such as multiple-choice answer sheets','Turning printed text into editable text','Reading contactless cards','Recognising faces'],0,'OMR detects whether set positions are marked; OCR reads characters.']],
 ['Choose an input device to fit the problem: speed, accuracy, environment, cost and the users.','Barcode and QR scanners, OCR and OMR, RFID and NFC, touch screens, microphones, biometric scanners.','Sensors (temperature, light, pressure) send analogue signals that an ADC converts to digital data.'],
 [['OCR','Optical Character Recognition: turns images of text into editable text.'],['Why does a sensor need an ADC?','Sensors produce analogue signals; the computer needs digital data.']]],
['c05','1.1.3','Output devices',[
 ['Which output device turns an electrical signal into physical movement?',['Actuator','Sensor','Scanner','Microphone'],0,'Actuators (motors, valves, pistons) act on the world in control systems.'],
 ['A blind user needs to read text output. Which is most suitable?',['A refreshable braille display or screen reader','An OLED screen','A laser printer','A plotter'],0,'Output must suit the user’s needs.']],
 ['Output devices turn data into a form people can use: screens, printers, speakers, haptics.','Laser printers suit high volume; inkjets suit photos; 3D printers build objects layer by layer.','Actuators provide movement in control systems; braille displays and speech output support accessibility.'],
 [['Actuator','An output device that produces movement, e.g. a motor opening a valve.'],['3D printer use','Prototypes and custom parts built layer by layer from a CAD model.']]],
['c06','1.1.3','Storage devices',[
 ['Why is the bootstrap program stored in ROM?',['ROM is non-volatile, so the code is there when power comes on','ROM is faster than cache','Users can easily rewrite ROM','ROM has the largest capacity'],0,'The computer needs start-up instructions before anything is loaded into RAM.'],
 ['Which storage suits a laptop that needs to be durable and boot quickly?',['Solid state drive','Hard disk drive','DVD','Magnetic tape'],0,'SSDs have no moving parts and fast access times.']],
 ['Magnetic (HDD): cheap, high capacity, moving parts. Flash (SSD, USB): fast, robust, limited write cycles. Optical (CD, DVD, Blu-ray): cheap to distribute, low capacity, slow.','RAM is volatile read/write memory for running programs; ROM is non-volatile and holds start-up firmware.','Virtual storage appears to the user as one device but is spread across physical devices or the cloud.'],
 [['RAM vs ROM','RAM: volatile, read/write, holds running programs. ROM: non-volatile, read-only, holds start-up firmware.'],['Virtual storage','Storage that looks like one local device but is spread across devices or the cloud.']]]]},
{id:'s2',part:'Component 01',name:'Systems software',topics:[
['c07','1.2.1','Functions of an operating system',[
 ['When does the CPU check for interrupts?',['At the end of each fetch-decode-execute cycle','Only when a program finishes','Once every second','Only when a key is pressed'],0,'If an interrupt of higher priority is waiting, registers are saved and the ISR runs.'],
 ['Which scheduling algorithm can leave long jobs waiting forever?',['Shortest job first','Round robin','First come first served','None of these'],0,'Short jobs keep jumping ahead, so long jobs can starve.']],
 ['The OS manages memory, processors, peripherals, files, security and the user interface.','Paging splits memory into fixed-size pages; segmentation uses variable-size logical segments; virtual memory uses disk as extra RAM, which can cause disk thrashing.','Interrupts are checked at the end of each cycle. Registers are pushed onto a stack, the Interrupt Service Routine runs, then registers are restored.','Scheduling algorithms: round robin, first come first served, shortest job first, shortest remaining time, multi-level feedback queues.'],
 [['Paging vs segmentation','Paging: equal, fixed-size physical blocks. Segmentation: variable-size logical blocks.'],['Disk thrashing','So much swapping between RAM and virtual memory that the computer slows dramatically.']]],
['c08','1.2.1','Types of operating system',[
 ['Which type of OS must respond to input within a guaranteed time?',['Real-time','Distributed','Multi-user','Embedded'],0,'e.g. aircraft autopilots and car airbag controllers.'],
 ['What does the BIOS do first when a PC is switched on?',['Runs a power-on self-test (POST) of the hardware','Opens the user’s documents','Compiles the operating system','Defragments the disk'],0,'After POST it loads the bootstrap program that starts the OS.']],
 ['Distributed: one job spread over several computers that appear as one. Embedded: dedicated, limited resources. Multi-tasking: tasks appear simultaneous through time slicing. Multi-user: many users share one system fairly. Real-time: guaranteed response times.','BIOS: tests the hardware and loads the OS.','Device drivers translate OS instructions for specific hardware. Virtual machines emulate a computer, e.g. to run another OS or intermediate code.'],
 [['Device driver','Software that lets the OS communicate with a specific piece of hardware.'],['Virtual machine','Software that emulates a computer, e.g. to run another OS or bytecode.']]],
['c09','1.2.2','The nature of applications',[
 ['Which of these is a utility program?',['Antivirus software','A spreadsheet','A browser game','A presentation app'],0,'Utilities maintain and protect the system.'],
 ['A main drawback of bespoke software is that…',['It is expensive and slow to develop','It cannot be customised','Anyone can read the source code','Millions of users report its bugs'],0,'Off-the-shelf software is cheaper and ready now, but less tailored.']],
 ['Systems software runs the computer (OS, utilities, translators, libraries); application software does tasks for the user.','Utilities include compression, defragmentation, backup, antivirus and disk clean-up.','Open source: code can be viewed and changed, free, community support. Closed source: licensed, supported, code hidden.'],
 [['Open source','Source code anyone can view, change and share under its licence.'],['Utility software','Systems software for maintenance: backup, compression, defragmentation, antivirus.']]],
['c10','1.2.2','Programming language translators',[
 ['Which stage of compilation removes comments and white space and builds the symbol table?',['Lexical analysis','Syntax analysis','Code generation','Optimisation'],0,'The lexer turns source code into tokens.'],
 ['Why do some compilers produce bytecode?',['The same code can run on any machine with a virtual machine','It makes the source code readable','It removes the need for a CPU','Bytecode never contains errors'],0,'Bytecode gives portability, e.g. Java.']],
 ['Assembler: assembly to machine code, one to one. Compiler: whole program to object code, fast to run, source hidden. Interpreter: line by line, stops at the first error, needs the interpreter every run.','Stages of compilation: lexical analysis, syntax analysis (abstract syntax tree), code generation, optimisation.','Linkers join object code and libraries; loaders place programs in memory; libraries can be static or dynamic.'],
 [['Linker','Combines compiled object code with library code into one executable.'],['Compiler vs interpreter','Compiler: translates once, runs fast. Interpreter: translates each run, easier to debug.']]]]},
{id:'s3',part:'Component 01',name:'Software development',topics:[
['c11','1.2.3','Systems analysis methods',[
 ['Which methodology is driven by identifying and managing risk in each loop?',['Spiral model','Waterfall','Rapid application development','Extreme programming'],0,'Each spiral plans, analyses risk, builds and evaluates.'],
 ['Pair programming and writing tests first are features of…',['Extreme programming','Waterfall','The spiral model','Big bang'],0,'XP also uses short releases and a customer on the team.']],
 ['Waterfall: stages in order, each signed off. Suits fixed requirements, but users see results late.','Agile: short iterations, working software early, frequent feedback.','Extreme programming: pair programming, test-driven development, frequent small releases.','Spiral: risk-driven loops, for large, risky projects. RAD: prototypes refined with users in time-boxed iterations.'],
 [['Waterfall drawback','Users see the product late, so misunderstood requirements are costly to fix.'],['RAD','Rapid Application Development: build and refine prototypes with users in time-boxed iterations.']]],
['c12','1.2.3','Writing and following algorithms',[
 ['What is a trace table used for?',['Recording variable values step by step to follow or test an algorithm','Drawing a flowchart','Compiling pseudocode','Storing a database'],0,'Each row shows variable values after a step.'],
 ['x = 1, then FOR i = 1 TO 3: x = x * 2. What is x after the loop?',['8','6','3','16'],0,'x goes 1 → 2 → 4 → 8.']],
 ['A good algorithm has clear, precise steps, gives the correct output for any valid input, finishes in a finite number of steps and is efficient.','Pseudocode describes an algorithm without a specific language; OCR uses its own exam reference language.','Use trace tables to follow algorithms and find logic errors.'],
 [['Properties of a good algorithm','Unambiguous steps, correct for all valid inputs, finite, efficient.'],['Three programming constructs','Sequence, selection and iteration.']]],
['c13','1.2.4','Programming paradigms',[
 ['SQL is an example of which paradigm?',['Declarative','Procedural','Object-oriented','Assembly'],0,'You describe the result you want, not the steps.'],
 ['Which OO concept hides an object’s attributes so they can only be changed through its methods?',['Encapsulation','Inheritance','Polymorphism','Iteration'],0,'Private attributes plus public methods.']],
 ['A paradigm is a style of programming: procedural, object-oriented, declarative (functional and logic) and low-level.','Procedural: a sequence of instructions in procedures and functions, with local and global variables.','Object-oriented: classes, objects, methods, attributes, inheritance, encapsulation, polymorphism.'],
 [['Declarative programming','State what result you want and the language works out how, e.g. SQL, Prolog.'],['Polymorphism','The same method name behaves differently depending on the object’s class.']]],
['c14','1.2.4','Assembly language',[
 ['In indirect addressing, the operand holds…',['The address of a location that holds the address of the data','The data itself','The address of the data','An offset added to the index register'],0,'Indirect means one extra step: follow the address to find the real address.'],
 ['Which Little Man Computer instruction branches only when the accumulator is zero?',['BRZ','BRP','BRA','HLT'],0,'BRZ = branch if zero; BRP = branch if zero or positive; BRA = always.']],
 ['Mnemonics map one to one onto machine code instructions.','Little Man Computer: ADD, SUB, STA, LDA, BRA, BRZ, BRP, INP, OUT, HLT, DAT.','Addressing modes: immediate (the operand is the value), direct (the operand is the address), indirect (the operand points to the address), indexed (address = operand + index register).'],
 [['Immediate addressing','The operand is the actual value, e.g. ADD #5 adds 5.'],['Indexed addressing','Effective address = operand + index register; used to step through arrays.']]]]},
{id:'s4',part:'Component 01',name:'Exchanging data',topics:[
['c15','1.3.1','Compression, encryption and hashing',[
 ['Which type of compression should be used on a file of program source code?',['Lossless','Lossy','Either works equally well','Neither'],0,'Losing even one character would break the program.'],
 ['Using asymmetric encryption, a message to Sam is encrypted with…',['Sam’s public key','Sam’s private key','The sender’s private key','A shared secret key'],0,'Only Sam’s private key can decrypt it.']],
 ['Lossless compression restores the original exactly (run length encoding, dictionary coding); lossy removes data for good (JPEG, MP3).','Symmetric encryption uses one shared key, so the key must be exchanged safely; asymmetric uses a public key to encrypt and a private key to decrypt.','Hashing is one-way and gives a fixed-length output: used for passwords, hash tables and integrity checks.'],
 [['Run length encoding','Stores repeated data as a value plus a count, e.g. WWWWBB → 4W2B.'],['Why store password hashes?','A stolen database does not reveal passwords; a login attempt is hashed and compared.']]],
['c16','1.3.2','Database concepts',[
 ['A many-to-many relationship between Student and Course is resolved by…',['Adding a link table such as Enrolment','Merging the two tables','Removing the primary keys','Using a flat file'],0,'The link table turns it into two one-to-many relationships.'],
 ['Referential integrity ensures that…',['Every foreign key value matches an existing primary key','Every field has a value','Passwords are hashed','Data is backed up'],0,'You cannot link to, or delete, a record that others depend on.']],
 ['A flat file holds all data in one table; a relational database links tables to reduce redundancy.','Keys: primary (unique), foreign (links to another table’s primary key), secondary (indexed for searching), composite (more than one attribute).','Entity relationship diagrams show one-to-one, one-to-many and many-to-many relationships.'],
 [['Foreign key','An attribute that is the primary key of another table, creating a link.'],['Secondary key','A non-unique attribute indexed for fast searching, e.g. surname.']]],
['c17','1.3.2','Relational databases and normalisation',[
 ['A table with key (OrderID, ProductID) also stores ProductName. Which normal form does it fail?',['Second normal form (partial dependency)','First normal form','Only third normal form','None'],0,'ProductName depends on ProductID alone, not the whole key.'],
 ['Which describes third normal form?',['In 2NF, and no non-key attribute depends on another non-key attribute','It has no primary key','Every attribute is a key','It contains repeating groups'],0,'“The key, the whole key and nothing but the key.”']],
 ['Normalisation removes redundancy and update anomalies.','1NF: atomic values, no repeating groups, a primary key. 2NF: no partial dependencies. 3NF: no transitive dependencies.','Indexes on secondary keys speed up searches.'],
 [['Transitive dependency','A non-key attribute depends on another non-key attribute; removed in 3NF.'],['Why normalise?','To remove redundancy and update anomalies and keep data consistent.']]],
['c18','1.3.2','Introduction to SQL',[
 ['Which query lists Year 13 students’ names in alphabetical order?',['SELECT Name FROM Student WHERE Year = 13 ORDER BY Name','SELECT Student FROM Name WHERE Year = 13 ORDER BY Name','SELECT Name WHERE Year = 13 FROM Student SORT Name','SELECT * FROM Student ORDER BY Year = 13'],0,'SELECT fields FROM table WHERE condition ORDER BY field.'],
 ['What does WHERE Surname LIKE ‘Sm%’ match?',['Any surname starting with Sm','Exactly “Sm%”','Surnames ending in Sm','Any value containing %'],0,'% stands for any number of characters.']],
 ['SELECT … FROM … WHERE … ORDER BY … ASC or DESC.','Conditions use =, <>, <, >, BETWEEN, LIKE with wildcards, AND, OR.','JOIN combines tables on matching keys: … JOIN Orders ON Customer.CustID = Orders.CustID.'],
 [['INNER JOIN','Returns rows from two tables where the join condition matches.'],['ORDER BY … DESC','Sorts results from highest to lowest.']]],
['c19','1.3.2','Defining and updating tables using SQL',[
 ['What happens if you run UPDATE Pupil SET Form = ‘13B’ with no WHERE clause?',['Every row’s Form becomes 13B','Nothing happens','Only the first row changes','It always gives an error'],0,'Without WHERE, the update applies to the whole table.'],
 ['Which statement adds a new record?',['INSERT INTO','ADD RECORD','UPDATE','ALTER TABLE'],0,'INSERT INTO Pupil (…) VALUES (…).']],
 ['CREATE TABLE defines fields, data types, PRIMARY KEY and NOT NULL.','ALTER TABLE adds, changes or drops columns; DROP TABLE removes the table.','INSERT INTO adds rows; UPDATE … SET … WHERE changes them; DELETE FROM … WHERE removes them.'],
 [['DELETE vs DROP','DELETE FROM removes rows; DROP TABLE removes the table and its structure.'],['ALTER TABLE','Changes structure, e.g. ALTER TABLE Pupil ADD Email VARCHAR(50).']]],
['c20','1.3.2','Transaction processing',[
 ['Money leaves one account but a crash stops it reaching the other. Which ACID property prevents this?',['Atomicity','Isolation','Durability','Consistency'],0,'A transaction completes fully or not at all.'],
 ['Why is record locking used in a multi-user database?',['To stop two users updating the same record at once and losing an update','To encrypt records','To speed up searches','To back up data'],0,'A locked record is released when the first update completes.']],
 ['Data is captured by forms, OCR/OMR, sensors and electronic data interchange, and exchanged as CSV, XML or JSON.','ACID: Atomicity (all or nothing), Consistency (rules kept), Isolation (transactions don’t interfere), Durability (committed changes survive failures).','Record locking prevents lost updates but can cause deadlock. Redundancy duplicates data or hardware so the system keeps running.'],
 [['Durability','A committed transaction stays committed, even after a crash.'],['Deadlock','Two transactions each wait for a record the other has locked.']]]]},
{id:'s5',part:'Component 01',name:'Networks and web technologies',topics:[
['c21','1.3.3','Structure of the Internet',[
 ['What does the Domain Name System do?',['Translates domain names into IP addresses','Encrypts web traffic','Assigns MAC addresses','Stores web pages'],0,'DNS servers resolve names through a hierarchy of servers.'],
 ['How many bits are in an IPv6 address?',['128','32','64','48'],0,'IPv4 uses 32 bits; IPv6 uses 128.']],
 ['The Internet is a network of networks; the World Wide Web is a service of linked pages that runs on it.','A URL has a protocol, domain name and path. Domains are organised in a hierarchy: root, top-level (.uk), second-level (.co), name.','LAN: small area, owned infrastructure. WAN: large area, often leased lines.'],
 [['URL','Uniform Resource Locator: protocol, domain and path of a resource.'],['LAN vs WAN','LAN: small area, own infrastructure. WAN: large area, third-party links.']]],
['c22','1.3.3','Internet communication',[
 ['Which TCP/IP layer adds port numbers and splits data into numbered packets?',['Transport','Application','Internet','Link'],0,'TCP also requests missing packets to be resent.'],
 ['An advantage of packet switching over circuit switching is that…',['Lines are shared efficiently and packets can route around failures','Packets always arrive in order','A dedicated line is reserved','No header data is needed'],0,'Packets are reassembled using sequence numbers.']],
 ['Circuit switching reserves a path for the whole call; packet switching sends packets (header: source, destination, sequence number, checksum) along any route.','Hardware: NIC, switch (forwards by MAC address), router (between networks by IP address), wireless access point, gateway.','TCP/IP stack: application (HTTP, FTP, SMTP), transport (TCP, ports), internet (IP, routing), link (physical transmission, MAC).','Email: SMTP sends; POP3 or IMAP retrieves.'],
 [['Router','Forwards packets between networks using IP addresses and routing tables.'],['IMAP vs POP3','IMAP keeps email on the server and syncs devices; POP3 downloads it.']]],
['c23','1.3.3','Network security and threats',[
 ['Which malware spreads across a network by itself, without attaching to a file?',['Worm','Virus','Trojan','Spyware'],0,'Worms self-replicate through network vulnerabilities.'],
 ['A firewall blocks all traffic on port 23. This is an example of…',['Packet filtering','Proxy caching','Encryption','Hashing'],0,'Rules allow or block packets by address, port or protocol.']],
 ['Firewalls filter traffic between networks using rules on IP address, port and protocol.','Proxy servers act for clients: they hide IP addresses, cache pages and filter content. Encryption (e.g. TLS) protects data in transit.','Virus: attaches to files and needs a user to spread. Worm: spreads itself. Trojan: disguised as useful software. They exploit unpatched software, weak passwords and social engineering.'],
 [['Proxy server','Acts for clients: hides their IP addresses, caches pages, filters content.'],['Trojan','Malware disguised as legitimate software; it does not replicate itself.']]],
['c24','1.3.4','HTML and CSS',[
 ['Which CSS selector targets the element with id="menu"?',['#menu','.menu','menu','*menu'],0,'# selects an id; . selects a class.'],
 ['Why use an external style sheet?',['One file styles every page, so changes are quick and consistent','It runs JavaScript','It is needed for images','It hides the HTML'],0,'Link it with <link rel="stylesheet" href="style.css">.']],
 ['HTML gives structure and content: html, head, title, body, h1–h6, p, img, a, div, ol, ul, li, form.','CSS gives appearance: colour, background-color, font-family, font-size, border, width, height.','CSS can be inline, in a <style> block, or in an external file.'],
 [['class vs id','A class can be used on many elements (.name); an id is unique on a page (#name).'],['<a href="…">','Creates a hyperlink to the address in href.']]],
['c25','1.3.4','Web forms and JavaScript',[
 ['Which JavaScript changes the text inside <p id="msg">?',['document.getElementById("msg").innerHTML = "Hi"','print("msg", "Hi")','msg.write("Hi")','getElementByClass("msg") = "Hi"'],0,'getElementById finds the element; innerHTML sets its contents.'],
 ['Why must data checked by JavaScript also be checked on the server?',['Client-side code can be turned off or bypassed','JavaScript cannot check lengths','Servers cannot read forms otherwise','Browsers delete checked data'],0,'Never trust input from the client.']],
 ['Form controls: text, password, radio buttons, checkboxes, drop-downs, submit.','JavaScript runs in the browser: validating input, responding to events and changing page content.','Client-side validation gives quick feedback and reduces server load, but the server must still validate.'],
 [['Client-side validation','Checks input in the browser before sending: quick feedback but can be bypassed.'],['Radio button vs checkbox','Radio: choose one from a group. Checkbox: choose any number.']]],
['c26','1.3.4','Search engine indexing',[
 ['In PageRank, a link from a page with many outbound links is worth…',['Less, because its rank is shared among all its links','More','The same as any link','Nothing'],0,'Each page shares its rank across its outbound links.'],
 ['What does a web crawler do?',['Follows links to find pages and add them to the index','Ranks adverts','Blocks malicious sites','Translates pages'],0,'Crawlers record keywords, their positions and metadata.']],
 ['Crawlers (spiders) follow links and build an index of pages and keywords.','PageRank rates a page by the number and quality of pages linking to it.','PR(A) = (1 − d) + d × (PR(T1)/C(T1) + … + PR(Tn)/C(Tn)), with damping factor d usually 0.85; it is repeated until values settle.'],
 [['PageRank formula','PR(A) = (1 − d) + d(PR(T1)/C(T1) + … ); C is a page’s number of outbound links.'],['Damping factor','The chance a surfer keeps following links rather than jumping to a random page.']]],
['c27','1.3.4','Client-server and peer-to-peer',[
 ['Which task must be done server-side?',['Checking a password against the user database','Animating a menu','Checking a field is not empty','Changing a button colour on hover'],0,'The database and its secrets must stay on the server.'],
 ['A strength of peer-to-peer networks is that…',['There is no single point of failure; files come from many peers','Backups are easy to centralise','Security is managed in one place','Servers are always faster'],0,'Each peer acts as client and server.']],
 ['Client-server: a central server provides services; easier security, backups and management, but costly and a single point of failure.','Peer-to-peer: every computer is client and server; cheap and resilient, harder to secure and back up.','Client-side processing (JavaScript) reduces server load but its code can be seen and changed; server-side processing is secure and consistent but adds server load.'],
 [['Server-side processing','Code run on the web server, e.g. database queries; hidden from users.'],['Peer-to-peer','Every computer is both client and server, sharing resources directly.']]]]},
{id:'s6',part:'Component 01',name:'Data types',topics:[
['c28','1.4.1','Primitive data types, binary and hexadecimal',[
 ['What is hexadecimal 3F in denary?',['63','36','315','47'],0,'3 × 16 + 15 = 63.'],
 ['What is denary 200 in 8-bit binary?',['11001000','11000100','10101000','11101000'],0,'128 + 64 + 8 = 200.']],
 ['Primitive data types: integer, real (float), Boolean, character, string.','Convert between binary, denary and hexadecimal; each hex digit stands for 4 bits.','Hex is used because it is shorter and easier to read than binary: colour codes, MAC addresses, memory addresses.'],
 [['Why use hex?','Shorter and easier to read than binary; each digit is exactly 4 bits.'],['Primitive data types','Integer, real/float, Boolean, character, string.']]],
['c29','1.4.1','ASCII and Unicode',[
 ['How many characters can 7-bit ASCII represent?',['128','127','256','64'],0,'2⁷ = 128.'],
 ['How many bytes are in 1 KiB?',['1024','1000','1024 bits','8000'],0,'Kibi = 2¹⁰; kilo = 10³.']],
 ['A bit is 0 or 1, a nibble 4 bits, a byte 8 bits; n bits give 2ⁿ values.','Binary prefixes: Ki 2¹⁰, Mi 2²⁰, Gi 2³⁰, Ti 2⁴⁰.','ASCII uses 7 bits (128 characters); Unicode covers every writing system and emoji. The character "7" is not stored as the number 7.'],
 [['Unicode','A character set with codes for virtually every writing system; ASCII is a subset.'],['"7" vs 7','The character "7" has code 55 (0110111); the number 7 is 00000111.']]],
['c30','1.4.1','Binary arithmetic',[
 ['What is the range of 8-bit two’s complement?',['−128 to +127','−127 to +127','0 to 255','−256 to +255'],0,'The most significant bit is worth −128.'],
 ['What is fixed point binary 0110.1100 in denary?',['6.75','6.5','6.12','12.75'],0,'4 + 2 + 0.5 + 0.25 = 6.75.']],
 ['Binary addition: 1 + 1 = 10, 1 + 1 + 1 = 11; a carry out of the top bit is overflow.','Sign and magnitude: the first bit shows the sign. Two’s complement: the first bit has a negative place value; negate by flipping bits and adding 1.','Subtract by adding the two’s complement. Fixed point: bits after the point are worth ½, ¼, ⅛…'],
 [['Negate in two’s complement','Flip every bit, then add 1.'],['Overflow','A result too large to fit in the available bits.']]],
['c31','1.4.1','Floating point arithmetic',[
 ['Which two’s complement mantissa is normalised?',['0.1011000','0.0101100','1.1010000','0.0000110'],0,'Positive mantissas start 0.1; negative ones start 1.0.'],
 ['With a fixed total number of bits, giving more bits to the exponent…',['Increases range but reduces precision','Increases precision but reduces range','Increases both','Changes nothing'],0,'Mantissa bits set precision; exponent bits set range.']],
 ['Floating point stores a mantissa and an exponent, both in two’s complement.','Normalising (0.1… or 1.0…) gives the most precision and one unique form.','To add or subtract, match the exponents, add the mantissas, then normalise. Underflow: too close to zero to store; overflow: too large.'],
 [['Normalised floating point','Positive mantissa starts 0.1, negative starts 1.0: maximum precision.'],['Underflow','A number too close to zero to represent, so it becomes 0.']]],
['c32','1.4.1','Bitwise manipulation and masks',[
 ['Which operation sets bit 0 to 1 without changing the other bits?',['OR with 00000001','AND with 00000001','XOR with 11111110','AND with 11111110'],0,'OR with 1 sets a bit; OR with 0 leaves it alone.'],
 ['A logical shift left by 2 places on 00010110 gives…',['01011000','00000101','10110000','01011001'],0,'Shifting left by 2 multiplies by 4: 22 → 88.']],
 ['Logical shifts fill with zeros: left multiplies by 2, right divides by 2. Arithmetic shift right keeps the sign bit. Circular shifts wrap bits round.','AND masks clear or test bits; OR masks set bits; XOR masks flip bits.'],
 [['AND mask','Keeps bits where the mask is 1 and clears them where it is 0.'],['XOR mask','Flips the bits where the mask is 1.']]]]},
{id:'s7',part:'Component 01',name:'Data structures',topics:[
['c33','1.4.2','Arrays, tuples and records',[
 ['A tuple differs from a list because a tuple…',['Is immutable','Can only hold integers','Must be sorted','Has no index'],0,'Once created, a tuple’s elements cannot be changed.'],
 ['A 2D array has 3 rows and 5 columns. How many elements does it hold?',['15','8','24','35'],0,'3 × 5 = 15.']],
 ['Array: fixed size, one data type, indexed (usually from 0), up to three dimensions.','Record: related fields of different types. Tuple: ordered, immutable, mixed types.'],
 [['Record','Related fields that can be different data types, e.g. name (string), age (integer).'],['Tuple','An ordered, immutable collection, possibly of mixed types.']]],
['c34','1.4.2','Queues',[
 ['In a circular queue of size 8 with rear = 7, where does the next item go (if there is space)?',['Index 0','Index 8','Index 7','Nowhere: it is always full'],0,'(7 + 1) MOD 8 = 0.'],
 ['Which of these uses a queue?',['Print jobs waiting for a printer','Undo in a word processor','Recursion return addresses','Reversing a string'],0,'First in, first out.']],
 ['A queue is an abstract data type: first in, first out. Items join at the rear and leave from the front.','Linear queues waste space; circular queues wrap round using MOD; priority queues release items by priority.','Operations: enQueue, deQueue, isEmpty, isFull.'],
 [['Abstract data type','A logical description of data and operations, independent of implementation.'],['Priority queue','Items leave by priority; equal priorities leave in arrival order.']]],
['c35','1.4.2','Lists and linked lists',[
 ['To delete a node from a linked list you…',['Change the previous node’s pointer to skip it and return it to the free list','Shift every later item one place left','Sort the list','Set the start pointer to null'],0,'Only pointers change; no data moves.'],
 ['A drawback of a linked list compared with an array is that…',['You cannot jump straight to an item by index; you must follow pointers','It cannot grow','Inserting moves every item','It only holds numbers'],0,'Access is sequential from the start pointer.']],
 ['A list can be static (an array) or dynamic.','A linked list is nodes holding data and a pointer to the next node, with a start pointer and a free-space list; the last pointer is null.','Insert and delete by changing pointers; traverse by following them from the start.'],
 [['Linked list node','Holds data plus a pointer to the next node.'],['Static vs dynamic structure','Static: fixed size. Dynamic: grows and shrinks at run time using the heap.']]],
['c36','1.4.2','Stacks',[
 ['Push 4, push 7, pop, push 2, then peek. What does peek return?',['2','7','4','Nothing'],0,'7 was popped, then 2 was pushed on top.'],
 ['What goes in a stack frame when a subroutine is called?',['Return address, parameters and local variables','Only global variables','The whole program','The next interrupt'],0,'Frames are popped when subroutines return.']],
 ['A stack is last in, first out: push, pop, peek, isEmpty, isFull, with a top pointer.','Uses: subroutine calls, undo, backtracking, evaluating Reverse Polish, reversing data.','Popping an empty stack is underflow; pushing onto a full one is overflow.'],
 [['Stack underflow','Trying to pop from an empty stack.'],['peek','Returns the top item without removing it.']]],
['c37','1.4.2','Hash tables',[
 ['Key 47, table size 10, hash = key MOD 10. Slot 7 is full. Using linear probing, where does 47 go?',['The next free slot after 7, e.g. slot 8','Always slot 0','Slot 47','It is rejected'],0,'Linear probing checks the following slots in turn.'],
 ['Why do hash tables give fast look-ups?',['The address is calculated from the key instead of searching','They keep items sorted','They store items on disk','They use binary search'],0,'Ideally a look-up takes constant time, O(1).']],
 ['A hash function turns a key into an address; good functions spread keys evenly.','A collision is two keys hashing to the same address: handle it by rehashing (probing) or chaining.','A dictionary stores key–value pairs and is usually built on hashing.'],
 [['Collision','Two keys hash to the same address.'],['Dictionary','An abstract data type of key–value pairs, looked up by key.']]],
['c38','1.4.2','Graphs',[
 ['Which representation uses less memory for a sparse graph?',['Adjacency list','Adjacency matrix','They use the same','Neither can store sparse graphs'],0,'A matrix stores every possible edge.'],
 ['In an undirected graph, the adjacency matrix is…',['Symmetric about the leading diagonal','All zeros','One row long','Only used for weights'],0,'An edge A–B appears at [A][B] and [B][A].']],
 ['Graphs have vertices (nodes) and edges (arcs); they can be directed or undirected, weighted or unweighted.','Uses: maps, computer networks, social networks.','Adjacency matrix: fast edge look-up, good for dense graphs. Adjacency list: saves space for sparse graphs.'],
 [['Weighted graph','Each edge carries a value such as distance, time or cost.'],['Adjacency matrix','A 2D table where [i][j] shows whether (or how strongly) vertex i links to j.']]],
['c39','1.4.2','Trees',[
 ['Which traversal of a binary search tree outputs values in ascending order?',['In-order','Pre-order','Post-order','Breadth-first'],0,'Left, node, right.'],
 ['Insert 50, 30, 70, 20 into an empty binary search tree. Where is 20?',['Left child of 30','Right child of 50','Left child of 70','The root'],0,'20 < 50 → go left to 30; 20 < 30 → left child of 30.']],
 ['A rooted tree has a root, children, parents and leaves, and no cycles. A binary tree node has at most two children.','In a binary search tree, left < node < right; searching takes O(log n) if the tree is balanced.','Traversals: pre-order (node, left, right), in-order (left, node, right), post-order (left, right, node).'],
 [['Leaf node','A node with no children.'],['Post-order traversal','Left, right, then node; e.g. to delete a tree or produce Reverse Polish.']]]]},
{id:'s8',part:'Component 01',name:'Boolean algebra',topics:[
['c40','1.4.3','Logic gates and truth tables',[
 ['A XOR B is 1 when…',['Exactly one input is 1','Both inputs are 1','Both inputs are 0','At least one input is 0'],0,'XOR outputs 1 when the inputs differ.'],
 ['How many rows does a truth table with 3 inputs have?',['8','6','3','9'],0,'2³ = 8.']],
 ['Gates: AND (∧), OR (∨), NOT (¬), XOR (⊻), plus NAND and NOR.','Build truth tables for circuits, write expressions from circuits and draw circuits from expressions.'],
 [['XOR','Exclusive OR: output 1 when the inputs differ.'],['NAND','NOT AND: output 0 only when all inputs are 1.']]],
['c41','1.4.3','Simplifying Boolean expressions',[
 ['Simplify A ∨ (A ∧ B).',['A','B','A ∧ B','A ∨ B'],0,'Absorption law.'],
 ['By De Morgan’s law, ¬(A ∨ B) equals…',['¬A ∧ ¬B','¬A ∨ ¬B','A ∧ B','¬A ∨ B'],0,'Break the line, change the sign.']],
 ['De Morgan: ¬(A ∧ B) = ¬A ∨ ¬B and ¬(A ∨ B) = ¬A ∧ ¬B.','Commutation, association, distribution: A ∧ (B ∨ C) = (A ∧ B) ∨ (A ∧ C).','Absorption: A ∨ (A ∧ B) = A. Double negation: ¬¬A = A.'],
 [['De Morgan’s laws','¬(A ∧ B) = ¬A ∨ ¬B; ¬(A ∨ B) = ¬A ∧ ¬B.'],['Absorption','A ∨ (A ∧ B) = A and A ∧ (A ∨ B) = A.']]],
['c42','1.4.3','Karnaugh maps',[
 ['Why are Karnaugh map columns ordered 00, 01, 11, 10?',['So neighbouring cells differ by one bit (Gray code)','To follow denary order','To make the map symmetric','Because 10 is largest'],0,'Neighbours differing by one variable can be grouped.'],
 ['Which group size is NOT allowed in a Karnaugh map?',['3','1','2','4'],0,'Groups must be powers of two.']],
 ['A Karnaugh map lays out a truth table using Gray code so neighbours differ by one bit.','Group 1s in rectangles of 1, 2, 4 or 8, as large as possible; groups may overlap and wrap round the edges.','Each group gives one term: keep the variables that do not change within it.'],
 [['K-map grouping rules','Groups of 1, 2, 4 or 8; rectangles; as large as possible; overlaps and wrapping allowed.'],['Gray code','A sequence where neighbours differ by one bit: 00, 01, 11, 10.']]],
['c43','1.4.3','Adders and D-type flip-flops',[
 ['Which gate produces the carry output of a half adder?',['AND','XOR','OR','NOT'],0,'Sum = A XOR B; carry = A AND B.'],
 ['When does an edge-triggered D-type flip-flop update its output?',['On the rising edge of the clock pulse','Whenever D changes','Only at power on','Whenever Q is read'],0,'Q takes the value of D at the clock edge.']],
 ['Half adder: sum = A XOR B, carry = A AND B.','Full adder: adds A, B and carry-in (two half adders and an OR gate); full adders chain to add multi-bit numbers.','D-type flip-flop: stores one bit; Q takes D on the rising clock edge. Used in registers and memory.'],
 [['Full adder','Adds A, B and carry-in to give sum and carry-out; chained for multi-bit addition.'],['D-type flip-flop','A 1-bit memory: Q takes D’s value on the rising clock edge.']]]]},
{id:'s9',part:'Component 01',name:'Legal, moral, ethical and cultural issues',topics:[
['c44','1.5.1','Computing related legislation',[
 ['Spreading ransomware is an offence under which part of the Computer Misuse Act 1990?',['Unauthorised modification of computer material','Unauthorised access only','Copyright infringement','A data protection breach'],0,'Changing or encrypting files without permission is modification.'],
 ['Which Act can require someone to hand over an encryption key to the authorities?',['Regulation of Investigatory Powers Act 2000','Computer Misuse Act 1990','Copyright, Designs and Patents Act 1988','Data Protection Act'],0,'RIPA also covers interception and access to communications data.']],
 ['Data protection: personal data must be processed lawfully, for stated purposes, kept accurate, secure and no longer than needed. The OCR specification names the Data Protection Act 1998; it was replaced by the Data Protection Act 2018 and UK GDPR, which keep the same principles.','Computer Misuse Act 1990: unauthorised access, access with intent to commit further offences, unauthorised modification.','Copyright, Designs and Patents Act 1988 protects software, music, films and text. RIPA 2000 governs surveillance and interception.'],
 [['Computer Misuse Act offences','Unauthorised access; access with intent to commit further offences; unauthorised modification.'],['Data protection today','The 1998 Act was replaced by the DPA 2018 and UK GDPR, which keep the same principles.']]],
['c45','1.5.2','Ethical, moral and cultural issues',[
 ['Why can automated decision systems be unfair?',['They may learn bias from historical data','They never use data','They are always slower than people','The law bans auditing them'],0,'Biased training data gives biased decisions.'],
 ['An environmental downside of digital technology is…',['E-waste and the energy used by data centres','Less paper use','Fewer commutes thanks to remote working','Smart meters'],0,'The others are environmental benefits.']],
 ['Automation changes the workforce: some jobs disappear, new skilled jobs appear.','Automated decision making and AI raise questions of bias, accountability and transparency.','Environmental effects include e-waste and energy use; analysing personal information enables profiling and targeted advertising.'],
 [['Automated decision making','Decisions made by algorithms without human input, e.g. credit approval.'],['E-waste','Discarded electronics that contain toxic materials and are hard to recycle safely.']]],
['c46','1.5.2','Privacy and censorship',[
 ['Why should websites think about colour when designing for users worldwide?',['Colours carry different meanings in different cultures','Some colours cannot be shown online','Colour affects load speed most','Laws ban certain colours'],0,'e.g. white suggests mourning in some cultures and celebration in others.'],
 ['Which character set supports right-to-left scripts such as Arabic?',['Unicode','7-bit ASCII','BCD','Hexadecimal'],0,'Unicode covers the world’s writing systems.']],
 ['Censorship and filtering balance protection from harm against freedom of expression.','Governments, employers and ISPs can monitor behaviour; this raises privacy concerns.','Piracy, trolling and offensive communications are online risks. Layout, colour and character sets must suit the audience’s culture and language.'],
 [['Internet censorship','Restricting access to online content: protection versus freedom of expression.'],['Cultural design','Layout direction, colour meaning and character sets must suit the audience.']]]]},
{id:'s10',part:'Component 02',name:'Computational thinking',topics:[
['c47','2.1.1','Thinking abstractly',[
 ['The London Underground map is a classic example of…',['Abstraction: it keeps the connections and drops real distances','Decomposition','Concurrency','Caching'],0,'It shows only what travellers need.'],
 ['Why do programmers use abstraction?',['To reduce complexity and focus on what matters','To make programs slower','To add more detail','To avoid testing'],0,'Detail that does not help solve the problem is removed.']],
 ['Abstraction removes unnecessary detail and keeps what is relevant.','Models are abstractions of reality; layers of abstraction hide the detail below (high-level code → machine code).'],
 [['Abstraction','Removing unnecessary detail to focus on the important features.'],['Levels of abstraction','Layers that each hide the detail of the layer below.']]],
['c48','2.1.2','Thinking ahead',[
 ['A binary search subroutine needs its list to be sorted first. This is a…',['Precondition','Postcondition','Cache','Heuristic'],0,'Preconditions must be true before the code runs.'],
 ['A drawback of caching is that…',['Cached data can go out of date','It always slows programs down','It needs no memory','It prevents reuse'],0,'Stale data must be detected and refreshed.']],
 ['Identify the inputs and outputs before designing a solution.','Preconditions state what must be true before a subroutine runs.','Reusable components save time and are already tested. Caching keeps recent data for fast access but can be stale and uses memory.'],
 [['Precondition','A requirement that must be true before a subroutine runs.'],['Reusable components','Tested modules and libraries that save time and reduce errors.']]],
['c49','2.1.3','Thinking procedurally',[
 ['Breaking a problem into smaller sub-problems is called…',['Decomposition','Abstraction','Encapsulation','Pipelining'],0,'Each sub-problem can be solved and tested separately.'],
 ['Which diagram shows a problem broken down into modules?',['Structure diagram','Truth table','Trace table','ER diagram'],0,'It is a top-down hierarchy.']],
 ['Identify the components of the problem and of the solution.','Decompose into sub-procedures and work out the order of the steps.','Structure diagrams show the top-down breakdown.'],
 [['Decomposition','Breaking a complex problem into smaller, manageable parts.'],['Structure diagram','A hierarchy chart showing how a problem breaks into modules.']]],
['c50','2.1.4–2.1.5','Thinking logically and concurrently',[
 ['What is a trade-off of concurrent processing?',['Tasks that depend on each other may wait, adding overhead','It always gives a perfect speed-up','It removes the need for testing','It needs fewer processors'],0,'Coordination costs time and adds complexity.'],
 ['Thinking logically means identifying…',['Decision points and the conditions that decide the outcome','Only the inputs','Only the outputs','The fastest hardware'],0,'Decisions control the flow through a program.']],
 ['Find the decision points and the conditions that decide each outcome.','Concurrency: parts of a problem tackled at the same time.','Benefits: faster throughput. Trade-offs: dependencies, coordination overhead, race conditions and deadlock.'],
 [['Concurrent processing','More than one task in progress at once, by time slicing or on several processors.'],['Race condition','The result depends on the timing of tasks sharing data.']]],
['c51','2.2.2','Problem recognition',[
 ['The halting problem shows that…',['Some problems cannot be solved by any algorithm','Every problem is computable','All algorithms halt','Computers cannot do arithmetic'],0,'No algorithm can decide whether every program halts.'],
 ['Which algorithm uses divide and conquer?',['Merge sort','Linear search','Bubble sort','Insertion sort'],0,'It splits the list, sorts the parts, then merges.']],
 ['A problem is computable if an algorithm solves every instance in finite steps; some are intractable (too slow) and some are not computable at all.','Strategies: enumeration (brute force), simulation, theoretical and creative approaches.','Divide and conquer halves the problem each step, e.g. binary search and merge sort.'],
 [['Computable problem','One an algorithm can solve for every instance in a finite number of steps.'],['Divide and conquer','Split the problem, solve the parts, combine the results.']]],
['c52','2.2.2','Problem solving',[
 ['Solving a maze by returning from dead ends to the last junction is…',['Backtracking','Data mining','Pipelining','Caching'],0,'Try a path; undo it when it fails.'],
 ['Why use a heuristic?',['To find a good-enough answer quickly when an exact one is too slow','To guarantee the best answer','To remove all errors','To compress data'],0,'e.g. A* uses a heuristic estimate of distance.']],
 ['Visualisation: diagrams help people understand a problem.','Backtracking undoes failed choices; data mining finds patterns in large data sets; heuristics give fast, good-enough answers.','Performance modelling simulates behaviour before building; pipelining passes each stage’s output to the next.'],
 [['Heuristic','A rule of thumb giving an acceptable answer quickly, not always the best.'],['Data mining','Analysing large data sets to find patterns and relationships.']]]]},
{id:'s11',part:'Component 02',name:'Programming techniques',topics:[
['c53','2.2.1','Programming basics',[
 ['What is 17 DIV 5?',['3','2','3.4','85'],0,'DIV gives the whole-number quotient.'],
 ['Why store VAT_RATE as a constant?',['It cannot change by accident while running, and one edit updates it everywhere','It always runs faster','Constants use no memory','Users can change it'],0,'Constants make code clearer and safer.']],
 ['Arithmetic: + − * / DIV MOD ^.','String handling: length, substring, concatenation, converting characters to codes and back.','Casting converts between types; constants cannot change while the program runs.'],
 [['DIV and MOD','17 DIV 5 = 3 (quotient); 17 MOD 5 = 2 (remainder).'],['Casting','Converting a value from one type to another, e.g. int("42").']]],
['c54','2.2.1','Selection',[
 ['When is NOT (x > 5 AND x < 10) true?',['When x ≤ 5 or x ≥ 10','Only when x = 7','When x is between 5 and 10','Never'],0,'Apply De Morgan’s law.'],
 ['Which construct best replaces a long chain of IF… ELSEIF tests on one variable?',['SWITCH / CASE','WHILE loop','FOR loop','A function call'],0,'It is clearer to read.']],
 ['Relational operators: == != < <= > >=.','Boolean operators: AND, OR, NOT, XOR.','IF, ELSEIF, ELSE, nested IFs and SWITCH/CASE.'],
 [['Nested selection','An IF inside another IF, to test a further condition.'],['Relational operators','== != < <= > >= compare values and give True or False.']]],
['c55','2.2.1','Iteration',[
 ['Which loop always runs at least once?',['REPEAT … UNTIL','WHILE','A FOR loop over an empty range','None of them'],0,'Its condition is tested at the end.'],
 ['How many times does FOR i = 2 TO 10 STEP 2 run?',['5','4','9','10'],0,'i = 2, 4, 6, 8, 10.']],
 ['Count-controlled: FOR. Condition-controlled: WHILE (tested at the start) and REPEAT UNTIL (tested at the end).','Loops can be nested, e.g. to process a 2D array.'],
 [['WHILE vs REPEAT UNTIL','WHILE may never run; REPEAT UNTIL runs at least once.'],['Count-controlled loop','Repeats a set number of times, e.g. FOR i = 1 TO 10.']]],
['c56','2.2.1','Subroutines and recursion',[
 ['function f(n): IF n == 1 THEN RETURN 1 ELSE RETURN n * f(n − 1). What does f(4) return?',['24','10','4','16'],0,'4 × 3 × 2 × 1 = 24.'],
 ['A drawback of recursion compared with iteration is that…',['Each call uses stack memory, risking stack overflow','It cannot solve tree problems','It is always longer to write','It cannot return values'],0,'Every call adds a stack frame.']],
 ['Procedures do a task; functions return a value.','Parameters by value pass a copy; by reference pass the address, so changes affect the original. Local variables exist only in their subroutine.','Recursion: a subroutine calls itself and needs a base case. Often clearer for trees, but uses more memory than iteration.'],
 [['Local vs global variable','Local: only inside its subroutine. Global: available throughout the program.'],['Base case','The condition that stops a recursive subroutine calling itself.']]],
['c57','2.2.1','Use of an IDE',[
 ['Which test data checks values at the very limit of the allowed range?',['Boundary','Normal','Erroneous','Random'],0,'Test both sides of each limit.'],
 ['Which IDE feature shows a variable’s value as the program runs?',['Watch window','Syntax highlighting','Auto-indent','Pretty print'],0,'Combine it with breakpoints and stepping.']],
 ['IDE tools: editor, syntax highlighting, auto-complete, error diagnostics, breakpoints, stepping, watch windows.','A test plan lists normal, boundary and erroneous data with expected results.','Testing types: alpha, beta, acceptance; white box and black box.'],
 [['Black box testing','Testing inputs against expected outputs without looking at the code.'],['Breakpoint','Pauses the program at a line so variables can be inspected.']]],
['c58','2.2.1','Object-oriented techniques',[
 ['Car inherits from Vehicle. Which is true?',['Car gets Vehicle’s attributes and methods and can add or override its own','Vehicle gets Car’s methods','Car cannot have new methods','They must be in separate programs'],0,'Inheritance promotes reuse.'],
 ['What is a constructor?',['A method that runs when an object is created, setting its starting attributes','A class with no methods','A global variable','A kind of loop'],0,'In OCR pseudocode it is called new.']],
 ['A class is a template; an object is an instance of it with attributes and methods.','Encapsulation: private attributes reached through public methods (getters and setters).','Inheritance: a subclass extends a superclass. Polymorphism: subclasses override methods.'],
 [['Class vs object','A class is a template; an object is an instance made from it.'],['Getter and setter','Public methods that read or change private attributes.']]]]},
{id:'s12',part:'Component 02',name:'Algorithms',topics:[
['c59','2.3.1','Analysis and design of algorithms',[
 ['An algorithm has two nested loops, each over n items. Its time complexity is…',['O(n²)','O(n)','O(2n)','O(log n)'],0,'n × n operations.'],
 ['Which grows fastest as n increases?',['O(2ⁿ)','O(n²)','O(n log n)','O(log n)'],0,'Exponential growth outpaces any polynomial.']],
 ['Compare algorithms by time and space complexity.','Big-O keeps only the dominant term: O(1) constant, O(log n) logarithmic, O(n) linear, O(n²) polynomial, O(2ⁿ) exponential.','Work out complexity by counting how often the key operation runs as n grows.'],
 [['Big-O notation','How time or space grows with input size, keeping the dominant term.'],['O(log n)','Logarithmic growth, e.g. binary search halving the data each step.']]],
['c60','2.3.1','Searching algorithms',[
 ['About how many comparisons does binary search need at most for 1000 sorted items?',['10','1000','500','100'],0,'2¹⁰ = 1024.'],
 ['Linear search is the better choice when…',['The list is small or unsorted','The list is huge and sorted','You need O(log n)','Never'],0,'Binary search needs sorted data.']],
 ['Linear search checks each item in turn: O(n), works on unsorted data.','Binary search checks the middle and discards half each time: O(log n), needs sorted data.','Searching a binary search tree is O(log n) when balanced, O(n) in the worst case.'],
 [['Binary search','Check the middle item, discard half; needs sorted data; O(log n).'],['Linear search','Check each item in turn; any order; O(n).']]],
['c61','2.3.1','Bubble sort and insertion sort',[
 ['Insertion sort on [4, 1, 3]: what is the list after the 1 has been inserted?',['[1, 4, 3]','[1, 3, 4]','[4, 1, 3]','[3, 1, 4]'],0,'1 moves in front of 4; 3 is handled next.'],
 ['How does an efficient bubble sort know it can stop early?',['A full pass makes no swaps','It counts to n/2','The first item is the smallest','It never stops early'],0,'A flag records whether any swap happened.']],
 ['Bubble sort compares neighbours and swaps them, pass after pass: O(n²), O(n) best case with a swap flag.','Insertion sort builds a sorted section and inserts each item into place: O(n²) worst case, quick on nearly sorted data.'],
 [['Insertion sort','Takes each item and inserts it into the sorted part of the list.'],['Bubble sort complexity','O(n²) average and worst; O(n) best with a swap flag.']]],
['c62','2.3.1','Merge sort and quick sort',[
 ['Which sort is O(n log n) even in its worst case?',['Merge sort','Quick sort','Bubble sort','Insertion sort'],0,'Quick sort can degrade to O(n²).'],
 ['A disadvantage of merge sort is that…',['It needs extra memory for the sublists','It is O(n²)','It only sorts numbers','It cannot be recursive'],0,'Quick sort works in place.']],
 ['Merge sort splits the list into single items and merges sorted sublists: O(n log n), needs extra memory.','Quick sort picks a pivot, partitions smaller and larger items, then sorts each part: O(n log n) on average, O(n²) with poor pivots, sorts in place.'],
 [['Merge sort','Split into single items, then merge sorted sublists; O(n log n).'],['Pivot','The item quick sort uses to split the list into smaller and larger values.']]],
['c63','2.3.1','Graph traversal algorithms',[
 ['Which data structure does breadth-first traversal use?',['Queue','Stack','Hash table','Binary tree'],0,'Neighbours are queued and visited in order.'],
 ['Which traversal finds the route with the fewest edges in an unweighted graph?',['Breadth-first','Depth-first','In-order','Post-order'],0,'It explores outward level by level.']],
 ['Depth-first goes as deep as possible before backtracking, using a stack (often recursion): mazes, cycle detection.','Breadth-first visits all neighbours first, using a queue: shortest paths in unweighted graphs, social network distance, web crawling.'],
 [['Depth-first traversal','Follow one branch fully, then backtrack; uses a stack.'],['Breadth-first traversal','Visit all neighbours before going further; uses a queue.']]],
['c64','2.3.1','Optimisation algorithms',[
 ['In A*, f(n) = g(n) + h(n). What is h(n)?',['A heuristic estimate of the cost from n to the goal','The actual cost from the start to n','The number of edges','The node’s position in a stack'],0,'g is the cost so far; h estimates what remains.'],
 ['Dijkstra’s algorithm does not work correctly with…',['Negative edge weights','Weighted edges','Undirected graphs','More than 10 nodes'],0,'It assumes visited distances never improve.']],
 ['Dijkstra’s algorithm finds the shortest path from one node to every other in a graph with non-negative weights, always visiting the nearest unvisited node next.','A* adds a heuristic estimate of the distance to the goal (f = g + h), so fewer nodes are explored; a heuristic that never overestimates keeps the answer optimal.','Uses: sat navs, network routing, games.'],
 [['Dijkstra’s algorithm','Shortest paths from one node to all others, with non-negative weights.'],['A* heuristic','An estimate of the remaining cost that guides the search towards the goal.']]]]}]}];
