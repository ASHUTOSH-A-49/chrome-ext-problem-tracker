// Handles your frontend UI logic.
const AZ_PROBLEM_KEY = "AZ_PROBLEM_KEY"
document.addEventListener('DOMContentLoaded',()=>{
    chrome.storage.sync.get([AZ_PROBLEM_KEY],(data)=>{
        const CurrentBookmarks = data[AZ_PROBLEM_KEY] || [];
        viewBookmarks(CurrentBookmarks);
    })
})

const booksec = document.getElementById('bookmarks');

function viewBookmarks(bookmarks){
    booksec.innerHTML = "";
    if(bookmarks.length===0){
        booksec.innerHTML = "<i> No Bookmarks to Show</i>"
        return;
    }

    bookmarks.forEach(bookmark => addnewBookmark(bookmark));

}
const playURL = chrome.runtime.getURL("assets/play.png")
const delURL = chrome.runtime.getURL("assets/delete.png")
function addnewBookmark(bookmark){
    const newmark = document.createElement('div');
    newmark.classList.add('bookmark');

    const title = document.createElement('h2');
    title.classList.add('bookmark-title');
    title.textContent = bookmark.name;

    const controls = document.createElement('div');
    controls.classList.add('bookmark-controls');

    const play = document.createElement('img');
    play.src = playURL;
    play.addEventListener('click', () => {
        chrome.tabs.create({ url: bookmark.url });
    });

    const del = document.createElement('img');
    del.src = delURL;
    del.addEventListener('click',()=>{
        removeBookmark(bookmark);
    })

    controls.appendChild(play);
    controls.appendChild(del);
    newmark.appendChild(title);
    newmark.appendChild(controls);
    booksec.appendChild(newmark);

}

function removeBookmark(bookmark) {
    chrome.storage.sync.get([AZ_PROBLEM_KEY], (results) => {
        const currentBookmarks = results[AZ_PROBLEM_KEY] || [];
        const updatedBookmarks = currentBookmarks.filter(
            (item) => item.url !== bookmark.url
        );
        chrome.storage.sync.set({ [AZ_PROBLEM_KEY]: updatedBookmarks }, () => {
            console.log("Bookmark removed!");
            viewBookmarks(updatedBookmarks);
        });
    });
}