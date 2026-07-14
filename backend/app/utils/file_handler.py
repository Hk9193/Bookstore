# Save uploaded book images to the uploads directory.
import os
import uuid
import shutil


UPLOAD_FOLDER = "uploads/books"


def save_image(image):

    # Ensure the upload directory exists.
    if not os.path.exists(UPLOAD_FOLDER):
        os.makedirs(UPLOAD_FOLDER)

    # Preserve the file extension from the uploaded file.
    extension = image.filename.split(".")[-1]

    # Generate a unique filename to avoid overwriting.
    unique_filename = f"{uuid.uuid4()}.{extension}"

    image_path = os.path.join(
        UPLOAD_FOLDER,
        unique_filename
    )

    # Write the uploaded file bytes to disk.
    with open(image_path, "wb") as buffer:

        shutil.copyfileobj(
            image.file,
            buffer
        )

    return image_path