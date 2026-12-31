// content.js
// Author:
// Author URI: https://
// Author Github URI: https://www.github.com/
// Project Repository URI: https://github.com/
// Description: Handles all the webpage level activities (e.g. manipulating page data, etc.)
// License: MIT
const bookmarkUrl = chrome.runtime.getURL("assets/bookmark.png")
// const { createElement } = require("react");



window.addEventListener("load",addBookmarkButton);

function addBookmarkButton(){
    const bookmark = document.createElement('img');
    bookmark.id = "add-bookmark"
    bookmark.src = bookmarkUrl
    bookmark.style.height = "30px";
    bookmark.style.width = "30px";

    const cont = document.querySelector('h4.font-rubik.text-xl.font-bold')
    cont.insertAdjacentElement("afterend",bookmark)

}


