import cv2

# 1. Read the image
image = cv2.imread("sample.jpg")

# 2. Check whether the image was loaded
if image is None:
    print("Error: Could not load the image.")
    exit()

# 3. Extract image information
height, width, channels = image.shape

# 4. Print image information
print("Image Information")
print("-----------------")
print(f"Width: {width} pixels")
print(f"Height: {height} pixels")
print(f"Color Channels: {channels}")

# 5. Display the image
cv2.imshow("Simple Image Reader", image)

# Wait until a key is pressed
cv2.waitKey(0)

# Close the image window
cv2.destroyAllWindows()