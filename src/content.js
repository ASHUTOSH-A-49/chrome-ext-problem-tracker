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
    
    const bookmark = document.createElement('img');
    bookmark.id = "add-bookmark"
    bookmark.src = bookmarkUrl
    bookmark.style.height = "30px";
    bookmark.style.width = "30px";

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
        console.log("Updated the bookmarks correctly to:",updatedBookmarks)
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



