---
title: Reporta Baches — pothole reporting with computer vision
start: 2024-03-01
end: 2024-06-30
summary: Mobile app and API to report potholes in Mexico City, with a MobileNet object detection model that checks the photo before the report is filed. Team project.
tags: [TensorFlow, object detection, MobileNet, TFLite, Django, Flutter]
links:
  - label: API and models
    url: https://github.com/arcadio2/reporta_baches_api
  - label: Object detection API
    url: https://github.com/Bruno-Reyes/object_detection_api
order: 5
---

A team project to make reporting potholes in Mexico City less painful: take a photo, and the
system confirms there is a pothole in it before the report goes through.

## My part

- **Object detection.** Trained MobileNet-based detectors with the TensorFlow Object
  Detection API, in two variants (an automatic one and a manually tuned one), and packaged
  them for inference.
- **Inference API.** A Django service that receives the photo, runs the model and returns
  the detections to the app.
- **On-device inference.** Experiments with TensorFlow Lite in Flutter to run the model on
  the phone itself and avoid the round trip.
