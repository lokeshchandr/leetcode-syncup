document.addEventListener('DOMContentLoaded', () => {
    // Load existing data when the popup opens
    chrome.storage.local.get(['username', 'repo', 'token', 'geminiKey'], (data) => {
        if (data.username) document.getElementById('username').value = data.username;
        if (data.repo) document.getElementById('repo').value = data.repo;
        if (data.token) document.getElementById('token').value = data.token;
        if (data.geminiKey) document.getElementById('gemini').value = data.geminiKey;
    });

    // Save data when the button is clicked
    document.getElementById('saveBtn').addEventListener('click', () => {
        const username = document.getElementById('username').value.trim();
        const repo = document.getElementById('repo').value.trim();
        const token = document.getElementById('token').value.trim();
        const geminiKey = document.getElementById('gemini').value.trim();

        chrome.storage.local.set({
            username: username,
            repo: repo,
            token: token,
            geminiKey: geminiKey
        }, () => {
            const status = document.getElementById('status');
            status.textContent = "Credentials Saved Successfully!";
            setTimeout(() => { status.textContent = ""; }, 3000);
        });
    });
});