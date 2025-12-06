import conf, { isConfigured, isDatabaseConfigured, isCollectionConfigured, isBucketConfigured } from "../conf/conf";
import { Client, Account, ID, Databases, Storage, Query } from "appwrite";

export class Service{
    client=new Client();
    database;
    bucket;
    constructor(){
        this.client
            .setEndpoint(conf.appwriteurl)
            .setProject(conf.appwriteproject);
        this.database=new Databases(this.client);
        this.bucket=new Storage(this.client);
    }

    // Helper method to check if operation can proceed
    canProceed(operation = 'operation') {
        if (!isConfigured) {
            console.error(`Appwrite configuration check failed for ${operation}:`, {
                isConfigured,
                url: conf.appwriteurl,
                project: conf.appwriteproject
            });
            throw new Error(`Appwrite is not configured. Please update your .env file with actual credentials before using ${operation}. Visit /test for setup instructions.`);
        }
        return true;
    }

    // Helper method to check database operations
    canUseDatabase(operation = 'database operation') {
        this.canProceed(operation);
        if (!isDatabaseConfigured) {
            console.error(`Database configuration check failed for ${operation}:`, {
                isDatabaseConfigured,
                database: conf.appwritedatabase,
                collection: conf.appwritecollection
            });
            throw new Error(`Database is not configured. Please create a database and collection in Appwrite and update your .env file.`);
        }
        return true;
    }

    // Helper method to check bucket operations
    canUseBucket(operation = 'bucket operation') {
        this.canProceed(operation);
        if (!isBucketConfigured) {
            console.error(`Bucket configuration check failed for ${operation}:`, {
                isBucketConfigured,
                bucket: conf.appwritebucket
            });
            throw new Error(`Bucket is not configured. Please create a bucket in Appwrite and update your .env file.`);
        }
        return true;
    }

    async createPost(title,slug,content,featuredImage,status,authorId){
        try{
            this.canUseDatabase('create posts');
            const post=await this.database.createDocument(
                conf.appwritedatabase,
                conf.appwritecollection,
                slug,
                {
                    title,
                    content,
                    featuredimage: featuredImage,
                    status,
                    userid: authorId,
                }
            );
            return post;
        }
        catch(error){
            console.error("Appwrite createPost error:", error);
            throw error;
        }
    }

    async updatePost(slug,{title,content,featuredImage,status}){
        try{
            this.canUseDatabase('update posts');
            const post=await this.database.updateDocument(
                conf.appwritedatabase,
                conf.appwritecollection,
                slug,
                {
                    title,
                    content,
                    featuredimage: featuredImage,
                    status,
                }
            );
            return post;
        }
        catch(error){
            console.error("Error updating post:", error);
            throw error;
        }
    }

    async deletePost(slug){
        try{
            this.canUseDatabase('delete posts');
            await this.database.deleteDocument(
                conf.appwritedatabase,
                conf.appwritecollection,
                slug
            );
        }
        catch(error){
            throw error;
        }
    }

    async getPost(slug){
        try{
            this.canUseDatabase('get post');
            const post=await this.database.getDocument(
                conf.appwritedatabase,
                conf.appwritecollection,
                slug
            );
            return post;
        }
        catch(error){
            throw error;
        }
    }

    async getPosts(queries=[Query.equal("status","active")]){
        try{
            this.canUseDatabase('fetch posts');
            console.log("Fetching posts with queries:", queries);
            console.log("Using database config:", {
                database: conf.appwritedatabase,
                collection: conf.appwritecollection
            });
            const posts=await this.database.listDocuments(
                conf.appwritedatabase,
                conf.appwritecollection,
                queries
            );
            console.log("Posts fetched successfully:", posts);
            return posts;
        }
        catch(error){
            console.error("Error fetching posts:", error);
            console.error("Configuration used:", {
                database: conf.appwritedatabase,
                collection: conf.appwritecollection,
                isDatabaseConfigured,
                isCollectionConfigured
            });
            throw error;
        }
    }

    async uploadFile(file){
        try{
            this.canUseBucket('file upload');
            console.log("Uploading file to bucket:", conf.appwritebucket);
            const uploadedFile=await this.bucket.createFile(
                conf.appwritebucket,
                ID.unique(),
                file
            );
            console.log("File uploaded successfully:", uploadedFile);
            return uploadedFile;
        }
        catch(error){
            console.error("Error uploading file:", error);
            console.error("Bucket configuration:", {
                bucket: conf.appwritebucket,
                isBucketConfigured
            });
            throw error;
        }
    }

    async deleteFile(fileId){
        try{
            this.canUseBucket('file deletion');
            if (!fileId) {
                return;
            }
            await this.bucket.deleteFile(
                conf.appwritebucket,
                fileId
            );
        }
        catch(error){
            console.error("Error deleting file:", error);
            throw error;
        }
    }

    getFilePreview(fileId) {
        if (!fileId) {
            console.error('No file ID provided for preview');
            return null;
        }
        try {
            this.canUseBucket('file view');
            console.log("Getting file view for:", fileId, "from bucket:", conf.appwritebucket);
            
            // Use getFileView instead of getFilePreview
            const fileUrl = this.bucket.getFileView(
                conf.appwritebucket, // bucketId
                fileId              // fileId
            );
            
            console.log("File view URL generated:", fileUrl);
            return fileUrl.toString(); // Ensure it's a string URL
        } catch (error) {
            console.error("Error getting file preview:", error);
            console.error("File preview configuration:", {
                fileId,
                bucket: conf.appwritebucket,
                isBucketConfigured: isBucketConfigured
            });
            // Return a placeholder image or null
            return null;
        }
    }
}

export const service=new Service();
