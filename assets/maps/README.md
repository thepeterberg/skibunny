# Trail Map Images

Place trail map images in this directory.

## Homewood Mountain Resort

File: `homewood-trail-map.png`

To enable the trail map overlay:

1. Download the Homewood trail map from one of these sources:
   - https://skihomewood.com/trailmap/
   - https://skimap.org/skiareas/view/545
   - https://www.myskimaps.com/USA/California/Homewood

2. Save it as `homewood-trail-map.png` in this directory

3. The overlay coordinates in `src/constants/resorts.js` may need
   fine-tuning to align the image precisely with the terrain.
   Adjust the `overlay` bounds (north/south/east/west) as needed.
