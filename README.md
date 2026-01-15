# PulseField

PulseField is a real-time generative art system that streams processed audio data from an ESP32 to a browser-based visualization. It combines embedded signal conditioning, low-latency networking, and procedural graphics to create an organic, living visual field that responds to sound.

This project is intentionally not a traditional “audio visualizer.” Instead of mapping raw audio directly to visuals, PulseField extracts meaningful signal features and uses them to drive higher-level generative behavior.

---

## Overview

PulseField consists of three main layers:

1. **Embedded signal processing on the ESP32**
2. **Real-time data streaming via WebSockets**
3. **Generative art rendering in the browser using p5.js**

The system is designed to feel *alive*, not reactive. It emphasizes smooth motion, decay, and event-driven behavior rather than instantaneous audio spikes.

---

## System Architecture

Microphone (KY-037) → ESP32 (ADC + Signal Processing) → WebSocket (Low-bandwidth stream) → Browser (p5.js) → Generative Visual Field

---

## Signal Processing (ESP32)

The KY-037 microphone outputs a noisy analog signal that is not directly suitable for visual mapping. The ESP32 performs several signal conditioning steps in real time:

- **DC bias removal** to center the signal
- **Absolute value rectification**
- **Temporal smoothing** to extract an amplitude envelope

This produces a stable, low-noise control signal that represents perceived loudness rather than raw waveform data.

---

## Peak Detection

In addition to continuous amplitude tracking, PulseField detects discrete audio events:

- Simple threshold-based peak detection
- Cooldown window to prevent double-triggering
- Peaks are treated as *events*, not continuous values

Detected peaks are used to trigger changes in colour, representing impact moments in the soundscape.

---

## Networking

- ESP32 streams processed data over **WebSockets**
- Low-bandwidth numeric messages (amplitude + peak events)
- Real-time, bidirectional-capable architecture
- Supports multiple simultaneous browser viewers

This demonstrates real-time distributed system design rather than local-only visualization.

---

## Generative Art Logic (p5.js)

The browser visualization is not a waveform or frequency plot. Instead, audio features are mapped to generative behavior:

- **Amplitude** controls motion strength and field energy
- **Noise fields** drive organic, non-repeating motion
- **Peaks** trigger colour changes
- **Decay and smoothing** produce continuous trails and inertia

This separation between signal and visuals allows the system to remain expressive and stable under varying audio conditions.

---

## Why This Is Not a Sound Visualizer

PulseField avoids direct audio-to-pixel mapping. Instead, it demonstrates:

- Feature extraction instead of raw data visualization
- Event-driven rendering instead of frame-by-frame reactivity
- Intentional parameter mapping for human-perceived motion
- Controlled complexity and visual restraint

The result is a system that responds *meaningfully* to sound rather than mechanically.

---

## Technologies Used

### Embedded
- ESP32
- Analog microphone (KY-037)
- C++
- ADC sampling
- Real-time signal conditioning

### Networking
- WebSockets
- Low-latency data streaming
- Multi-client support

### Visualization
- JavaScript
- p5.js
- Procedural geometry
- Noise-based motion fields

---

## Skills Demonstrated

This project demonstrates more than audio visualization:

### Embedded Systems
- ADC sampling and calibration
- Sensor noise handling
- Signal conditioning and smoothing
- Real-time constraints

### Systems Thinking
- Continuous data streaming
- Event vs state separation
- Buffering and parsing
- Distributed architecture

### Software and Graphics
- Procedural generation
- Time-based animation
- Noise-driven motion
- Human-centered parameter mapping

---

## Future Extensions

- Frequency-band extraction
- Visual parameter presets
- Recording and playback of audio streams
- Multiple visual modes driven by the same signal stream

---

## Summary

PulseField is a hardware–software generative system that combines embedded signal processing, real-time networking, and procedural graphics. It emphasizes intentional design, robustness, and expressive control rather than raw audio reactivity.


https://github.com/user-attachments/assets/dffb78dc-c687-4453-aca5-6fdebe3a13ca

<img width="401" height="539" alt="image" src="https://github.com/user-attachments/assets/33760f03-c10b-4f23-b940-3e0c0df16e24" />

