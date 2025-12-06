import conf, { isConfigured } from "../conf/conf";
import { Client, Account, ID } from "appwrite";

export class AuthService {
    client=new Client();
    account;
    constructor(){
        this.client
            .setEndpoint(conf.appwriteurl)
            .setProject(conf.appwriteproject);
        this.account = new Account(this.client);
    }

    // Helper method to check if authentication can proceed
    canAuthenticate(operation = 'authentication') {
        if (!isConfigured) {
            throw new Error(`Appwrite is not configured. Please update your .env file with actual credentials before using ${operation}. Visit /test for setup instructions.`);
        }
        return true;
    }

    async createAccount(email, password, name){
        try{
            this.canAuthenticate('account creation');
            const userAccount=await this.account.create(ID.unique(), email, password, name);
            if(userAccount){
                return this.login(email, password);
            }
        }
        catch(error){
            console.error("Error creating account:", error);
            throw error;
        }
    }

    async login(email, password){
        try{
            this.canAuthenticate('login');
            const session=await this.account.createEmailPasswordSession(email, password);
            return session;
        }
        catch(error){
            console.error("Error during login:", error);
            throw error;
        }
    }

    async getCurrentUser(){
        try{
            this.canAuthenticate('get current user');
            const user=await this.account.get();
            return user;
        }
        catch(error){
            console.error("Error getting current user:", error);
            // Don't throw error for getCurrentUser - return null instead
            // This allows the app to work when not authenticated
            return null;
        }
    }

    async logout(){
        try{
            this.canAuthenticate('logout');
            await this.account.deleteSession("current");
        }
        catch(error){
            console.error("Error during logout:", error);
            throw error;
        }
    }
}

const authService = new AuthService();
export default authService;