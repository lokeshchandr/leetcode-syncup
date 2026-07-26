// // background.js
// const GITHUB_TOKEN = "ghp_wdERdolWIwH8jNKkjONS0cMvNY4XGv2JJJG"; 
// const GITHUB_USERNAME = "lokeshchandr";
// const GITHUB_REPO = "LeetCode-Solutions"; 
// const GEMINI_API_KEY = "AQ.Ab8RN6IsQZZH2K_DwdFVjcEgsSqRZ_gP7zNr4EZIih01YQroA"; // <--- PASTE YOUR GOOGLE GEMINI KEY HERE

// chrome.runtime.onInstalled.addListener(() => {
//     chrome.storage.local.set({
//         token: GITHUB_TOKEN,
//         username: GITHUB_USERNAME,
//         repo: GITHUB_REPO
//     }, () => {
//         console.log("System initialized. Credentials saved.");
//     });
// });

// chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
//     if (message.action === "testConnection") {
//         sendResponse({ status: "Background worker is active" });
//         return true;
//     }

//     if (message.action === "commitCode") {
//         console.log(`Received payload for: ${message.title}. Initiating sync...`);
//         executeSync(message).then(response => {
//             sendResponse(response);
//         });
//         return true; 
//     }
// });

// // 1. Gemini AI Complexity Analysis
// // async function analyzeComplexity(code) {
// //     if (!GEMINI_API_KEY || GEMINI_API_KEY === "YOUR_GEMINI_API_KEY_HERE") {
// //         console.warn("No Gemini API key provided. Skipping AI analysis.");
// //         return { time: "N/A", space: "N/A" };
// //     }

// //     const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${GEMINI_API_KEY}`;
// //     const prompt = `Analyze this code and determine its Big-O time and space complexity. Return ONLY a raw JSON object with no markdown formatting, no backticks, and exactly two keys: "time" and "space".\n\nCode:\n${code}`;

// //     try {
// //         const response = await fetch(url, {
// //             method: 'POST',
// //             headers: { 'Content-Type': 'application/json' },
// //             body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] })
// //         });

// //         const data = await response.json();
// //         let text = data.candidates[0].content.parts[0].text.trim();
// //         text = text.replace(/```json/g, '').replace(/```/g, '');
// //         return JSON.parse(text);
// //     } catch (error) {
// //         console.error("Gemini API Error:", error);
// //         return { time: "N/A", space: "N/A" };
// //     }
// // }
// // 1. Gemini AI Complexity Analysis
// async function analyzeComplexity(code) {
//     if (!GEMINI_API_KEY || GEMINI_API_KEY === "YOUR_GEMINI_API_KEY_HERE") {
//         console.warn("No Gemini API key provided. Skipping AI analysis.");
//         return { time: "N/A", space: "N/A" };
//     }

//     // const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${GEMINI_API_KEY}`;
// const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash:generateContent?key=${GEMINI_API_KEY}`;
//     const prompt = `Analyze this code and determine its Big-O time and space complexity. Return ONLY a raw JSON object with no markdown formatting, no backticks, and exactly two keys: "time" and "space".\n\nCode:\n${code}`;

//     try {
//         const response = await fetch(url, {
//             method: 'POST',
//             headers: { 'Content-Type': 'application/json' },
//             body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] })
//         });

//         const data = await response.json();
        
//         // ⚠️ NEW: Safety check to catch API rejection reasons
//         if (!data.candidates || data.candidates.length === 0) {
//             console.error("Gemini API rejected the request. Full API response:", data);
//             return { time: "N/A", space: "N/A" };
//         }

//         let text = data.candidates[0].content.parts[0].text.trim();
//         text = text.replace(/```json/g, '').replace(/```/g, '');
//         return JSON.parse(text);
//     } catch (error) {
//         console.error("Gemini API Parsing Error:", error);
//         return { time: "N/A", space: "N/A" };
//     }
// }

// // 2. Helper to Format or Update README.md with the Complexity Table
// function buildOrUpdateReadme(existingReadme, title, url, description, fileName, complexity) {
//     const timeStr = complexity ? complexity.time : "N/A";
//     const spaceStr = complexity ? complexity.space : "N/A";
//     const newRow = `| ${fileName} | ${timeStr} | ${spaceStr} |`;

//     // Scenario A: Brand New README
//     if (!existingReadme) {
//         return `# ${title}\n\n## Problem Link\n[${title} on LeetCode](${url})\n\n## Complexity Analysis\n| File Name | Time Complexity | Space Complexity |\n| --- | --- | --- |\n${newRow}\n\n## Description\n${description}`;
//     }

//     // Scenario B: README exists and ALREADY has the complexity table
//     if (existingReadme.includes("| File Name | Time Complexity | Space Complexity |")) {
//         const lines = existingReadme.split('\n');
//         let tableHeaderIndex = lines.findIndex(l => l.includes("| File Name | Time Complexity | Space Complexity |"));

//         if (tableHeaderIndex !== -1) {
//             // Move past header and separator (| --- | ...)
//             let insertIndex = tableHeaderIndex + 2;
//             while (insertIndex < lines.length && lines[insertIndex].trim().startsWith("|")) {
//                 insertIndex++;
//             }
//             // Append the new file row to the table
//             lines.splice(insertIndex, 0, newRow);
//             return lines.join('\n');
//         }
//     }

//     // Scenario C: README exists but lacks the Complexity Table
//     if (existingReadme.includes("## Description")) {
//         const parts = existingReadme.split("## Description");
//         return `${parts[0].trim()}\n\n## Complexity Analysis\n| File Name | Time Complexity | Space Complexity |\n| --- | --- | --- |\n${newRow}\n\n## Description${parts[1]}`;
//     }

//     return `${existingReadme.trim()}\n\n## Complexity Analysis\n| File Name | Time Complexity | Space Complexity |\n| --- | --- | --- |\n${newRow}`;
// }

// // 3. Orchestrator Sync Logic
// async function executeSync(payload) {
//     const data = await chrome.storage.local.get(['token', 'username', 'repo']);
    
//     if (!data.token || !data.username || !data.repo) {
//         console.error("Missing GitHub credentials in storage.");
//         return { status: "error", message: "Missing credentials." };
//     }

//     let { title, code, language, description, url } = payload;
//     let cleanTitle = title ? title.replace(/^\/+/, '').trim() : "Unknown-Problem";
//     if (cleanTitle === "") cleanTitle = "Unknown-Problem";

//     // Step A: Fetch directory contents from GitHub
//     const dirUrl = `https://api.github.com/repos/${data.username}/${data.repo}/contents/${cleanTitle}`;
//     let existingFiles = [];
    
//     try {
//         const dirRes = await fetch(dirUrl, {
//             headers: { 'Authorization': `Bearer ${data.token}`, 'Accept': 'application/vnd.github.v3+json' }
//         });
//         if (dirRes.ok) existingFiles = await dirRes.json();
//     } catch (error) {
//         console.warn("Directory API check failed or folder is new.");
//     }

//     // Step B: Determine File Name & Check Duplicates
//     const solutionFiles = existingFiles.filter(f => 
//         f.name.startsWith('Solution') && f.name.endsWith(`.${language}`)
//     );
    
//     let shouldPushCode = true;
//     let codeFileName = `Solution.${language}`;
    
//     if (solutionFiles.length > 0) {
//         let highestIndex = 1;
//         let latestFile = solutionFiles.find(f => f.name === `Solution.${language}`);
        
//         for (const file of solutionFiles) {
//             const match = file.name.match(/Solution_(\d+)\./);
//             if (match) {
//                 const num = parseInt(match[1]);
//                 if (num > highestIndex) {
//                     highestIndex = num;
//                     latestFile = file;
//                 }
//             }
//         }
        
//         if (latestFile && latestFile.download_url) {
//             try {
//                 const textRes = await fetch(latestFile.download_url);
//                 const latestCodeText = await textRes.text();
                
//                 if (latestCodeText.trim() === code.trim()) {
//                     console.log(`No changes detected in ${language} solution. Skipping push.`);
//                     shouldPushCode = false;
//                 }
//             } catch (e) {
//                 console.warn("Failed to fetch latest code for comparison.");
//             }
//         }
        
//         if (shouldPushCode) {
//             codeFileName = `Solution_${highestIndex + 1}.${language}`;
//         }
//     }

//     // Step C: Push Code File and Update README Table
//     try {
//         if (shouldPushCode) {
//             // 1. Get Complexity from Gemini AI
//             console.log("Analyzing code complexity with Gemini AI...");
//             const complexity = await analyzeComplexity(code);

//             // 2. Push Code File to GitHub
//             let codePath = `${cleanTitle}/${codeFileName}`.replace(/^\/+/, ''); 
//             const codeCommitMessage = `LeetSync MVP: ${language} solution iteration for ${cleanTitle}`;
            
//             console.log(`Pushing code to ${codePath}...`);
//             const codeResponse = await pushToGitHub(data.token, data.username, data.repo, codePath, code, codeCommitMessage);
//             if (codeResponse.status === "error") throw new Error(codeResponse.message);

//             // 3. Fetch Existing README.md Content (if present)
//             const readmeFile = existingFiles.find(f => f.name === 'README.md');
//             let existingReadmeText = "";
            
//             if (readmeFile && readmeFile.download_url) {
//                 try {
//                     const res = await fetch(readmeFile.download_url);
//                     existingReadmeText = await res.text();
//                 } catch (e) {
//                     console.warn("Could not fetch existing README text.");
//                 }
//             }

//             // 4. Update README Markdown Table with New Complexity Row
//             const updatedReadmeContent = buildOrUpdateReadme(
//                 existingReadmeText,
//                 cleanTitle,
//                 url,
//                 description,
//                 codeFileName,
//                 complexity
//             );

//             let readmePath = `${cleanTitle}/README.md`.replace(/^\/+/, '');
//             const readmeCommitMessage = `LeetSync MVP: Update README complexity table for ${cleanTitle}`;

//             console.log(`Updating README at ${readmePath}...`);
//             const readmeResponse = await pushToGitHub(data.token, data.username, data.repo, readmePath, updatedReadmeContent, readmeCommitMessage);
//             if (readmeResponse.status === "error") throw new Error(readmeResponse.message);
//         } else {
//             console.log("Code is identical to previous submission. No README update required.");
//         }

//         return { status: "success", message: "Sync process completed." };
//     } catch (error) {
//         console.error("Sync process failed:", error);
//         return { status: "error", message: error.message };
//     }
// }

// // 4. GitHub REST API Push Helper
// async function pushToGitHub(token, owner, repo, path, content, commitMessage) {
//     const url = `https://api.github.com/repos/${owner}/${repo}/contents/${path}`;
//     const headers = { 'Authorization': `Bearer ${token}`, 'Content-Type': 'application/json', 'Accept': 'application/vnd.github.v3+json' };

//     try {
//         let sha = null;
//         const getResponse = await fetch(url, { method: 'GET', headers });
//         if (getResponse.ok) {
//             const fileData = await getResponse.json();
//             sha = fileData.sha;
//         }

//         const base64Content = btoa(unescape(encodeURIComponent(content)));
//         const body = { message: commitMessage, content: base64Content };
//         if (sha) body.sha = sha; 

//         const putResponse = await fetch(url, { method: 'PUT', headers, body: JSON.stringify(body) });

//         if (putResponse.ok) {
//             const putData = await putResponse.json();
//             console.log(`Success! File pushed to: ${putData.content.html_url}`);
//             return { status: "success", url: putData.content.html_url };
//         } else {
//             const errorData = await putResponse.json();
//             throw new Error(`GitHub API PUT Error: 422 - ${errorData.message}`);
//         }
//     } catch (error) {
//         throw error;
//     }
// }




// =======================================================================================
// background.js (Updated to use UI Storage)

chrome.runtime.onInstalled.addListener(() => {
    console.log("LeetSync MVP Extension Installed. Awaiting user credentials via popup.");
});

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    if (message.action === "testConnection") {
        sendResponse({ status: "Background worker is active" });
        return true;
    }

    if (message.action === "commitCode") {
        console.log(`Received payload for: ${message.title}. Initiating sync...`);
        executeSync(message).then(response => {
            sendResponse(response);
        });
        return true; 
    }
});

// 1. Gemini AI Complexity Analysis (Now accepts geminiKey dynamically)
async function analyzeComplexity(code, geminiKey) {
    if (!geminiKey) {
        console.warn("No Gemini API key found in storage. Skipping AI analysis.");
        return { time: "N/A", space: "N/A" };
    }

    // const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash:generateContent?key=${geminiKey}`;
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash:generateContent?key=${GEMINI_API_KEY}`;
    const prompt = `Analyze this code and determine its Big-O time and space complexity. Return ONLY a raw JSON object with no markdown formatting, no backticks, and exactly two keys: "time" and "space".\n\nCode:\n${code}`;

    try {
        const response = await fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] })
        });

        const data = await response.json();
        
        // Safety check to catch API rejection reasons
        if (!data.candidates || data.candidates.length === 0) {
            console.error("Gemini API rejected the request. Full API response:", data);
            return { time: "N/A", space: "N/A" };
        }

        let text = data.candidates[0].content.parts[0].text.trim();
        text = text.replace(/```json/g, '').replace(/```/g, '');
        return JSON.parse(text);
    } catch (error) {
        console.error("Gemini API Parsing Error:", error);
        return { time: "N/A", space: "N/A" };
    }
}

// 2. Helper to Format or Update README.md with the Complexity Table
function buildOrUpdateReadme(existingReadme, title, url, description, fileName, complexity) {
    const timeStr = complexity ? complexity.time : "N/A";
    const spaceStr = complexity ? complexity.space : "N/A";
    const newRow = `| ${fileName} | ${timeStr} | ${spaceStr} |`;

    if (!existingReadme) {
        return `# ${title}\n\n## Problem Link\n[${title} on LeetCode](${url})\n\n## Complexity Analysis\n| File Name | Time Complexity | Space Complexity |\n| --- | --- | --- |\n${newRow}\n\n## Description\n${description}`;
    }

    if (existingReadme.includes("| File Name | Time Complexity | Space Complexity |")) {
        const lines = existingReadme.split('\n');
        let tableHeaderIndex = lines.findIndex(l => l.includes("| File Name | Time Complexity | Space Complexity |"));

        if (tableHeaderIndex !== -1) {
            let insertIndex = tableHeaderIndex + 2;
            while (insertIndex < lines.length && lines[insertIndex].trim().startsWith("|")) {
                insertIndex++;
            }
            lines.splice(insertIndex, 0, newRow);
            return lines.join('\n');
        }
    }

    if (existingReadme.includes("## Description")) {
        const parts = existingReadme.split("## Description");
        return `${parts[0].trim()}\n\n## Complexity Analysis\n| File Name | Time Complexity | Space Complexity |\n| --- | --- | --- |\n${newRow}\n\n## Description${parts[1]}`;
    }

    return `${existingReadme.trim()}\n\n## Complexity Analysis\n| File Name | Time Complexity | Space Complexity |\n| --- | --- | --- |\n${newRow}`;
}

// 3. Orchestrator Sync Logic
async function executeSync(payload) {
    // FETCHING ALL 4 CREDENTIALS FROM POPUP STORAGE
    const data = await chrome.storage.local.get(['token', 'username', 'repo', 'geminiKey']);
    
    if (!data.token || !data.username || !data.repo) {
        console.error("Missing GitHub credentials in storage. Please configure the extension popup.");
        return { status: "error", message: "Missing credentials in popup menu." };
    }

    let { title, code, language, description, url } = payload;
    let cleanTitle = title ? title.replace(/^\/+/, '').trim() : "Unknown-Problem";
    if (cleanTitle === "") cleanTitle = "Unknown-Problem";

    const dirUrl = `https://api.github.com/repos/${data.username}/${data.repo}/contents/${cleanTitle}`;
    let existingFiles = [];
    
    try {
        const dirRes = await fetch(dirUrl, {
            headers: { 'Authorization': `Bearer ${data.token}`, 'Accept': 'application/vnd.github.v3+json' }
        });
        if (dirRes.ok) existingFiles = await dirRes.json();
    } catch (error) {
        console.warn("Directory API check failed or folder is new.");
    }

    const solutionFiles = existingFiles.filter(f => 
        f.name.startsWith('Solution') && f.name.endsWith(`.${language}`)
    );
    
    let shouldPushCode = true;
    let codeFileName = `Solution.${language}`;
    
    if (solutionFiles.length > 0) {
        let highestIndex = 1;
        let latestFile = solutionFiles.find(f => f.name === `Solution.${language}`);
        
        for (const file of solutionFiles) {
            const match = file.name.match(/Solution_(\d+)\./);
            if (match) {
                const num = parseInt(match[1]);
                if (num > highestIndex) {
                    highestIndex = num;
                    latestFile = file;
                }
            }
        }
        
        if (latestFile && latestFile.download_url) {
            try {
                const textRes = await fetch(latestFile.download_url);
                const latestCodeText = await textRes.text();
                
                if (latestCodeText.trim() === code.trim()) {
                    console.log(`No changes detected in ${language} solution. Skipping push.`);
                    shouldPushCode = false;
                }
            } catch (e) {
                console.warn("Failed to fetch latest code for comparison.");
            }
        }
        
        if (shouldPushCode) {
            codeFileName = `Solution_${highestIndex + 1}.${language}`;
        }
    }

    try {
        if (shouldPushCode) {
            console.log("Analyzing code complexity with Gemini AI...");
            // Pass the geminiKey fetched from storage to the analysis function
            const complexity = await analyzeComplexity(code, data.geminiKey);

            let codePath = `${cleanTitle}/${codeFileName}`.replace(/^\/+/, ''); 
            const codeCommitMessage = `LeetSync MVP: ${language} solution iteration for ${cleanTitle}`;
            
            console.log(`Pushing code to ${codePath}...`);
            const codeResponse = await pushToGitHub(data.token, data.username, data.repo, codePath, code, codeCommitMessage);
            if (codeResponse.status === "error") throw new Error(codeResponse.message);

            const readmeFile = existingFiles.find(f => f.name === 'README.md');
            let existingReadmeText = "";
            
            if (readmeFile && readmeFile.download_url) {
                try {
                    const res = await fetch(readmeFile.download_url);
                    existingReadmeText = await res.text();
                } catch (e) {
                    console.warn("Could not fetch existing README text.");
                }
            }

            const updatedReadmeContent = buildOrUpdateReadme(
                existingReadmeText, cleanTitle, url, description, codeFileName, complexity
            );

            let readmePath = `${cleanTitle}/README.md`.replace(/^\/+/, '');
            const readmeCommitMessage = `LeetSync MVP: Update README complexity table for ${cleanTitle}`;

            console.log(`Updating README at ${readmePath}...`);
            const readmeResponse = await pushToGitHub(data.token, data.username, data.repo, readmePath, updatedReadmeContent, readmeCommitMessage);
            if (readmeResponse.status === "error") throw new Error(readmeResponse.message);
        } else {
            console.log("Code is identical to previous submission. No README update required.");
        }

        return { status: "success", message: "Sync process completed." };
    } catch (error) {
        console.error("Sync process failed:", error);
        return { status: "error", message: error.message };
    }
}

// 4. GitHub REST API Push Helper
async function pushToGitHub(token, owner, repo, path, content, commitMessage) {
    const url = `https://api.github.com/repos/${owner}/${repo}/contents/${path}`;
    const headers = { 'Authorization': `Bearer ${token}`, 'Content-Type': 'application/json', 'Accept': 'application/vnd.github.v3+json' };

    try {
        let sha = null;
        const getResponse = await fetch(url, { method: 'GET', headers });
        if (getResponse.ok) {
            const fileData = await getResponse.json();
            sha = fileData.sha;
        }

        const base64Content = btoa(unescape(encodeURIComponent(content)));
        const body = { message: commitMessage, content: base64Content };
        if (sha) body.sha = sha; 

        const putResponse = await fetch(url, { method: 'PUT', headers, body: JSON.stringify(body) });

        if (putResponse.ok) {
            const putData = await putResponse.json();
            console.log(`Success! File pushed to: ${putData.content.html_url}`);
            return { status: "success", url: putData.content.html_url };
        } else {
            const errorData = await putResponse.json();
            throw new Error(`GitHub API PUT Error: 422 - ${errorData.message}`);
        }
    } catch (error) {
        throw error;
    }
}