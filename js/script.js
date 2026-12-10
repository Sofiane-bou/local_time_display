dayjs.extend(window.dayjs_plugin_utc);
dayjs.extend(window.dayjs_plugin_timezone);

const dateEle = document.querySelector(".date");
const timeEle = document.querySelector(".time");
const timeZoneEle = document.querySelector(".time-zone");
let timeZone = dayjs.tz.guess();


const timeZones = Intl.supportedValuesOf('timeZone');
// console.log(timeZones);
// console.log(typeof dayjs.tz.guess());

const dropDownEle = document.querySelector("select");

timeZones.forEach(element => {

    const optionEle = document.createElement("option");
    optionEle.value = element;
    optionEle.textContent = element;

    if (element === dayjs.tz.guess()) {
        optionEle.selected = true;
    }
    dropDownEle.appendChild(optionEle);
});

updateUi();
setInterval(updateUi, 1000);


function updateUi () {
    timeZoneEle.textContent = timeZone;
    timeEle.textContent = dayjs().tz(timeZone).format("HH:mm:ss");
    // dateEle.textContent = dayjs().format("dddd,D MMMM,YYYY");
    dateEle.textContent = dayjs().tz(timeZone).format("dddd,D MMMM,YYYY");
}

const applyBtn = document.querySelector(".apply");
applyBtn.addEventListener("click", function () {
    const selectedZone = document.querySelector("select");
    timeZone = selectedZone.value;
    MicroModal.close('modal-1');
    updateUi();
});

MicroModal.init();