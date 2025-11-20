import {Client, Account, ID, TablesDB } from 'appwrite';

export const client = new Client();
export const tablesDB = new TablesDB(client)

client
    .setEndpoint(import.meta.env.VITE_API_ENDPOINT) // Your API Endpoint
    .setProject(import.meta.env.VITE_PROJECT_ID) // Your project ID
;

export const account = new Account(client);
export const id = ID