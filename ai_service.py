def clean_drawing(drawing_data):
    """
    Simple local version for cleaning diagram data
    (no API key or online request needed)
    """
    if not drawing_data.strip():
        return "No drawing data received."

    # Just simulate a cleanup by removing extra spaces and formatting
    cleaned = " ".join(drawing_data.split())
    return f"[CLEANED VERSION]\n{cleaned}"
