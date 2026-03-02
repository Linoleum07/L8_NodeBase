const dotenv = require('dotenv');
dotenv.config();

console.log('Информация из .env файла');
console.log('Имя:', process.env.NAME);
console.log('Фамилия:', process.env.SURNAME);
console.log('Группа:', process.env.GROUP);
console.log('Номер по списку:', process.env.LIST_NUMBER);
console.log('Режим доступа:', process.env.MODE);

console.log('\nТекущий режим работы');
console.log('MODE:', process.env.MODE || 'не установлен');

require('./os/index');