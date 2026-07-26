// console.log("LeetSync MVP: Content script active and watching...");

// let isSubmitting = false; 

// function getFileExtension() {
//     let storedLang = window.localStorage.getItem('global_lang');
    
//     if (storedLang) {
//         // Strip literal quotes and clean it (e.g., '"python3"' -> 'python3')
//         storedLang = storedLang.replace(/"/g, '').trim().toLowerCase();
//         if (storedLang === "null") storedLang = null; 
//     }
    
//     let domLang = null;
//     const langElement = document.querySelector('button[id^="headlessui-listbox-button"]');
//     if (langElement) {
//         domLang = langElement.textContent.trim().toLowerCase();
//     }

//     const activeLang = storedLang || domLang || "javascript";

//     const extensionMap = {
//         "c++": "cpp", "cpp": "cpp", "java": "java", "python": "py",
//         "python3": "py", "c": "c", "c#": "cs", "csharp": "cs",
//         "javascript": "js", "typescript": "ts", "ruby": "rb",
//         "swift": "swift", "go": "go", "kotlin": "kt", "rust": "rs",
//         "php": "php", "mysql": "sql", "mssql": "sql", "oracle": "sql",
//         "bash": "sh", "erlang": "erl", "elixir": "ex", "dart": "dart",
//         "pandas": "py", "react": "jsx"
//     };

//     const ext = extensionMap[activeLang] || "txt";
//     console.log(`Language detected: ${activeLang} -> mapped to .${ext}`);
//     return ext; 
// }

// function extractCode() {
//     const codeLines = document.querySelectorAll('.view-lines .view-line');
//     let codeArray = [];
//     codeLines.forEach(line => {
//         const rawText = line.textContent.replace(/\u00a0/g, " "); 
//         codeArray.push(rawText);
//     });
//     return codeArray.join('\n');
// }

// function extractTitle() {
//     try {
//         const pathParts = window.location.pathname.split('/');
//         const problemsIndex = pathParts.indexOf('problems');
//         if (problemsIndex !== -1 && pathParts.length > problemsIndex + 1) {
//             const slug = pathParts[problemsIndex + 1]; 
//             return slug.split('-').map(word => 
//                 word.charAt(0).toUpperCase() + word.slice(1)
//             ).join('-');
//         }
//     } catch (e) {
//         console.error("URL parsing failed:", e);
//     }
//     return "Unknown-Problem";
// }

// function extractDescription() {
//     const metaTag = document.querySelector('meta[name="description"]');
//     if (metaTag) {
//         return metaTag.content;
//     }
//     return "Description not found.";
// }

// function checkForSuccess() {
//     if (isSubmitting) return; 

//     const successElement = Array.from(document.querySelectorAll('span')).find(
//         el => el.textContent.trim() === "Accepted"
//     );

//     if (successElement) {
//         isSubmitting = true;
//         console.log("Submission Accepted! Extracting data...");

//         const title = extractTitle();
//         const code = extractCode();

//         if (code.length === 0) {
//             console.error("Failed to extract code from Monaco editor.");
//             isSubmitting = false;
//             return;
//         }

//         const payload = {
//             action: "commitCode",
//             title: title,
//             code: code,
//             language: getFileExtension(),
//             description: extractDescription(),
//             url: window.location.href
//         };

//         console.log("Extracted Payload:", payload);

//         chrome.runtime.sendMessage(payload, (response) => {
//             console.log("Background worker responded:", response);
//             setTimeout(() => { isSubmitting = false; }, 10000);
//         });
//     }
// }

// const observer = new MutationObserver(() => {
//     checkForSuccess();
// });
// observer.observe(document.body, { childList: true, subtree: true });



// ==================================================================================
console.log("LeetSync MVP: Content script active and watching...");

let isSubmitting = false; 

function getFileExtension() {
    let storedLang = window.localStorage.getItem('global_lang');
    
    if (storedLang) {
        storedLang = storedLang.replace(/"/g, '').trim().toLowerCase();
        if (storedLang === "null") storedLang = null; 
    }
    
    let domLang = null;
    const langElement = document.querySelector('button[id^="headlessui-listbox-button"]');
    if (langElement) {
        domLang = langElement.textContent.trim().toLowerCase();
    }

    const activeLang = storedLang || domLang || "javascript";

    const extensionMap = {
        "c++": "cpp", "cpp": "cpp", "java": "java", "python": "py",
        "python3": "py", "c": "c", "c#": "cs", "csharp": "cs",
        "javascript": "js", "typescript": "ts", "ruby": "rb",
        "swift": "swift", "go": "go", "kotlin": "kt", "rust": "rs",
        "php": "php", "mysql": "sql", "mssql": "sql", "oracle": "sql",
        "bash": "sh", "erlang": "erl", "elixir": "ex", "dart": "dart",
        "pandas": "py", "react": "jsx"
    };

    const ext = extensionMap[activeLang] || "txt";
    console.log(`Language detected: ${activeLang} -> mapped to .${ext}`);
    return ext; 
}

function extractCode() {
    const codeLines = document.querySelectorAll('.view-lines .view-line');
    let codeArray = [];
    codeLines.forEach(line => {
        const rawText = line.textContent.replace(/\u00a0/g, " "); 
        codeArray.push(rawText);
    });
    return codeArray.join('\n');
}

function extractTitle() {
    try {
        const pathParts = window.location.pathname.split('/');
        const problemsIndex = pathParts.indexOf('problems');
        if (problemsIndex !== -1 && pathParts.length > problemsIndex + 1) {
            const slug = pathParts[problemsIndex + 1]; 
            return slug.split('-').map(word => 
                word.charAt(0).toUpperCase() + word.slice(1)
            ).join('-');
        }
    } catch (e) {
        console.error("URL parsing failed:", e);
    }
    return "Unknown-Problem";
}

function extractDescription() {
    const metaTag = document.querySelector('meta[name="description"]');
    if (metaTag) {
        return metaTag.content;
    }
    return "Description not found.";
}

function checkForSuccess() {
    if (isSubmitting) return; 

    const successElement = Array.from(document.querySelectorAll('span')).find(
        el => el.textContent.trim() === "Accepted"
    );

    if (successElement) {
        isSubmitting = true;
        console.log("Submission Accepted! Extracting data...");

        const title = extractTitle();
        const code = extractCode();

        if (code.length === 0) {
            console.error("Failed to extract code from Monaco editor.");
            isSubmitting = false;
            return;
        }

        const payload = {
            action: "commitCode",
            title: title,
            code: code,
            language: getFileExtension(),
            description: extractDescription(),
            url: window.location.href
        };

        console.log("Extracted Payload:", payload);

        chrome.runtime.sendMessage(payload, (response) => {
            console.log("Background worker responded:", response);
            setTimeout(() => { isSubmitting = false; }, 10000);
        });
    }
}

const observer = new MutationObserver(() => {
    checkForSuccess();
});
observer.observe(document.body, { childList: true, subtree: true });