import cv2

# 1. Read the original image
image = cv2.imread("sample.jpg")

if image is None:
    print("Error: Could not load image.")
    exit()

# 2. Convert to grayscale
gray_image = cv2.cvtColor(image, cv2.COLOR_BGR2GRAY)

# 3. Resize the image to 50% of its original dimensions
resized_image = cv2.resize(
    gray_image,
    None,
    fx=0.5,
    fy=0.5
)

# 4. Apply Gaussian blur
blurred_image = cv2.GaussianBlur(
    resized_image,
    (5, 5),
    0
)

# 5. Save the processed image
cv2.imwrite("processed.jpg", blurred_image)

print("Image processing completed!")
print(f"Original dimensions: {image.shape}")
print(f"Processed dimensions: {blurred_image.shape}")

# 6. Display the result
cv2.imshow("Processed Image", blurred_image)

cv2.waitKey(0)
cv2.destroyAllWindows()