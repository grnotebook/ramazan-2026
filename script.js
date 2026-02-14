// Prayer times data
const prayerData = {
    tj: {
        dushanbe: {
            name: "Душанбе",
            times: [
                {day: 1, date: "18.02, Ср", fajr: "5:38", zuhr: "12:37", asr: "15:36", maghrib: "18:02", isha: "19:28"},
                {day: 2, date: "19.02, Чт", fajr: "5:37", zuhr: "12:37", asr: "15:37", maghrib: "18:03", isha: "19:29"},
                {day: 3, date: "20.02, Пт", fajr: "5:36", zuhr: "12:37", asr: "15:37", maghrib: "18:04", isha: "19:30"},
                {day: 4, date: "21.02, Сб", fajr: "5:34", zuhr: "12:37", asr: "15:38", maghrib: "18:06", isha: "19:31"},
                {day: 5, date: "22.02, Вс", fajr: "5:33", zuhr: "12:37", asr: "15:39", maghrib: "18:07", isha: "19:32"},
                {day: 6, date: "23.02, Пн", fajr: "5:32", zuhr: "12:37", asr: "15:40", maghrib: "18:08", isha: "19:33"},
                {day: 7, date: "24.02, Вт", fajr: "5:30", zuhr: "12:37", asr: "15:41", maghrib: "18:09", isha: "19:34"},
                {day: 8, date: "25.02, Ср", fajr: "5:29", zuhr: "12:37", asr: "15:41", maghrib: "18:10", isha: "19:35"},
                {day: 9, date: "26.02, Чт", fajr: "5:28", zuhr: "12:36", asr: "15:42", maghrib: "18:11", isha: "19:37"},
                {day: 10, date: "27.02, Пт", fajr: "5:26", zuhr: "12:36", asr: "15:43", maghrib: "18:13", isha: "19:38"},
                {day: 11, date: "28.02, Сб", fajr: "5:25", zuhr: "12:36", asr: "15:44", maghrib: "18:14", isha: "19:39"},
                {day: 12, date: "1.03, Вс", fajr: "5:23", zuhr: "12:36", asr: "15:45", maghrib: "18:15", isha: "19:40"},
                {day: 13, date: "2.03, Пн", fajr: "5:22", zuhr: "12:36", asr: "15:45", maghrib: "18:16", isha: "19:41"},
                {day: 14, date: "3.03, Вт", fajr: "5:20", zuhr: "12:35", asr: "15:46", maghrib: "18:17", isha: "19:42"},
                {day: 15, date: "4.03, Ср", fajr: "5:19", zuhr: "12:35", asr: "15:47", maghrib: "18:18", isha: "19:43"},
                {day: 16, date: "5.03, Чт", fajr: "5:17", zuhr: "12:35", asr: "15:47", maghrib: "18:19", isha: "19:44"},
                {day: 17, date: "6.03, Пт", fajr: "5:16", zuhr: "12:35", asr: "15:48", maghrib: "18:20", isha: "19:45"},
                {day: 18, date: "7.03, Сб", fajr: "5:14", zuhr: "12:35", asr: "15:49", maghrib: "18:21", isha: "19:46"},
                {day: 19, date: "8.03, Вс", fajr: "5:13", zuhr: "12:34", asr: "15:49", maghrib: "18:22", isha: "19:47"},
                {day: 20, date: "9.03, Пн", fajr: "5:11", zuhr: "12:34", asr: "15:50", maghrib: "18:24", isha: "19:49"},
                {day: 21, date: "10.03, Вт", fajr: "5:09", zuhr: "12:34", asr: "15:51", maghrib: "18:25", isha: "19:50"},
                {day: 22, date: "11.03, Ср", fajr: "5:08", zuhr: "12:34", asr: "15:51", maghrib: "18:26", isha: "19:51"},
                {day: 23, date: "12.03, Чт", fajr: "5:06", zuhr: "12:33", asr: "15:52", maghrib: "18:27", isha: "19:52"},
                {day: 24, date: "13.03, Пт", fajr: "5:04", zuhr: "12:33", asr: "15:53", maghrib: "18:28", isha: "19:53"},
                {day: 25, date: "14.03, Сб", fajr: "5:03", zuhr: "12:33", asr: "15:53", maghrib: "18:29", isha: "19:54"},
                {day: 26, date: "15.03, Вс", fajr: "5:01", zuhr: "12:32", asr: "15:54", maghrib: "18:30", isha: "19:55"},
                {day: 27, date: "16.03, Пн", fajr: "4:59", zuhr: "12:32", asr: "15:54", maghrib: "18:31", isha: "19:56"},
                {day: 28, date: "17.03, Вт", fajr: "4:58", zuhr: "12:32", asr: "15:55", maghrib: "18:32", isha: "19:57"},
                {day: 29, date: "18.03, Ср", fajr: "4:56", zuhr: "12:32", asr: "15:55", maghrib: "18:33", isha: "19:58"},
                {day: 30, date: "19.03, Чт", fajr: "4:54", zuhr: "12:31", asr: "15:56", maghrib: "18:34", isha: "20:00"},
                {day: 31, date: "20.03, Пт", fajr: "4:52", zuhr: "12:31", asr: "15:56", maghrib: "18:35", isha: "20:01"}
            ]
        },
        khatlon: {
            name: "Хатлон (Дӯстӣ)",
            times: [
                {day: 1, date: "18.02, Ср", fajr: "5:42", zuhr: "12:41", asr: "15:44", maghrib: "18:10", isha: "19:32"},
                {day: 2, date: "19.02, Чт", fajr: "5:41", zuhr: "12:41", asr: "15:45", maghrib: "18:11", isha: "19:33"},
                {day: 3, date: "20.02, Пт", fajr: "5:40", zuhr: "12:41", asr: "15:46", maghrib: "18:12", isha: "19:34"},
                {day: 4, date: "21.02, Сб", fajr: "5:38", zuhr: "12:41", asr: "15:46", maghrib: "18:13", isha: "19:35"},
                {day: 5, date: "22.02, Вс", fajr: "5:37", zuhr: "12:41", asr: "15:47", maghrib: "18:14", isha: "19:36"},
                {day: 6, date: "23.02, Пн", fajr: "5:36", zuhr: "12:41", asr: "15:48", maghrib: "18:15", isha: "19:37"},
                {day: 7, date: "24.02, Вт", fajr: "5:35", zuhr: "12:41", asr: "15:48", maghrib: "18:16", isha: "19:38"},
                {day: 8, date: "25.02, Ср", fajr: "5:34", zuhr: "12:40", asr: "15:49", maghrib: "18:17", isha: "19:39"},
                {day: 9, date: "26.02, Чт", fajr: "5:32", zuhr: "12:40", asr: "15:50", maghrib: "18:18", isha: "19:40"},
                {day: 10, date: "27.02, Пт", fajr: "5:31", zuhr: "12:40", asr: "15:50", maghrib: "18:19", isha: "19:41"},
                {day: 11, date: "28.02, Сб", fajr: "5:30", zuhr: "12:40", asr: "15:51", maghrib: "18:20", isha: "19:42"},
                {day: 12, date: "1.03, Вс", fajr: "5:28", zuhr: "12:40", asr: "15:52", maghrib: "18:21", isha: "19:43"},
                {day: 13, date: "2.03, Пн", fajr: "5:27", zuhr: "12:39", asr: "15:52", maghrib: "18:22", isha: "19:43"},
                {day: 14, date: "3.03, Вт", fajr: "5:26", zuhr: "12:39", asr: "15:53", maghrib: "18:23", isha: "19:44"},
                {day: 15, date: "4.03, Ср", fajr: "5:24", zuhr: "12:39", asr: "15:53", maghrib: "18:24", isha: "19:45"},
                {day: 16, date: "5.03, Чт", fajr: "5:23", zuhr: "12:39", asr: "15:54", maghrib: "18:25", isha: "19:46"},
                {day: 17, date: "6.03, Пт", fajr: "5:21", zuhr: "12:39", asr: "15:55", maghrib: "18:26", isha: "19:47"},
                {day: 18, date: "7.03, Сб", fajr: "5:20", zuhr: "12:38", asr: "15:55", maghrib: "18:27", isha: "19:48"},
                {day: 19, date: "8.03, Вс", fajr: "5:19", zuhr: "12:38", asr: "15:56", maghrib: "18:28", isha: "19:49"},
                {day: 20, date: "9.03, Пн", fajr: "5:17", zuhr: "12:38", asr: "15:56", maghrib: "18:29", isha: "19:50"},
                {day: 21, date: "10.03, Вт", fajr: "5:16", zuhr: "12:38", asr: "15:57", maghrib: "18:30", isha: "19:51"},
                {day: 22, date: "11.03, Ср", fajr: "5:14", zuhr: "12:37", asr: "15:57", maghrib: "18:31", isha: "19:52"},
                {day: 23, date: "12.03, Чт", fajr: "5:13", zuhr: "12:37", asr: "15:58", maghrib: "18:32", isha: "19:53"},
                {day: 24, date: "13.03, Пт", fajr: "5:11", zuhr: "12:37", asr: "15:58", maghrib: "18:32", isha: "19:54"},
                {day: 25, date: "14.03, Сб", fajr: "5:10", zuhr: "12:37", asr: "15:59", maghrib: "18:33", isha: "19:55"},
                {day: 26, date: "15.03, Вс", fajr: "5:08", zuhr: "12:36", asr: "15:59", maghrib: "18:34", isha: "19:56"},
                {day: 27, date: "16.03, Пн", fajr: "5:07", zuhr: "12:36", asr: "16:00", maghrib: "18:35", isha: "19:57"},
                {day: 28, date: "17.03, Вт", fajr: "5:05", zuhr: "12:36", asr: "16:00", maghrib: "18:36", isha: "19:58"},
                {day: 29, date: "18.03, Ср", fajr: "5:03", zuhr: "12:35", asr: "16:01", maghrib: "18:37", isha: "19:59"},
                {day: 30, date: "19.03, Чт", fajr: "5:02", zuhr: "12:35", asr: "16:01", maghrib: "18:38", isha: "20:00"},
                {day: 31, date: "20.03, Пт", fajr: "5:00", zuhr: "12:35", asr: "16:01", maghrib: "18:39", isha: "20:01"}
            ]
        },
        khujand: {
            name: "Хуҷанд",
            times: [
                {day: 1, date: "19.02, Ср", fajr: "5:42", zuhr: "12:44", asr: "15:45", maghrib: "18:14", isha: "19:30"},
                {day: 2, date: "20.02, Чт", fajr: "5:41", zuhr: "12:44", asr: "15:45", maghrib: "18:15", isha: "19:31"},
                {day: 3, date: "21.02, Пт", fajr: "5:40", zuhr: "12:44", asr: "15:46", maghrib: "18:16", isha: "19:32"},
                {day: 4, date: "22.02, Сб", fajr: "5:39", zuhr: "12:43", asr: "15:47", maghrib: "18:17", isha: "19:33"},
                {day: 5, date: "23.02, Вс", fajr: "5:37", zuhr: "12:43", asr: "15:48", maghrib: "18:18", isha: "19:34"},
                {day: 6, date: "24.02, Пн", fajr: "5:36", zuhr: "12:43", asr: "15:48", maghrib: "18:19", isha: "19:35"},
                {day: 7, date: "25.02, Вт", fajr: "5:35", zuhr: "12:43", asr: "15:49", maghrib: "18:20", isha: "19:36"},
                {day: 8, date: "26.02, Ср", fajr: "5:33", zuhr: "12:43", asr: "15:50", maghrib: "18:21", isha: "19:37"},
                {day: 9, date: "27.02, Чт", fajr: "5:32", zuhr: "12:43", asr: "15:51", maghrib: "18:22", isha: "19:38"},
                {day: 10, date: "28.02, Пт", fajr: "5:31", zuhr: "12:42", asr: "15:51", maghrib: "18:23", isha: "19:39"},
                {day: 11, date: "1.03, Сб", fajr: "5:29", zuhr: "12:42", asr: "15:52", maghrib: "18:24", isha: "19:40"},
                {day: 12, date: "2.03, Вс", fajr: "5:28", zuhr: "12:42", asr: "15:53", maghrib: "18:25", isha: "19:41"},
                {day: 13, date: "3.03, Пн", fajr: "5:26", zuhr: "12:42", asr: "15:53", maghrib: "18:26", isha: "19:42"},
                {day: 14, date: "4.03, Вт", fajr: "5:25", zuhr: "12:42", asr: "15:54", maghrib: "18:27", isha: "19:43"},
                {day: 15, date: "5.03, Ср", fajr: "5:23", zuhr: "12:41", asr: "15:54", maghrib: "18:28", isha: "19:44"},
                {day: 16, date: "6.03, Чт", fajr: "5:22", zuhr: "12:41", asr: "15:55", maghrib: "18:29", isha: "19:45"},
                {day: 17, date: "7.03, Пт", fajr: "5:21", zuhr: "12:41", asr: "15:56", maghrib: "18:30", isha: "19:46"},
                {day: 18, date: "8.03, Сб", fajr: "5:19", zuhr: "12:41", asr: "15:56", maghrib: "18:31", isha: "19:47"},
                {day: 19, date: "9.03, Вс", fajr: "5:17", zuhr: "12:41", asr: "15:57", maghrib: "18:32", isha: "19:48"},
                {day: 20, date: "10.03, Пн", fajr: "5:16", zuhr: "12:40", asr: "15:57", maghrib: "18:33", isha: "19:49"},
                {day: 21, date: "11.03, Вт", fajr: "5:14", zuhr: "12:40", asr: "15:58", maghrib: "18:34", isha: "19:50"},
                {day: 22, date: "12.03, Ср", fajr: "5:13", zuhr: "12:40", asr: "15:58", maghrib: "18:35", isha: "19:51"},
                {day: 23, date: "13.03, Чт", fajr: "5:11", zuhr: "12:39", asr: "15:59", maghrib: "18:36", isha: "19:52"},
                {day: 24, date: "14.03, Пт", fajr: "5:10", zuhr: "12:39", asr: "16:00", maghrib: "18:37", isha: "19:54"},
                {day: 25, date: "15.03, Сб", fajr: "5:08", zuhr: "12:39", asr: "16:00", maghrib: "18:38", isha: "19:55"},
                {day: 26, date: "16.03, Вс", fajr: "5:06", zuhr: "12:39", asr: "16:01", maghrib: "18:39", isha: "19:56"},
                {day: 27, date: "17.03, Пн", fajr: "5:05", zuhr: "12:38", asr: "16:01", maghrib: "18:40", isha: "19:57"},
                {day: 28, date: "18.03, Вт", fajr: "5:03", zuhr: "12:38", asr: "16:01", maghrib: "18:41", isha: "19:58"},
                {day: 29, date: "19.03, Ср", fajr: "5:02", zuhr: "12:38", asr: "16:02", maghrib: "18:42", isha: "19:59"}
            ]
        }
    },
    ru: {
        moscow: {
            name: "Москва",
            times: [
                {day: 1, date: "19.02, Ср", fajr: "5:41", zuhr: "12:48", asr: "15:11", maghrib: "17:49", isha: "19:31"},
                {day: 2, date: "20.02, Чт", fajr: "5:39", zuhr: "12:48", asr: "15:13", maghrib: "17:51", isha: "19:33"},
                {day: 3, date: "21.02, Пт", fajr: "5:37", zuhr: "12:48", asr: "15:14", maghrib: "17:53", isha: "19:35"},
                {day: 4, date: "22.02, Сб", fajr: "5:35", zuhr: "12:48", asr: "15:16", maghrib: "17:55", isha: "19:37"},
                {day: 5, date: "23.02, Вс", fajr: "5:32", zuhr: "12:48", asr: "15:18", maghrib: "17:57", isha: "19:39"},
                {day: 6, date: "24.02, Пн", fajr: "5:30", zuhr: "12:48", asr: "15:19", maghrib: "17:59", isha: "19:41"},
                {day: 7, date: "25.02, Вт", fajr: "5:28", zuhr: "12:48", asr: "15:21", maghrib: "18:02", isha: "19:43"},
                {day: 8, date: "26.02, Ср", fajr: "5:25", zuhr: "12:47", asr: "15:22", maghrib: "18:04", isha: "19:45"},
                {day: 9, date: "27.02, Чт", fajr: "5:23", zuhr: "12:47", asr: "15:24", maghrib: "18:06", isha: "19:47"},
                {day: 10, date: "28.02, Пт", fajr: "5:20", zuhr: "12:47", asr: "15:25", maghrib: "18:08", isha: "19:49"},
                {day: 11, date: "1.03, Сб", fajr: "5:18", zuhr: "12:47", asr: "15:27", maghrib: "18:10", isha: "19:52"},
                {day: 12, date: "2.03, Вс", fajr: "5:15", zuhr: "12:47", asr: "15:28", maghrib: "18:12", isha: "19:54"},
                {day: 13, date: "3.03, Пн", fajr: "5:13", zuhr: "12:47", asr: "15:30", maghrib: "18:14", isha: "19:56"},
                {day: 14, date: "4.03, Вт", fajr: "5:10", zuhr: "12:46", asr: "15:31", maghrib: "18:16", isha: "19:58"},
                {day: 15, date: "5.03, Ср", fajr: "5:08", zuhr: "12:46", asr: "15:33", maghrib: "18:18", isha: "20:00"},
                {day: 16, date: "6.03, Чт", fajr: "5:05", zuhr: "12:46", asr: "15:34", maghrib: "18:20", isha: "20:02"},
                {day: 17, date: "7.03, Пт", fajr: "5:02", zuhr: "12:46", asr: "15:36", maghrib: "18:23", isha: "20:04"},
                {day: 18, date: "8.03, Сб", fajr: "5:00", zuhr: "12:45", asr: "15:37", maghrib: "18:25", isha: "20:06"},
                {day: 19, date: "9.03, Вс", fajr: "4:57", zuhr: "12:45", asr: "15:38", maghrib: "18:27", isha: "20:09"},
                {day: 20, date: "10.03, Пн", fajr: "4:54", zuhr: "12:45", asr: "15:40", maghrib: "18:29", isha: "20:11"},
                {day: 21, date: "11.03, Вт", fajr: "4:51", zuhr: "12:45", asr: "15:41", maghrib: "18:31", isha: "20:13"},
                {day: 22, date: "12.03, Ср", fajr: "4:48", zuhr: "12:44", asr: "15:43", maghrib: "18:33", isha: "20:15"},
                {day: 23, date: "13.03, Чт", fajr: "4:46", zuhr: "12:44", asr: "15:44", maghrib: "18:35", isha: "20:17"},
                {day: 24, date: "14.03, Пт", fajr: "4:43", zuhr: "12:44", asr: "15:45", maghrib: "18:37", isha: "20:20"},
                {day: 25, date: "15.03, Сб", fajr: "4:40", zuhr: "12:44", asr: "15:47", maghrib: "18:39", isha: "20:22"},
                {day: 26, date: "16.03, Вс", fajr: "4:37", zuhr: "12:43", asr: "15:48", maghrib: "18:41", isha: "20:24"},
                {day: 27, date: "17.03, Пн", fajr: "4:34", zuhr: "12:43", asr: "15:49", maghrib: "18:43", isha: "20:26"},
                {day: 28, date: "18.03, Вт", fajr: "4:31", zuhr: "12:43", asr: "15:51", maghrib: "18:45", isha: "20:29"},
                {day: 29, date: "19.03, Ср", fajr: "4:28", zuhr: "12:42", asr: "15:52", maghrib: "18:47", isha: "20:31"}
            ]
        }
    }
};

let currentMode = 'tj';
let currentCity = 'dushanbe';
let counter = 0;
let currentZikr = 'subhanallah';
let zikrCounts = {
    subhanallah: 33,
    alhamdulillah: 33,
    allahuakbar: 34
};

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    updateCityButtons();
    updateTable();
    startCountdown();
    getWeather();
    getQiblaDirection();
    setInterval(startCountdown, 1000);
    setInterval(getWeather, 600000); // Every 10 minutes
    
    // Dark mode by time
    const hour = new Date().getHours();
    if (hour >= 19 || hour <= 6) {
        document.body.classList.add('dark-mode');
    }
});

function setMode(mode) {
    currentMode = mode;
    document.querySelectorAll('.mode-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelector(`.mode-btn.${mode}`).classList.add('active');
    
    if (mode === 'tj') {
        currentCity = 'dushanbe';
    } else {
        currentCity = 'moscow';
    }
    
    updateCityButtons();
    updateTable();
    getWeather();
}

function updateCityButtons() {
    const cityButtonsDiv = document.getElementById('cityButtons');
    
    if (currentMode === 'tj') {
        cityButtonsDiv.innerHTML = `
            <button class="city-btn ${currentCity === 'dushanbe' ? 'active' : ''}" onclick="setCity('dushanbe')">🇹🇯 Душанбе</button>
            <button class="city-btn ${currentCity === 'khatlon' ? 'active' : ''}" onclick="setCity('khatlon')">🇹🇯 Хатлон</button>
            <button class="city-btn ${currentCity === 'khujand' ? 'active' : ''}" onclick="setCity('khujand')">🇹🇯 Хуҷанд</button>
        `;
    } else {
        cityButtonsDiv.innerHTML = `
            <button class="city-btn active" onclick="setCity('moscow')">🇷🇺 Москва</button>
        `;
    }
}

function setCity(city) {
    currentCity = city;
    updateCityButtons();
    updateTable();
    getWeather();
}

function updateTable() {
    const tableContainer = document.getElementById('tableContainer');
    const cityData = prayerData[currentMode][currentCity];
    
    let tableHTML = `
        <table>
            <thead>
                <tr>
                    <th>№</th>
                    <th>Сана</th>
                    <th>Фаҷр</th>
                    <th>Зуҳр</th>
                    <th>Аср</th>
                    <th>Мағриб</th>
                    <th>Ишо</th>
                </tr>
            </thead>
            <tbody>
    `;
    
    cityData.times.forEach(prayer => {
        tableHTML += `
            <tr>
                <td>${prayer.day}</td>
                <td>${prayer.date}</td>
                <td>${prayer.fajr}</td>
                <td>${prayer.zuhr}</td>
                <td>${prayer.asr}</td>
                <td>${prayer.maghrib}</td>
                <td>${prayer.isha}</td>
            </tr>
        `;
    });
    
    tableHTML += `</tbody></table>`;
    tableContainer.innerHTML = tableHTML;
    
    // Update today's prayer times
    document.getElementById('todayFajr').textContent = cityData.times[0].fajr;
    document.getElementById('todayMaghrib').textContent = cityData.times[0].maghrib;
}

// Countdown to Ramadan (February 18, 2026)
function startCountdown() {
    const ramadanDate = new Date(2026, 1, 18, 0, 0, 0).getTime();
    const now = new Date().getTime();
    const distance = ramadanDate - now;
    
    if (distance < 0) {
        document.getElementById('countdown').innerHTML = '<h2>Рамазон муборак! 🌙</h2>';
        return;
    }
    
    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);
    
    document.getElementById('days').textContent = String(days).padStart(2, '0');
    document.getElementById('hours').textContent = String(hours).padStart(2, '0');
    document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
    document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
}

// Weather API
async function getWeather() {
    const cityName = currentMode === 'tj' ? 
        (currentCity === 'dushanbe' ? 'Dushanbe' : currentCity === 'khatlon' ? 'Khatlon' : 'Khujand') : 
        'Moscow';
    
    try {
        // Note: You need to replace with your actual API key from OpenWeatherMap
        // For now, using mock data
        const mockData = {
            temp: currentCity === 'moscow' ? -2 : 8,
            desc: currentCity === 'moscow' ? 'облачно' : 'очиқ',
            icon: currentCity === 'moscow' ? '☁️' : '☀️'
        };
        
        document.getElementById('temperature').textContent = mockData.temp + '°C';
        document.getElementById('weatherDesc').textContent = mockData.desc;
        document.querySelector('.weather-icon').textContent = mockData.icon;
        document.getElementById('cityName').textContent = cityName;
    } catch (error) {
        console.log('Weather service temporarily unavailable');
    }
}

// Tasbih functions
function incrementCounter() {
    counter++;
    if (counter > zikrCounts[currentZikr]) {
        counter = 0;
        // Play sound (simulated)
        console.log('Зикр ба итмом расид!');
    }
    document.getElementById('counter').textContent = counter;
}

function decrementCounter() {
    if (counter > 0) {
        counter--;
        document.getElementById('counter').textContent = counter;
    }
}

function resetCounter() {
    counter = 0;
    document.getElementById('counter').textContent = counter;
}

function setZikr(zikr, element) {
    currentZikr = zikr;
    document.querySelectorAll('.zikr-btn').forEach(btn => btn.classList.remove('active'));
    element.classList.add('active');
    resetCounter();
}

// Qibla direction
function getQiblaDirection() {
    // Mock qibla direction for demonstration
    const directions = {
        dushanbe: 241,
        khatlon: 240,
        khujand: 242,
        moscow: 183
    };
    
    const direction = directions[currentCity] || 240;
    document.getElementById('qiblaDirection').textContent = direction + '°';
    
    // Rotate compass needle
    const needle = document.getElementById('compassNeedle');
    needle.style.transform = `translateX(-50%) rotate(${direction}deg)`;
}

// Audio functions
function playDua() {
    // Simulate playing audio
    alert('🔊 Дуои ифтар: اللَّهُمَّ لَكَ صُمْتُ وَعَلَى رِزْقِكَ أَفْطَرْتُ');
    
    // Create and play a simple beep sound
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.frequency.value = 440;
    gainNode.gain.value = 0.1;
    
    oscillator.start();
    oscillator.stop(audioContext.currentTime + 0.5);
}

// Download PDF
function downloadPDF() {
    const cityName = prayerData[currentMode][currentCity].name;
    const content = `Тақвими моҳи шарифи Рамазон 2026 - ${cityName}\n\n`;
    
    let tableContent = "Рӯз | Сана | Фаҷр | Зуҳр | Аср | Мағриб | Ишо\n";
    tableContent += "----|------|------|------|------|--------|------\n";
    
    prayerData[currentMode][currentCity].times.forEach(prayer => {
        tableContent += `${prayer.day} | ${prayer.date} | ${prayer.fajr} | ${prayer.zuhr} | ${prayer.asr} | ${prayer.maghrib} | ${prayer.isha}\n`;
    });
    
    const blob = new Blob([content + tableContent], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Ramazon2026-${cityName}.txt`;
    a.click();
    
    alert('✅ Файл барои боргирии тайёр аст!');
}

// Share to WhatsApp
function shareWhatsApp() {
    const cityName = prayerData[currentMode][currentCity].name;
    const text = encodeURIComponent(
        `🌙 Тақвими Рамазон 2026 - ${cityName}\n\n` +
        `Фаҷр: ${prayerData[currentMode][currentCity].times[0].fajr}\n` +
        `Мағриб: ${prayerData[currentMode][currentCity].times[0].maghrib}\n\n` +
        `Рамазонатон муборак!`
    );
    
    window.open(`https://wa.me/?text=${text}`, '_blank');
}