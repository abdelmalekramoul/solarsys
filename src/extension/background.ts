// Clicking the extension icon opens the game in a new tab
declare const chrome: any;
chrome.action.onClicked.addListener(() => chrome.tabs.create({ url: 'index.html' }));
