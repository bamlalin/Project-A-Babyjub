const menuIcon = document.querySelector('.menu-icon'); 
const navLinks = document.querySelector('.nav-links');

if (menuIcon && navLinks) {
    menuIcon.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });
}

const faceDropdowns = document.querySelectorAll('.dropdown-face');
faceDropdowns.forEach(dropdown => {
    for (let i = 1; i <= 45; i++) {
        let option = document.createElement('option');
        option.value = i;
        option.text = i;
        dropdown.appendChild(option);
    }
});

const typeRadios = document.querySelectorAll('input[name="orderType"]');
const genderWrapper = document.getElementById('gender-wrapper');
const characterInputs = document.getElementById('characterInputs');
const char1Original = document.getElementById('char1').innerHTML;

typeRadios.forEach(radio => {
    radio.addEventListener('change', (e) => {
        if (e.target.value === 'couple') {
            genderWrapper.style.display = 'none';
            if (!document.getElementById('char2')) {
                const char2 = document.createElement('div');
                char2.className = 'character-details';
                char2.id = 'char2';
                char2.style.marginTop = '20px';
                char2.innerHTML = char1Original.replace(/Character 1/g, 'Character 2')
                                                .replace(/gender1/g, 'gender2')
                                                .replace(/faceNo1/g, 'faceNo2')
                                                .replace(/eyesColor1/g, 'eyesColor2')
                                                .replace(/hairColor1/g, 'hairColor2')
                                                .replace(/additions1/g, 'additions2');
                characterInputs.appendChild(char2);
                
                const newDropdown = char2.querySelector('.dropdown-face');
                for (let i = 1; i <= 45; i++) {
                    let option = document.createElement('option');
                    option.value = i;
                    option.text = i;
                    newDropdown.appendChild(option);
                }
            }
        } else {
            genderWrapper.style.display = 'block';
            const char2 = document.getElementById('char2');
            if (char2) char2.remove();
        }
    });
});

const submitBtn = document.getElementById('submitBtn');
const orderForm = document.getElementById('orderForm');
const orderSummary = document.getElementById('orderSummary');
const summaryText = document.getElementById('summaryText');

submitBtn.addEventListener('click', () => {
    const formData = new FormData(orderForm);
    let output = "📋 **NEW ORDER DETAILS**\n";
    output += "--------------------------\n";

    formData.forEach((value, key) => {
        output += `${key}: ${value}\n`;
    });

    summaryText.innerText = output;
    orderSummary.style.display = 'block';

    orderSummary.scrollIntoView({ behavior: 'smooth' });
});