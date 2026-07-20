import math


def calculate_distance(center1, center2):
    """
    Calculate approximate distance between two satellites.
    Converts pixel distance into kilometer scale.
    """

    x1, y1 = center1
    x2, y2 = center2


    # Pixel distance
    pixel_distance = math.sqrt(
        (x2 - x1) ** 2 +
        (y2 - y1) ** 2
    )


    # Approximate conversion factor
    # (For simulation/demo purpose)
    pixel_to_km = 2.5


    distance_km = pixel_distance * pixel_to_km


    return round(distance_km, 2)