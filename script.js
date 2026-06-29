// ===============================
// ELEMENTS
// ===============================

const batteryInput = document.getElementById("battery");
const currentSOC = document.getElementById("currentSOC");
const targetSOC = document.getElementById("targetSOC");
const currentValue = document.getElementById("currentValue");
const targetValue = document.getElementById("targetValue");

const rateInput = document.getElementById("rate");
const efficiency = document.getElementById("efficiency");

const calculateBtn = document.getElementById("calculateBtn");

const energyResult = document.getElementById("energyResult");
const timeResult = document.getElementById("timeResult");
const costResult = document.getElementById("costResult");
const finishResult = document.getElementById("finishResult");

const batteryLevel = document.getElementById("batteryLevel");
const batteryPercent = document.getElementById("batteryPercent");

const chargerButtons = document.querySelectorAll(".charger-btn");

// ===============================
// DEFAULT VALUES
// ===============================

let chargerPower = 7.2;

// ===============================
// SLIDER UPDATE
// ===============================

currentSOC.addEventListener("input", () => {
    currentValue.innerText = currentSOC.value + "%";
    batteryLevel.style.width = currentSOC.value + "%";
    batteryPercent.innerText = currentSOC.value + "%";
});

targetSOC.addEventListener("input", () => {
    targetValue.innerText = targetSOC.value + "%";
});

// ===============================
// CHARGER BUTTON
// ===============================

chargerButtons.forEach(btn => {

    btn.addEventListener("click", () => {

        chargerButtons.forEach(b => b.classList.remove("active"));

        btn.classList.add("active");

        chargerPower = Number(btn.dataset.power);

    });

});

// ===============================
// CALCULATE
// ===============================

calculateBtn.addEventListener("click", calculate);

function calculate(){

    const battery = Number(batteryInput.value);

    const current = Number(currentSOC.value);

    const target = Number(targetSOC.value);

    const rate = Number(rateInput.value);

    const eff = Number(efficiency.value);

    // Validation

    if(!battery || battery <= 0){

        alert("Enter valid battery capacity.");

        return;

    }

    if(target <= current){

        alert("Target charge should be greater than current charge.");

        return;

    }

    // Energy

    const energy =
        battery * ((target-current)/100);

    // Time

    const hours =
        energy /
        (chargerPower * eff);

    // Cost

    const cost =
        energy * rate;

    // Minutes

    const totalMinutes =
        Math.round(hours*60);

    const hr =
        Math.floor(totalMinutes/60);

    const min =
        totalMinutes%60;

    // Time String

    let timeString="";

    if(hr>0){

        timeString =
        hr + " hr " + min + " min";

    }

    else{

        timeString =
        min + " min";

    }

    // Finish Time

    const finish =
        new Date();

    finish.setMinutes(
        finish.getMinutes()+totalMinutes
    );

    const finishTime =
        finish.toLocaleTimeString([],{

            hour:'2-digit',

            minute:'2-digit'

        });

    // Output

    animateValue(
        energyResult,
        energy.toFixed(2)+" kWh"
    );

    animateValue(
        timeResult,
        timeString
    );

    animateValue(
        costResult,
        "₹"+cost.toFixed(2)
    );

    animateValue(
        finishResult,
        finishTime
    );

}

// ===============================
// SIMPLE ANIMATION
// ===============================

function animateValue(element,value){

    element.style.opacity="0";

    element.style.transform="translateY(15px)";

    setTimeout(()=>{

        element.innerHTML=value;

        element.style.opacity="1";

        element.style.transform="translateY(0)";

    },200);

}

// ===============================
// INITIAL BATTERY
// ===============================

batteryLevel.style.width="20%";
batteryPercent.innerHTML="20%";

// ===============================
// ENTER KEY SUPPORT
// ===============================

document.addEventListener("keydown",e=>{

    if(e.key==="Enter"){

        calculate();

    }

});

// ===============================
// AUTO FILL DEMO
// ===============================

window.onload=()=>{

    batteryInput.value=45;

    rateInput.value=25;

};
