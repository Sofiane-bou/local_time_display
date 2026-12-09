dayjs.extend(window.dayjs_plugin_utc);
dayjs.extend(window.dayjs_plugin_timezone);

const dateEle = document.querySelector(".date");
const timeEle = document.querySelector(".time");
const timeZoneEle = document.querySelector(".time-zone");


const update = setInterval(() => {
    updateUi();
}, 1000);
function updateUi () {
    dateEle.innerHTML = dayjs().format("dddd,D MMMM,YYYY");
    timeEle.innerHTML = dayjs().format("HH:mm:ss");
    timeZoneEle.innerHTML = dayjs.tz.guess();
}