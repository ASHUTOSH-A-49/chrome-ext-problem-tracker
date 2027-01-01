// content.js
// Author:
// Author URI: https://
// Author Github URI: https://www.github.com/
// Project Repository URI: https://github.com/
// Description: Handles all the webpage level activities (e.g. manipulating page data, etc.)
// License: MIT



const bookmarkUrl = chrome.runtime.getURL("assets/bookmark.png")
// const { createElement } = require("react");

const AZ_PROBLEM_KEY = "AZ_PROBLEM_KEY"

window.addEventListener("load",addBookmarkButton);



function addBookmarkButton(){
    if (document.getElementById("add-bookmark")) return;
    const bookmark = document.createElement('img');
    bookmark.id = "add-bookmark";
    bookmark.src = bookmarkUrl;
    bookmark.title = "Add to AZ Bookmarks";
    bookmark.style.height = "26px";
    bookmark.style.width = "26px";
    bookmark.style.cursor = "pointer";
    bookmark.style.marginLeft = "10px";
    bookmark.style.verticalAlign = "middle";
    bookmark.style.transition = "transform 0.15s ease";

    const title = document.querySelector('h4.font-rubik.text-xl.font-bold')
    title.insertAdjacentElement("afterend",bookmark)

    bookmark.addEventListener("click",bookmarkHandler);

}

async function bookmarkHandler(){
    const CurrentBookmarks = await getCurrentBookmarks();
    const problemURL =  window.location.href;
    const uniqueId = extractUniqueId(problemURL);
    const text = document.querySelector('h4.font-rubik.text-xl.font-bold')
    const title = text?.textContent.trim();
    if(CurrentBookmarks.some((bookmark)=>bookmark.id===uniqueId)) return ;
    const bookmarkObj = {
        id:uniqueId,
        name:title,
        url:problemURL
    }
    const updatedBookmarks = [...CurrentBookmarks,bookmarkObj];
    chrome.storage.sync.set({AZ_PROBLEM_KEY:updatedBookmarks},()=>{
        showToast("Added to library!", "#10b981");
    })
}

function extractUniqueId(url){
    const start  = url.indexOf("problems/") + "problems/".length;
    const end = url.indexOf("?",start);
    return end=== -1 ? url.substring("start") : url.substring(start,end);
}


function getCurrentBookmarks(){
    return new Promise((resolve,reject)=>{
        chrome.storage.sync.get([AZ_PROBLEM_KEY],(results)=>{
            resolve(results[AZ_PROBLEM_KEY] || [])
        });
    })
    
}

function showToast(message, bgColor = "#10b981") {
    const existing = document.getElementById("az-bookmark-toast");
    if (existing) existing.remove();

    const toast = document.createElement("div");
    toast.id = "az-bookmark-toast";
    toast.textContent = message;

    Object.assign(toast.style, {
        position: "fixed",
        bottom: "24px",
        right: "24px",
        backgroundColor: bgColor,
        color: "#ffffff",
        padding: "12px 20px",
        borderRadius: "8px",
        fontFamily: "system-ui, sans-serif",
        fontSize: "14px",
        fontWeight: "600",
        boxShadow: "0 4px 12px rgba(0, 0, 0, 0.3)",
        zIndex: "2147483647", // highest possible z-index
        opacity: "1",
        pointerEvents: "none"
    });

    (document.body || document.documentElement).appendChild(toast);

    setTimeout(() => {
        toast.remove();
    }, 2500);
}


