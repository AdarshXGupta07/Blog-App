const conf = {
  appwriteurl: String(import.meta.env.VITE_APPWRITE_URL),
  appwriteproject: String(import.meta.env.VITE_APPWRITE_PROJECT_ID),
  appwritedatabase: String(import.meta.env.VITE_APPWRITE_DATABASE_ID),
  appwritecollection: String(import.meta.env.VITE_APPWRITE_COLLECTION_ID),
  appwritebucket: String(import.meta.env.VITE_APPWRITE_BUCKET_ID),
}

// Validate configuration
const isConfigured = conf.appwriteurl &&
                    conf.appwriteurl.startsWith('https://') &&
                    conf.appwriteproject &&
                    conf.appwriteproject.length > 15 && // Appwrite project IDs are typically 20 characters but allow some flexibility
                    conf.appwriteproject !== 'your_project_id_here_20_chars' &&
                    conf.appwriteproject !== 'your_project_id_here' &&
                    conf.appwriteproject !== '' &&
                    conf.appwriteproject !== 'undefined';

const isDatabaseConfigured = conf.appwritedatabase &&
                           conf.appwritedatabase.length > 15 && // Appwrite database IDs are typically 20 characters but allow flexibility
                           conf.appwritedatabase !== 'your_database_id_here_20_chars' &&
                           conf.appwritedatabase !== 'your_database_id_here' &&
                           conf.appwritedatabase !== '' &&
                           conf.appwritedatabase !== 'undefined';

const isCollectionConfigured = conf.appwritecollection &&
                              conf.appwritecollection.length > 15 && // Appwrite collection IDs are typically 20 characters but allow flexibility
                              conf.appwritecollection !== 'your_collection_id_here_20_chars' &&
                              conf.appwritecollection !== 'your_collection_id_here' &&
                              conf.appwritecollection !== '' &&
                              conf.appwritecollection !== 'undefined';

const isBucketConfigured = conf.appwritebucket &&
                          conf.appwritebucket.length > 15 && // Appwrite bucket IDs are typically 20 characters but allow flexibility
                          conf.appwritebucket !== 'your_bucket_id_here_20_chars' &&
                          conf.appwritebucket !== 'your_bucket_id_here' &&
                          conf.appwritebucket !== '' &&
                          conf.appwritebucket !== 'undefined';

// Debug: Log configuration status
console.log("Appwrite Configuration Status:", {
  url: conf.appwriteurl,
  project: conf.appwriteproject,
  database: conf.appwritedatabase,
  collection: conf.appwritecollection,
  bucket: conf.appwritebucket,
  isConfigured,
  isDatabaseConfigured,
  isCollectionConfigured,
  isBucketConfigured,
});

console.log("Environment Variables Check:", {
  VITE_APPWRITE_URL: import.meta.env.VITE_APPWRITE_URL,
  VITE_APPWRITE_PROJECT_ID: import.meta.env.VITE_APPWRITE_PROJECT_ID,
  VITE_APPWRITE_DATABASE_ID: import.meta.env.VITE_APPWRITE_DATABASE_ID,
  VITE_APPWRITE_COLLECTION_ID: import.meta.env.VITE_APPWRITE_COLLECTION_ID,
  VITE_APPWRITE_BUCKET_ID: import.meta.env.VITE_APPWRITE_BUCKET_ID,
});

if (!isConfigured) {
  console.warn("⚠️  Appwrite is not configured! Please update your .env file with actual credentials.");
  console.warn("📝 Setup instructions:");
  console.warn("   1. Go to https://cloud.appwrite.io");
  console.warn("   2. Create a project and copy the Project ID");
  console.warn("   3. Create database and collection");
  console.warn("   4. Update .env file with your credentials");
  console.warn("   5. The app will work for UI testing without configuration");
}

if (!isDatabaseConfigured) {
  console.warn("⚠️  Database is not configured! Please create a database and collection in Appwrite.");
  console.warn("   Expected database ID length: > 15 characters");
  console.warn("   Expected collection ID length: > 15 characters");
}

if (!isBucketConfigured) {
  console.warn("⚠️  Bucket is not configured! Please create a storage bucket in Appwrite.");
  console.warn("   Expected bucket ID length: > 15 characters");
}

export default conf;
export { isConfigured, isDatabaseConfigured, isCollectionConfigured, isBucketConfigured };