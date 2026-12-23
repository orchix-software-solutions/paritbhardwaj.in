// The article body as HTML. Written by hand in Markdown, converted once; edit the HTML here directly.
export const wordCount = 2219;

export const html = `
<p>When you go to the doctor, you tell them secrets. Where it hurts. What medicine you take. The doctor writes it all in a notebook.</p>
<p>HIPAA is a US law that says: keep that notebook safe.</p>
<p>Today the notebook is a database, and the people who build the database have to keep it safe too. That's us. I wrote this guide while getting ready to work on healthcare software, and I've kept it in plain words on purpose. The official text is long and written for lawyers. This is the version I wanted to read first.</p>
<figure><img src="/blog/hipaa/notebook-to-database.svg" alt="A doctor's paper notebook with an arrow to a locked database: today the notebook is your database." width="640" height="320" loading="lazy" decoding="async"></figure>
<p>One warning before we start. I'm an engineer and this is a learning guide, so treat it as a map and check the official source (hhs.gov/hipaa) before you make a legal decision.</p>
<h2 id="what-hipaa-stands-for">What HIPAA stands for</h2>
<p>Health Insurance Portability and Accountability Act. It became law in 1996.</p>
<p>The name has two halves:</p>
<ul><li><strong>Portability</strong> is about insurance. A person's right to health coverage moves with them when they change jobs.</li><li><strong>Accountability</strong> is about data. Whoever holds health information has to protect it.</li></ul>
<p>Engineers only deal with the second half.</p>
<h2 id="the-secret-you-re-protecting-phi">The secret you're protecting: PHI</h2>
<p>PHI means Protected Health Information. On a computer it's called ePHI.</p>
<p>PHI is two things stuck together:</p>
<ol><li>Something about a person's health, their treatment, or the payment for it.</li><li>Something that tells you who the person is.</li></ol>
<p>"Somebody has a toothache" is safe. We don't know who.</p>
<p>"Riya Sharma has a toothache" is PHI. Now we do.</p>
<figure><img src="/blog/hipaa/what-is-phi.svg" alt="Two overlapping circles, health information and who the person is. The overlap is PHI." width="640" height="340" loading="lazy" decoding="async"></figure>
<p>Payment counts too. An insurance claim, or a name next to an appointment time, is PHI even with zero medical notes on it.</p>
<h3 id="the-18-things-that-identify-a-person">The 18 things that identify a person</h3>
<p>The law lists 18 identifiers. You don't need to memorise them. The idea is simple: anything that could point to one person.</p>
<ul><li>Name</li><li>Address smaller than a state</li><li>Dates tied to the person: birthday, visit date</li><li>Phone number, fax number, email</li><li>Social Security number and other government IDs</li><li>Medical record number, insurance member number, account number</li><li>Licence numbers</li><li>Car number plate, device serial number</li><li>Web address, IP address</li><li>Fingerprint or voice print</li><li>A photo of the face</li><li>Any other number or code unique to the person</li></ul>
<h3 id="de-identification">De-identification</h3>
<p>Remove all 18 and the data stops being PHI. That's called de-identification.</p>
<div class="table"><table><thead><tr><th scope="col"></th><th scope="col">Record</th><th scope="col">PHI?</th></tr></thead><tbody><tr><td>Before</td><td>Riya Sharma, born 4 May 1995, had a root canal on 2 Dec</td><td>Yes</td></tr><tr><td>After</td><td>A patient in their 30s had a root canal</td><td>No</td></tr></tbody></table></div>
<p>Use the "after" version for test data, for reports, and for anything you send to a tool that hasn't promised to protect it.</p>
<p>It has to be all 18. A birthday plus a postcode can identify one person even with the name gone.</p>
<h2 id="who-has-to-follow-hipaa">Who has to follow HIPAA</h2>
<p>Two groups.</p>
<p><strong>Covered entities</strong> look after patients or pay for their care: dentists, doctors, hospitals, insurance companies.</p>
<p><strong>Business associates</strong> are the helpers. Any company that handles PHI while working for a covered entity. A billing software company. The cloud provider under it. The service that sends appointment reminders.</p>
<p>If you build software that patient data passes through, your company is a business associate. The government can fine it directly.</p>
<p>HIPAA follows the data. An engineer in Delhi working on US patient records is working under HIPAA.</p>
<h2 id="the-three-rules">The three rules</h2>
<figure><img src="/blog/hipaa/three-rules.svg" alt="Three cards. Privacy: who is allowed to look. Security: how to lock it up. Breach: who to tell if it leaks." width="640" height="300" loading="lazy" decoding="async"></figure>
<p><strong>The Privacy Rule</strong> says who may look. PHI can be used to treat the patient, to get paid, and to run the practice. Anything else needs the patient's permission.</p>
<p>It also asks for <em>minimum necessary</em>: people see only what their job needs. The front desk books a visit, so they see the name and the time. They have no reason to open the X-ray notes.</p>
<p><strong>The Security Rule</strong> says how to lock up ePHI. This is the rule engineers live in. More on it below.</p>
<p><strong>The Breach Notification Rule</strong> says what happens when PHI gets out. You tell the patients, you tell the government, and for big leaks you tell the news media.</p>
<h2 id="the-three-kinds-of-safeguards">The three kinds of safeguards</h2>
<p>The Security Rule asks for protection at three levels. Think of a house.</p>
<figure><img src="/blog/hipaa/house-of-safeguards.svg" alt="A house. The roof is administrative safeguards, rules for people. One room is physical safeguards. The other is technical safeguards, marked as your job." width="640" height="440" loading="lazy" decoding="async"></figure>
<p><strong>Administrative safeguards</strong> are rules for people. Someone is in charge of security. The company writes down what could go wrong (a risk assessment). Staff get trained. Access is removed the day someone leaves.</p>
<p><strong>Physical safeguards</strong> are rules for real things. Locked server rooms. Laptops that don't get left in cafés. Old drives wiped before they're thrown out.</p>
<p><strong>Technical safeguards</strong> are rules for software. There are five, and they're your job.</p>
<div class="table"><table><thead><tr><th scope="col">Safeguard</th><th scope="col">In plain words</th></tr></thead><tbody><tr><td>Access control</td><td>Everyone has their own key, and it opens only the doors they need</td></tr><tr><td>Audit controls</td><td>A guest book records who opened which door, and when</td></tr><tr><td>Integrity</td><td>The notebook can't be secretly changed or deleted</td></tr><tr><td>Authentication</td><td>You check people are who they say they are</td></tr><tr><td>Transmission security</td><td>Data travels in a locked box. That's encryption</td></tr></tbody></table></div>
<h2 id="what-patients-can-ask-for">What patients can ask for</h2>
<p>The notebook is about the patient, so the patient has rights over it.</p>
<ul><li><strong>See it.</strong> They can ask for a copy of their records, in electronic form.</li><li><strong>Fix it.</strong> They can ask for a correction.</li><li><strong>Know who saw it.</strong> They can ask who their records were shared with.</li><li><strong>Limit it.</strong> They can ask that part of it isn't shared.</li></ul>
<p>Good software makes these cheap to answer: an export, an edit history, and a searchable log of who looked.</p>
<h2 id="the-promise-paper-baa">The promise paper: BAA</h2>
<p>A dentist can't hand patient data to a software company on trust. First both sides sign a Business Associate Agreement.</p>
<p>A BAA gives permission to handle the data, in exchange for promises:</p>
<ul><li>use it only for the job you were hired to do</li><li>protect it properly</li><li>report any breach</li><li>return or destroy it when the contract ends</li></ul>
<p>The promises pass down the chain. The software company signs a BAA with its cloud host, its email service, its error tracker, its AI provider.</p>
<figure><img src="/blog/hipaa/baa-chain.svg" alt="Patient data passes from the patient to the dentist, to your app, then to cloud, email and AI vendors, with a signed BAA at each step after the dentist. An error tracker without a BAA gets no patient data." width="640" height="400" loading="lazy" decoding="async"></figure>
<p>The rule to remember: patient data goes only to vendors who have signed a BAA, and the BAA is signed before the first record is sent. An error message counts as sending.</p>
<h2 id="when-a-secret-gets-out">When a secret gets out</h2>
<p>A breach is PHI seen or taken by someone who shouldn't have it. A hacked database. An email to the wrong patient. A stolen laptop.</p>
<p>What the law asks:</p>
<ol><li>Tell each affected patient without unreasonable delay, and within 60 days of discovering it.</li><li>Tell the US Department of Health and Human Services.</li><li>If 500 or more people are affected, tell the news media too.</li><li>If you're a business associate, tell the covered entity you work for.</li></ol>
<p>There is one exception worth knowing. If the lost data was properly encrypted and the key wasn't lost with it, the data is unreadable, and it usually doesn't count as a reportable breach. A stolen laptop with full-disk encryption and a safe key is an incident to document. The same laptop left unlocked is a breach to report.</p>
<figure><img src="/blog/hipaa/breach-or-not.svg" alt="A laptop is stolen. If it was encrypted and the key is safe, write it down; there is usually no breach to report. If not, tell patients within 60 days, the US government, and the news if 500 or more people are affected." width="640" height="465" loading="lazy" decoding="async"></figure>
<p>That exception is the best argument for encrypting everything.</p>
<p>Fines run from hundreds of dollars to more than a million a year, depending on how careless the company was.</p>
<h2 id="hitech-in-one-paragraph">HITECH, in one paragraph</h2>
<p>HITECH is a 2009 law that made HIPAA stricter. It made business associates directly responsible, added the breach notification rule, raised the fines, and created the encryption exception above. When a job posting says "HIPAA", it means both laws together.</p>
<h2 id="what-engineers-actually-build">What engineers actually build</h2>
<p>Twelve habits. An app that follows all of them has covered the engineering side.</p>
<figure><img src="/blog/hipaa/safe-app.svg" alt="A browser talks over HTTPS to your server, which checks the login and role on every request, then to an encrypted database. The server writes an audit log and separate everyday logs with no names. The database has backups." width="640" height="430" loading="lazy" decoding="async"></figure>
<ol><li><strong>Every person gets their own login.</strong> Shared accounts make the guest book useless.</li><li><strong>Strong sign-in.</strong> Hashed passwords and a second step, like a code on the phone.</li><li><strong>Roles, checked on the server.</strong> A hidden button protects nothing. The server reads the role from the session and refuses the request.</li><li><strong>Automatic log out.</strong> An unattended screen locks itself.</li><li><strong>Encrypt data in transit.</strong> HTTPS everywhere.</li><li><strong>Encrypt data at rest.</strong> Database, file storage, backups.</li><li><strong>Keep an audit log.</strong> Every view, change and export of a patient record gets a row: who, which patient, what, when. Rows can be added and never edited.</li><li><strong>Keep PHI out of everyday logs.</strong> Log <code>patient 5521</code>, never the name.</li><li><strong>Test with fake patients.</strong> Production data stays in production.</li><li><strong>Keep secrets out of the code.</strong> Keys and passwords live in a secrets manager.</li><li><strong>Use only vendors with a BAA.</strong> Hosting, email, SMS, analytics, error tracking, AI.</li><li><strong>Back up, and practise restoring.</strong> Losing the data is a failure too.</li></ol>
<h3 id="two-kinds-of-logs">Two kinds of logs</h3>
<p>Habits 7 and 8 look like they disagree. They're about different logs.</p>
<figure><img src="/blog/hipaa/two-logs.svg" alt="The everyday log finds bugs, is read by many people and holds a patient number, never a name. The audit log proves who looked, and is locked away and never edited." width="640" height="360" loading="lazy" decoding="async"></figure>
<p>Everyday logs help you find bugs. They spread to log files, monitoring tools and outside services, and many developers read them. Patient details don't belong there.</p>
<p>The audit log proves who looked at which patient. It has to name the patient, so record the patient's ID. Keep it in your own protected database and treat it like the patient records themselves.</p>
<pre><code>2026-12-13 10:42  user 17 (front desk)  VIEWED  patient 5521</code></pre>
<h3 id="what-hipaa-leaves-to-you">What HIPAA leaves to you</h3>
<p>HIPAA describes what must be true and leaves the technology to you. A JavaScript team might use Better Auth or Auth.js for sign-in, CASL or PostgreSQL Row Level Security for roles, Node's <code>crypto</code> module or pgcrypto for field encryption, pino with redaction for logs, and @faker-js/faker for test patients. Other stacks have their own equivalents.</p>
<h2 id="read-real-code-two-open-source-projects">Read real code: two open-source projects</h2>
<p>Reading a codebase that handles patient data teaches you more than any checklist. Two are worth your time.</p>
<p><strong>Medplum</strong> (<a href="https://github.com/medplum/medplum" target="_blank" rel="noopener noreferrer">github.com/medplum/medplum</a>, about 2,900 stars, TypeScript, Apache 2.0). An open-source healthcare platform: a server that stores clinical data, plus an API and React components. Its compliance docs cover HIPAA, SOC 2 Type II, HITRUST and ONC certification for the platform the company runs. If you write TypeScript, start here. Look at how it handles access policies and audit events.</p>
<p><strong>OpenEMR</strong> (<a href="https://github.com/openemr/openemr" target="_blank" rel="noopener noreferrer">github.com/openemr/openemr</a>, about 5,700 stars, PHP, GPL 3.0). One of the most widely used open-source electronic health record systems, with ONC certification. It's older and bigger, and it shows what a full clinic system has to do.</p>
<p>One caution. A repository on its own can't be "HIPAA compliant". Compliance belongs to a running system and the company operating it: the hosting, the access rules, the BAAs, the people. Cloning Medplum gives you a strong starting point, and you still owe all 12 habits above.</p>
<h2 id="hipaa-and-ai">HIPAA and AI</h2>
<p>An AI model is one more helper, so the same rule applies. Ask whether the provider has signed a BAA with your company.</p>
<div class="table"><table><thead><tr><th scope="col">Answer</th><th scope="col">What you do</th></tr></thead><tbody><tr><td>Yes</td><td>You may send PHI. Send only what the task needs</td></tr><tr><td>No</td><td>Get a BAA, or strip all 18 identifiers first</td></tr></tbody></table></div>
<p>Either way, keep a record of what the model received and returned, and have a person check anything that changes a claim or a payment.</p>
<p>Pasting a real patient record into a public chatbot or a coding assistant is a breach.</p>
<h2 id="words-you-ll-meet-in-dental-and-medical-billing">Words you'll meet in dental and medical billing</h2>
<div class="table"><table><thead><tr><th scope="col">Term</th><th scope="col">Meaning</th></tr></thead><tbody><tr><td>Eligibility check (270/271)</td><td>"Does this patient have insurance, and what does it cover?"</td></tr><tr><td>Claim (837)</td><td>The bill sent to the insurance company</td></tr><tr><td>ERA (835)</td><td>The insurer's reply as a data file: what was paid, and why</td></tr><tr><td>EOB</td><td>The same reply, written for a person</td></tr><tr><td>Payment posting</td><td>Recording the payment against the patient's account</td></tr></tbody></table></div>
<p>Every one of these is full of PHI.</p>
<h2 id="five-things-people-get-wrong">Five things people get wrong</h2>
<ul><li><strong>"We're HIPAA certified."</strong> The US government doesn't certify people, products or companies. A course certificate says you took a course.</li><li><strong>"Our cloud is compliant, so our app is."</strong> The cloud gives you safe building blocks. The app still has to use them properly.</li><li><strong>"It's spelled HIPPA."</strong> One P, two As.</li><li><strong>"Encryption covers it."</strong> You also need roles, the audit log, BAAs and trained people.</li><li><strong>"It only applies to medical notes."</strong> A name beside an appointment time is PHI.</li></ul>
<h2 id="how-to-show-an-app-is-safe">How to show an app is safe</h2>
<p>Use fake patients, then show six things:</p>
<ol><li>Two roles logged in, seeing different fields of the same record.</li><li>A patient record opened, and the audit entry it created.</li><li>HTTPS in the browser, and the setting that encrypts the database.</li><li>A screen that leaves out what the user doesn't need.</li><li>A log line with the patient's details masked.</li><li>A list of vendors, with the ones under a BAA marked.</li></ol>
<p>Showing real patient data to prove you're careful breaks the rule you're proving.</p>
<h2 id="the-short-version">The short version</h2>
<ul><li>PHI is health or payment information tied to an identifiable person.</li><li>If your software touches it, your company is a business associate.</li><li>Give people only the access their job needs, and check it on the server.</li><li>Log every look at a patient record.</li><li>Encrypt in transit and at rest.</li><li>Keep PHI out of logs, test data and any vendor without a BAA.</li><li>If something leaks, you have 60 days at most to tell people.</li></ul>
<p>HIPAA sounded like a wall of legal text before I read it properly. Most of it turned out to be habits a careful engineer already wants: know who can see what, write it down, lock it up.</p>
`;
