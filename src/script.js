// Wait until the DOM is fully loaded before accessing elements
document.addEventListener('DOMContentLoaded', function () {
    let tabs = document.querySelectorAll('.tab');
    let sections = document.querySelectorAll('.form-section');
    let postCodeInput = document.querySelector("#postCodeInput");
    let searchButton = document.querySelector('#searchButton');
    let addressSection = document.querySelector('#addressSection');
    let countriesSelect = document.querySelector('#countries');
    let submitButton = document.querySelector('#submit1');

    
    let currentTabIndex = 0;  // Initialize currentTabIndex here
    


    function showSection(index) {
        sections.forEach((section, idx) => {
            section.classList.toggle('hidden', idx !== index);
        });
    }

    function updateTabs(currentTabIndex) {
        tabs.forEach((tab, index) => {
            const status = tab.querySelector('h4');
            if (index < currentTabIndex) {
                status.textContent = 'Done';
                tab.querySelector('h4').classList.replace('text-Coral','text-Gray5')
                tab.querySelector('h3').classList.replace('text-Primary','text-Gray5')
                tab.classList.remove('border-Turquoise')
                tab.classList.remove('border-b-[4px]')
            } else if (index === currentTabIndex) {
                status.textContent = 'Current';
                tab.classList.remove('disabled');
                tab.querySelector('h4').classList.replace('text-Gray5', 'text-Coral')
                tab.querySelector('h3').classList.replace('text-Gray5','text-Primary')
                tab.classList.add('border-Turquoise')
                tab.classList.add('border-b-[4px]')
            } else {
                status.textContent = 'Not Yet Done';
                tab.classList.add('disabled');
                tab.querySelector('h4').classList.replace('text-Coral','text-Gray5')
                tab.querySelector('h3').classList.replace('text-Primary','text-Gray5')
                tab.classList.remove('border-Turquoise')
                tab.classList.remove('border-b-[4px]')
            }
        });
    }

    function handleNextButton(index) {
        currentTabIndex = index + 1;
        updateTabs(currentTabIndex);
        showSection(currentTabIndex);
    }

    function handleBackButton() {
        if (currentTabIndex > 0) {
            currentTabIndex--;
            updateTabs(currentTabIndex);
            showSection(currentTabIndex);
        }
    }

    // Set up tab navigation
    tabs.forEach((tab, index) => {
        tab.addEventListener('click', () => {
            if (!tab.classList.contains('disabled')) {
                currentTabIndex = index;  // Update currentTabIndex when manually navigating
                showSection(index);
            }
        });
    });

    // Set up the submit button for each section
    document.querySelectorAll('.submit-button').forEach((button, index) => {
        button.addEventListener('click', (event) => {
            event.preventDefault();
            handleNextButton(index);
        });
    });

    // Handle postcode search button
    searchButton.addEventListener('click', (event) => {
        event.preventDefault();
        if (postCodeInput.value !== '') {
            addressSection.classList.remove('hidden');
        } else {
            alert('Please enter a postal code.');
        }
    });

    // Enable submit button only after selecting an address
    countriesSelect.addEventListener('change', () => {
        if (countriesSelect.value !== '') {
            submitButton.disabled = false;
            submitButton.classList.replace('bg-white', 'bg-Primary');
            submitButton.classList.replace('text-Gray2', 'text-white');
        } else {
            submitButton.disabled = true;
            submitButton.classList.replace('bg-Primary', 'bg-white');
            submitButton.classList.replace('text-white', 'text-Gray2');
        }
    });
    //back button
    document.querySelectorAll('.back-button').forEach((button) => {
        button.addEventListener('click', (e) => {
            e.preventDefault();
            handleBackButton();
        });
    });

    // Initial setup
    updateTabs(0);
    showSection(0);


// section 2 work here
    // addCode.innerText = postCodeInput.value
    let tab2 = document.querySelectorAll('.tab2');
    let section2nd = document.querySelectorAll('.form-2ndsection')

    let current2ndTabIndex = 0;  // Initialize currentTabIndex here
    


    function show2ndSection(index) {
        section2nd.forEach((section, idx) => {
            section.classList.toggle('hidden', idx !== index);
        });
    }

    function update2ndTabs(current2ndTabIndex) {
        tab2.forEach((tab, index) => {
            if (index < current2ndTabIndex) {
                tab.classList.remove('border-Turquoise','border-b-[4px]')
            } else if (index === current2ndTabIndex) {
                tab.classList.remove('disabled');
                tab.classList.add('border-Turquoise','border-b-[4px]')
            } else {
                tab.classList.add('disabled');
                tab.classList.remove('border-Turquoise','border-b-[4px]')
            }
        });
    }

    function handle2ndNextButton(index) {
        current2ndTabIndex = index + 1;
        update2ndTabs(current2ndTabIndex);
        show2ndSection(current2ndTabIndex);

        if (current2ndTabIndex === section2nd.length - 1) {
            document.querySelector(`#Sec2SubmitBTN${current2ndTabIndex + 1}`).disabled = true;
            document.querySelector(`#Sec2SubmitBTN${current2ndTabIndex + 1}`).classList.add('opacity-50'); // Optional: Add a class to visually indicate the button is disabled
            document.querySelector('#submit2').disabled = false
            document.querySelector('#submit2').classList.replace('bg-white','bg-Primary')
        }
    }

    function handle2ndBackButton() {
        if (current2ndTabIndex > 0) {
            current2ndTabIndex--;
            update2ndTabs(current2ndTabIndex);
            show2ndSection(current2ndTabIndex);
        }
    }

    // Set up tab navigation
    tab2.forEach((tab, index) => {
        tab.addEventListener('click', () => {
            if (!tab.classList.contains('disabled')) {
                current2ndTabIndex = index;  // Update currentTabIndex when manually navigating
                show2ndSection(index);
            }
        });
    });

    // Set up the submit button for each section
    document.querySelectorAll('.submitBTN2').forEach((button, index) => {
        button.addEventListener('click', (event) => {
            event.preventDefault();
            handle2ndNextButton(index);
        });
    });

    //back button
    document.querySelectorAll('.backBTN2').forEach((button) => {
        button.addEventListener('click', (e) => {
            e.preventDefault();
            handle2ndBackButton();
        });
    });

    // Initial setup
    update2ndTabs(0);
    show2ndSection(0);

    // the input and buttons
    let input = document.getElementById('floorAreaInput');
    let incrementBtn = document.getElementById('incrementBtn');
    let decrementBtn = document.getElementById('decrementBtn');

    // Initialize input value
    input.value = '';

    // Add event listener for increment button
    incrementBtn.addEventListener('click', () => {
        // Parse the current value, default to 0 if empty or not a number
        let currentValue = parseInt(input.value) || 0;
        input.value = currentValue + 1;
    });

    // Add event listener for decrement button
    decrementBtn.addEventListener('click', () => {
        // Parse the current value, default to 0 if empty or not a number
        let currentValue = parseInt(input.value) || 0;
        // Ensure the value doesn't go below 0
        if (currentValue > 0) {
            input.value = currentValue - 1;
        }
    });

    // form to form tabbing here

    let f2fTab3 = document.querySelectorAll('.f2fTab3')
    let f2fSec =document.querySelectorAll(".f2fMainDivs")

    let current3rdF2fTabIndex = 0;

    function showF2FDivSection(index) {
        f2fSec.forEach((div, idx) => {
            div.classList.toggle('hidden', idx !== index);
        });
    }

    function updateF2FTabs(current3rdF2fTabIndex) {
        f2fTab3.forEach((tab, index) => {
            if (index < current3rdF2fTabIndex) {
                tab.classList.add('bg-Coral')
            } else if (index === current3rdF2fTabIndex) {
                tab.classList.remove('disabled');
                tab.classList.add('bg-Coral')
            } else {
                tab.classList.add('disabled');
                tab.classList.remove('bg-Coral')
            }
        });
    }

    function handleF2F2ndNextButton(index) {
        current3rdF2fTabIndex = index + 1;
        updateF2FTabs(current3rdF2fTabIndex);
        showF2FDivSection(current3rdF2fTabIndex);

        if (current3rdF2fTabIndex === f2fSec.length - 1) {
            document.querySelector(`#DivF2fSumbmitBTN${current3rdF2fTabIndex + 1}`).disabled = true;
            document.querySelector(`#DivF2fSumbmitBTN${current3rdF2fTabIndex + 1}`).classList.add('opacity-50'); // Optional: Add a class to visually indicate the button is disabled
            document.querySelector('#submit2').disabled = false
            document.querySelector('#submit2').classList.replace('bg-white','bg-Primary')
        }
    }

    function handleF2F2ndBackButton() {
        if (current3rdF2fTabIndex > 0) {
            current3rdF2fTabIndex--;
            updateF2FTabs(current3rdF2fTabIndex);
            showF2FDivSection(current3rdF2fTabIndex);
        }
    }

    // Set up tab navigation
    f2fTab3.forEach((tab, index) => {
        tab.addEventListener('click', () => {
            if (!tab.classList.contains('disabled')) {
                current3rdF2fTabIndex = index;  // Update currentTabIndex when manually navigating
                showF2FDivSection(index);
            }
        });
    });

    // Set up the submit button for each section
    document.querySelectorAll('.goF2FBTN').forEach((button, index) => {
        button.addEventListener('click', (event) => {
            event.preventDefault();
            handleF2F2ndNextButton(index);
        });
    });

    //back button
    document.querySelectorAll('.backBTNF2F').forEach((button) => {
        button.addEventListener('click', (e) => {
            e.preventDefault();
            handleF2F2ndBackButton();
        });
    });

    // Initial setup
    updateF2FTabs(0);
    showF2FDivSection(0);




    // 4rth section work here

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
            tab.classList.remove('border-Turquoise','border-b-[4px]')
        } else if (index === currentFourthTabIndex) {
            tab.classList.remove('disabled');
            tab.classList.add('border-Turquoise','border-b-[4px]')
        } else {
            tab.classList.add('disabled');
            tab.classList.remove('border-Turquoise','border-b-[4px]')
        }
    });
}

function handleFourthNextButton(index) {
    currentFourthTabIndex = index + 1;
    updateFourthTabs(currentFourthTabIndex);
    showFourthDivSection(currentFourthTabIndex);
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


});

