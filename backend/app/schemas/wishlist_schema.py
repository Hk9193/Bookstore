from pydantic import BaseModel


class WishlistItem(BaseModel):

    book_id: str