import math


previous_positions = {}
previous_speeds = {}


def calculate_speed(object_id, center_x, center_y):
    """
    Calculate simulated satellite velocity (km/s)
    from object movement.
    """


    pixel_speed = 0


    # Calculate movement between frames
    if object_id in previous_positions:

        prev_x, prev_y = previous_positions[object_id]

        dx = center_x - prev_x
        dy = center_y - prev_y

        pixel_speed = math.sqrt(
            dx ** 2 + dy ** 2
        )


    # Update position
    previous_positions[object_id] = (
        center_x,
        center_y
    )


    # Smooth velocity
    if object_id in previous_speeds:

        smooth_speed = (
            previous_speeds[object_id] * 0.7
            +
            pixel_speed * 0.3
        )

    else:

        smooth_speed = pixel_speed



    previous_speeds[object_id] = smooth_speed



    # Simulation conversion:
    # pixel/frame → km/s
    pixel_to_km_per_sec = 0.8


    satellite_speed = (
        smooth_speed *
        pixel_to_km_per_sec
    )


    return round(satellite_speed, 2)