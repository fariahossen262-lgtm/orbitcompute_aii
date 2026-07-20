import cv2
from tracker import track
from speed import calculate_speed
from distance import calculate_distance
from model.risk_model import predict_risk
from decision import make_decision


# Open webcam
cap = cv2.VideoCapture(0)

if not cap.isOpened():
    print("Cannot open webcam")
    exit()


print("Press 'Q' to Quit")


while True:

    ret, frame = cap.read()

    if not ret:
        break


    # Track objects
    results = track(frame)


    # Draw bounding boxes
    annotated = results[0].plot()

    boxes = results[0].boxes


    if boxes.id is not None:

        ids = boxes.id.cpu().numpy().astype(int)
        classes = boxes.cls.cpu().numpy().astype(int)
        coordinates = boxes.xyxy.cpu().numpy()


        centers = []
        speeds = []


        # ---------------------------------
        # Satellite Tracking + Speed
        # ---------------------------------
        for obj_id, cls, box in zip(ids, classes, coordinates):

            x1, y1, x2, y2 = box


            center_x = int((x1 + x2) / 2)
            center_y = int((y1 + y2) / 2)


            centers.append(
                (center_x, center_y)
            )


            speed = calculate_speed(
                obj_id,
                center_x,
                center_y
            )


            speeds.append(speed)


            print(
                f"Satellite ID: SAT-{obj_id} | "
                f"Position: ({center_x}, {center_y}) | "
                f"Velocity: {speed:.2f} km/s"
            )



        # ---------------------------------
        # Satellite Collision Analysis
        # ---------------------------------
        if len(centers) > 1:


            for i in range(len(centers)):


                for j in range(i + 1, len(centers)):


                    distance = calculate_distance(
                        centers[i],
                        centers[j]
                    )


                    # Relative velocity
                    relative_speed = abs(
                        speeds[i] - speeds[j]
                    )


                    # Time To Collision
                    if relative_speed > 0:

                        ttc = distance / relative_speed

                    else:

                        # No relative movement
                        # Avoid infinity for AI model
                        ttc = 999999



                    # AI Risk Prediction
                    risk, probability = predict_risk(
                        distance,
                        relative_speed,
                        ttc
                    )



                    # Decision Engine
                    decision = make_decision(risk)



                    print("\n" + "=" * 50)


                    print(
                        f"Satellite SAT-{ids[i]} "
                        f"↔ SAT-{ids[j]}"
                    )


                    print(
                        f"Distance        : {distance:.2f} km"
                    )


                    print(
                        f"Relative Speed  : {relative_speed:.2f} km/s"
                    )


                    if ttc >= 999999:

                        print(
                            "TTC             : No Collision Risk"
                        )

                    else:

                        print(
                            f"TTC             : {ttc:.2f} sec"
                        )


                    print(
                        f"Collision Probability : {probability}%"
                    )


                    print(
                        f"Risk            : {risk}"
                    )


                    print(
                        f"Decision        : {decision}"
                    )


                    print("=" * 50)




    cv2.imshow(
        "OrbitCompute AI - Satellite Tracking",
        annotated
    )


    if cv2.waitKey(1) & 0xFF == ord('q'):
        break



cap.release()
cv2.destroyAllWindows()