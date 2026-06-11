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

# Signed URL expiry: 1 hour (3600 seconds)
SIGNED_URL_EXPIRY = 3600

def upload_image(file_bytes: bytes, filename: str, user_id: str) -> str:
    """
    Uploads an image to the 'leaf-images' storage bucket under the user's folder.
    Returns a short-lived signed URL (not a public URL) so images are not world-readable.

    Security: user_id is always required and must come from the validated JWT — never
    from user input.  The bucket should be set to PRIVATE in the Supabase dashboard.
    """
    if not supabase:
        return ""

    if not user_id:
        print("ERROR: upload_image called without user_id — refusing to upload.")
        return ""

    bucket_name = "leaf-images"
    # Organise by user_id so storage RLS policies can match on folder name
    file_path = f"scans/{user_id}/{filename}"

    try:
        # Upload file
        supabase.storage.from_(bucket_name).upload(
            file_path,
            file_bytes,
            {"content-type": "image/jpeg"}
        )

        # Return a signed URL that expires in 1 hour instead of a permanent public URL.
        # Fix for Finding #4: bucket should be private; images are only accessible via
        # signed URLs which require a valid Supabase session to generate.
        signed = supabase.storage.from_(bucket_name).create_signed_url(
            file_path, SIGNED_URL_EXPIRY
        )
        # The SDK returns a dict with key 'signedURL' or 'signed_url' depending on version
        signed_url = signed.get("signedURL") or signed.get("signed_url") or ""
        return signed_url
    except Exception as e:
        print(f"Error uploading to Supabase: {e}")
        return ""

def save_scan(scan_data: dict, user_id: str) -> dict:
    """
    Saves scan metadata to the 'scans' table.
    user_id is REQUIRED and must come from the validated JWT.
    """
    if not supabase:
        print("Cannot save scan: Supabase client not initialized.")
        return scan_data

    if not user_id:
        print("ERROR: save_scan called without user_id — refusing to save.")
        return scan_data

    try:
        scan_data["user_id"] = user_id
        data, count = supabase.table("scans").insert(scan_data).execute()
        if data and len(data[1]) > 0:
            return data[1][0]
        return scan_data
    except Exception as e:
        print(f"Error saving scan to Supabase: {e}")
        return scan_data

def get_all_scans(user_id: str) -> list:
    """
    Retrieves all scans for the given user, ordered by created_at descending.
    user_id is REQUIRED — returns empty list if missing (never returns all users' scans).

    Fix for Finding #3: removed the branch that returned ALL scans when user_id was None.
    """
    if not supabase:
        return []

    # Guard: never query without a user_id filter — that would return all users' data.
    if not user_id:
        print("ERROR: get_all_scans called without user_id — returning empty list.")
        return []

    try:
        response = (
            supabase.table("scans")
            .select("*")
            .eq("user_id", user_id)
            .order("created_at", desc=True)
            .execute()
        )
        return response.data
    except Exception as e:
        print(f"Error fetching scans: {e}")
        return []

def delete_all_scans(user_id: str) -> None:
    """
    Deletes all rows from 'scans' and all files in 'leaf-images' for the given user.
    user_id is REQUIRED — raises ValueError if missing so callers cannot accidentally
    wipe the entire database.

    Fix for Finding #3: removed the default None parameter and the catch-all DELETE branch.
    """
    if not supabase:
        return

    # Hard guard: user_id is mandatory.  An empty/None user_id is a programming error.
    if not user_id:
        raise ValueError(
            "user_id is required for delete_all_scans — refusing to delete without scope."
        )

    try:
        # 1. Remove all uploaded images for this user
        bucket_name = "leaf-images"
        folder_path = f"scans/{user_id}"

        list_response = supabase.storage.from_(bucket_name).list(folder_path)

        if list_response:
            files_to_delete = [
                f"{folder_path}/{file['name']}"
                for file in list_response
                if file["name"] != ".emptyFolderPlaceholder"
            ]
            if files_to_delete:
                supabase.storage.from_(bucket_name).remove(files_to_delete)

        # 2. Delete rows scoped strictly to this user — no fallback to full-table delete
        supabase.table("scans").delete().eq("user_id", user_id).execute()

    except Exception as e:
        print(f"Error clearing history: {e}")
