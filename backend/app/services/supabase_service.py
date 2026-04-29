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

def upload_image(file_bytes: bytes, filename: str, user_id: str = "anonymous") -> str:
    """
    Uploads an image to the 'leaf-images' storage bucket under the user's folder.
    Returns the public URL of the uploaded image.
    """
    if not supabase:
        return ""
        
    bucket_name = "leaf-images"
    # Group images by user_id
    file_path = f"scans/{user_id}/{filename}"
    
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
        if SUPABASE_URL:
            return f"{SUPABASE_URL}/storage/v1/object/public/{bucket_name}/{file_path}"
        return ""

def save_scan(scan_data: dict, user_id: str = None) -> dict:
    """
    Saves scan metadata to the 'scans' table.
    """
    if not supabase:
        print("Cannot save scan: Supabase client not initialized.")
        return scan_data
        
    try:
        if user_id and user_id != "mock-user-id":
            scan_data["user_id"] = user_id
            
        data, count = supabase.table("scans").insert(scan_data).execute()
        if data and len(data[1]) > 0:
            return data[1][0]
        return scan_data
    except Exception as e:
        print(f"Error saving scan to Supabase: {e}")
        return scan_data

def get_all_scans(user_id: str = None) -> list:
    """
    Retrieves all scans ordered by created_at descending.
    """
    if not supabase:
        return []
        
    try:
        query = supabase.table("scans").select("*")
        if user_id and user_id != "mock-user-id":
            query = query.eq("user_id", user_id)
            
        response = query.order("created_at", desc=True).execute()
        return response.data
    except Exception as e:
        print(f"Error fetching scans: {e}")
        return []

def delete_all_scans(user_id: str = None) -> None:
    """
    Deletes all rows from 'scans' table and all files from 'leaf-images' bucket for a specific user.
    """
    if not supabase:
        return
        
    try:
        # 1. Get all files in the bucket for this user
        bucket_name = "leaf-images"
        folder_path = f"scans/{user_id}" if user_id and user_id != "mock-user-id" else "scans"
        
        list_response = supabase.storage.from_(bucket_name).list(folder_path)
        
        # Extract filenames
        if list_response:
            files_to_delete = [f"{folder_path}/{file['name']}" for file in list_response if file['name'] != '.emptyFolderPlaceholder']
            if files_to_delete:
                supabase.storage.from_(bucket_name).remove(files_to_delete)
                
        # 2. Delete rows from table
        query = supabase.table("scans").delete()
        if user_id and user_id != "mock-user-id":
            query = query.eq("user_id", user_id)
        else:
            query = query.neq("id", "00000000-0000-0000-0000-000000000000")
            
        query.execute()
    except Exception as e:
        print(f"Error clearing history: {e}")
