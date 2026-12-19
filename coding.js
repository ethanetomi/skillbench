// Extend the shared catalogue before the daily plan builds its review cards.
tracks.push({id:'coding',name:'Coding',tag:'BUILD & AUTOMATE',color:'#168272',symbol:'{ }'});
pathDetails.coding=['Learn JavaScript by fixing real-world problems in ticket queues, security reports and circuit calculations.','Practice functions, conditionals, loops, array methods, optional chaining, sets and reporting. Each exercise runs in your browser.'];
readingLinks.coding=[['MDN · JavaScript Guide','https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide']];
lessons.push({
  "id": "js1",
  "track": "coding",
  "title": "Count open tickets",
  "summary": "Use named inputs and arithmetic to predict a support queue.",
  "minutes": 10,
  "level": "Foundations",
  "body": [
    [
      "Inputs and return values",
      "A function takes inputs and returns a value. In function solve(open, incoming, closed), the names in parentheses are parameters. Calling solve(8, 5, 3) gives those parameters the numbers 8, 5 and 3. The editor supplies the function wrapper for you."
    ],
    [
      "Track the total",
      "Use const to name an intermediate value. For example, const total = open + incoming adds two numbers. A return statement gives the result back to the caller. Subtract completed tickets even when no new tickets arrive."
    ]
  ],
  "exercise": "Return the end-of-shift backlog. Assume closures never exceed the available tickets.",
  "code": {
    "params": "open, incoming, closed",
    "starter": "const total = open + incoming;\nreturn total;",
    "hint": "The starter forgets the work completed during the shift.",
    "solution": "const total = open + incoming;\nreturn total - closed;",
    "tests": [
      [
        [
          8,
          5,
          3
        ],
        10
      ],
      [
        [
          0,
          4,
          4
        ],
        0
      ],
      [
        [
          12,
          0,
          2
        ],
        10
      ],
      [
        [
          3,
          0,
          0
        ],
        3
      ]
    ]
  },
  "questions": [
    [
      "What does return do?",
      [
        "Sends a value to the caller",
        "Prints a log only",
        "Starts the function again"
      ],
      0,
      "return ends the function and provides its result."
    ],
    [
      "With 7 open, 3 incoming and 4 closed, what remains?",
      [
        "14",
        "6",
        "4"
      ],
      1,
      "7 + 3 − 4 = 6."
    ]
  ]
},
{
  "id": "js2",
  "track": "coding",
  "title": "Convert voltage to current",
  "summary": "Keep the units straight when turning a formula into code.",
  "minutes": 10,
  "level": "Foundations",
  "body": [
    [
      "Translate the formula",
      "For an ideal resistor, current in amperes equals volts divided by ohms. JavaScript uses / for division and * for multiplication. The expression 6 / 2000 gives 0.003. That is 3 milliamperes."
    ],
    [
      "Name the units",
      "Name a value after its unit so a teammate can read the calculation. For example, const seconds = minutes * 60 makes the conversion explicit. Return a number so another function can use it in calculations."
    ]
  ],
  "exercise": "Return current in milliamperes for a positive resistance. Keep the decimal part.",
  "code": {
    "params": "volts, ohms",
    "starter": "const amps = volts / ohms;\nreturn amps;",
    "hint": "One ampere is 1,000 milliamperes. Multiply after the division.",
    "solution": "const amps = volts / ohms;\nreturn amps * 1000;",
    "tests": [
      [
        [
          5,
          1000
        ],
        5
      ],
      [
        [
          5,
          2000
        ],
        2.5
      ],
      [
        [
          0,
          100
        ],
        0
      ],
      [
        [
          9,
          3000
        ],
        3
      ]
    ]
  },
  "questions": [
    [
      "Which operator divides two numbers?",
      [
        "*",
        "/",
        "%"
      ],
      1,
      "The slash performs division. The percent operator gives the remainder."
    ],
    [
      "Which result keeps a fractional current usable for more math?",
      [
        "\"2.5 mA\"",
        "3",
        "2.5"
      ],
      2,
      "The numeric value retains the fraction without attaching text."
    ]
  ]
},
{
  "id": "js3",
  "track": "coding",
  "title": "Route a priority ticket",
  "summary": "Use conditions to translate a support policy into a decision.",
  "minutes": 12,
  "level": "Foundations",
  "body": [
    [
      "Test the boundary",
      "An if statement runs a block when its condition is true. For example, if (minutes >= 60) return 'late' includes exactly 60. A plain > comparison would exclude the boundary."
    ],
    [
      "Combine conditions",
      "The operator || means either condition is enough. The operator && requires both. An early return lets a high-priority case exit before the default rule runs. Return text inside straight quotes."
    ]
  ],
  "exercise": "Return 'urgent' if at least 10 people are affected OR if a critical service is down. Otherwise return 'normal'.",
  "code": {
    "params": "users, critical",
    "starter": "if (users > 10) return 'urgent';\nreturn 'normal';",
    "hint": "Include exactly 10 people and combine the two triggers with ||.",
    "solution": "if (users >= 10 || critical) return 'urgent';\nreturn 'normal';",
    "tests": [
      [
        [
          10,
          false
        ],
        "urgent"
      ],
      [
        [
          2,
          true
        ],
        "urgent"
      ],
      [
        [
          9,
          false
        ],
        "normal"
      ],
      [
        [
          20,
          true
        ],
        "urgent"
      ]
    ]
  },
  "questions": [
    [
      "Which comparison includes exactly ten users and all larger counts?",
      [
        "users > 10",
        "users >= 10",
        "users === 10"
      ],
      1,
      "Greater than or equal includes the threshold and larger values."
    ],
    [
      "Which operator requires both conditions to hold?",
      [
        "||",
        "!",
        "&&"
      ],
      2,
      "Logical AND requires both conditions to be true."
    ]
  ]
},
{
  "id": "js4",
  "track": "coding",
  "title": "Normalize a ticket category",
  "summary": "Clean up inconsistent text before grouping support requests.",
  "minutes": 12,
  "level": "Intermediate",
  "body": [
    [
      "Clean the text",
      "A string stores text. Its trim() method returns a copy without surrounding whitespace. Its toLowerCase() method normalizes letter case. Chain methods in order, as in name.trim().toUpperCase()."
    ],
    [
      "Handle blanks",
      "Each method returns a new string. Calling a method and ignoring its result leaves the original value unchanged. A blank value may contain only spaces, so check for an empty string after trimming."
    ]
  ],
  "exercise": "Trim outside whitespace and lowercase each category. Return 'other' for an empty result. Preserve spaces between words.",
  "code": {
    "params": "category",
    "starter": "const clean = category.trim();\nreturn clean;",
    "hint": "Normalize case on the trimmed string and handle clean === '' before returning.",
    "solution": "const clean = category.trim().toLowerCase();\nif (clean === '') return 'other';\nreturn clean;",
    "tests": [
      [
        [
          "  WiFi  "
        ],
        "wifi"
      ],
      [
        [
          "   "
        ],
        "other"
      ],
      [
        [
          "Help Desk"
        ],
        "help desk"
      ],
      [
        [
          ""
        ],
        "other"
      ]
    ]
  },
  "questions": [
    [
      "Which method removes surrounding spaces?",
      [
        "trim()",
        "toLowerCase()",
        "split()"
      ],
      0,
      "trim removes whitespace at the edges."
    ],
    [
      "Why check for blank text after trimming?",
      [
        "It changes digits to letters",
        "Space-only input becomes empty",
        "It removes all internal spaces"
      ],
      1,
      "Trimming converts space-only input to a zero-length string."
    ]
  ]
},
{
  "id": "js5",
  "track": "coding",
  "title": "Count denied sign-ins",
  "summary": "Loop over a list of simulated security events.",
  "minutes": 15,
  "level": "Intermediate",
  "body": [
    [
      "Iterate over events",
      "An array is an ordered list. In for (const status of events), status takes on each value in order. An empty list skips the loop entirely. Use let for a counter that changes with each match."
    ],
    [
      "Count exact matches",
      "The strict equality operator === compares without converting types. For a list of ticket states, if (status === 'open') count += 1 increments only on an exact match. Put the return after the loop so every entry gets checked."
    ]
  ],
  "exercise": "Count exact 'denied' strings in the supplied array. Other statuses, including 'pending', contribute zero.",
  "code": {
    "params": "events",
    "starter": "let count = 0;\nfor (const status of events) {\n  count += 1;\n}\nreturn count;",
    "hint": "Guard the increment with a strict comparison to 'denied'.",
    "solution": "let count = 0;\nfor (const status of events) {\n  if (status === 'denied') count += 1;\n}\nreturn count;",
    "tests": [
      [
        [
          [
            "denied",
            "ok",
            "denied"
          ]
        ],
        2
      ],
      [
        [
          []
        ],
        0
      ],
      [
        [
          [
            "pending",
            "ok"
          ]
        ],
        0
      ],
      [
        [
          [
            "DENIED",
            "denied"
          ]
        ],
        1
      ]
    ]
  },
  "questions": [
    [
      "What happens to a for…of loop over an empty array?",
      [
        "It runs once",
        "It throws automatically",
        "Its body runs zero times"
      ],
      2,
      "No values are available, so the initialized count stays zero."
    ],
    [
      "Why place the final return after the loop?",
      [
        "To examine all events",
        "To force all values to strings",
        "To sort the events"
      ],
      0,
      "A return inside the loop ends the function on that iteration."
    ]
  ]
},
{
  "id": "js6",
  "track": "coding",
  "title": "Build a follow-up list",
  "summary": "Filter records and extract the IDs you need.",
  "minutes": 15,
  "level": "Intermediate",
  "body": [
    [
      "Select records",
      "An object groups fields. For {id: 4, status: 'open'}, use ticket.id to read 4. The filter method keeps items whose callback returns true. The expression tickets.filter(t => t.age >= 2) keeps records at least two days old."
    ],
    [
      "Extract the IDs",
      "The map method transforms each item without changing the order. For example, tickets.map(t => t.id) returns IDs. Combine filter and map to build a worklist without mutating the original records."
    ]
  ],
  "exercise": "Return the IDs of open tickets at least two days old in input order. Each ticket has id, status and age fields.",
  "code": {
    "params": "tickets",
    "starter": "return tickets\n  .filter(t => t.age >= 2)\n  .map(t => t.id);",
    "hint": "Add a status check inside filter. Both the status and age requirements must hold.",
    "solution": "return tickets\n  .filter(t => t.status === 'open' && t.age >= 2)\n  .map(t => t.id);",
    "tests": [
      [
        [
          [
            {
              "id": 7,
              "status": "closed",
              "age": 5
            },
            {
              "id": 1,
              "status": "open",
              "age": 2
            }
          ]
        ],
        [
          1
        ]
      ],
      [
        [
          []
        ],
        []
      ],
      [
        [
          [
            {
              "id": 9,
              "status": "open",
              "age": 3
            },
            {
              "id": 2,
              "status": "open",
              "age": 1
            },
            {
              "id": 4,
              "status": "open",
              "age": 8
            }
          ]
        ],
        [
          9,
          4
        ]
      ]
    ]
  },
  "questions": [
    [
      "Which method chooses a subset of records?",
      [
        "map",
        "filter",
        "join"
      ],
      1,
      "filter keeps records that satisfy a condition."
    ],
    [
      "Why extract IDs after filtering?",
      [
        "Mapping always sorts by age",
        "IDs contain every property",
        "Filtering still needs status and age"
      ],
      2,
      "Once transformed into IDs, the records no longer carry the original fields."
    ]
  ]
},
{
  "id": "js7",
  "track": "coding",
  "title": "Keep zero readings",
  "summary": "Handle missing sensor data without losing real measurements.",
  "minutes": 18,
  "level": "Advanced",
  "body": [
    [
      "Read nested fields safely",
      "A reading can have a missing sensor or a sensor with no value. Accessing reading.sensor.volts throws if sensor is missing. With optional chaining, reading.sensor?.volts instead produces undefined when sensor is null or undefined."
    ],
    [
      "Preserve a valid zero",
      "The expression value || 'missing' replaces zero because zero is falsy. Use value ?? 'missing' to replace only null or undefined. A measured zero and a failed reading tell different stories."
    ]
  ],
  "exercise": "Return an array of sensor voltages in order. Replace missing or null voltages with 'missing'. Keep zero.",
  "code": {
    "params": "readings",
    "starter": "return readings.map(r =>\n  r.sensor.volts || 'missing'\n);",
    "hint": "Use ?. at the sensor boundary, then ?? for the fallback.",
    "solution": "return readings.map(r =>\n  r.sensor?.volts ?? 'missing'\n);",
    "tests": [
      [
        [
          [
            {
              "sensor": {
                "volts": 0
              }
            },
            {
              "sensor": {
                "volts": 5
              }
            }
          ]
        ],
        [
          0,
          5
        ]
      ],
      [
        [
          [
            {},
            {
              "sensor": null
            },
            {
              "sensor": {
                "volts": null
              }
            }
          ]
        ],
        [
          "missing",
          "missing",
          "missing"
        ]
      ],
      [
        [
          []
        ],
        []
      ],
      [
        [
          [
            {
              "sensor": {
                "volts": 1.5
              }
            },
            {
              "sensor": {}
            }
          ]
        ],
        [
          1.5,
          "missing"
        ]
      ]
    ]
  },
  "questions": [
    [
      "What does 0 ?? 8 produce?",
      [
        "8",
        "0",
        "undefined"
      ],
      1,
      "Zero is a defined value, so the fallback is skipped."
    ],
    [
      "Which expression tolerates a missing sensor on record r?",
      [
        "r.sensor.volts",
        "r.sensor.volts || 0",
        "r.sensor?.volts"
      ],
      2,
      "Optional chaining checks the sensor before reading its volts field."
    ]
  ]
},
{
  "id": "js8",
  "track": "coding",
  "title": "Deduplicate incident IDs",
  "summary": "Keep the first occurrence of each alert ID across two reports.",
  "minutes": 18,
  "level": "Advanced",
  "body": [
    [
      "Remember unique values",
      "A Set stores each distinct value once and iterates in insertion order. If you add 'A', 'B' and 'A', the set contains 'A' and 'B'. Uppercase and lowercase strings remain different."
    ],
    [
      "Merge the reports",
      "The spread operator ... expands an iterable into its values. Use [...first, ...second] to concatenate arrays and [...seen] to turn a Set back into an array. Deduplicating each report separately leaves overlaps between reports."
    ]
  ],
  "exercise": "Merge the two lists of string IDs. Return each ID once in first-seen order. Keep case significant.",
  "code": {
    "params": "first, second",
    "starter": "const all = [...first, ...second];\nreturn all;",
    "hint": "Build one new Set(all) after joining both lists. Spread that set into an array.",
    "solution": "const all = [...first, ...second];\nreturn [...new Set(all)];",
    "tests": [
      [
        [
          [
            "B",
            "A",
            "B"
          ],
          [
            "A",
            "C"
          ]
        ],
        [
          "B",
          "A",
          "C"
        ]
      ],
      [
        [
          [],
          []
        ],
        []
      ],
      [
        [
          [],
          [
            "a",
            "A",
            "a"
          ]
        ],
        [
          "a",
          "A"
        ]
      ],
      [
        [
          [
            "9",
            "1"
          ],
          [
            "9"
          ]
        ],
        [
          "9",
          "1"
        ]
      ]
    ]
  },
  "questions": [
    [
      "How many entries does new Set(['a','A','a']) contain?",
      [
        "3",
        "1",
        "2"
      ],
      2,
      "The exact duplicate collapses, while 'A' remains distinct."
    ],
    [
      "Why deduplicate after merging?",
      [
        "To remove overlaps between reports",
        "To sort IDs",
        "To lowercase IDs"
      ],
      0,
      "Separate sets can still contain the same ID."
    ]
  ]
},
{
  "id": "js9",
  "track": "coding",
  "title": "Measure response performance",
  "summary": "Build a help desk report with a clear denominator and a boundary test.",
  "minutes": 20,
  "level": "Advanced",
  "body": [
    [
      "Define the population",
      "Your lead wants the percentage of eligible tickets answered within the target time. A null time means no answer yet. The policy here excludes pending tickets entirely. Filter those rows out before counting successes or calculating the denominator."
    ],
    [
      "Calculate the rate",
      "Check the empty case before dividing. For each eligible ticket, compare minutes to the target inclusively. Compute the fraction before multiplying by 100. Math.round(66.67) returns 67. Rounding a fraction too early discards information."
    ]
  ],
  "exercise": "Return the nearest whole percentage of answered tickets with minutes at or below target. Ignore null minutes. Return null when none were answered.",
  "code": {
    "params": "tickets, target",
    "starter": "const answered = tickets.filter(t => t.minutes !== null);\nconst met = answered.filter(t => t.minutes < target);\nreturn met.length;",
    "hint": "Guard answered.length === 0, include times equal to target, then round the final percentage.",
    "solution": "const answered = tickets.filter(t => t.minutes !== null);\nif (answered.length === 0) return null;\nconst met = answered.filter(t => t.minutes <= target);\nreturn Math.round(100 * met.length / answered.length);",
    "tests": [
      [
        [
          [
            {
              "minutes": 0
            },
            {
              "minutes": 30
            },
            {
              "minutes": 31
            },
            {
              "minutes": null
            }
          ],
          30
        ],
        67
      ],
      [
        [
          [
            {
              "minutes": null
            }
          ],
          5
        ],
        null
      ],
      [
        [
          [],
          10
        ],
        null
      ],
      [
        [
          [
            {
              "minutes": 6
            }
          ],
          5
        ],
        0
      ],
      [
        [
          [
            {
              "minutes": 5
            },
            {
              "minutes": 4
            }
          ],
          5
        ],
        100
      ]
    ]
  },
  "questions": [
    [
      "One ticket hits target, one misses and two are pending. What is the result?",
      [
        "25",
        "50",
        "100"
      ],
      1,
      "Only two tickets have answers, and one met the target."
    ],
    [
      "Why return null for no answers?",
      [
        "To count pending tickets as misses",
        "To round up",
        "To distinguish missing data from a measured 0%"
      ],
      2,
      "A report with no eligible tickets has no measurable success rate."
    ]
  ]
});
labs.push({
  "id": "dispatch",
  "track": "coding",
  "title": "Debug the support queue",
  "related": [
    "js1",
    "js3",
    "js4",
    "js5",
    "js6"
  ],
  "skill": "Boundary testing",
  "brief": "A dispatcher reports missing priority tickets. Reproduce the issue, isolate the rule and protect the fix with tests.",
  "steps": [
    {
      "label": "Dispatch policy",
      "log": "Urgent if critical OR users ≥ 10\nActual rule: users > 10 || critical\nSample: 32 users, critical → urgent",
      "question": "Which input isolates a boundary failure?",
      "answer": 1,
      "choices": [
        [
          "10 users, critical",
          "The critical flag would hide the comparison error."
        ],
        [
          "10 users, noncritical",
          "The flag is off. Exactly ten isolates the difference between > and >=."
        ],
        [
          "11 users, noncritical",
          "Both comparisons accept eleven."
        ]
      ]
    },
    {
      "label": "Second report",
      "log": "After fixing the threshold:\ncategory = ' WiFi '\nlookup key = 'wifi'\ncategory.toLowerCase() → ' wifi '",
      "question": "How should the lookup key be built?",
      "answer": 2,
      "choices": [
        [
          "Remove every space",
          "That also changes valid two-word category names."
        ],
        [
          "Trim the original only",
          "The mixed case still prevents the lookup."
        ],
        [
          "Use category.trim().toLowerCase()",
          "Trim outside whitespace and match the key’s case."
        ]
      ]
    },
    {
      "label": "Release test",
      "log": "Batch A: 9 noncritical, 10 noncritical, 2 critical\nBatch B: empty\nReport: count of urgent tickets per batch",
      "question": "What should the automated check assert?",
      "answer": 0,
      "choices": [
        [
          "2 for A and 0 for B",
          "Both independent triggers count and the empty batch starts at zero."
        ],
        [
          "1 for A and 0 for B",
          "The critical ticket also qualifies."
        ],
        [
          "2 for both batches",
          "A counter carried between batches inflates the second result."
        ]
      ]
    }
  ],
  "prompt": "Write the bug report with the failing input, the corrected policy and a regression test.",
  "example": "At ten users with critical off, the dispatcher incorrectly chose normal. Include equality and normalize the category before lookup. Test 9, 10 and a small critical case together, then run an empty batch to catch stale counts."
},
{
  "id": "metrics",
  "track": "coding",
  "title": "Audit a misleading dashboard",
  "related": [
    "js2",
    "js7",
    "js8",
    "js9"
  ],
  "skill": "Data quality",
  "brief": "Two reports feed a target-time dashboard. Find out why its percentage disagrees with the support team’s records.",
  "steps": [
    {
      "label": "Source records",
      "log": "Target ≤ 5 minutes. Ignore pending.\nReport A: R1 0 min, R2 6 min\nReport B: R1 0 min, R3 pending, R4 5 min\nFirst occurrence wins for duplicate IDs.",
      "question": "How many distinct answered tickets belong in the denominator?",
      "answer": 1,
      "choices": [
        [
          "4",
          "R3 has no measured response time."
        ],
        [
          "3",
          "R1, R2 and R4 are distinct and answered."
        ],
        [
          "2",
          "An immediate response of zero minutes is a measurement."
        ]
      ]
    },
    {
      "label": "Current transformation",
      "log": "R1 → null\nR2 → 6\nR3 → null\nR4 → 5\nconst time = row.minutes || null",
      "question": "What change preserves immediate responses?",
      "answer": 0,
      "choices": [
        [
          "Use row.minutes ?? null",
          "Nullish coalescing keeps zero and defaults only absent or null values."
        ],
        [
          "Change null to 0 everywhere",
          "This would also count pending tickets as instant responses."
        ],
        [
          "Remove all falsy times",
          "That still discards immediate responses."
        ]
      ]
    },
    {
      "label": "Reconciliation",
      "log": "R1 → 0 min\nR2 → 6 min\nR4 → 5 min\nTarget ≤ 5 minutes. Display a whole percent.",
      "question": "What value should you expect after the fix?",
      "answer": 2,
      "choices": [
        [
          "33%",
          "Exactly five minutes is also on target."
        ],
        [
          "100%",
          "Six minutes exceeds the target."
        ],
        [
          "67%",
          "Two of three meet target. Round after computing the full percentage."
        ]
      ]
    }
  ],
  "prompt": "Explain the difference to the team. Include one check for tomorrow’s data.",
  "example": "Count each ID once and keep zero-minute replies. Exclude pending records. Two of three answered tickets met the five-minute target, so the dashboard should show 67%. Test an all-pending batch tomorrow and expect no measured rate."
});

// A source edit or leaving the lesson invalidates its in-memory check result.
let stopCodeRun = null;
let checkedSource = null;
function validCodeDrafts(data) {
  return data === undefined || (!!data && typeof data === 'object' && !Array.isArray(data) &&
    Object.entries(data).every(([id,value]) => byId(id)?.code && typeof value === 'string' && value.length <= 8000));
}
function codeDraft(l) { return state.codeDrafts[l.id] ?? l.code.starter; }

// This function is serialized into an opaque-origin sandbox. Only the worker
// receives the learner's source, via structured clone after the frame loads.
function startCodeSandbox() {
  function workerMain() {
    self.onmessage = ({data:{source,params,inputs}}) => {
      const report = self.postMessage.bind(self);
      const describe = e => String(e).slice(0,240);
      try {
        const solve = new Function(params, '"use strict";\n' + source);
        const rows = inputs.map(args => {
          try {
            const value = solve(...args);
            if (value === undefined) return {error:'No return value. Check your return statement.'};
            if (typeof value === 'number' && !Number.isFinite(value)) return {error:String(value)};
            if (value && typeof value.then === 'function') return {error:'Return the result synchronously.'};
            const json = JSON.stringify(value);
            return json && json.length<=500 ? {json} : {error:'Return a short number, string, array or null.'};
          } catch (e) { return {error:describe(e)}; }
        });
        report({rows});
      } catch (e) { report({error:describe(e)}); }
    };
  }
  let worker;
  const finish = result => {
    worker?.terminate();
    parent.postMessage(result,'*');
  };
  window.onmessage = event => {
    if (event.source !== parent || worker) return;
    try {
      const url = URL.createObjectURL(new Blob(['('+workerMain.toString()+')()'],{type:'text/javascript'}));
      worker = new Worker(url);
      URL.revokeObjectURL(url);
      worker.onmessage = e => finish(e.data);
      worker.onerror = () => finish({error:'Worker stopped. Check your code and try again.'});
      setTimeout(()=>finish({error:'Time limit reached. Check that your loops finish.'}),2000);
      worker.postMessage(event.data);
    } catch (e) { finish({error:'Could not start the code runner. Try a current browser with workers enabled.'}); }
  };
}
function runIsolated(code,source,onResult) {
  const frame = document.createElement('iframe');
  frame.hidden = true;
  frame.setAttribute('sandbox','allow-scripts');
  frame.title = 'Temporary JavaScript checks';
  const policy = "default-src 'none'; script-src 'unsafe-inline' 'unsafe-eval' blob:; worker-src blob:; connect-src 'none'";
  frame.srcdoc = '<meta http-equiv="Content-Security-Policy" content="'+policy+'"><script>('+
    startCodeSandbox.toString()+')()<\/script>';
  const cancel = () => {
    clearTimeout(timer);
    window.removeEventListener('message',receive);
    frame.remove();
    stopCodeRun = null;
  };
  const finish = result => { cancel(); onResult(result); };
  const receive = event => {
    if (event.source === frame.contentWindow) finish(event.data);
  };
  const timer = setTimeout(()=>finish({error:'Checks timed out. Check for a loop or try reloading.'}),5000);
  stopCodeRun = cancel;
  window.addEventListener('message',receive);
  frame.onload = () => frame.contentWindow?.postMessage({source,params:code.params,inputs:code.tests.map(t=>t[0])},'*');
  document.body.append(frame);
}
function gradeCode(tests,result) {
  if (!Array.isArray(result?.rows) || result.rows.length!==tests.length)
    return {error:typeof result?.error==='string'?result.error.slice(0,250):'Unexpected result. Try again.'};
  const checks = tests.map(([args,expected],i)=>{
    const row = result.rows[i];
    const actual = typeof row?.json==='string' ? row.json.slice(0,500) : '';
    const want = JSON.stringify(expected);
    let pass = actual===want;
    if (typeof expected==='number' && actual) {
      try {
        const value = JSON.parse(actual);
        pass = typeof value==='number' && Math.abs(value-expected)<1e-9;
      } catch { pass=false; }
    }
    const detail = actual || (typeof row?.error==='string' ? row.error.slice(0,250) : 'No result');
    return {pass,detail,want,call:'solve('+args.map(a=>JSON.stringify(a)).join(', ')+')'};
  });
  return {checks,passed:checks.filter(c=>c.pass).length};
}

function codingIntro(list) {
  const open = list.filter(l=>!state.completed[l.id]);
  const pick = open.find(l=>l.id===state.study.started) || open.find(l=>Object.hasOwn(state.codeDrafts,l.id)) || open[0] || list[0];
  return `<section class="panel coding-intro"><div><div class="eyebrow">JAVASCRIPT · ${list.length} EXERCISES · 2 CASE LABS</div>
    <h2>${pick.title}</h2><p>Run the starter code, find a failing example and fix it. Pass the checks and both quiz questions to finish each lesson.</p></div>
    <a class="btn" href="#lesson/${pick.id}">${!open.length?'Review exercises':Object.hasOwn(state.codeDrafts,pick.id)?'Resume coding':'Start coding'} →</a></section>`;
}
function codingEditor(l) {
  const c=l.code;
  return `<section class="code-exercise">
    <div class="eyebrow">JAVASCRIPT · ${c.tests.length} CHECKS</div>
    <h2>Fix the function</h2><p>${esc(l.exercise)}</p>
    <p class="code-help">Try the starter first. Edit only the lines inside the function.</p>
    <div class="code-frame"><label for="code-source">function solve(${esc(c.params)}) {</label>
    <textarea id="code-source" data-id="${l.id}" maxlength="8000" rows="${Math.max(5,c.starter.split('\n').length+1)}" autocomplete="off" autocorrect="off" spellcheck="false" autocapitalize="off">${esc(codeDraft(l))}</textarea>
    <div>}</div></div>
    <div class="code-controls"><button class="btn" type="button" id="run-code">Run checks</button>
    <button class="btn secondary" type="button" id="reset-code">Reset starter</button></div>
    <div id="code-results" role="status" aria-live="polite">Run checks before submitting the quiz. Drafts save on this device.</div>
    <details><summary>Show a hint</summary><p>${esc(c.hint)}</p></details>
    <details><summary>Compare with a solution</summary><pre>${esc(c.solution)}</pre></details>
  </section>`;
}
function clearCodeCheck() {
  stopCodeRun?.();
  checkedSource = null;
}
function bindCoding() {
  const input=document.querySelector('#code-source');
  if (!input?.dataset?.id) return;
  const l=byId(input.dataset.id), out=document.querySelector('#code-results'), run=document.querySelector('#run-code');
  const update=()=>{
    clearCodeCheck();
    state.codeDrafts[l.id]=input.value;
    save();
    run.disabled=false;
    out.textContent='Code changed. Run checks again.';
  };
  input.oninput=update;
  document.querySelector('#reset-code').onclick=()=>{
    if (input.value===l.code.starter || !confirm('Replace this draft with the starter code?')) return;
    input.value=l.code.starter;
    update();
    input.focus();
  };
  run.onclick=()=>{
    clearCodeCheck();
    const source=input.value;
    run.disabled=true;
    out.textContent='Checking examples…';
    runIsolated(l.code,source,result=>{
      run.disabled=false;
      if (input.value!==source) return;
      const {error,checks,passed}=gradeCode(l.code.tests,result);
      if (error) { out.textContent=error; return; }
      const ok=passed===checks.length;
      if (ok) checkedSource=source;
      out.innerHTML=`<strong>${passed} of ${checks.length} passed</strong> · ${ok?'Ready for the quiz.':'Compare the results and edit your code.'}
        ${checks.map((c,i)=>`<details class="code-test ${c.pass?'pass':'fail'}" ${c.pass?'':'open'}>
          <summary>${c.pass?'Passed':'Try again'} · Check ${i+1}</summary>
          <code>${esc(c.call)}</code><div>Expected <code>${esc(c.want)}</code></div>
          <div>Returned <code>${esc(c.detail)}</code></div></details>`).join('')}`;
    });
  };
}

