from supabase import create_client, Client
from app.config import SUPABASE_URL, SUPABASE_SERVICE_KEY

# Initialize Supabase client
# If either is None, the client creation will fail or we handle it gracefully
try:
    if SUPABASE_URL and SUPABASE_SERVICE_KEY:
        supabase: Client = create_client(SUPABASE_URL, SUPABASE_SERVICE_KEY)
    else:
        supabase = None
        print("WARNING: Supabase credentials missing. Supabase client not initialized.")
except Exception as e:
    supabase = None
    print(f"WARNING: Failed to initialize Supabase client: {e}")

def upload_image(file_bytes: bytes, filename: str) -> str:
    """
    Uploads an image to the 'leaf-images' storage bucket.
    Returns the public URL of the uploaded image.
    """
    if not supabase:
        return ""
        
    bucket_name = "leaf-images"
    file_path = f"scans/{filename}"
    
    try:
        # Upload file
        supabase.storage.from_(bucket_name).upload(
            file_path,
            file_bytes,
            {"content-type": "image/jpeg"}
        )
        
        # Get public URL
        public_url = supabase.storage.from_(bucket_name).get_public_url(file_path)
        return public_url
    except Exception as e:
        print(f"Error uploading to Supabase: {e}")
        # Try to return a public URL format anyway in case it actually succeeded
        if SUPABASE_URL:
            return f"{SUPABASE_URL}/storage/v1/object/public/{bucket_name}/{file_path}"
        return ""

def save_scan(scan_data: dict) -> dict:
    """
    Saves scan metadata to the 'scans' table.
    """
    if not supabase:
        print("Cannot save scan: Supabase client not initialized.")
        return scan_data
        
    try:
        data, count = supabase.table("scans").insert(scan_data).execute()
        if data and len(data[1]) > 0:
            return data[1][0]
        return scan_data
    except Exception as e:
        print(f"Error saving scan to Supabase: {e}")
        return scan_data

def get_all_scans() -> list:
    """
    Retrieves all scans ordered by created_at descending.
    """
    if not supabase:
        return []
        
    try:
        response = supabase.table("scans").select("*").order("created_at", desc=True).execute()
        return response.data
    except Exception as e:
        print(f"Error fetching scans: {e}")
        return []

def delete_all_scans() -> None:
    """
    Deletes all rows from 'scans' table and all files from 'leaf-images' bucket.
    """
    if not supabase:
        return
        
    try:
        # 1. Get all files in the bucket
        bucket_name = "leaf-images"
        folder_path = "scans"
        list_response = supabase.storage.from_(bucket_name).list(folder_path)
        
        # Extract filenames
        if list_response:
            files_to_delete = [f"{folder_path}/{file['name']}" for file in list_response if file['name'] != '.emptyFolderPlaceholder']
            if files_to_delete:
                supabase.storage.from_(bucket_name).remove(files_to_delete)
                
        # 2. Delete all rows from table
        # We need to provide a filter, so we delete where id is not null
        supabase.table("scans").delete().neq("id", "00000000-0000-0000-0000-000000000000").execute()
    except Exception as e:
        print(f"Error clearing history: {e}")
