
import os
import glob
import shutil
import re

SOURCE_DIR = r"/Users/helix/Downloads/Ai lab\/huracan-sequence"
DEST_DIR = "/Users/helix/WEB_DEV/JS/huracan-showcase/public/huracan-sequence"

def main():
    if not os.path.exists(DEST_DIR):
        os.makedirs(DEST_DIR)

    # Find all jpegs
    pattern = os.path.join(SOURCE_DIR, "ezgif-frame-*.jpg")
    files = glob.glob(pattern)
    
    if not files:
        print(f"No files found in {SOURCE_DIR}")
        return

    # Sort numerically
    def get_frame_num(filename):
        match = re.search(r'frame-(\d+)', filename)
        return int(match.group(1)) if match else 0
    
    files.sort(key=get_frame_num)

    print(f"Found {len(files)} images.")

    # Copy and rename
    for i, file_path in enumerate(files):
        new_name = f"{i + 1}.jpg"
        dest_path = os.path.join(DEST_DIR, new_name)
        shutil.copy2(file_path, dest_path)
    
    print(f"Copied {len(files)} images to {DEST_DIR}")

if __name__ == "__main__":
    main()
