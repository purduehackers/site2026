---
question: 'How do I calculate weekly retention for my app?'
title: 'Measure repeat use after launch | Purdue Hackers'
description: 'Calculate weekly retention for a study planner. Count who saved a new plan the next week and keep first-time users in a separate group.'
heading:
  - 'Who came'
  - 'back?'
lead: 'List everyone who used your app to make their first study plan last week. Your weekly retention is the percentage of that group who made a new plan this week.'
action:
  label: 'Try the 20-student example'
  href: '#example'
photo: '../../../assets/topics/art/startups/repeat-use.webp'
alt: 'A yellow pencil beside six checked boxes in a spiral study planner.'
jump: 'Count a second week of use'
section: 'Six of 20'
summary: 'For a study planner, count each returning student once, even if they make three plans. Opening an old plan to check a room number doesn’t count.'
inset:
  label: 'A sample week'
  text: 'If 20 students saved their first plan last week and six of those students saved a new plan this week, your weekly retention for that group is 6 divided by 20, or 30%.'
next:
  - label: 'Ask about their last session'
    href: '/founders/customer-interviews/'
  - label: 'Explain the results to your group'
    href: '/startups/pilot-results/'
---

### Give each student one row

Use Monday through Sunday for each week. In a spreadsheet, put the 20 account IDs from last week in cells A2 through A21. After the second Sunday, write “yes” in column B for each of those accounts that saved a new plan.

### Check the math

Enter `=COUNTIF(B2:B21,"yes")/20` in C2 and format it as a percentage. Six yeses should give you 30%. Change one blank to “yes” and you should see 35%.

### Give new students their own week

If 40 students save their first plan this week, give them a new sheet. Next Sunday, count how many of those 40 came back and divide by 40. If you bring the results to [Hack Night](/hack-night/first-visit/), share just the counts and flag any weeks that fell over spring break.
