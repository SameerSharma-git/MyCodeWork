export async function getAllTabs() {
    const tabs = await chrome.tabs.query({});
    return tabs;
}