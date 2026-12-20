from ultralytics import YOLO
import cv2

# Load a small pretrained YOLO model
model = YOLO("yolo11n.pt")

# Run object detection
results = model("sample.jpg")

# Process detection results
for result in results:

    # Print detected objects
    for box in result.boxes:
        class_id = int(box.cls[0])
        confidence = float(box.conf[0])

        object_name = model.names[class_id]

        print(
            f"Object: {object_name}, "
            f"Confidence: {confidence:.2f}"
        )

    # Draw bounding boxes around detected objects
    annotated_image = result.plot()

    # Display the result
    cv2.imshow("YOLO Object Detection", annotated_image)
    cv2.waitKey(0)
    cv2.destroyAllWindows()