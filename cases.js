// Stable IDs keep previous notes, quiz results and completion dates intact.
lessons.push(...[
  {
    "id": "s4",
    "track": "support",
    "level": "Intermediate",
    "title": "Trace a failed Windows connection",
    "minutes": 15,
    "summary": "Separate DNS, transport and application failures.",
    "body": [
      [
        "Case file",
        "An employee can browse normally but the hiring portal fails. A colleague on the same VPN can upload a résumé. On the affected laptop, Resolve-DnsName returns the expected portal address. Test-NetConnection reports TcpTestSucceeded = True for port 443. The browser shows HTTP 403."
      ],
      [
        "Work through the evidence",
        "A DNS answer shows which address the client found. A TCP connection shows that a listener answered. Neither check exercises the signed-in workflow. A 403 means an HTTP responder refused the request. A proxy or access policy could be the responder."
      ],
      [
        "Decide what to do next",
        "Match the hostname, time, account role and request ID to portal and proxy logs. Compare with a known working request under the same conditions. Keep the document private. Retest an upload using a dummy file after an approved fix."
      ]
    ],
    "exercise": "Write a five-line ticket with the failing action, two successful checks, remaining uncertainty and the team you need next.",
    "questions": [
      [
        "What does a successful TCP check establish?",
        [
          "The portal accepted the résumé",
          "A connection opened to the tested port",
          "The user can edit the record"
        ],
        1,
        "A port can answer even when an application denies the action."
      ],
      [
        "Which evidence best distinguishes a policy denial from a portal permission issue?",
        [
          "The gateway address",
          "An unrelated browser speed test",
          "Matched request IDs in proxy and portal logs"
        ],
        2,
        "The matched record can identify which service refused the request."
      ]
    ]
  },
  {
    "id": "s5",
    "track": "support",
    "level": "Intermediate",
    "title": "Read a Windows crash timeline",
    "minutes": 15,
    "summary": "Use event logs and a comparison group to test a theory.",
    "body": [
      [
        "Case file",
        "A desktop editor closes at 09:12 and 09:19 when users export a PDF. The Application log lists the same failing module at both times. A printer warning at 08:55 also appears on working machines. Yesterday’s rollout changed the editor and a plug-in."
      ],
      [
        "Work through the evidence",
        "Use Event Viewer to filter the Application log to the incident window. Record local time and offset, provider, ID, application version and faulting module. Event IDs have meaning within a provider. A module name identifies where a fault surfaced, which may differ from where it started."
      ],
      [
        "Decide what to do next",
        "On a test profile, export the same sample with only the plug-in version changed. Repeat both conditions, compare the failure rates and restore the test configuration. If both fail, investigate the shared editor or document path. Keep the original file untouched."
      ]
    ],
    "exercise": "Make a two-row comparison table for the plug-in versions. Add an interview answer explaining what result would weaken your theory.",
    "questions": [
      [
        "Which comparison isolates plug-in behavior?",
        [
          "Hold the editor and sample constant while varying the plug-in",
          "Change the editor and printer together",
          "Compare two unrelated errors"
        ],
        0,
        "Changing one factor makes the result interpretable."
      ],
      [
        "The same printer warning occurs on working PCs. How should you treat it?",
        [
          "As proof the driver failed",
          "As weaker evidence unless it tracks the crash",
          "As a reason to clear the logs"
        ],
        1,
        "An event common to both groups is less useful for explaining the difference."
      ]
    ]
  },
  {
    "id": "s6",
    "track": "support",
    "level": "Intermediate",
    "title": "Follow an access request end to end",
    "minutes": 15,
    "summary": "Separate role approval, provisioning and session state.",
    "body": [
      [
        "Case file",
        "A new hire can sign in. The team lead approved a reporting role this morning. The directory shows membership, but the reporting app still shows Viewer. A colleague with the same job can edit."
      ],
      [
        "Work through the evidence",
        "Trace the chain from approval to directory membership to application assignment to the role in the active session. Each step can lag or fail independently. A directory group can be present even when the application has never received it."
      ],
      [
        "Decide what to do next",
        "Compare the last successful provisioning timestamp with the approval. If the target still shows Viewer, send the failed mapping or sync evidence to the identity team. If the target already shows Editor, use the approved session refresh and retest with a draft. Verify that another restricted action stays restricted."
      ]
    ],
    "exercise": "Draft two messages. Tell the employee what will happen next, then give the identity team the relevant timestamps and role names.",
    "questions": [
      [
        "Provisioning last succeeded before the approval. What is the next check?",
        [
          "Reset the password",
          "Grant a broader role",
          "Check the next sync result and target assignment"
        ],
        2,
        "A password change does not deliver the approved role."
      ],
      [
        "How do you verify the scope of the fix?",
        [
          "Test the approved action and a restricted action using test data",
          "Check that the home page opens",
          "Check only the approval email"
        ],
        0,
        "Positive and negative checks help detect missing or excessive access."
      ]
    ]
  },
  {
    "id": "c4",
    "track": "cyber",
    "level": "Intermediate",
    "title": "Triage a sign-in alert",
    "minutes": 15,
    "summary": "Build a timeline from identity and application records.",
    "body": [
      [
        "Case file",
        "At 14:02 UTC an employee denies two unexpected MFA prompts. At 14:05 the identity log records a successful session on an unfamiliar device. At 14:07 a mailbox rule changes. The employee reports no changes through a verified callback."
      ],
      [
        "Work through the evidence",
        "Sort by event time in one timezone and retain original timestamps. Distinguish a denied challenge from a separate successful session. Correlate account, device, session ID and app activity. A new location alone could reflect a VPN. An unrecognized rule change adds independent evidence."
      ],
      [
        "Decide what to do next",
        "Treat the case as suspected account misuse. Preserve record references and alert the authorized response team promptly. Ask them to review active sessions, changes to recovery methods and downstream mailbox activity. Record what remains unknown about data access."
      ]
    ],
    "exercise": "Write a short escalation with three observed events, one alternative explanation, your confidence and the next decision needed.",
    "questions": [
      [
        "Which observation most increases concern beyond a location alert?",
        [
          "A new time zone",
          "An unrecognized mailbox change tied to the session",
          "An unfamiliar city name"
        ],
        1,
        "A linked action shows what the session did and can be checked with the user."
      ],
      [
        "What can you conclude about lost data?",
        [
          "All messages were copied",
          "No information was exposed",
          "Access and transfer still need investigation"
        ],
        2,
        "A rule change alone cannot establish which data moved."
      ]
    ]
  },
  {
    "id": "c5",
    "track": "cyber",
    "level": "Intermediate",
    "title": "Prioritize a patch queue",
    "minutes": 15,
    "summary": "Balance known exploitation, exposure and business impact.",
    "body": [
      [
        "Case file",
        "Two updates compete for one maintenance window. A payroll gateway runs an affected version with known exploitation in the wild. An isolated training image has a higher severity score but holds no live data. The gateway has a tested failover path."
      ],
      [
        "Work through the evidence",
        "Severity describes technical impact under stated assumptions. Risk also depends on applicability, exposure, likelihood and business cost. Verify the affected version and any mitigations with the owner. A listing in the CISA Known Exploited Vulnerabilities catalog raises urgency without proving a local breach."
      ],
      [
        "Decide what to do next",
        "Prioritize the gateway with a tested failover and rollback decision. Verify the installed build and a payroll test transaction afterward. Assign the training image a deadline and revisit if its network or data changes."
      ]
    ],
    "exercise": "Write a change request with the order, risk of delay, owner, rollback trigger and verification step.",
    "questions": [
      [
        "What could reverse your order?",
        [
          "The gateway is confirmed unaffected and the training image now serves live data",
          "The training image has a longer name",
          "The gateway patch is smaller"
        ],
        0,
        "Applicability and exposure can change the decision."
      ],
      [
        "What supports closing the gateway change?",
        [
          "The installer opened",
          "The fixed version and a successful test transaction",
          "A patch was downloaded"
        ],
        1,
        "Check both the security outcome and the business workflow."
      ]
    ]
  },
  {
    "id": "c6",
    "track": "cyber",
    "level": "Intermediate",
    "title": "Prove a backup can recover service",
    "minutes": 15,
    "summary": "Compare data loss and downtime with recovery targets.",
    "body": [
      [
        "Case file",
        "A job tracker has a recovery point objective (RPO) of 30 minutes and a recovery time objective (RTO) of two hours. Service fails at 15:00. The last usable snapshot is from 14:10. A validated restore is available at 16:20. Assume no later transactions can be replayed."
      ],
      [
        "Work through the evidence",
        "RPO limits the acceptable gap in recovered data. RTO limits the time to restore service. This test loses 50 minutes of changes and takes 80 minutes to recover. It misses the data target by 20 minutes while meeting the time target with 40 minutes to spare."
      ],
      [
        "Decide what to do next",
        "Shorten the interval between usable recovery points or add tested transaction replay. In an isolated rehearsal verify a recent record, file attachments and access boundaries. Time the whole process through user validation. A successful backup job alone cannot show that the restored app works."
      ]
    ],
    "exercise": "Prepare a recovery scorecard. State both targets, both observed results and what you would test in the next rehearsal.",
    "questions": [
      [
        "Which target was missed?",
        [
          "Only RTO",
          "Only RPO",
          "Both"
        ],
        1,
        "The 50-minute data gap exceeds 30 minutes. Recovery took less than two hours."
      ],
      [
        "Which change directly reduces potential data loss?",
        [
          "Start the restore earlier",
          "Respond to tickets faster",
          "Create and verify more frequent recovery points"
        ],
        2,
        "A more recent usable copy reduces the gap at failure."
      ]
    ]
  },
  {
    "id": "e4",
    "track": "electrical",
    "level": "Intermediate",
    "title": "Find the missing branch current",
    "minutes": 15,
    "summary": "Use Kirchhoff’s current law to diagnose a simulated load.",
    "body": [
      [
        "Circuit model",
        "In an ideal 6 V simulation, a 1 kΩ branch and a 2 kΩ branch share the same two nodes. Both see 6 V. Applying I = V/R gives 6 mA and 3 mA. At the junction the total entering current must equal the total leaving it."
      ],
      [
        "Work through the evidence",
        "The source supplies 9 mA. The equivalent resistance is 6 V / 0.009 A ≈ 667 Ω. Parallel paths increase conductance, so the result must be below the smaller branch resistance. Check power too. The branches dissipate 36 mW and 18 mW, adding to the source’s 54 mW."
      ],
      [
        "Check the model",
        "If the total drops to 6 mA while the source stays at 6 V and one branch opens, the missing 3 mA points to the 2 kΩ path. Use the circuit bench separately at each resistance to check your prediction."
      ]
    ],
    "exercise": "Repeat the calculation at 5 V. Record the two currents, total current and source power. Explain why the resistance stays the same.",
    "questions": [
      [
        "At 5 V, what is the total current?",
        [
          "2.5 mA",
          "7.5 mA",
          "15 mA"
        ],
        1,
        "5 mA plus 2.5 mA gives 7.5 mA."
      ],
      [
        "At 6 V only 3 mA remains. Which single branch opened?",
        [
          "1 kΩ",
          "2 kΩ",
          "Neither"
        ],
        0,
        "The remaining 2 kΩ branch draws 3 mA."
      ]
    ]
  },
  {
    "id": "e5",
    "track": "electrical",
    "level": "Intermediate",
    "title": "Explain a loaded voltage divider",
    "minutes": 15,
    "summary": "Predict how an attached sensor changes a voltage reading.",
    "body": [
      [
        "Circuit model",
        "Model two 1 kΩ resistors in series across an ideal 6 V source. Read the output across the lower resistor. Without a load, Vout = Vin × Rbottom / (Rtop + Rbottom), which gives 3 V."
      ],
      [
        "Work through the evidence",
        "A 1 kΩ input connected across the lower resistor makes a parallel pair. Their equivalent is (1,000 × 1,000) / (1,000 + 1,000) = 500 Ω. Substitute this equivalent into the divider. The result becomes 6 × 500 / 1,500 = 2 V."
      ],
      [
        "Check the model",
        "Check the node. The top resistor carries 4 mA. Each lower path carries 2 mA. A higher input resistance draws less current and moves the output toward the unloaded value. This model assumes an ideal source and resistive input."
      ]
    ],
    "exercise": "Sketch both circuits. Replace the load with 9 kΩ and calculate the new voltage. Explain the change to someone troubleshooting a sensor.",
    "questions": [
      [
        "What lower resistance does the 9 kΩ load produce?",
        [
          "10 kΩ",
          "1 kΩ",
          "900 Ω"
        ],
        2,
        "1,000 × 9,000 / 10,000 gives 900 Ω."
      ],
      [
        "What output follows with that load?",
        [
          "About 2.84 V",
          "Exactly 3 V",
          "5.4 V"
        ],
        0,
        "6 × 900 / 1,900 ≈ 2.84 V. The load still draws some current."
      ]
    ]
  },
  {
    "id": "e6",
    "track": "electrical",
    "level": "Intermediate",
    "title": "Predict a sensor’s settling time",
    "minutes": 15,
    "summary": "Estimate when a simulated RC circuit is ready to sample.",
    "body": [
      [
        "Circuit model",
        "An initially uncharged 100 µF capacitor charges through 10 kΩ from a 5 V step. The time constant τ = RC is 10,000 × 0.0001 = 1 second. Assume an ideal source and no other load."
      ],
      [
        "Work through the evidence",
        "The voltage follows V(t) = 5 × (1 − exp(−t/τ)). At one time constant it reaches about 63.2% or 3.16 V. At three it reaches about 95.0%. At five it reaches about 99.3%. The remaining error shrinks exponentially."
      ],
      [
        "Check the model",
        "For a 1% error limit, solve exp(−t/τ) ≤ 0.01. The wait is at least 4.6052τ when rounded up to four decimals. Five time constants gives a simple margin. If both R and C are 10% high, τ grows by 1.1 × 1.1 = 1.21."
      ]
    ],
    "exercise": "In the simulated model, compare a five-second wait at nominal and worst-case values. Write a sampling recommendation that meets 1% in both cases.",
    "questions": [
      [
        "At τ = 1.21 s, how long are five time constants?",
        [
          "5.10 s",
          "6.05 s",
          "4.13 s"
        ],
        1,
        "5 × 1.21 = 6.05 seconds."
      ],
      [
        "Why could a five-second wait fail the 1% requirement?",
        [
          "The source voltage doubles",
          "The capacitor never stores charge",
          "At τ = 1.21 s only about 4.13 time constants have elapsed"
        ],
        2,
        "The error is about 1.6%, above the target."
      ]
    ]
  },
  {
    "id": "s7",
    "track": "support",
    "level": "Advanced",
    "title": "Isolate a VPN name-resolution failure",
    "minutes": 20,
    "summary": "Use a comparison matrix to separate DNS configuration from routing.",
    "body": [
      [
        "Case file",
        "Six remote employees lose access to an internal benefits portal after a VPN profile update. Public sites work. The office resolves the internal name. On the new profile the lookup times out. The old profile returns the expected private address. The VPN status says connected in both cases."
      ],
      [
        "Work through the evidence",
        "A split DNS policy directs selected names to internal resolvers. A tunnel can be established while a DNS suffix rule, resolver assignment or route is missing. A timeout differs from an authoritative response saying the record does not exist. Save both the exact name and result."
      ],
      [
        "Decide what to do next",
        "Compare the same laptop on approved old and new profiles. Check the assigned resolver, matching namespace and route to the resolver. If other internal names on the same resolver work, narrow the issue to the namespace or record. Ask networking to pilot the corrected profile before a broad change."
      ]
    ],
    "exercise": "Build a matrix with office, old profile and new profile as rows. Add one test that distinguishes a missing namespace rule from an unreachable resolver.",
    "questions": [
      [
        "What finding favors a missing domain rule?",
        [
          "All internal lookups time out",
          "Only the affected suffix goes to the wrong resolver",
          "The VPN icon is green"
        ],
        1,
        "The selected resolver varies with the suffix, which implicates the selection policy."
      ],
      [
        "What should verify a pilot fix?",
        [
          "An internal lookup and the actual portal workflow plus a public-site check",
          "A successful VPN login alone",
          "A new ticket number"
        ],
        0,
        "Test resolution, the affected task and an unaffected path for regressions."
      ]
    ]
  },
  {
    "id": "s8",
    "track": "support",
    "level": "Advanced",
    "title": "Separate a sync delay from data loss",
    "minutes": 20,
    "summary": "Preserve local changes while diagnosing divergent file versions.",
    "body": [
      [
        "Case file",
        "A candidate edits a résumé on a Windows laptop. The phone shows yesterday’s copy. The laptop reports sync paused. The web version is from 17:05 and the local version is from 17:32. A teammate also changed the web copy at 17:05."
      ],
      [
        "Work through the evidence",
        "A local save, upload acknowledgement and second-device refresh are separate events. Verify account, folder and file identity before comparing timestamps. A newer local time alone cannot tell whether it includes the teammate’s edit. A clock offset can also mislead."
      ],
      [
        "Decide what to do next",
        "Preserve both revisions in approved storage before reconciliation. Compare content, merge into a separate review copy, and ask the owner to confirm both edits. Resume approved sync and check the server version and a second client before retiring the incident."
      ]
    ],
    "exercise": "Write a recovery runbook with a stop condition if either copy is missing. Include an update for a user facing an application deadline.",
    "questions": [
      [
        "Which evidence best shows that the upload reached the service?",
        [
          "The local timestamp changed",
          "The laptop is online",
          "The service shows the expected version and content"
        ],
        2,
        "The server-side copy verifies upload independently of local status."
      ],
      [
        "What is the safest response to two valid edits?",
        [
          "Preserve both and reconcile with the owner",
          "Overwrite the older timestamp",
          "Reset both clients immediately"
        ],
        0,
        "Either copy may contain unique work."
      ]
    ]
  },
  {
    "id": "s9",
    "track": "support",
    "level": "Advanced",
    "title": "Design a reversible endpoint rollout",
    "minutes": 20,
    "summary": "Choose a representative pilot and set a stop rule before deployment.",
    "body": [
      [
        "Case file",
        "A print client update reaches 40 pilot PCs. Two fail to print. Both are among the four remote users with the same driver. The previous version had one failure in 100 comparable jobs. The pilot policy pauses any cohort above 10% failed devices."
      ],
      [
        "Work through the evidence",
        "Overall, 2/40 devices failed, or 5%. In the remote driver cohort, 2/4 failed, or 50%. The small sample makes the rate uncertain, but it crosses the predeclared stop rule. The historical figures describe jobs, so they cannot serve as a direct device baseline."
      ],
      [
        "Decide what to do next",
        "Pause expansion. Retain diagnostics, assign a change owner and use an approved rollback on affected pilot PCs. Run the same print job on paired devices with and without the change. Record unique devices and job attempts separately. Include remote drivers before resuming."
      ]
    ],
    "exercise": "Draft a go/no-go note with the numerator, denominator, stop rule, rollback owner and a verification job.",
    "questions": [
      [
        "Which rate triggers the pause?",
        [
          "1% historical jobs",
          "50% of the affected pilot cohort",
          "5% of all pilot devices"
        ],
        1,
        "The policy evaluates each cohort independently."
      ],
      [
        "Which comparison would improve causal confidence?",
        [
          "Compare tickets to jobs",
          "Use only office devices",
          "Repeat the same job on matched driver and OS builds with different client versions"
        ],
        2,
        "Matching the environment isolates the client update more closely."
      ]
    ]
  },
  {
    "id": "c7",
    "track": "cyber",
    "level": "Advanced",
    "title": "Review access after a role change",
    "minutes": 20,
    "summary": "Trace effective permissions through nested groups and exceptions.",
    "body": [
      [
        "Case file",
        "A project coordinator moves to a read-only role. The direct Editor grant is removed. An inherited team group still grants editing. A temporary support grant expires Friday. A separate integration account writes nightly exports."
      ],
      [
        "Work through the evidence",
        "Create a table with subject, resource, allowed action, source of grant, owner and expiry. For this fictional system, allows are additive and no explicit denies apply. Removing one path cannot cancel another. Verify the actual policy semantics before applying this reasoning elsewhere."
      ],
      [
        "Decide what to do next",
        "Ask the resource owner to remove the obsolete inherited grant at the narrowest scope and review the temporary exception. Avoid changing a shared group for all users without impact analysis. With a refreshed test session verify read succeeds, edit fails and the integration still writes."
      ]
    ],
    "exercise": "Draw the grant paths. Recommend an owner and expiry for any exception and write an acceptance test for each principal.",
    "questions": [
      [
        "Why can editing continue?",
        [
          "The inherited group still grants it",
          "Read implies edit",
          "A job title controls all permissions"
        ],
        0,
        "Effective access includes every applicable path in the stated model."
      ],
      [
        "Which test catches collateral damage?",
        [
          "Check only the employee’s login",
          "Verify the scheduled integration still writes and the employee cannot edit",
          "Review the directory label"
        ],
        1,
        "Both human and service workflows are affected by a group change."
      ]
    ]
  },
  {
    "id": "c8",
    "track": "cyber",
    "level": "Advanced",
    "title": "Evaluate an alert with base rates",
    "minutes": 20,
    "summary": "Use precision and recall to estimate analyst workload.",
    "body": [
      [
        "Case file",
        "In a labeled sample of 10,000 sessions, 20 were confirmed incidents. A rule flagged 18 of those plus 180 benign sessions. For this exercise, each session produces at most one alert. Unflagged incidents were identified by independent review."
      ],
      [
        "Work through the evidence",
        "Build the confusion matrix. True positives = 18, false positives = 180, false negatives = 2 and true negatives = 9,800. Precision is 18/198 ≈ 9.1%. Recall is 18/20 = 90%. The small incident base makes even a modest false-positive rate expensive."
      ],
      [
        "Decide what to do next",
        "A candidate rule finds 16 incidents and flags 64 benign sessions. Precision rises to 20% while recall falls to 80%. At ten minutes each, reviews fall from 33 hours to about 13.3. Inspect the missed cases by severity and validate on a later sample before switching."
      ]
    ],
    "exercise": "Write an analyst staffing note. Compare review time saved against the two additional misses and propose a way to protect severe cases.",
    "questions": [
      [
        "What share of the original alerts are real incidents?",
        [
          "90%",
          "1.8%",
          "About 9.1%"
        ],
        2,
        "Use all 198 alerts as the denominator for precision."
      ],
      [
        "What is the candidate rule’s main tradeoff?",
        [
          "Fewer reviews and lower recall",
          "More reviews and higher recall",
          "Identical misses"
        ],
        0,
        "It catches 16 instead of 18 incidents while generating 80 instead of 198 alerts."
      ]
    ]
  },
  {
    "id": "c9",
    "track": "cyber",
    "level": "Advanced",
    "title": "Model privacy risks in a job tracker",
    "minutes": 20,
    "summary": "Map trust boundaries from a browser to a backup file.",
    "body": [
      [
        "Case file",
        "Imagine a browser-based job tracker. Applications stay on the device. Users can export a file containing interview notes and contact details. A future version may sync to a cloud account. The public site distributes only the application code."
      ],
      [
        "Work through the evidence",
        "Draw each data flow and mark where control changes. An exported file can outlive browser data and travel into a shared folder. A signed-in cloud account introduces a separate authorization boundary. A public app can still hold private local data."
      ],
      [
        "Decide what to do next",
        "Minimize exported fields, preview the contents, and warn users before replacing records. For sync, require server-side ownership checks per record and test with two synthetic accounts. Include backups in retention planning. Document which exported copies the app cannot recall."
      ]
    ],
    "exercise": "Produce a one-page threat model with an asset, boundary, failure, control, verification and residual risk for export and sync.",
    "questions": [
      [
        "Which risk survives clearing the browser?",
        [
          "A deleted in-memory view",
          "An exported file in a shared folder",
          "A closed modal"
        ],
        1,
        "A separate copy has its own storage and sharing lifecycle."
      ],
      [
        "Which acceptance test best checks cloud isolation?",
        [
          "The signed-in page shows a name",
          "The download button is hidden",
          "An automated test verifies that each synthetic account can access only its own records"
        ],
        2,
        "A server-enforced boundary must hold even if the interface changes."
      ]
    ]
  },
  {
    "id": "s10",
    "track": "support",
    "level": "Expert",
    "title": "Lead a multi-site sign-in outage",
    "minutes": 30,
    "summary": "Coordinate service restoration with incomplete evidence.",
    "body": [
      [
        "Case file",
        "At 09:00 UTC, 72 of 80 new sessions fail across three offices. Existing sessions still work. The identity service reports successful authentication. The portal logs show rejected tokens following an 08:55 configuration change. A second application using the same identity service is healthy."
      ],
      [
        "Work through the evidence",
        "Assign a lead, technical owner, communicator and scribe. Preserve failed request IDs and the last known good configuration. Compare audience, issuer, signing-key metadata and clock differences through authorized diagnostics. Never copy tokens into tickets. A healthy second app narrows the scope but may use different settings."
      ],
      [
        "Decide what to do next",
        "Ask the portal owner to test a known good configuration on a small pool. Keep validation controls in place. Compare new logins and a representative action on each site. Announce a timed update even if the root cause is open. Preserve working sessions where possible."
      ]
    ],
    "exercise": "Draft an incident command log and a two-sentence user update. Name a rollback condition and define how you will verify recovery.",
    "questions": [
      [
        "Which metric best tracks initial recovery?",
        [
          "Total active sessions",
          "Fresh sign-in and workflow success by site",
          "Overall identity provider uptime"
        ],
        1,
        "Existing sessions can mask a continuing outage for new users."
      ],
      [
        "One pool recovers and another still fails. What now?",
        [
          "Declare recovery across all offices",
          "Force every user to sign out",
          "Compare effective configuration and routing by pool before expanding"
        ],
        2,
        "Pool-specific results point to deployment or routing differences."
      ]
    ],
    "update": "The pilot restores login for two sites. At the third, login succeeds but saving a draft returns 403. An executive wants the incident closed.",
    "example": "Report partial restoration. Separate login from save success in each site. Keep the third site with an application owner, compare permissions and request IDs, preserve the working pools and schedule a new update. Close only after representative saves succeed or the remaining impact is formally handed over."
  },
  {
    "id": "s11",
    "track": "support",
    "level": "Expert",
    "title": "Diagnose latency hidden by averages",
    "minutes": 30,
    "summary": "Use percentiles, matched cohorts and a rollback experiment.",
    "body": [
      [
        "Case file",
        "An application’s median save takes 0.4 seconds. The 95th percentile rises from 1.2 to 12 seconds. In a matched ten-minute sample, 18 of 60 VPN saves exceed five seconds versus 2 of 140 office saves. A new proxy policy and a storage migration went live together."
      ],
      [
        "Work through the evidence",
        "Segment by path and payload size. The observed slow fractions are 30% and about 1.4%. A p95 near 12 seconds describes the upper tail, not the average delay. Align client and service timings by request ID. Queueing before the app can leave server duration low even when the user waits."
      ],
      [
        "Decide what to do next",
        "Compare identical synthetic saves through approved pilot policies while holding storage, client build and payload constant. Record elapsed time, proxy wait, server duration and error rate. Define a rollback gate for errors and a fixed observation window. Never average subgroup percentiles to derive the overall p95."
      ]
    ],
    "exercise": "Write a diagnostic plan with a counterexample to the proxy theory and a metric that prevents a fast failure from looking like success.",
    "questions": [
      [
        "Which sample has the larger slow fraction?",
        [
          "VPN at 30%",
          "Office at 14%",
          "Both have the same rate"
        ],
        0,
        "18/60 = 30% compared with 2/140 ≈ 1.4%."
      ],
      [
        "What lets you calculate the combined p95 accurately?",
        [
          "Average the two p95 values",
          "Pool the underlying timings and calculate the percentile",
          "Use the largest subgroup only"
        ],
        1,
        "Percentiles depend on the full distribution."
      ]
    ],
    "update": "The previous policy lowers p95 to 1.5 seconds, but 12% of saves now fail immediately. The approved maximum failure rate is 1%.",
    "example": "Stop the pilot under the failure gate. Restore the approved baseline and confirm successful writes using synthetic records. Report latency for successful saves alongside outcome counts. Check whether early failures changed the population before attributing the improvement to the proxy."
  },
  {
    "id": "s12",
    "track": "support",
    "level": "Expert",
    "title": "Rebuild a failing support queue",
    "minutes": 30,
    "summary": "Plan capacity, escalation and quality controls under a deadline.",
    "body": [
      [
        "Case file",
        "At 08:00 a team has 96 open tickets. It receives 24 new tickets per hour and completes 30 per hour. A hiring event starts in six hours. Twelve tickets block interview access. The manager wants the backlog under 40 by then."
      ],
      [
        "Work through the evidence",
        "In a simple flow model the queue shrinks by six per hour, leaving 60 after six hours. To finish below 40, at least 201 completions are needed because 96 + 144 − 201 = 39. That is 33.5 per hour on average. This estimate assumes arrivals and handling mix stay steady."
      ],
      [
        "Decide what to do next",
        "Protect a lane for time-sensitive access cases with a clear identity-verification process. Link duplicate reports to a parent incident while preserving affected-user counts. Assign an owner to the oldest cases. Track reopen rate, age and verified resolution alongside throughput. Reforecast as conditions change."
      ]
    ],
    "exercise": "Give a six-hour staffing proposal. Include a threshold for calling additional support, a user message and a quality safeguard.",
    "questions": [
      [
        "At the original pace, how many tickets remain after six hours?",
        [
          "36",
          "40",
          "60"
        ],
        2,
        "Net reduction is 6 × 6 = 36 from the starting 96."
      ],
      [
        "What is the smallest whole-number hourly completion rate that meets the target if constant?",
        [
          "34",
          "33",
          "30"
        ],
        0,
        "34 per hour leaves 36. At 33 per hour the queue ends at 42."
      ]
    ],
    "update": "After two hours at the original pace, arrivals jump to 32 per hour. Only four hours remain. A temporary team can add eight completions per hour.",
    "example": "There are 84 open. At 38 completions per hour and 32 arrivals, the team finishes at 60. Reaching 39 requires 173 completions in four hours, or 43.25 per hour. Request at least six more per hour at a steady whole rate or revise the target. Keep high-impact access cases protected."
  },
  {
    "id": "c10",
    "track": "cyber",
    "level": "Expert",
    "title": "Coordinate an identity incident",
    "minutes": 30,
    "summary": "Choose proportionate containment while preserving evidence.",
    "body": [
      [
        "Case file",
        "At 02:10 UTC a verified administrator reports an unexpected session. At 02:12 a role grant appears. At 02:15 an export starts. The account also owns a nightly business process. Export completion records are delayed by ten minutes. The on-call team has authority to suspend the affected session."
      ],
      [
        "Work through the evidence",
        "Run two workstreams in parallel. Preserve event references, UTC timestamps, actors, resource IDs and collection gaps in the approved evidence store. Have the authorized responder contain the suspect session and review the new grant. Identify a separate owner for continuity. Avoid waiting for complete transfer evidence while activity continues."
      ],
      [
        "Decide what to do next",
        "Scope related sessions, role assignments and dependent processes. Confirm effective removal of unauthorized access and reconcile export events against destination records. Distinguish a request, a completed transfer and verified receipt. Set a recovery gate for known-good ownership, monitoring and a tested business workflow."
      ]
    ],
    "exercise": "Write a decision log with urgency, uncertainty, owner, containment scope, continuity plan and the evidence required to reopen.",
    "questions": [
      [
        "What is established at 02:15?",
        [
          "Confirmed data receipt",
          "An export started and completion remains uncertain",
          "No export could have happened"
        ],
        1,
        "Delayed completion logs leave a gap. Preserve the start event and seek independent evidence."
      ],
      [
        "What best checks containment?",
        [
          "A reset confirmation alone",
          "A quiet dashboard with delayed logs",
          "Verified session termination, effective role review and fresh activity checks"
        ],
        2,
        "A session action alone may leave a separate grant in place."
      ]
    ],
    "update": "At 02:26 a second account uses the same new role. The original session is confirmed closed. The business process is due in four minutes.",
    "example": "Expand scope to the role and its assignees. Preserve the second account’s timeline, ask the authorized lead to suspend the unauthorized path, and validate the process under a known-good identity or delay it. Record the operational cost and defer any definitive data-loss statement until transfer evidence arrives."
  },
  {
    "id": "c11",
    "track": "cyber",
    "level": "Expert",
    "title": "Validate a detection change under drift",
    "minutes": 30,
    "summary": "Make a release decision when labels and telemetry are incomplete.",
    "body": [
      [
        "Case file",
        "A proposed alert policy halves review volume in a trial. The prior policy caught 38 of 40 independently verified cases. The candidate caught 36 of 40, including 7 of 9 high-impact cases. The release gate requires all nine high-impact cases and at most 120 reviews per day. Candidate volume is 90."
      ],
      [
        "Work through the evidence",
        "Aggregate recall moves from 95% to 90%. High-impact recall is only 77.8% for the candidate. This is a small historical sample. Count paired misses and inspect their causes. Separate events lost upstream from events present but classified incorrectly. Evaluate on a later representative period with independent labeling."
      ],
      [
        "Decide what to do next",
        "Keep the current response path and shadow the candidate. Set a telemetry freshness check and compare daily alert load, case severity and missed incidents. Record a rollback owner and trigger. If a source is stale, flag degraded coverage explicitly. Zero alerts with missing inputs give little assurance."
      ]
    ],
    "exercise": "Prepare a release memo with a go/no-go decision, two acceptance gates, a blind spot and a monitoring plan.",
    "questions": [
      [
        "Does the candidate pass the stated release gate?",
        [
          "No, it missed two high-impact cases",
          "Yes, 90 reviews is below 120",
          "Yes, average recall is 90%"
        ],
        0,
        "Both conditions must hold. The workload reduction cannot override the severity gate."
      ],
      [
        "How do you detect blind spots among non-alerts?",
        [
          "Review only positive alerts",
          "Use independent incident labels and sample unflagged events",
          "Compare ticket titles"
        ],
        1,
        "Looking only at alerts misses the false negatives."
      ]
    ],
    "update": "A corrected candidate catches 9/9 and produces 110 daily reviews in replay. One regional source then stops reporting for six hours during the live shadow trial.",
    "example": "Treat live coverage as unknown for that region. Restore ingestion, reconcile the missing interval, repeat the shadow comparison over representative traffic and verify both gates. Retain a fallback and alert on source freshness separately from incident volume."
  },
  {
    "id": "c12",
    "track": "cyber",
    "level": "Expert",
    "title": "Choose a trusted recovery point",
    "minutes": 30,
    "summary": "Balance recovery objectives against uncertainty about integrity.",
    "body": [
      [
        "Case file",
        "A tracker fails at 12:00. The RTO is 90 minutes and RPO is 30 minutes. The 11:45 copy is unverified. A trusted 11:00 copy restores in 35 minutes. Verified transaction records can replay through 11:40 in 25 minutes. Independent integrity and access checks take 20 more minutes. Assume sequential work begins at noon."
      ],
      [
        "Work through the evidence",
        "The trusted route needs 80 minutes, leaving ten minutes of time margin. Replaying through 11:40 leaves a 20-minute data gap. Both objectives are feasible if replay is complete and valid. A newer timestamp alone gives no evidence of integrity. Isolate the restore and keep original evidence intact."
      ],
      [
        "Decide what to do next",
        "Define release checks before recovery. Reconcile counts and representative records, verify ownership and access restrictions, test one write and read-back, and monitor error rates. Assign a release owner and a fallback if validation fails. Record any missed target separately from the decision to release."
      ]
    ],
    "exercise": "Write a recovery decision for leadership and a technical checklist. Include a contingency if a transaction batch cannot be trusted.",
    "questions": [
      [
        "When can the validated route finish under the original assumptions?",
        [
          "12:35",
          "13:00",
          "13:20"
        ],
        2,
        "35 + 25 + 20 = 80 minutes after noon."
      ],
      [
        "What is the expected data gap after verified replay?",
        [
          "20 minutes",
          "60 minutes",
          "80 minutes"
        ],
        0,
        "The restored state reaches 11:40 against a noon failure."
      ]
    ],
    "update": "At 13:00 validation finds conflicting job ownership on 4 of 400 records. Investigation needs another 25 minutes on top of the original plan.",
    "example": "Hold affected access and preserve the mismatches. Full release now projects to 13:45, 15 minutes beyond RTO. Escalate the projected miss. Consider restricted service only if isolation is demonstrably sound and approved. Reconcile ownership, repeat access tests and document actual recovery time before closure."
  }
]);

const levels = ['Foundations','Intermediate','Advanced','Expert'];
const levelOf = l => l.level || levels[0];
const pathFor = id => lessons.filter(l => l.track === id);
const countDone = list => list.filter(l => state.completed[l.id]).length;
const pathDetails = {
  support: ['Investigate Windows tickets, isolate outages and lead service recovery.', 'Windows diagnostics · Identity provisioning · Change control · Incident leadership'],
  cyber: ['Analyze identity alerts, evaluate controls and plan a trusted recovery.', 'Alert triage · Access reviews · Detection quality · Incident response'],
  electrical: ['Model DC circuits and predict how sensors respond over time.', 'Ohm’s law · Current balance · Loaded dividers · RC timing']
};
const readingLinks = {
  support: [['Microsoft Learn · DNS queries','https://learn.microsoft.com/en-us/powershell/module/dnsclient/resolve-dnsname'],['Microsoft Learn · Connection diagnostics','https://learn.microsoft.com/en-us/powershell/module/nettcpip/test-netconnection'],['Microsoft Learn · Event log filters','https://learn.microsoft.com/en-us/powershell/scripting/samples/creating-get-winevent-queries-with-filterhashtable']],
  cyber: [['NIST · Incident response','https://csrc.nist.gov/pubs/sp/800/61/r3/final'],['CISA · Known exploited vulnerabilities','https://www.cisa.gov/known-exploited-vulnerabilities-catalog']],
  electrical: [['OpenStax · Series and parallel resistors','https://openstax.org/books/university-physics-volume-2/pages/10-2-resistors-in-series-and-parallel'],['OpenStax · RC circuits','https://openstax.org/books/university-physics-volume-2/pages/10-5-rc-circuits']]
};

