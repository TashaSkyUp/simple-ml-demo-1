# Sessions and privacy

Training samples (including resized camera images) are stored in this browser's local storage. Use **Clear All Samples** to remove them or clear site data. Storage limits can prevent large collections from being saved automatically.

After training, **Save Session** downloads JSON containing the architecture, labelled 28 × 28 RGB grids, model weights, loss history and epoch count. Treat that file as private. Clearing site data leaves downloaded files intact.

**Load Session** replaces the current architecture and samples. Wait for confirmation that weights were restored. Load only trusted files. An architecture-only or incompatible file cannot reproduce a trained model. Learning rate, batch size, optimizer state and camera permissions are outside the file. A new training run starts a new loss history.
