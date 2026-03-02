const os = require('os');
const dotenv = require('dotenv');
dotenv.config();

function getOSInfo() {
    console.log('\nИнформация об операционной системе');
    console.log('Платформа:', os.platform());
    console.log('Архитектура:', os.arch());
    console.log('Свободная память:', (os.freemem() / 1024 / 1024 / 1024).toFixed(2), 'GB');
    console.log('Общая память:', (os.totalmem() / 1024 / 1024 / 1024).toFixed(2), 'GB');
    console.log('Главная директория:', os.homedir());
    console.log('Имя хоста:', os.hostname());
    console.log('Интерфейсы сети:', os.networkInterfaces());
}

function checkFreeMemory() {
    const freeMemGB = os.freemem() / 1024 / 1024 / 1024;
    console.log('\nПроверка свободной памяти');
    console.log('Свободно:', freeMemGB.toFixed(2), 'GB');
    console.log('Больше 4 GB:', freeMemGB > 4 ? 'Да' : 'Нет');
    return freeMemGB > 4;
}

function getOSInfoWithAccess() {
    const mode = process.env.MODE;
    
    if (mode === 'admin') {
        console.log('\nДоступ разрешен (admin)');
        getOSInfo();
    } else {
        console.log('\nДоступ запрещен. Текущий режим:', mode, 'Требуется режим: admin');
    }
}

console.log('Запуск OS модуля');
getOSInfoWithAccess();
checkFreeMemory();

module.exports = {
    getOSInfo,
    checkFreeMemory,
    getOSInfoWithAccess
};