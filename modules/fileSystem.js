const fs = require('fs');
const path = require('path');

class FileSystemModule {
    constructor() {
        this.currentDir = process.cwd();
        this.excludeDirs = ['node_modules', '.git', 'files'];
    }

    writeFileSync(filePath, data) {
        try {
            fs.writeFileSync(filePath, data, 'utf8');
            console.log('Файл', filePath, 'успешно записан');
        } catch (error) {
            console.error('Ошибка записи файла:', error.message);
        }
    }

    readFileSync(filePath) {
        try {
            const data = fs.readFileSync(filePath, 'utf8');
            console.log('Файл', filePath, 'успешно прочитан');
            return data;
        } catch (error) {
            console.error('Ошибка чтения файла:', error.message);
            return null;
        }
    }

    updateFileSync(filePath, newData) {
        try {
            fs.writeFileSync(filePath, newData, 'utf8');
            console.log('Файл', filePath, 'успешно обновлен');
        } catch (error) {
            console.error('Ошибка обновления файла:', error.message);
        }
    }

    deleteFileSync(filePath) {
        try {
            fs.unlinkSync(filePath);
            console.log('Файл', filePath, 'успешно удален');
        } catch (error) {
            console.error('Ошибка удаления файла:', error.message);
        }
    }

    cleanFileSync(filePath) {
        try {
            let content = fs.readFileSync(filePath, 'utf8');
            let cleaned = content.replace(/[0-9]/g, '').toLowerCase();
            fs.writeFileSync(filePath, cleaned, 'utf8');
            console.log('Файл', filePath, 'очищен от шума');
        } catch (error) {
            console.error('Ошибка очистки файла:', error.message);
        }
    }

    copyFileSync(source, destination) {
        try {
            fs.copyFileSync(source, destination);
            console.log('Файл скопирован из', source, 'в', destination);
        } catch (error) {
            console.error('Ошибка копирования файла:', error.message);
        }
    }

    createDirSync(dirPath) {
        try {
            fs.mkdirSync(dirPath, { recursive: true });
            console.log('Папка', dirPath, 'успешно создана');
        } catch (error) {
            console.error('Ошибка создания папки:', error.message);
        }
    }

    deleteDirSync(dirPath) {
        try {
            fs.rmdirSync(dirPath, { recursive: true });
            console.log('Папка', dirPath, 'успешно удалена');
        } catch (error) {
            console.error('Ошибка удаления папки:', error.message);
        }
    }

    getAllFilesSync(dir = this.currentDir) {
        let results = [];
        const list = fs.readdirSync(dir);
        
        list.forEach(file => {
            const filePath = path.join(dir, file);
            const stat = fs.statSync(filePath);
            
            if (stat && stat.isDirectory()) {
                if (!this.excludeDirs.includes(file)) {
                    results = results.concat(this.getAllFilesSync(filePath));
                }
            } else {
                results.push(filePath);
            }
        });
        
        return results;
    }

    async writeFileAsync(filePath, data) {
        try {
            await fs.promises.writeFile(filePath, data, 'utf8');
            console.log('Асинхронно: Файл', filePath, 'успешно записан');
        } catch (error) {
            console.error('Асинхронно: Ошибка записи файла:', error.message);
        }
    }

    async readFileAsync(filePath) {
        try {
            const data = await fs.promises.readFile(filePath, 'utf8');
            console.log('Асинхронно: Файл', filePath, 'успешно прочитан');
            return data;
        } catch (error) {
            console.error('Асинхронно: Ошибка чтения файла:', error.message);
            return null;
        }
    }

    async updateFileAsync(filePath, newData) {
        try {
            await fs.promises.writeFile(filePath, newData, 'utf8');
            console.log('Асинхронно: Файл', filePath, 'успешно обновлен');
        } catch (error) {
            console.error('Асинхронно: Ошибка обновления файла:', error.message);
        }
    }

    async deleteFileAsync(filePath) {
        try {
            await fs.promises.unlink(filePath);
            console.log('Асинхронно: Файл', filePath, 'успешно удален');
        } catch (error) {
            console.error('Асинхронно: Ошибка удаления файла:', error.message);
        }
    }

    async cleanFileAsync(filePath) {
        try {
            let content = await fs.promises.readFile(filePath, 'utf8');
            let cleaned = content.replace(/[0-9]/g, '').toLowerCase();
            await fs.promises.writeFile(filePath, cleaned, 'utf8');
            console.log('Асинхронно: Файл', filePath, 'очищен от шума');
        } catch (error) {
            console.error('Асинхронно: Ошибка очистки файла:', error.message);
        }
    }

    async copyFileAsync(source, destination) {
        try {
            await fs.promises.copyFile(source, destination);
            console.log('Асинхронно: Файл скопирован из', source, 'в', destination);
        } catch (error) {
            console.error('Асинхронно: Ошибка копирования файла:', error.message);
        }
    }

    async createDirAsync(dirPath) {
        try {
            await fs.promises.mkdir(dirPath, { recursive: true });
            console.log('Асинхронно: Папка', dirPath, 'успешно создана');
        } catch (error) {
            console.error('Асинхронно: Ошибка создания папки:', error.message);
        }
    }

    async deleteDirAsync(dirPath) {
        try {
            await fs.promises.rm(dirPath, { recursive: true, force: true });
            console.log('Асинхронно: Папка', dirPath, 'успешно удалена');
        } catch (error) {
            console.error('Асинхронно: Ошибка удаления папки:', error.message);
        }
    }

    async getAllFilesAsync(dir = this.currentDir) {
        let results = [];
        const list = await fs.promises.readdir(dir);
        
        for (const file of list) {
            const filePath = path.join(dir, file);
            const stat = await fs.promises.stat(filePath);
            
            if (stat.isDirectory()) {
                if (!this.excludeDirs.includes(file)) {
                    const subResults = await this.getAllFilesAsync(filePath);
                    results = results.concat(subResults);
                }
            } else {
                results.push(filePath);
            }
        }
        
        return results;
    }
}

module.exports = new FileSystemModule();