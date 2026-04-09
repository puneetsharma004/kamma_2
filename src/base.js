let fourthTab3 = document.querySelectorAll('.fourthTab3')
let fouthSec =document.querySelectorAll(".fouthSec")

let currentFourthTabIndex = 0;

function showFourthDivSection(index) {
    fouthSec.forEach((div, idx) => {
        div.classList.toggle('hidden', idx !== index); 
    });
}

function updateFourthTabs(currentFourthTabIndex) {
    fourthTab3.forEach((tab, index) => {
        if (index < currentFourthTabIndex) {
            tab.classList.add('bg-Coral')
        } else if (index === currentFourthTabIndex) {
            tab.classList.remove('disabled');
            tab.classList.add('bg-Coral')
        } else {
            tab.classList.add('disabled');
            tab.classList.remove('bg-Coral')
        }
    });
}

function handleFourthNextButton(index) {
    currentFourthTabIndex = index + 1;
    updateFourthTabs(currentFourthTabIndex);
    showFourthDivSection(currentFourthTabIndex);

    if (currentFourthTabIndex === fouthSec.length - 1) {
        document.querySelector(`#DivF2fSumbmitBTN${currentFourthTabIndex + 1}`).disabled = true;
        document.querySelector(`#DivF2fSumbmitBTN${currentFourthTabIndex + 1}`).classList.add('opacity-50'); // Optional: Add a class to visually indicate the button is disabled
        document.querySelector('#submit2').disabled = false
        document.querySelector('#submit2').classList.replace('bg-white','bg-Primary')
    }
}

function handleFourthBackButton() {
    if (currentFourthTabIndex > 0) {
        currentFourthTabIndex--;
        updateFourthTabs(currentFourthTabIndex);
        showFourthDivSection(currentFourthTabIndex);
    }
}

// Set up tab navigation
fourthTab3.forEach((tab, index) => {
    tab.addEventListener('click', () => {
        if (!tab.classList.contains('disabled')) {
            currentFourthTabIndex = index;  // Update currentTabIndex when manually navigating
            showFourthDivSection(index);
            updateFourthTabs(index);
        }
    });
});

// Set up the submit button for each section
document.querySelectorAll('.goBTNfourth').forEach((button, index) => {
    button.addEventListener('click', (event) => {
        event.preventDefault();
        handleFourthNextButton(index);
    });
});

//back button
document.querySelectorAll('.backBTNfourth').forEach((button) => {
    button.addEventListener('click', (e) => {
        e.preventDefault();
        handleFourthBackButton();
    });
});

// Initial setup
updateFourthTabs(0);
showFourthDivSection(0);