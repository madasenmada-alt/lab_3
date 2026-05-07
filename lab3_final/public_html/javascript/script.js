/**
 * Функция переводит время из одного часового пояса в другой
 * 
 * @returns {string} Время в формате ЧЧ:ММ
 */
function timeConverter() {
    let time = document.getElementById("time").value;
    let fromTZ = document.getElementById("fromTZ").value;
    let toTZ = document.getElementById("toTZ").value;
    // расчет времени
    let parts = time.split(":");
    let hours = +parts[0];
    let minutes = +parts[1];

    //перевод в минуты
    let total = hours * 60 + minutes;

    total = total - fromTZ * 60;
    total = total + toTZ * 60;

    total = (total + 1440) % 1440;

    let h = Math.floor(total / 60);
    let m = total % 60;

    if (h < 10)
        h = "0" + h;
    if (m < 10)
        m = "0" + m;

    let result = h + ":" + m;
    
    return result;
}

/**
 * Функция проверяет введённые данные
 * и добавляет результат в таблицу
 */
function convertTime() {

    let time = document.getElementById("time").value;
    let fromTZ = document.getElementById("fromTZ").value;
    let toTZ = document.getElementById("toTZ").value;
    let table = document.getElementById("tableBody");
    let error = document.getElementById("error");

    error.textContent = "";

    // проверка времени
    if (time === "") {
    error.textContent = "Введите время";
    return;
    }

    // нельзя конвертировать в тот же timezone
    if (fromTZ === toTZ) {
        error.textContent = "Часовые пояса не должны совпадать";
        return;
    }

    // ключ для проверки дубликатов
    let key = time + "_" + fromTZ + "_" + toTZ;

    for (let i = 0; i < table.rows.length; i++) {
        if (table.rows[i].dataset.key === key) {
            error.textContent = "Этот перевод уже существует";
            return;
        }
    }




    let row = document.createElement("tr");
    row.dataset.key = key;

    row.innerHTML =
        "<td>" + time + "</td>" +
        "<td>UTC" + fromTZ + "</td>" +
        "<td>UTC" + toTZ + "</td>" +
        "<td>" + timeConverter() + "</td>";

        table.appendChild(row);

    }
