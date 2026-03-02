const DataLoader = require('./modules/dataLoader');
const { sortObjectsByKey } = require('./modules/stringSorter');
const fsModule = require('./modules/fileSystem');
const bcrypt = require('bcrypt');

console.log('Задание: bcrypt (13 паролей)');
const passwords = [
    'password123', 'qwerty123', 'admin123', 'user1234', 'test123',
    'hello123', 'world123', 'node123', 'js123', 'react123',
    'vue123', 'angular123', 'mongodb123'
];

async function hashPasswords() {
    const times = [];
    
    for (let i = 0; i < passwords.length; i++) {
        const start = Date.now();
        const hash = await bcrypt.hash(passwords[i], 10);
        const end = Date.now();
        const time = end - start;
        times.push(time);
        console.log('Пароль', i + 1, time + 'ms');
    }
    
    console.log('\nАнализ времени хеширования');
    const sum = times.reduce((a, b) => a + b, 0);
    console.log('Среднее время:', (sum / times.length).toFixed(2) + 'ms');
    console.log('Минимальное:', Math.min(...times) + 'ms');
    console.log('Максимальное:', Math.max(...times) + 'ms');
    console.log('Причина различий: bcrypt использует соль (salt) и');
    console.log('количество раундов (10), что создает случайные');
    console.log('вариации во времени выполнения. Также влияет');
    console.log('загрузка процессора в момент выполнения.');
}

async function main() {
    console.log('\nЗадание: Загрузка данных из JSONPlaceholder');
    const loader = new DataLoader();
    await loader.fetchData('https://jsonplaceholder.typicode.com/users');
    
    if (loader.data.length > 0) {
        console.log('\nЗагружено', loader.data.length, 'пользователей');
        
        console.log('\nЗадание: Сортировка пользователей по именам');
        const sortedUsers = sortObjectsByKey(loader.data, 'name');
        console.log('Первые 3 пользователя после сортировки:');
        sortedUsers.slice(0, 3).forEach(user => {
            console.log('-', user.name);
        });
        
        console.log('\nЗадание: Создание структуры файлов');
        
        await fsModule.createDirAsync('./users');
        
        const names = loader.data.map(user => user.name).join('\n');
        const emails = loader.data.map(user => user.email).join('\n');
        
        await fsModule.writeFileAsync('./users/names.txt', names);
        await fsModule.writeFileAsync('./users/emails.txt', emails);
        
        console.log('\nФайлы успешно созданы:');
        console.log('- ./users/names.txt');
        console.log('- ./users/emails.txt');
        
        console.log('\nСодержимое names.txt (первые 3):');
        const namesContent = await fsModule.readFileAsync('./users/names.txt');
        console.log(namesContent.split('\n').slice(0, 3).join('\n'));
        
        console.log('\nСодержимое emails.txt (первые 3):');
        const emailsContent = await fsModule.readFileAsync('./users/emails.txt');
        console.log(emailsContent.split('\n').slice(0, 3).join('\n'));
    }
    
    console.log('\nДемонстрация: Синхронные vs Асинхронные методы');
    
    console.time('Синхронная запись');
    fsModule.writeFileSync('./test-sync.txt', 'Синхронная запись');
    console.timeEnd('Синхронная запись');
    
    console.time('Асинхронная запись');
    await fsModule.writeFileAsync('./test-async.txt', 'Асинхронная запись');
    console.timeEnd('Асинхронная запись');
    
    console.log('\nРазница: Асинхронные методы не блокируют основной поток');
    console.log('выполнения, позволяя Node.js продолжать обработку');
    console.log('других задач во время операций ввода-вывода.');
}

hashPasswords().then(() => {
    main().catch(console.error);
});