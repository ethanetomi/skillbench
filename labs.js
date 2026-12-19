// Fictional case records. Each choice includes feedback specific to that decision.
const labs = [
  {
    "id": "mail",
    "track": "cyber",
    "title": "Mailbox rules after a suspicious sign-in",
    "related": [
      "c1",
      "c2",
      "c4",
      "c10"
    ],
    "skill": "Incident triage",
    "brief": "An employee reports missing interview invitations. Work out which account actions belong together and what you can say about the impact.",
    "steps": [
      {
        "label": "08:10 UTC  |  Identity events",
        "log": "08:10   MFA denied   laptop A   session 42\n08:12   MFA passed   phone B    session 57\n08:14   Rule added   mailbox    session 57\n08:17   Verified call · employee knows only laptop A",
        "question": "Which observation most strongly supports escalation?",
        "answer": 1,
        "choices": [
          [
            "Both sign-ins occurred within two minutes",
            "Time proximity invites investigation but cannot tie two separate sessions together."
          ],
          [
            "The unrecognized device and rule share session 57",
            "The shared identifier links a successful session to a mailbox change the employee did not recognize. Preserve both source records."
          ],
          [
            "The denied prompt establishes that access was blocked",
            "It describes only session 42. Another session succeeded."
          ]
        ]
      },
      {
        "label": "08:21 UTC  |  Rule audit",
        "log": "Rule 18   Move interview messages to Archive\nCreated   08:14 UTC · session 57\nMatched   6 messages · automatic forwarding off\nExport log coverage   incomplete after 08:13",
        "question": "What belongs in the first incident update?",
        "answer": 0,
        "choices": [
          [
            "Six messages were moved. External disclosure remains unknown.",
            "The record supports an integrity and visibility impact. Missing export records leave a separate confidentiality question open."
          ],
          [
            "All six messages were sent outside the organization.",
            "An internal move alone provides no evidence of transmission."
          ],
          [
            "Forwarding was off, so no one read the messages.",
            "Reading, exporting and forwarding are distinct actions. One disabled feature cannot exclude the others."
          ]
        ]
      },
      {
        "label": "08:32 UTC  |  Containment checkpoint",
        "log": "Session 57   revoked at 08:24\nRule 18      disabled after evidence capture\n08:29        Rule 19 created by delegated app D\nApp owner    unknown",
        "question": "What should the response lead prioritize?",
        "answer": 2,
        "choices": [
          [
            "Reset the employee password again and close",
            "A delegated application may retain its own authorization independently of the user password."
          ],
          [
            "Disable all mailbox integrations for the company",
            "This would interrupt unrelated workflows without first bounding the affected grant."
          ],
          [
            "Preserve the grant history, involve the app owner and restrict the suspect grant under the response plan",
            "The second rule changes the scope. Check other affected mailboxes, confirm rule creation stops and validate normal mail delivery."
          ]
        ]
      }
    ],
    "prompt": "Write a four-line incident handoff. Name the linked records, what remains unknown, the authorized containment owner and the verification step.",
    "example": "Session 57 links an unrecognized sign-in and rule 18. Six invitations moved internally. Export coverage is incomplete. Identity response should review app D and contain its grant if unauthorized. Verify that no new rules appear and that a test invitation reaches the inbox."
  },
  {
    "id": "access",
    "track": "cyber",
    "title": "Trace an unexpected editor role",
    "related": [
      "c3",
      "c7",
      "c9"
    ],
    "skill": "Access governance",
    "brief": "A coordinator moved to a viewer role yesterday but can still edit applications. Reconstruct effective permissions without interrupting the team.",
    "steps": [
      {
        "label": "09:00  |  Effective permissions",
        "log": "Resource          Hiring board\nPolicy            Add all applicable allows\nDirect            Viewer\nGroup             Coordinators → Editors\nTemporary grant   Editor through 17:00",
        "question": "How many independent paths still allow editing?",
        "answer": 2,
        "choices": [
          [
            "None, because Viewer is the direct assignment",
            "This policy combines applicable grants. It has no direct-role override."
          ],
          [
            "One, through the group",
            "The temporary assignment is also active until 17:00."
          ],
          [
            "Two, through the group and the temporary grant",
            "Either grant supplies editing independently. Revoking only one leaves the other path."
          ]
        ]
      },
      {
        "label": "09:20  |  Change impact",
        "log": "Coordinators   46 members · 45 still need edit\nNew assignment   view only, effective immediately\nApproval   owner approved removing both excess grants\nEditor group   also used by a scheduled report",
        "question": "Which change has the narrowest appropriate scope?",
        "answer": 1,
        "choices": [
          [
            "Remove the Editors mapping for all coordinators",
            "This would remove access required by 45 people and might disrupt the report."
          ],
          [
            "Remove this user’s obsolete membership and temporary grant, retaining Viewer",
            "The owner approved this scope. Record the previous assignments, confirm other dependencies and refresh the user’s session."
          ],
          [
            "Keep both grants until the next scheduled access review",
            "That leaves access beyond the role change effective time."
          ]
        ]
      },
      {
        "label": "10:00  |  Acceptance tests",
        "log": "User reads test record   pass\nUser edits test record   denied\nPeer edit                 pass\nReport service            last success 08:00\nNext scheduled report     11:00",
        "question": "What remains unverified?",
        "answer": 0,
        "choices": [
          [
            "The report still needs a successful post-change run",
            "A healthy historical result cannot demonstrate current behavior. Use an approved test run or verify the next scheduled output."
          ],
          [
            "The user should lose read permission too",
            "Viewing is part of the new role. Removing it would create an outage."
          ],
          [
            "Nothing, the peer edited successfully",
            "The peer and service identities can use different paths."
          ]
        ]
      }
    ],
    "prompt": "Write a change record with both grant paths, the scope you chose, one positive test, one negative test and the remaining dependency.",
    "example": "Remove only the transferred user’s old group membership and temporary Editor grant. Confirm reads work, edits fail and a peer still edits. Retain the report owner’s follow-up until a post-change output is verified."
  },
  {
    "id": "alerts",
    "track": "cyber",
    "title": "Tune a security alert under a staffing limit",
    "related": [
      "c5",
      "c8",
      "c11"
    ],
    "skill": "Detection analysis",
    "brief": "Decide whether a candidate alert policy can replace the current one. Your team has 12 analyst-hours daily and a hard requirement to detect every critical case in the validation set.",
    "steps": [
      {
        "label": "Validation day  |  Independent labels",
        "log": "Known incidents     30 total · 6 critical\nCurrent policy      27 true alerts · 93 false alerts\nCandidate policy    24 true alerts · 36 false alerts\nOne alert per incident at most",
        "question": "Which description of the candidate is accurate?",
        "answer": 0,
        "choices": [
          [
            "40% precision and 80% recall",
            "Of 60 alerts, 24 were real. Of 30 known incidents, 24 were caught. Precision uses alerts as the denominator and recall uses known incidents."
          ],
          [
            "80% precision and 40% recall",
            "These reverse the populations. Count the alerts an analyst actually receives first."
          ],
          [
            "60% precision and 20% recall",
            "36/60 is the false share of alerts. 6/30 is the missed share of incidents."
          ]
        ]
      },
      {
        "label": "Capacity  |  One shift",
        "log": "Review time          8 minutes per alert\nCurrent              120 alerts · 6/6 critical\nCandidate             60 alerts · 5/6 critical\nAvailable            720 minutes",
        "question": "What decision satisfies the release rule?",
        "answer": 2,
        "choices": [
          [
            "Release the candidate because it takes eight hours",
            "It fits the shift but misses a critical case. Both requirements apply."
          ],
          [
            "Keep the existing workflow unchanged indefinitely",
            "The current policy needs 960 minutes. Ignoring a daily four-hour deficit allows a backlog to grow."
          ],
          [
            "Hold the candidate, arrange temporary coverage and test a critical-case safeguard",
            "The candidate saves eight hours of review time, but one critical miss blocks release. Cover the current shortfall while testing."
          ]
        ]
      },
      {
        "label": "Second trial  |  Data quality",
        "log": "New candidate       84 alerts · 6/6 critical in replay\nLive shadow run     64 alerts · 0 critical\nRegion West         5 hours missing from live feed\nStaffing            12 analyst-hours",
        "question": "Which validation is still needed?",
        "answer": 1,
        "choices": [
          [
            "Approve because the new trial is below 90 alerts",
            "Incomplete input can lower the observed workload and conceal misses."
          ],
          [
            "Restore the feed, reconcile the gap and repeat the capacity and severity checks",
            "At 84 alerts, the replay needs 672 minutes. Live coverage is still incomplete. Verify outcomes using independent labels across regions."
          ],
          [
            "Average replay and live volume, then use that as a release threshold",
            "Averaging unlike samples hides the missing region and does not measure critical recall."
          ]
        ]
      }
    ],
    "prompt": "Write a release decision in three sentences with one workload calculation, one risk and one condition for approval.",
    "example": "Hold release. The corrected replay fits in 11.2 hours, but the West gap means current coverage is uncertain. Reconcile the missing records and approve only after representative testing catches every critical case within 720 review minutes."
  },
  {
    "id": "restore",
    "track": "cyber",
    "title": "Decide when a recovery is safe",
    "related": [
      "c6",
      "c12"
    ],
    "skill": "Recovery planning",
    "brief": "A job application tracker goes offline at noon. Choose a restore source and revise your decision when a validation check fails.",
    "steps": [
      {
        "label": "12:00  |  Service objectives",
        "log": "Maximum downtime     90 minutes (RTO)\nMaximum data gap     30 minutes (RPO)\nCopy A               11:55 · integrity unknown\nCopy B               11:05 · verified\nReplay for B         verified through 11:40",
        "question": "Which route can demonstrate the data target with current evidence?",
        "answer": 1,
        "choices": [
          [
            "Copy A because its timestamp is closest",
            "Recency cannot establish the integrity of the restored state."
          ],
          [
            "Copy B plus verified replay",
            "The trusted recovered point is 11:40, leaving a 20-minute gap. The restore time must still be checked separately."
          ],
          [
            "Copy B alone",
            "11:05 to noon is 55 minutes, exceeding the data limit by 25 minutes."
          ]
        ]
      },
      {
        "label": "12:05  |  Sequential work begins",
        "log": "Restore       35 min\nReplay        20 min\nValidation    15 min\nCutover        5 min\nDeadline      13:30",
        "question": "How much margin remains after cutover?",
        "answer": 2,
        "choices": [
          [
            "15 minutes",
            "The clock started at noon. The five minutes before work began consume part of the margin."
          ],
          [
            "20 minutes",
            "Include validation and cutover as well as data recovery."
          ],
          [
            "10 minutes",
            "75 minutes from 12:05 ends at 13:20. RTO includes the whole outage."
          ]
        ]
      },
      {
        "label": "13:15  |  Validation exception",
        "log": "Records checked     500\nWrong account owner   2\nCorrection + retest  20 extra minutes\nFinal cutover         5 minutes",
        "question": "What should the incident lead report?",
        "answer": 0,
        "choices": [
          [
            "Hold access, project 13:40 and escalate a 10-minute RTO miss",
            "Account isolation is a release condition. Record the mismatches and confirm ownership boundaries again before opening access."
          ],
          [
            "Release because 99.6% of the sample passed",
            "The two errors could expose another person’s records. An average hides their impact."
          ],
          [
            "Declare both RPO and RTO missed",
            "The projected finish breaches the time target. No new evidence changes the 11:40 recovery point."
          ]
        ]
      }
    ],
    "prompt": "Give leadership a concise status update with the trusted restore point, revised finish, remaining exposure and release gate.",
    "example": "Recovered data through 11:40 meets the 30-minute data target. Two ownership mismatches block access. We project 13:40, ten minutes late, subject to a successful account-isolation retest and final cutover."
  },
  {
    "id": "vpn",
    "track": "support",
    "title": "The VPN connects, but one portal fails",
    "related": [
      "s1",
      "s2",
      "s4",
      "s7"
    ],
    "skill": "Network troubleshooting",
    "brief": "A remote employee can browse the web, but the internal hiring portal stopped loading after a VPN profile update. Use the simulated results to isolate the failure.",
    "steps": [
      {
        "label": "09:10  |  Same laptop and account",
        "log": "Office             portal opens\nVPN profile 1      portal opens\nVPN profile 2      name lookup times out\nVPN profile 2      public sites work",
        "question": "Which comparison removes the most uncertainty?",
        "answer": 1,
        "choices": [
          [
            "Compare the employee’s laptop with a manager’s phone",
            "This changes client, network and account simultaneously."
          ],
          [
            "Compare resolver selection for the same full name on both VPN profiles",
            "Holding the laptop, name and user constant isolates profile-related differences."
          ],
          [
            "Request a new password before investigating the connection",
            "The failure occurs at name resolution, before the portal can ask for credentials."
          ]
        ]
      },
      {
        "label": "09:16  |  Resolver comparison",
        "log": "Expected internal resolver      Office DNS\nProfile 1 · hiring.internal     Office DNS → answer\nProfile 2 · hiring.internal     Default DNS → timeout\nProfile 2 · files.internal      Office DNS → answer",
        "question": "Which hypothesis fits best?",
        "answer": 2,
        "choices": [
          [
            "All traffic through the tunnel is blocked",
            "The file lookup succeeds through the internal resolver."
          ],
          [
            "The portal has rejected the user’s account",
            "No HTTP request has reached the portal in the failing test."
          ],
          [
            "The new profile selects the wrong resolver for the hiring name",
            "The resolver differs by name on profile 2. Review namespace policy with networking and confirm in a controlled pilot."
          ]
        ]
      },
      {
        "label": "09:30  |  Pilot after a policy correction",
        "log": "Name resolution        expected answer\nTCP connection         successful\nPortal sign-in         successful\nSave test application  HTTP 403",
        "question": "How should the ticket change?",
        "answer": 0,
        "choices": [
          [
            "Record the DNS fix and trace the remaining denial with the application owner",
            "A responder now refuses the save. Match the request ID to policy and app logs, then verify a successful save with test data."
          ],
          [
            "Close the ticket as resolved because sign-in works",
            "The user’s actual task still fails."
          ],
          [
            "Replace the resolver again because HTTP 403 means lookup failure",
            "A 403 is an HTTP response. It cannot establish another DNS failure."
          ]
        ]
      }
    ],
    "prompt": "Write separate network and application handoffs. State what changed, the last successful check and the test required for closure.",
    "example": "Networking corrected resolver selection and verified the intended record. Sign-in now succeeds, but a dummy save returns 403. Send its time and request ID to the application owner. Close after a successful save and read-back."
  },
  {
    "id": "crash",
    "track": "support",
    "title": "Find the cause of a Windows export crash",
    "related": [
      "s5",
      "s8",
      "s9"
    ],
    "skill": "Endpoint diagnostics",
    "brief": "A résumé editor crashes during PDF export. Two components changed overnight. Identify a useful comparison and decide whether to expand the rollout.",
    "steps": [
      {
        "label": "08:45  |  Timeline on one device",
        "log": "08:10   Editor 6.2 and plug-in B installed\n08:42   PDF export failed · module render.dll\n08:43   Printer warning · also on healthy devices\n08:45   PDF export failed · module render.dll",
        "question": "Which conclusion is defensible?",
        "answer": 0,
        "choices": [
          [
            "The module is a lead. Either update or their interaction could explain the crash.",
            "A repeated fault location helps narrow the search. Simultaneous changes prevent assigning cause from the timeline alone."
          ],
          [
            "The printer warning caused both failures.",
            "The warning followed the first failure and appears on unaffected machines too."
          ],
          [
            "The plug-in alone caused the crash.",
            "Both versions changed. A direct comparison is missing."
          ]
        ]
      },
      {
        "label": "09:05  |  Matched trials",
        "log": "Same device, sample file and settings\nEditor 6.1 + A     0 failures / 10\nEditor 6.1 + B     0 failures / 10\nEditor 6.2 + A     0 failures / 10\nEditor 6.2 + B     8 failures / 10",
        "question": "What does this matrix suggest?",
        "answer": 2,
        "choices": [
          [
            "Remove B everywhere because it always fails",
            "The 6.1 + B trials contradict that absolute claim."
          ],
          [
            "Roll out 6.2 + B because two attempts worked",
            "Eight failed attempts are substantial evidence against expansion."
          ],
          [
            "Investigate the interaction between 6.2 and B",
            "The failures cluster in one pair. Reproduce on another test device and retain the sample and diagnostic references."
          ]
        ]
      },
      {
        "label": "09:35  |  Pilot of 6.2 + A",
        "log": "Standard PDF          20/20 exported\nAccessible PDF         2/5 exported\nRelease gate           ≥95% in each format\nCustomer deadline      45 minutes",
        "question": "Which recommendation meets the release gate?",
        "answer": 1,
        "choices": [
          [
            "Approve the standard test as representative of all exports",
            "An accessible export uses a distinct workflow with its own acceptance gate."
          ],
          [
            "Hold expansion, offer a verified accessible workflow and escalate the failing format",
            "2/5 is 40%. Test the workaround with a representative document before committing to the deadline."
          ],
          [
            "Report the overall average only",
            "The stated requirement applies separately to each format. Combining them discards the decision rule."
          ]
        ]
      }
    ],
    "prompt": "Write a ticket update with the affected version pair, failed format, workaround owner and test for reopening deployment.",
    "example": "Failures cluster in 6.2 with B. The pilot with A passes standard exports but only 2/5 accessible exports. Hold expansion. Endpoint support should confirm an accessible workaround and repeat both formats against the 95% gate."
  },
  {
    "id": "login",
    "track": "support",
    "title": "Separate a sign-in outage from an access denial",
    "related": [
      "s3",
      "s6",
      "s10"
    ],
    "skill": "Identity support",
    "brief": "An application update leaves new employees unable to start work. Trace a request across the identity provider, application and permissions service.",
    "steps": [
      {
        "label": "10:00  |  New sessions",
        "log": "Identity provider    80 / 80 authenticated\nApplication pool A    40 / 40 accepted\nApplication pool B     4 / 40 accepted\nExisting sessions     unaffected",
        "question": "Where do you investigate first?",
        "answer": 2,
        "choices": [
          [
            "Reset all 80 employee passwords",
            "Authentication succeeded. Resets add disruption without testing the application rejection."
          ],
          [
            "Use the existing sessions as proof of recovery",
            "They bypass the failing new-session path."
          ],
          [
            "Compare application pool B’s validation settings with pool A",
            "The pool split localizes the failure. Compare approved configuration versions and rejection reasons without copying tokens."
          ]
        ]
      },
      {
        "label": "10:12  |  Pilot on pool B",
        "log": "Rejection reason         wrong intended audience\nPrevious approved config 10 / 10 new logins\nOther services            healthy\nChange owner              available",
        "question": "What is a controlled next move?",
        "answer": 0,
        "choices": [
          [
            "Have the owner restore the validated configuration in stages and check new sessions",
            "A small successful pilot supports expanding cautiously. Preserve the prior state and stop if errors recur."
          ],
          [
            "Turn off validation on both pools",
            "That removes a protection and widens impact to the healthy pool."
          ],
          [
            "Require everyone to sign out before the change",
            "This would push healthy existing sessions into the failing path."
          ]
        ]
      },
      {
        "label": "10:22  |  After rollout",
        "log": "Fresh login           80 / 80\nCreate draft          70 / 80\n10 denials            new hires only\nLast role sync        before new-hire approvals",
        "question": "Which message reflects the evidence?",
        "answer": 1,
        "choices": [
          [
            "All services are fully restored",
            "Ten employees still cannot perform their assigned work."
          ],
          [
            "Login is restored. Verify role delivery for ten employees before closing.",
            "Trace approval, sync outcome and effective role. After a refresh, check draft creation and confirm restricted actions stay restricted."
          ],
          [
            "The previous authentication error has definitely returned",
            "The remaining failures occur after login and cluster by cohort."
          ]
        ]
      }
    ],
    "prompt": "Draft a 30-second user update and a separate technical handoff. Include the next update time.",
    "example": "All employees can sign in again. Ten new hires still cannot create drafts. We will update you at 10:45. Identity support should reconcile approvals with the next provisioning run, then verify draft creation and access limits."
  },
  {
    "id": "queue",
    "track": "support",
    "title": "Keep a support queue moving during an outage",
    "related": [
      "s11",
      "s12"
    ],
    "skill": "Service operations",
    "brief": "A hiring event begins in four hours. Support needs to clear urgent cases while a slow application drives repeat contacts.",
    "steps": [
      {
        "label": "08:00  |  Queue forecast",
        "log": "Open tickets       72\nNew tickets        18 per hour\nVerified closures  24 per hour\nTarget at noon     36 or fewer",
        "question": "What hourly closure rate meets the target at steady arrivals?",
        "answer": 1,
        "choices": [
          [
            "24 per hour",
            "Net reduction is six an hour, leaving 48 at noon."
          ],
          [
            "27 per hour",
            "72 + 4 × 18 − 36 = 108 closures over four hours. That requires 27 each hour."
          ],
          [
            "36 per hour is the minimum",
            "This clears the entire queue. The target allows 36 open cases."
          ]
        ]
      },
      {
        "label": "09:00  |  First hour at 24 closures",
        "log": "Open now             66\nNew arrivals          24 per hour\nTemporary capacity    +6 closures per hour\nTime remaining         3 hours",
        "question": "After adding temporary capacity, how far off target will the queue be?",
        "answer": 0,
        "choices": [
          [
            "12 tickets above target",
            "66 + 3 × (24 − 30) = 48. The team needs four more verified closures each hour or equivalent arrival reduction."
          ],
          [
            "Exactly on target",
            "This overlooks the increased arrival rate and the first hour’s actual throughput."
          ],
          [
            "Six below target",
            "The net change is six per hour, not a final backlog of 30."
          ]
        ]
      },
      {
        "label": "09:20  |  Workaround trial",
        "log": "Before    median 1.1 s · p95 15 s · 99% saves succeed\nPilot     median 0.5 s · p95  2 s · 87% saves succeed\nGate      ≥98% saves succeed",
        "question": "Should the team expand the workaround?",
        "answer": 2,
        "choices": [
          [
            "Yes, the median improved",
            "Faster responses include failures. The successful outcome is the primary user requirement."
          ],
          [
            "Yes, p95 is below three seconds",
            "A faster tail does not compensate for 13% failed saves."
          ],
          [
            "No, stop the pilot and measure latency for successful saves separately",
            "The gate fails. Protect urgent interview cases, verify the baseline after rollback and update the staffing forecast."
          ]
        ]
      }
    ],
    "prompt": "Write a shift handoff that includes the predicted shortfall, a staffing request, a rollback decision and a measure of actual user success.",
    "example": "At 30 closures per hour we project 48 open, 12 above target. Request four additional verified closures per hour and protect interview blockers. Stop the pilot at 87% success and verify save-and-reopen rates after rollback."
  },
  {
    "id": "divider",
    "track": "electrical",
    "title": "Diagnose a sensor that reads low",
    "related": [
      "e1",
      "e2",
      "e3",
      "e4",
      "e5"
    ],
    "skill": "Circuit analysis",
    "brief": "An ideal simulated sensor provides a reference voltage. Connecting a display changes the reading. Predict the change and decide whether the design meets its tolerance.",
    "steps": [
      {
        "label": "Model A  |  Unloaded divider",
        "log": "Supply       9 V\nTop          2 kΩ\nBottom       1 kΩ\nOutput       across bottom resistor",
        "question": "What is the unloaded output?",
        "answer": 1,
        "choices": [
          [
            "6 V",
            "The top resistor drops 6 V. The output is measured across the bottom resistor."
          ],
          [
            "3 V",
            "9 V / 3 kΩ = 3 mA. The bottom 1 kΩ resistor drops 3 V."
          ],
          [
            "4.5 V",
            "An even split requires equal resistors."
          ]
        ]
      },
      {
        "label": "Model B  |  Display connected",
        "log": "Display input   1 kΩ in parallel with bottom\nSupply          9 V\nTop             2 kΩ",
        "question": "What is the new output?",
        "answer": 0,
        "choices": [
          [
            "1.8 V",
            "The parallel pair is 500 Ω. The divider gives 9 × 500 / 2,500 = 1.8 V. The new load draws current."
          ],
          [
            "3 V",
            "The display has finite resistance and changes the lower branch."
          ],
          [
            "4.5 V",
            "This treats the display as a series resistor. It shares the output nodes."
          ]
        ]
      },
      {
        "label": "Model C  |  Higher impedance",
        "log": "Display input        99 kΩ\nEffective bottom    990 Ω\nRequired range      2.97 to 3.03 V",
        "question": "Does the ideal circuit now meet the target?",
        "answer": 2,
        "choices": [
          [
            "No, output is still 1.8 V",
            "The input resistance changed by a factor of 99. Recalculate the effective lower branch."
          ],
          [
            "Yes, output is exactly 3 V",
            "The finite display resistance still loads the divider slightly."
          ],
          [
            "Yes, output is approximately 2.98 V",
            "9 × 990 / 2,990 ≈ 2.980 V. It passes the ideal test, with about 10 mV above the lower limit. Component variation still matters."
          ]
        ]
      }
    ],
    "prompt": "Write a design note comparing unloaded voltage, both loaded voltages and the margin remaining in the ideal model.",
    "example": "The output fell from 3.00 V to 1.80 V with the 1 kΩ display. A 99 kΩ input gives about 2.98 V, just 10 mV above the lower limit. Check tolerances before accepting the design."
  },
  {
    "id": "timing",
    "track": "electrical",
    "title": "Choose a reliable sampling delay",
    "related": [
      "e6"
    ],
    "skill": "RC timing",
    "brief": "A simulated sensor is sampled after power-up. Calculate the delay needed to keep settling error within 1% over the stated tolerances.",
    "steps": [
      {
        "label": "Model  |  Initially uncharged",
        "log": "Resistance    20 kΩ\nCapacitance   50 µF\nStep          0 to 5 V\nTime constant τ = R × C",
        "question": "What is one time constant?",
        "answer": 0,
        "choices": [
          [
            "1 second",
            "20,000 × 0.000050 = 1 second. At this instant the output reaches about 63% of its final voltage."
          ],
          [
            "1 millisecond",
            "Convert both kilo and micro to base units before multiplying."
          ],
          [
            "1,000 seconds",
            "The micro prefix contributes a factor of one millionth."
          ]
        ]
      },
      {
        "label": "Worst case  |  Tolerances",
        "log": "R may be 5% high\nC may be 20% high\nRemaining error fraction = exp(−t / τ)",
        "question": "Which time constant gives the slowest response?",
        "answer": 2,
        "choices": [
          [
            "1.05 seconds",
            "This includes only resistor variation."
          ],
          [
            "1.25 seconds",
            "Adding percentages omits their product term."
          ],
          [
            "1.26 seconds",
            "The maximum product is 1 × 1.05 × 1.20 = 1.26 seconds."
          ]
        ]
      },
      {
        "label": "Decision  |  Sampling schedule",
        "log": "Required delay ≥ 4.6052 × τ for 1% error\nAvailable settings    5.0 s · 5.8 s · 6.0 s\nWorst τ               1.26 s",
        "question": "Which is the shortest available setting that passes?",
        "answer": 1,
        "choices": [
          [
            "5.8 s",
            "The threshold is about 5.8026 seconds. Rounding down loses the guarantee."
          ],
          [
            "6.0 s",
            "6.0 exceeds 5.8026 seconds. The remaining fraction is about 0.00855, or 0.855%."
          ],
          [
            "5.0 s",
            "Five nominal time constants fall short at the worst-case values."
          ]
        ]
      }
    ],
    "prompt": "Record the required delay and explain why nominal timing is insufficient. Estimate the remaining voltage error at 6 seconds.",
    "example": "Use 6.0 seconds. The slowest model has τ = 1.26 seconds, so 5.8 seconds is slightly short. At 6 seconds the error is about 0.855% of 5 V, or 43 mV."
  }
];

