dayjs.extend(window.dayjs_plugin_utc);
dayjs.extend(window.dayjs_plugin_timezone);

const dateEle = document.querySelector(".date");
const timeEle = document.querySelector(".time");
const timeZoneEle = document.querySelector(".time-zone");
let timeZone = dayjs.tz.guess();



const timeZones = Intl.supportedValuesOf('timeZone');
const dropDownEle = document.querySelector("#time-zone-select");

timeZones.forEach(element => {

    const optionEle = document.createElement("option");
    optionEle.value = element;
    optionEle.textContent = element;

    if (element === timeZone) {
        optionEle.selected = true;
    }
    dropDownEle.appendChild(optionEle);
});


const applyBtn = document.querySelector(".apply");

applyBtn.addEventListener("click", function () {
    timeZone = dropDownEle.value;
    MicroModal.close('modal-1');
    updateUi();
});

function updateUi () {
    const currentTime = dayjs().tz(timeZone);
    timeZoneEle.textContent = timeZone;
    timeEle.textContent = currentTime.format("HH:mm:ss");
    dateEle.textContent = currentTime.format("dddd, D MMMM, YYYY");
    timeEle.setAttribute("datetime", currentTime.format("YYYY-MM-DDTHH:mm:ss"));
}

updateUi();
setInterval(updateUi, 1000);
MicroModal.init();