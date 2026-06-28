console.log("Starting server");

chrome.runtime.onStartup.addListener(async () => {
  console.log("Just Started");
  const tabs = await getAllTabs();
  console.log("Tabs on browser startup:", tabs);
});

(async () => {
  console.log("Just Started");
  const tabs = await getAllTabs();
  console.log("Tabs on browser startup:", tabs);
})();

async function getAllTabs() {
  const tabs = await chrome.tabs.query({});
  return tabs;
}

async function groupTabs(tabs) {
    const ungroupedTabs = [...tabs];

  const keywords = [
    "University",
    "Development",
    "Social",
    "Research",
    "Entertainment",
  ];

  const groups = {
    "University": [],
    "Development": [],
    "Social": [],
    "Research": [],
    "Entertainment": [],
    "Old Tabs": [],
    "Distraction": [],
    "Others": [],
    "Not Important": [],
  }

  for (let i = 0; i < tabs.length; i++) {
    const tab = tabs[i];
    
    for (let j = 0; j < keywords.length; j++) {
        const word = keywords[j];

        if (tab.url.includes(word) || tab.url.includes(word.toLowerCase())) {
            groups[word].push(tab.id);
            ungroupedTabs = ungroupedTabs.filter(t => t != tab);
            break;
        }
    }

    
  }
}
