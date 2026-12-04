# Agents Documentation 

__Location: /apps/photon-camera__

>[!note]
>This documentation is pertinent to the development of a `CameraX` or `Camera2` based camera application within the Project Photon ecosystem. 
>It provides guidance on integrating camera functionality, handling image capture, and managing camera resources effectively within the context 
>of `Project Photon`. The rest of the project is mostly Javascript so that's why these docs have been nested here within the `apps/photon-camera` directory.

## Photon Camera

## Overview

An Android camera app. It's just a simple one for now. Later it will be expanded with more advanced features and enhancements as needed.

## Frameworks

- `Kotlin` first and foremost for the camera app development.
- `Jetpack Compose` for building the camera app UI declaratively.
- `CameraX` first choice for camera functionality.
- `Camera2` as a fallback when a `CameraX` alternative doesn't exist.
- `MediaStore` for image and media management.
- `ExifInterface` for reading and writing EXIF metadata in images.
- `Coroutines` for asynchronous programming in Kotlin.
- `Lifecycle` components for managing camera lifecycle and resources effectively.
- `Compose Navigation` for handling navigation within the Jetpack Compose UI.
- `Accompanist` for additional Jetpack Compose utilities and enhancements.
- `Material3` for implementing Material Design 3 components in Jetpack Compose.
- `Coil` for image loading and caching in Jetpack Compose.
- `Timber` for logging and debugging purposes.
- `Activity Result API` for handling activity results in a modern and type-safe way.
- `ViewModel` for managing UI-related data in a lifecycle-conscious way.
- `Hilt` for dependency injection in the camera app.

## Modules

### Camera

Implement standard camera functionality using only `CameraX` (for now).

- [ ] Image capture functionality
- [ ] Front/Back camera selection
- [ ] Flash control (on/off/auto)
- [ ] Zoom control
- [ ] Focus control
- [ ] Exposure control
- [ ] Sensitivity control
- [ ] A button to switch between portrait and landscape orientation
- [ ] Bottom bar controls (e.g., shutter button, gallery access)
- [ ] Record EXIF metadata for captured images.
- [ ] Implement a visual indicator for camera focus and exposure adjustments such as an overlay or icon on the camera preview.
- [ ] Provide user feedback for successful image capture, no toast message, just a visual indicator.
- [ ] Handle image capture errors gracefully.
- [ ] Manage camera resources effectively. A simple camera app should be performant.

### Gallery and Image Management

- [ ] Use MediaStore to save images and display them in a thumbnail gallery grid, updating the grid dynamically as new images are captured.
- [ ] Implement a gallery detail view to display captured images full size, no padding, no margins. Display should adapt to different screen sizes and orientations.
    - [ ] Double tap to zoom in and out
    - [ ] Pinch to zoom to zoom in and out
    - [ ] Swipe to navigate between images
    - [ ] Bottom sheet displays EXIF metadata for the selected image.
    - [ ] Share captured images via intent.
    - [ ] Delete captured images via intent.
    - [ ] Edit captured images (crop, rotate, etc.)
    - [ ] Back stack navigation to return to the gallery grid view.

### Settings Menu
- [ ] Implement a settings menu accessible from the main camera interface.
- [ ] It should match the overall design and theme of the camera interface and gallery.
- [ ] Implement a settings menu for camera options
    - [ ] Resolution
    - [ ] Aspect ratio
    - [ ] Default camera (front/back)
    - [ ] Default flash mode (on/off/auto)

### Theme 

- [ ] Dark theme design for the camera interface, settings, gallery, and detail view.
- [ ] Ensure consistent dark theme across all components of the camera app
- [ ] Ensure all text, icons, and UI elements are clearly visible and legible in dark theme
- [ ] Ensure all interactive elements have appropriate contrast and are easily distinguishable in dark theme
- [ ] Ensure all visual indicators and feedback elements are clearly visible in dark theme
- [ ] Ensure all images and media content are displayed appropriately in dark theme
- [ ] Ensure all system UI elements (status bar, navigation bar) are appropriately styled in dark theme
- [ ] Ensure all navigation elements are appropriately styled in dark theme
- [ ] Ensure all dialogs and pop-ups are appropriately styled in dark theme
- [ ] Ensure all transient notifications are appropriately styled in dark theme.

### Android Architecture

- [Android Architecture](./android_architecture.md)

<!-- Additional documentation links. Ignore for now
- [CameraX Integration](./camerax_integration.md)
- [Gallery and Image Management](./gallery_and_image_management.md)
- [Settings Menu](./settings_menu.md)
- [Theme](./theme.md)
- [Visual Indicators](./visual_indicators.md)
- [Image Capture Feedback](./image_capture_feedback.md)
- [Camera Resource Management](./camera_resource_management.md)
- [Error Handling](./error_handling.md)
- [Gallery Detail View](./gallery_detail_view.md)
- [MediaStore Integration](./mediastore_integration.md)
- [Focus and Exposure Indicators](./focus_and_exposure_indicators.md)
-->
