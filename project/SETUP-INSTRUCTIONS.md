# Anniversary Website - Setup Instructions

## Overview
This is a romantic, single-page website with three seamless sections:
1. Intro screen with fade-in animation
2. Video player that autoplays
3. Memory wall with floating polaroid photos and voice note

## File Structure Setup

### 1. Video File
Place your anniversary video in the `public` folder:
```
public/
  video/
    anniversary-video.mp4
```

**Steps:**
1. Create a folder called `video` inside the `public` folder
2. Place your video file there and name it `anniversary-video.mp4`
3. Make sure it's in MP4 format for best compatibility

### 2. Audio File (Voice Note)
Place your voice note in the `public` folder:
```
public/
  audio/
    voice-note.mp3
```

**Steps:**
1. Create a folder called `audio` inside the `public` folder
2. Place your audio file there and name it `voice-note.mp3`
3. Supported formats: MP3 or WAV

### 3. Photos
Place your photos in the `public` folder:
```
public/
  photos/
    photo-1.jpg
    photo-2.jpg
    photo-3.jpg
    ... (up to photo-12.jpg)
```

**Steps:**
1. Create a folder called `photos` inside the `public` folder
2. Name your photos as: `photo-1.jpg`, `photo-2.jpg`, etc.
3. The website expects 12 photos by default
4. Supported formats: JPG, JPEG, PNG

**Note:** If you want to use more or fewer photos, edit the `photoCount` variable in `/src/components/MemoryWallSection.tsx` (line 17).

## Final Folder Structure

Your `public` folder should look like this:
```
public/
├── video/
│   └── anniversary-video.mp4
├── audio/
│   └── voice-note.mp3
└── photos/
    ├── photo-1.jpg
    ├── photo-2.jpg
    ├── photo-3.jpg
    ├── photo-4.jpg
    ├── photo-5.jpg
    ├── photo-6.jpg
    ├── photo-7.jpg
    ├── photo-8.jpg
    ├── photo-9.jpg
    ├── photo-10.jpg
    ├── photo-11.jpg
    └── photo-12.jpg
```

## Features

### Intro Section
- Elegant fade-in animation
- Romantic gradient background
- Heart icon animation
- "Tap to begin" button triggers transition

### Video Section
- Autoplay after intro
- Mute/unmute toggle button
- Auto-transitions to memory wall when video ends
- Fully responsive

### Memory Wall Section
- 12 photos displayed as scattered polaroids
- Each photo has random rotation and position
- Gentle floating animation
- Voice note plays automatically
- Minimal audio controls
- Photos gently pulse and can be hovered

## Customization

### Change Number of Photos
Edit `/src/components/MemoryWallSection.tsx`, line 17:
```typescript
const photoCount = 12; // Change this number
```

### Change Colors
The website uses soft rose and warm tones. To change:
- Edit color classes in the component files
- Look for `rose-`, `pink-`, and `amber-` color utilities
- Replace with your preferred Tailwind color palette

### Adjust Animation Speed
Edit `/src/index.css`:
- `float` animation: Change `animation-duration` in MemoryWallSection.tsx (line 73)
- `gentle-pulse`: Modify the keyframes (lines 47-54)

## Development

The website will automatically reload when you save changes. All transitions and animations are already configured for a smooth, emotional experience.

## Browser Compatibility

- Works best in modern browsers (Chrome, Firefox, Safari, Edge)
- Mobile-friendly and responsive
- Autoplay requires user interaction first (the intro button satisfies this requirement)

Enjoy your romantic anniversary surprise!
