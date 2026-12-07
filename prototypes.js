// The prototypes in the showcase, in the order they are shown.
// `id` is the folder name in prototypes/ and the file name in built/.
// `kind`: 'vite' (React project) or 'html' (plain HTML page) — used by build.mjs.
window.PROTOTYPES = [
  {
    id: 'newbie-mode',
    kind: 'vite',
    title: 'Newbie mode',
    task: 'DEV-15909',
    summary:
      'First run of Scenarios for a new user. A three-step onboarding asks what the user wants to automate, offers ready templates and opens the first draft in the editor.',
    tryIt: 'Walk through the onboarding, then use Demo to restart it or switch the Quick start row.',
  },
  {
    id: 'test-scenario-on-self',
    kind: 'vite',
    title: 'Test the scenario on yourself',
    task: 'DEV-14312',
    summary:
      'A test run from the scenario editor. The user binds their own email, phone or messenger, picks condition branches by hand and receives the real messages of the chain.',
    tryIt: 'Open the ⋯ menu on the canvas and choose the test entry. Demo switches the chain and the channel setup.',
  },
  {
    id: 'analytics-dashboard',
    kind: 'html',
    title: 'Dashboard analytics block',
    task: 'DEV-15489',
    summary:
      'Analytics tiles on the main dashboard: campaigns, scenarios, integrations and more, each with its key numbers, loading and error states, and a placeholder for what is not connected yet.',
    tryIt: 'Use Demo to turn sections on and off and to switch between loaded, skeleton and error.',
  },
  {
    id: 'new-filters-and-sorting',
    kind: 'vite',
    title: 'New filters and sorting',
    task: 'DEV-15727',
    summary:
      'One filter bar for Lists, Contacts, Campaigns and Scenarios. Quick filters live as chips; the advanced filter combines conditions into and/or groups.',
    tryIt: 'Press Filter above the table, add a few conditions, then open the advanced filter.',
  },
  {
    id: 'multiselect',
    kind: 'vite',
    title: 'Multiselect and bulk actions',
    task: 'DEV-15453',
    summary:
      'Selecting rows and cards with checkboxes and a floating bar with bulk actions. The design source for the shared component used in every section.',
    tryIt: 'Tick a few rows in Lists, then switch to Scenarios or Campaigns in the sidebar and do the same with cards.',
  },
  {
    id: 'scenario-card',
    kind: 'vite',
    title: 'Scenario card',
    task: null,
    summary:
      'A redesigned card for the Scenarios list: status, channels, key stats and actions in a compact layout, with folders above the list.',
    tryIt: 'Use Demo to compare card versions v1 and v2 and to turn thumbnails on.',
  },
]
