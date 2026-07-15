import fs from 'node:fs/promises';

const DATABASE_PATH = new URL('./db.json', import.meta.url);

export class Database {
    #database;

    constructor(database) {
        this.#database = database;
    };

    static async create() {
        try {
            const data = await fs.readFile(DATABASE_PATH, 'utf-8');
            return new Database(JSON.parse(data));
        } catch (error) {
            console.log('Erro de conexão com o banco de dados:\n', error);
        };
    };

    #persist() {
        fs.writeFile(DATABASE_PATH, JSON.stringify(this.#database));
    };

    insert(table, data){
        if (Array.isArray(this.#database[table])) {
            this.#database[table].push(data);
        } else {
            this.#database[table] = [data];
        };
        this.#persist();
    };

    select(table) {
        const data = this.#database[table];
        return data ?? null;
    };

    update(table, id, dataUpdate) {
        const data = this.#database[table].find(data => {
            return data.id === id;
        });
        if (!data) {
            return null;
        };
        Object.assign(data, dataUpdate);
        this.#persist();

        return data;
    };

    delete(table, id) {
        const dataRemoved = this.#database[table].find(data => {
            return data.id === id;
        });
        if (!dataRemoved) {
            return null;
        }
        this.#database[table] = this.#database[table].filter(data => {
            return data.id !== id;
        });
        this.#persist();

        return dataRemoved;
    };

};