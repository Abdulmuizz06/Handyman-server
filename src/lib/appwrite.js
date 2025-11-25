import {Client, Account, ID, TablesDB , Teams} from 'appwrite';

export const client = new Client();

client
    .setEndpoint(import.meta.env.VITE_API_ENDPOINT) // Your API Endpoint
    .setProject(import.meta.env.VITE_PROJECT_ID) // Your project ID
;


export const account = new Account(client);
export const tablesDB = new TablesDB(client);
export const id = ID