Place your game background PNG here as `hamgu-scene.png`.
The app loads `/hamgu-scene.png` (see `constants.ts` -> `GAME_IMAGE_URL`).
After replacing the image, update `TARGET_ITEMS` in `constants.ts` to match the new positions.

Optional sound effects (update file names as needed):
- `/sfx-correct.mp3`   - played on correct hit
- `/sfx-wrong.mp3`     - played on wrong click
- `/sfx-hint.mp3`      - played when using a hint
- `/sfx-timeout.mp3`   - played when time runs out
- `/sfx-warning.mp3`   - played when 10 seconds remain
- `/sfx-complete.mp3`  - played when all targets are found
