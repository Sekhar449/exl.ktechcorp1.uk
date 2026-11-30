// Toggle partner cards between grid and list view
document.addEventListener('DOMContentLoaded', function () {
    var cardsContainer = document.getElementById('partnerCardsContainer');
    var gridBtn = document.getElementById('partnerGridViewBtn');
    var listBtn = document.getElementById('partnerListViewBtn');

    if (!cardsContainer || !gridBtn || !listBtn) return;

    // Default to list view
    // cardsContainer.classList.add('list-view');
    // listBtn.classList.add('active');
    // gridBtn.classList.remove('active');

    gridBtn.addEventListener('click', function () {
        cardsContainer.classList.remove('list-view');
        gridBtn.classList.add('active');
        listBtn.classList.remove('active');
    });

    listBtn.addEventListener('click', function () {
        cardsContainer.classList.add('list-view');
        listBtn.classList.add('active');
        gridBtn.classList.remove('active');
    });
});
