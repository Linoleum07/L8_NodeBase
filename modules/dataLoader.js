class DataLoader {
    constructor() {
        this.data = [];
        this.isLoading = false;
        this.error = null;
    }

    async fetchData(url) {
        this.isLoading = true;
        this.error = null;
        
        try {
            const response = await fetch(url);
            
            if (!response.ok) {
                throw new Error('HTTP error! status: ' + response.status);
            }
            
            this.data = await response.json();
            console.log('Данные успешно загружены:', this.data.length, 'записей');
        } catch (error) {
            this.error = error.message;
            console.error('Ошибка загрузки данных:', error.message);
        } finally {
            this.isLoading = false;
        }
        
        return {
            data: this.data,
            isLoading: this.isLoading,
            error: this.error
        };
    }

    getState() {
        return {
            data: this.data,
            isLoading: this.isLoading,
            error: this.error
        };
    }
}

module.exports = DataLoader;